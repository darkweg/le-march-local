import json

import httpx
from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt

from .agents import AfroBoutiqueOrchestrator
from .models import AgentRegistry, RestaurantBoutique


def _build_template_mappings(boutique):
    agents = AgentRegistry.objects.filter(boutique=boutique, is_active=True)
    return {
        "boutique_id": boutique.id,
        "boutique_name": boutique.name,
        "business_type": boutique.business_type,
        "operation_mode": boutique.operation_mode,
        "provisioned_agents": [
            {
                "role": entry.agent_role,
                "role_label": entry.get_agent_role_display(),
                "system_instruction": entry.custom_system_instruction,
                "generated_output": entry.generated_output,
                "is_active": entry.is_active,
            }
            for entry in agents
        ],
        "dashboard_template": (
            "solo"
            if boutique.operation_mode == RestaurantBoutique.OperationMode.SOLO
            else "bercail"
        ),
    }


@csrf_exempt
def execute_post_wizard_generation(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST required"}, status=405)

    data = json.loads(request.body)

    business_type_map = {
        "restaurant": RestaurantBoutique.BusinessType.RESTAURANT,
        "patisserie": RestaurantBoutique.BusinessType.PASTRY,
        "fastfood": RestaurantBoutique.BusinessType.FAST_FOOD,
        "traiteur": RestaurantBoutique.BusinessType.TRAITEUR,
    }
    operation_mode_map = {
        "solo": RestaurantBoutique.OperationMode.SOLO,
        "structure": RestaurantBoutique.OperationMode.TEAM,
    }
    service_mode_map = {
        "sur_place_livraison": RestaurantBoutique.ServiceMode.DINE_IN_DELIVERY,
        "livraison_only": RestaurantBoutique.ServiceMode.DELIVERY_ONLY,
    }

    boutique = RestaurantBoutique.objects.create(
        name=data.get("restaurant_name") or data.get("name", "Ma Boutique"),
        business_type=business_type_map.get(
            data.get("etab"), RestaurantBoutique.BusinessType.RESTAURANT
        ),
        operation_mode=operation_mode_map.get(
            data.get("equipe"), RestaurantBoutique.OperationMode.TEAM
        ),
        service_mode=service_mode_map.get(data.get("service")),
        neighborhood=data.get("neighborhood", ""),
        phone=data.get("phone", ""),
    )

    AfroBoutiqueOrchestrator().orchestrate_new_stack(boutique)

    mappings = _build_template_mappings(boutique)

    return JsonResponse(mappings, status=201)


@csrf_exempt
def handle_qr_scan(request, boutique_id):
    if request.method != "POST":
        return JsonResponse({"error": "POST required"}, status=405)

    boutique = get_object_or_404(RestaurantBoutique, id=boutique_id)

    waiter_agent = AgentRegistry.objects.filter(
        boutique=boutique,
        agent_role=AgentRegistry.AgentRoles.WAITER_MAP,
        is_active=True,
    ).first()

    data = json.loads(request.body)

    if waiter_agent:
        payload = {
            "source": "qr_scan",
            "boutique_id": boutique.id,
            "boutique_name": boutique.name,
            "table_id": data.get("table_id"),
            "customer_note": data.get("customer_note", ""),
            "items": data.get("items", []),
            "waiter_system_instruction": waiter_agent.custom_system_instruction,
            "forwarded_at": data.get("timestamp", ""),
        }

        waiter_api_url = getattr(
            settings, "WAITER_AGENT_PIPELINE_URL", "http://waiter-agent:8001/pipeline"
        )
        waiter_api_key = getattr(settings, "EXTERNAL_AGENT_API_KEY", "")

        try:
            with httpx.Client(timeout=10.0) as client:
                client.post(
                    waiter_api_url,
                    json=payload,
                    headers={
                        "Authorization": f"Bearer {waiter_api_key}",
                        "Content-Type": "application/json",
                    },
                )
        except Exception:
            pass

        return JsonResponse(
            {
                "status": "forwarded",
                "agent_role": "WAITER_MAP",
                "payload": payload,
            },
            status=200,
        )

    return JsonResponse(
        {
            "status": "processed",
            "message": "No active WAITER_MAP agent — data handled directly.",
            "data": data,
        },
        status=200,
    )
