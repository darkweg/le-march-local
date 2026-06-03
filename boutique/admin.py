from django.contrib import admin
from .models import (
    Profile, RestaurantBoutique, AgentRegistry,
    Client, RestaurantTable, Reservation, Ingredient, Employe, Produit,
    Stock, VariationStock, CompositionProduit, Fournisseur, Poste,
    Affectation, Supervision, Vehicule, Deplacement, Approvisionnement,
    Equipement, Maintenance, ActionMarketing, Commande, LigneCommande,
    Livraison, Facture,
)

@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'role', 'boutique']
    list_filter = ['role']

admin.site.register(Client)
admin.site.register(RestaurantTable)
admin.site.register(Reservation)
admin.site.register(Ingredient)
admin.site.register(Employe)
admin.site.register(Produit)
admin.site.register(Stock)
admin.site.register(VariationStock)
admin.site.register(CompositionProduit)
admin.site.register(Fournisseur)
admin.site.register(Poste)
admin.site.register(Affectation)
admin.site.register(Supervision)
admin.site.register(Vehicule)
admin.site.register(Deplacement)
admin.site.register(Approvisionnement)
admin.site.register(Equipement)
admin.site.register(Maintenance)
admin.site.register(ActionMarketing)
admin.site.register(Commande)
admin.site.register(LigneCommande)
admin.site.register(Livraison)
admin.site.register(Facture)

@admin.register(RestaurantBoutique)
class RestaurantBoutiqueAdmin(admin.ModelAdmin):
    list_display = ['name', 'business_type', 'operation_mode', 'service_mode', 'created_at']
    list_filter = ['business_type', 'operation_mode', 'service_mode']

@admin.register(AgentRegistry)
class AgentRegistryAdmin(admin.ModelAdmin):
    list_display = ['boutique', 'agent_role', 'is_active']
    list_filter = ['agent_role', 'is_active']
