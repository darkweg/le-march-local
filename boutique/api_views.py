from django.contrib.auth.models import User
from rest_framework import permissions, viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import (
    ActionMarketing, Affectation, AgentRegistry, Approvisionnement,
    Client, Commande, CompositionProduit, Deplacement, Employe,
    Equipement, Facture, Fournisseur, Ingredient, LigneCommande,
    Livraison, Maintenance, Poste, Produit, Profile,
    Reservation, RestaurantBoutique, RestaurantTable, Stock,
    Supervision, VariationStock, Vehicule,
)
from .serializers import (
    ActionMarketingSerializer, AffectationSerializer,
    AgentRegistrySerializer, ApprovisionnementSerializer,
    ClientSerializer, CommandeSerializer, CompositionProduitSerializer,
    DeplacementSerializer, EmployeSerializer, EquipementSerializer,
    FactureSerializer, FournisseurSerializer, IngredientSerializer,
    LigneCommandeSerializer, LivraisonSerializer, MaintenanceSerializer,
    PosteSerializer, ProduitSerializer, RegisterSerializer,
    RestaurantBoutiqueSerializer, RestaurantTableSerializer,
    ReservationSerializer, StockSerializer, SupervisionSerializer,
    UserSerializer, VariationStockSerializer, VehiculeSerializer,
)


# ── Auth ──────────────────────────────────────────────

class LoginView(TokenObtainPairView):
    permission_classes = [AllowAny]


@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = serializer.save()
    return Response(UserSerializer(user).data, status=201)


@api_view(["GET", "PATCH"])
@permission_classes([IsAuthenticated])
def me(request):
    profile, _ = Profile.objects.get_or_create(user=request.user)
    if request.method == "PATCH":
        data = request.data
        if "phone" in data:
            profile.phone = data["phone"]
            profile.save()
        if "username" in data:
            request.user.username = data["username"]
            request.user.save()
        if "email" in data:
            request.user.email = data["email"]
            request.user.save()
        if "role" in data and data["role"] in dict(Profile.ROLE_CHOICES):
            profile.role = data["role"]
            profile.save()
    return Response({
        "id": request.user.id,
        "username": request.user.username,
        "email": request.user.email,
        "phone": profile.phone,
        "role": profile.role,
        "boutique_id": profile.boutique_id,
        "boutique_name": profile.boutique.name if profile.boutique else None,
    })


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def change_password(request):
    data = request.data
    if not data.get("old_password") or not data.get("new_password"):
        return Response({"error": "Ancien et nouveau mot de passe requis"}, status=400)
    if not request.user.check_password(data["old_password"]):
        return Response({"error": "Ancien mot de passe incorrect"}, status=403)
    request.user.set_password(data["new_password"])
    request.user.save()
    return Response({"ok": True})


@api_view(["GET", "PATCH"])
@permission_classes([IsAuthenticated])
def team(request):
    profile = request.user.profile
    if not profile.boutique_id:
        return Response({"error": "Aucune boutique associée"}, status=400)

    if request.method == "GET":
        members = Profile.objects.filter(boutique_id=profile.boutique_id).select_related("user")
        return Response([
            {
                "id": p.id,
                "user_id": p.user.id,
                "username": p.user.username,
                "email": p.user.email,
                "phone": p.phone,
                "role": p.role,
            }
            for p in members
        ])

    # PATCH — seul un admin peut modifier les rôles
    if profile.role != "admin":
        return Response({"error": "Seul un admin peut modifier l'équipe"}, status=403)

    member_id = data.get("member_id")
    new_role = data.get("role")
    if not member_id or not new_role:
        return Response({"error": "member_id et role requis"}, status=400)
    if new_role not in dict(Profile.ROLE_CHOICES):
        return Response({"error": "Rôle invalide"}, status=400)

    target = Profile.objects.filter(id=member_id, boutique_id=profile.boutique_id).first()
    if not target:
        return Response({"error": "Membre introuvable"}, status=404)

    target.role = new_role
    target.save()
    return Response({"ok": True})


# ── Multi-tenant scoping ──────────────────────────────

