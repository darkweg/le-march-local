from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from boutique.api_views import (
    ActionMarketingViewSet, AffectationViewSet, AgentRegistryViewSet,
    ApprovisionnementViewSet, ClientViewSet, CommandeViewSet,
    CompositionProduitViewSet, DeplacementViewSet, EmployeViewSet,
    EquipementViewSet, FactureViewSet, FournisseurViewSet,
    IngredientViewSet, LigneCommandeViewSet, LivraisonViewSet,
    LoginView, MaintenanceViewSet, PosteViewSet, ProduitViewSet,
    RestaurantBoutiqueViewSet, RestaurantTableViewSet,
    ReservationViewSet, StockViewSet, SupervisionViewSet,
    VariationStockViewSet, VehiculeViewSet, change_password,
    me, register, team,
)
from boutique.views import execute_post_wizard_generation, handle_qr_scan

router = DefaultRouter()
router.register(r"boutiques", RestaurantBoutiqueViewSet)
router.register(r"agents", AgentRegistryViewSet)
router.register(r"clients", ClientViewSet)
router.register(r"tables", RestaurantTableViewSet)
router.register(r"reservations", ReservationViewSet)
router.register(r"ingredients", IngredientViewSet)
router.register(r"employes", EmployeViewSet)
router.register(r"produits", ProduitViewSet)
router.register(r"stocks", StockViewSet)
router.register(r"variations-stock", VariationStockViewSet)
router.register(r"compositions", CompositionProduitViewSet)
router.register(r"fournisseurs", FournisseurViewSet)
router.register(r"postes", PosteViewSet)
router.register(r"affectations", AffectationViewSet)
router.register(r"supervisions", SupervisionViewSet)
router.register(r"vehicules", VehiculeViewSet)
router.register(r"deplacements", DeplacementViewSet)
router.register(r"approvisionnements", ApprovisionnementViewSet)
router.register(r"equipements", EquipementViewSet)
router.register(r"maintenances", MaintenanceViewSet)
router.register(r"actions-marketing", ActionMarketingViewSet)
router.register(r"commandes", CommandeViewSet)
router.register(r"lignes-commande", LigneCommandeViewSet)
router.register(r"livraisons", LivraisonViewSet)
router.register(r"factures", FactureViewSet)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include(router.urls)),
    path("api/auth/login/", LoginView.as_view(), name="token-obtain"),
    path("api/auth/register/", register, name="register"),
    path("api/auth/me/", me, name="me"),
    path("api/auth/change-password/", change_password, name="change-password"),
    path("api/auth/team/", team, name="team"),
    path("api/boutiques/create", execute_post_wizard_generation, name="create-boutique"),
    path("api/boutiques/<int:boutique_id>/qr", handle_qr_scan, name="qr-scan"),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
