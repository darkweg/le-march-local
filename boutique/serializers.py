from django.contrib.auth.models import User
from rest_framework import serializers

from .models import (
    ActionMarketing, Affectation, AgentRegistry, Approvisionnement,
    Client, Commande, CompositionProduit, Deplacement, Employe,
    Equipement, Facture, Fournisseur, Ingredient, LigneCommande,
    Livraison, Maintenance, Poste, Produit, Profile,
    Reservation, RestaurantBoutique, RestaurantTable, Stock,
    Supervision, VariationStock, Vehicule,
)


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "password"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user


class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    boutique_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = Profile
        fields = ["id", "user", "phone", "boutique", "boutique_id"]

    def create(self, validated_data):
        user_data = validated_data.pop("user")
        boutique_id = validated_data.pop("boutique_id", None)
        user_serializer = UserSerializer(data=user_data)
        user_serializer.is_valid(raise_exception=True)
        user = user_serializer.save()
        if boutique_id:
            validated_data["boutique"] = RestaurantBoutique.objects.get(id=boutique_id)
        return Profile.objects.create(user=user, **validated_data)


class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    phone = serializers.CharField(required=False, default="")
    role = serializers.ChoiceField(choices=Profile.ROLE_CHOICES, required=False, default="admin")

    def create(self, validated_data):
        phone = validated_data.pop("phone", "")
        role = validated_data.pop("role", "admin")
        user = User.objects.create_user(**validated_data)
        Profile.objects.get_or_create(user=user, defaults={"phone": phone, "role": role})
        return user


# ── Modèles opérationnels ─────────────────────────────

class AgentRegistrySerializer(serializers.ModelSerializer):
    class Meta:
        model = AgentRegistry
        fields = "__all__"


class RestaurantBoutiqueSerializer(serializers.ModelSerializer):
    active_agents = AgentRegistrySerializer(many=True, read_only=True)

    class Meta:
        model = RestaurantBoutique
        fields = "__all__"


class ClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = "__all__"


class RestaurantTableSerializer(serializers.ModelSerializer):
    class Meta:
        model = RestaurantTable
        fields = "__all__"


class ReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = "__all__"


class IngredientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ingredient
        fields = "__all__"


class EmployeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employe
        fields = "__all__"


class ProduitSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produit
        fields = "__all__"


class StockSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stock
        fields = "__all__"


class VariationStockSerializer(serializers.ModelSerializer):
    class Meta:
        model = VariationStock
        fields = "__all__"


class CompositionProduitSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompositionProduit
        fields = "__all__"


class FournisseurSerializer(serializers.ModelSerializer):
    class Meta:
        model = Fournisseur
        fields = "__all__"


class PosteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Poste
        fields = "__all__"


class AffectationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Affectation
        fields = "__all__"


class SupervisionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Supervision
        fields = "__all__"


class VehiculeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vehicule
        fields = "__all__"


class DeplacementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Deplacement
        fields = "__all__"


class ApprovisionnementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Approvisionnement
        fields = "__all__"


class EquipementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Equipement
        fields = "__all__"


class MaintenanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Maintenance
        fields = "__all__"


class ActionMarketingSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActionMarketing
        fields = "__all__"


class LigneCommandeSerializer(serializers.ModelSerializer):
    class Meta:
        model = LigneCommande
        fields = "__all__"


class CommandeSerializer(serializers.ModelSerializer):
    lignes = LigneCommandeSerializer(many=True, read_only=True, source="lignecommande_set")

    class Meta:
        model = Commande
        fields = "__all__"


class LivraisonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Livraison
        fields = "__all__"


class FactureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Facture
        fields = "__all__"