class BoutiqueScopedViewSet(viewsets.ModelViewSet):
    """
    Automatically scopes all queries to the authenticated user's boutique.

    - Authenticated users: filtered by profile.boutique_id
    - Superusers: see all data across boutiques
    - Unauthenticated GET: requires ?boutique_id= query param
    - Unauthenticated write: denied
    """
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        user = self.request.user

        if user.is_superuser:
            return self.queryset

        if user.is_authenticated:
            boutique_id = getattr(getattr(user, "profile", None), "boutique_id", None)
            if boutique_id:
                return self.queryset.filter(boutique_id=boutique_id)
            return self.queryset.none()

        if self.request.method == "GET":
            boutique_id = self.request.query_params.get("boutique_id")
            if boutique_id:
                return self.queryset.filter(boutique_id=boutique_id)

        return self.queryset.none()

    def perform_create(self, serializer):
        user = self.request.user
        if user.is_authenticated:
            boutique_id = getattr(getattr(user, "profile", None), "boutique_id", None)
            if boutique_id:
                serializer.save(boutique_id=boutique_id)
                return
        serializer.save()


# ── ViewSets ──────────────────────────────────────────

class RestaurantBoutiqueViewSet(viewsets.ModelViewSet):
    queryset = RestaurantBoutique.objects.all()
    serializer_class = RestaurantBoutiqueSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class AgentRegistryViewSet(BoutiqueScopedViewSet):
    queryset = AgentRegistry.objects.all()
    serializer_class = AgentRegistrySerializer


class ClientViewSet(BoutiqueScopedViewSet):
    queryset = Client.objects.all()
    serializer_class = ClientSerializer
    permission_classes = [AllowAny]


class RestaurantTableViewSet(BoutiqueScopedViewSet):
    queryset = RestaurantTable.objects.all()
    serializer_class = RestaurantTableSerializer


class ReservationViewSet(BoutiqueScopedViewSet):
    queryset = Reservation.objects.all()
    serializer_class = ReservationSerializer


class IngredientViewSet(BoutiqueScopedViewSet):
    queryset = Ingredient.objects.all()
    serializer_class = IngredientSerializer


class EmployeViewSet(BoutiqueScopedViewSet):
    queryset = Employe.objects.all()
    serializer_class = EmployeSerializer


class ProduitViewSet(BoutiqueScopedViewSet):
    queryset = Produit.objects.all()
    serializer_class = ProduitSerializer
    permission_classes = [AllowAny]


class StockViewSet(BoutiqueScopedViewSet):
    queryset = Stock.objects.all()
    serializer_class = StockSerializer


class VariationStockViewSet(BoutiqueScopedViewSet):
    queryset = VariationStock.objects.all()
    serializer_class = VariationStockSerializer


class CompositionProduitViewSet(BoutiqueScopedViewSet):
    queryset = CompositionProduit.objects.all()
    serializer_class = CompositionProduitSerializer


class FournisseurViewSet(BoutiqueScopedViewSet):
    queryset = Fournisseur.objects.all()
    serializer_class = FournisseurSerializer


class PosteViewSet(BoutiqueScopedViewSet):
    queryset = Poste.objects.all()
    serializer_class = PosteSerializer


class AffectationViewSet(BoutiqueScopedViewSet):
    queryset = Affectation.objects.all()
    serializer_class = AffectationSerializer


class SupervisionViewSet(BoutiqueScopedViewSet):
    queryset = Supervision.objects.all()
    serializer_class = SupervisionSerializer


class VehiculeViewSet(BoutiqueScopedViewSet):
    queryset = Vehicule.objects.all()
    serializer_class = VehiculeSerializer


class DeplacementViewSet(BoutiqueScopedViewSet):
    queryset = Deplacement.objects.all()
    serializer_class = DeplacementSerializer


class ApprovisionnementViewSet(BoutiqueScopedViewSet):
    queryset = Approvisionnement.objects.all()
    serializer_class = ApprovisionnementSerializer


class EquipementViewSet(BoutiqueScopedViewSet):
    queryset = Equipement.objects.all()
    serializer_class = EquipementSerializer


class MaintenanceViewSet(BoutiqueScopedViewSet):
    queryset = Maintenance.objects.all()
    serializer_class = MaintenanceSerializer


class ActionMarketingViewSet(BoutiqueScopedViewSet):
    queryset = ActionMarketing.objects.all()
    serializer_class = ActionMarketingSerializer


class CommandeViewSet(BoutiqueScopedViewSet):
    queryset = Commande.objects.all()
    serializer_class = CommandeSerializer
    permission_classes = [AllowAny]


class LigneCommandeViewSet(BoutiqueScopedViewSet):
    queryset = LigneCommande.objects.all()
    serializer_class = LigneCommandeSerializer


class LivraisonViewSet(BoutiqueScopedViewSet):
    queryset = Livraison.objects.all()
    serializer_class = LivraisonSerializer


class FactureViewSet(BoutiqueScopedViewSet):
    queryset = Facture.objects.all()
    serializer_class = FactureSerializer
