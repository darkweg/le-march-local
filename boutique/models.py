from django.conf import settings
from django.db import models


class Profile(models.Model):
    ROLE_CHOICES = [
        ("admin", "Admin"),
        ("cuisine", "Cuisine"),
        ("cuisinier", "Cuisinier"),
        ("staff", "Personnel"),
        ("serveur", "Serveur"),
        ("livreur", "Livreur"),
        ("commercial", "Commercial"),
        ("financier", "Financier"),
        ("client", "Client"),
    ]
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="profile")
    phone = models.CharField("Téléphone", max_length=15, blank=True)
    role = models.CharField("Rôle", max_length=20, choices=ROLE_CHOICES, default="admin")
    boutique = models.ForeignKey(
        "RestaurantBoutique", on_delete=models.SET_NULL, null=True, blank=True, related_name="profiles"
    )

    class Meta:
        verbose_name = "Profil"
        verbose_name_plural = "Profils"

    def __str__(self):
        return f"{self.user.username} ({self.get_role_display()}) — {self.boutique.name if self.boutique else 'aucune boutique'}"


class RestaurantBoutique(models.Model):
    class BusinessType(models.TextChoices):
        RESTAURANT = "RESTAURANT", "Restaurant"
        PASTRY = "PASTRY", "Pâtisserie / Boulangerie"
        FAST_FOOD = "FAST_FOOD", "Fast Food / Cafétéria"
        TRAITEUR = "TRAITEUR", "Cuisine à Domicile"

    class OperationMode(models.TextChoices):
        SOLO = "SOLO", "Solo / Indépendant"
        TEAM = "TEAM", "Équipe Structurée"

    class ServiceMode(models.TextChoices):
        DINE_IN_DELIVERY = "DINE_IN_DELIVERY", "Sur Place & Livraison"
        DELIVERY_ONLY = "DELIVERY_ONLY", "Livraison / À Emporter Uniquement"

    name = models.CharField(max_length=200)
    business_type = models.CharField(max_length=50, choices=BusinessType.choices)
    operation_mode = models.CharField(max_length=50, choices=OperationMode.choices)
    service_mode = models.CharField(max_length=50, choices=ServiceMode.choices, null=True, blank=True)
    neighborhood = models.CharField(max_length=100)
    phone = models.CharField(max_length=30)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class AgentRegistry(models.Model):
    class AgentRoles(models.TextChoices):
        CONSUMER_UI = "CONSUMER_UI", "Consumer Site Builder Agent"
        DIRECTOR_UI = "DIRECTOR_UI", "Admin/Finance Director Agent"
        CHEF_KDS = "CHEF_KDS", "Chef Kitchen Monitor Agent"
        WAITER_MAP = "WAITER_MAP", "Waiter Table QR Agent"
        SOLO_UI = "SOLO_UI", "Solo Operator Combined Agent"
        LIVREUR_FLEET = "LIVREUR_FLEET", "Proximity Delivery Dispatch Agent"
        STOCK_WAREHOUSE = "STOCK_WAREHOUSE", "Central Supply Chain Agent"

    boutique = models.ForeignKey(
        RestaurantBoutique, on_delete=models.CASCADE, related_name="active_agents"
    )
    agent_role = models.CharField(max_length=50, choices=AgentRoles.choices)
    is_active = models.BooleanField(default=True)
    custom_system_instruction = models.TextField()
    generated_output = models.TextField(blank=True, default="")

    def __str__(self):
        return f"{self.boutique.name} — {self.get_agent_role_display()}"


# ──────────────────────────────────────────────
# Tables opérationnelles du Restaurant (Base_Restaurant.sql)
# ──────────────────────────────────────────────

class Client(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="clients", null=True, blank=True)
    nom = models.CharField("Nom", max_length=20)
    prenom = models.CharField("Prénom", max_length=20)
    tel = models.CharField("Téléphone", max_length=15)
    email = models.EmailField("Email", max_length=45, blank=True)
    type_de_client = models.CharField("Type de client", max_length=20, blank=True)

    class Meta:
        verbose_name = "Client"
        verbose_name_plural = "Clients"

    def __str__(self):
        return f"{self.prenom} {self.nom}"


class RestaurantTable(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="tables", null=True, blank=True)
    numero_table = models.CharField("Numéro", max_length=3)
    capacite = models.IntegerField("Capacité")
    commentaire = models.TextField("Commentaire", blank=True)

    class Meta:
        verbose_name = "Table"
        verbose_name_plural = "Tables"

    def __str__(self):
        return f"Table {self.numero_table}"


class Reservation(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="reservations", null=True, blank=True)
    client = models.ForeignKey(Client, on_delete=models.CASCADE)
    table = models.ForeignKey(RestaurantTable, on_delete=models.CASCADE)
    date = models.DateField("Date")
    heure = models.TimeField("Heure")
    statut = models.CharField("Statut", max_length=45, blank=True)

    class Meta:
        verbose_name = "Réservation"
        verbose_name_plural = "Réservations"

    def __str__(self):
        return f"Réservation {self.id} — {self.client}"


class Ingredient(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="ingredients", null=True, blank=True)
    nom = models.CharField("Nom", max_length=45)
    unite_de_mesure = models.CharField("Unité de mesure", max_length=45)
    type = models.CharField("Type", max_length=30, blank=True)

    class Meta:
        verbose_name = "Ingrédient"
        verbose_name_plural = "Ingrédients"

    def __str__(self):
        return self.nom


class Employe(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="employes", null=True, blank=True)
    nom = models.CharField("Nom", max_length=20)
    prenom = models.CharField("Prénom", max_length=20)
    tel = models.CharField("Téléphone", max_length=15)
    salaire = models.IntegerField("Salaire")
    date_embauche = models.DateField("Date d'embauche")

    class Meta:
        verbose_name = "Employé"
        verbose_name_plural = "Employés"

    def __str__(self):
        return f"{self.prenom} {self.nom}"


class Produit(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="produits")
    createur = models.ForeignKey(Employe, on_delete=models.CASCADE, verbose_name="Créateur")
    nom = models.CharField("Nom", max_length=30)
    description = models.CharField("Description", max_length=45, blank=True)
    duree_cuisson = models.CharField("Durée de cuisson", max_length=20, blank=True)
    nombre_personnes = models.IntegerField("Nombre de personnes")

    class Meta:
        verbose_name = "Produit"
        verbose_name_plural = "Produits"

    def __str__(self):
        return self.nom


class Stock(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="stocks")
    ingredient = models.OneToOneField(Ingredient, on_delete=models.CASCADE, primary_key=True)
    quantite_actuelle = models.DecimalField("Quantité actuelle", max_digits=10, decimal_places=2)
    seuil_alerte = models.DecimalField("Seuil d'alerte", max_digits=10, decimal_places=2)

    class Meta:
        verbose_name = "Stock"
        verbose_name_plural = "Stocks"

    def __str__(self):
        return f"Stock — {self.ingredient.nom}"


class VariationStock(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="variations_stock")
    ingredient = models.ForeignKey(Ingredient, on_delete=models.CASCADE)
    date = models.DateField("Date")
    type = models.CharField("Type", max_length=10)
    quantite = models.DecimalField("Quantité", max_digits=10, decimal_places=2)

    class Meta:
        verbose_name = "Variation de stock"
        verbose_name_plural = "Variations de stock"

    def __str__(self):
        return f"{self.type} — {self.ingredient.nom} ({self.quantite})"


class CompositionProduit(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="compositions")
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE)
    ingredient = models.ForeignKey(Ingredient, on_delete=models.CASCADE)
    quantite_utilisee = models.DecimalField("Quantité utilisée", max_digits=10, decimal_places=2)

    class Meta:
        verbose_name = "Composition produit"
        verbose_name_plural = "Compositions produits"
        unique_together = ("produit", "ingredient")

    def __str__(self):
        return f"{self.produit.nom} ← {self.ingredient.nom}"


class Fournisseur(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="fournisseurs", null=True, blank=True)
    nom = models.CharField("Nom", max_length=45)
    tel = models.CharField("Téléphone", max_length=15)
    adresse = models.CharField("Adresse", max_length=45, blank=True)

    class Meta:
        verbose_name = "Fournisseur"
        verbose_name_plural = "Fournisseurs"

    def __str__(self):
        return self.nom


class Poste(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="postes")
    libelle_poste = models.CharField("Libellé", max_length=45)

    class Meta:
        verbose_name = "Poste"
        verbose_name_plural = "Postes"

    def __str__(self):
        return self.libelle_poste


class Affectation(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="affectations")
    employe = models.ForeignKey(Employe, on_delete=models.CASCADE)
    poste = models.ForeignKey(Poste, on_delete=models.CASCADE)
    date_debut = models.DateField("Date de début")
    date_fin = models.DateField("Date de fin", null=True, blank=True)

    class Meta:
        verbose_name = "Affectation"
        verbose_name_plural = "Affectations"
        unique_together = ("employe", "poste")

    def __str__(self):
        return f"{self.employe} → {self.poste.libelle_poste}"


class Supervision(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="supervisions")
    superviseur = models.ForeignKey(Employe, on_delete=models.CASCADE, related_name="superviseurs")
    employe = models.ForeignKey(Employe, on_delete=models.CASCADE, related_name="supervises")
    date_debut = models.DateField("Date de début")
    date_fin = models.DateField("Date de fin", null=True, blank=True)

    class Meta:
        verbose_name = "Supervision"
        verbose_name_plural = "Supervisions"
        unique_together = ("superviseur", "employe")

    def __str__(self):
        return f"{self.superviseur} supervise {self.employe}"


class Vehicule(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="vehicules", null=True, blank=True)
    immatriculation = models.CharField("Immatriculation", max_length=15)
    modele = models.CharField("Modèle", max_length=20, blank=True)
    marque = models.CharField("Marque", max_length=20, blank=True)

    class Meta:
        verbose_name = "Véhicule"
        verbose_name_plural = "Véhicules"

    def __str__(self):
        return f"{self.marque} {self.modele} ({self.immatriculation})"


class Deplacement(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="deplacements")
    chauffeur = models.ForeignKey(Employe, on_delete=models.CASCADE, verbose_name="Chauffeur")
    vehicule = models.ForeignKey(Vehicule, on_delete=models.CASCADE, verbose_name="Véhicule")
    date_depart = models.DateTimeField("Date de départ")
    destination = models.TextField("Destination", blank=True)
    distance_totale = models.DecimalField("Distance totale (km)", max_digits=10, decimal_places=2)

    class Meta:
        verbose_name = "Déplacement"
        verbose_name_plural = "Déplacements"

    def __str__(self):
        return f"Déplacement du {self.date_depart.date()}"


class Approvisionnement(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="approvisionnements")
    ingredient = models.ForeignKey(Ingredient, on_delete=models.CASCADE)
    fournisseur = models.ForeignKey(Fournisseur, on_delete=models.CASCADE)
    deplacement = models.ForeignKey(Deplacement, on_delete=models.CASCADE)
    date = models.DateField("Date")
    quantite = models.DecimalField("Quantité", max_digits=10, decimal_places=2)
    prix_unitaire = models.IntegerField("Prix unitaire (FCFA)")

    class Meta:
        verbose_name = "Approvisionnement"
        verbose_name_plural = "Approvisionnements"

    def __str__(self):
        return f"Appro {self.ingredient.nom} — {self.fournisseur.nom}"


class Equipement(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="equipements", null=True, blank=True)
    nom = models.CharField("Nom", max_length=45)
    etat = models.CharField("État", max_length=45, blank=True)
    date_achat = models.DateField("Date d'achat")

    class Meta:
        verbose_name = "Équipement"
        verbose_name_plural = "Équipements"

    def __str__(self):
        return self.nom


class Maintenance(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="maintenances")
    technicien = models.ForeignKey(Employe, on_delete=models.CASCADE, verbose_name="Technicien")
    equipement = models.ForeignKey(Equipement, on_delete=models.CASCADE)
    date = models.DateField("Date")
    type = models.CharField("Type", max_length=45, blank=True)
    commentaire = models.TextField("Commentaire", blank=True)

    class Meta:
        verbose_name = "Maintenance"
        verbose_name_plural = "Maintenances"

    def __str__(self):
        return f"{self.equipement.nom} — {self.type} ({self.date})"


class ActionMarketing(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="actions_marketing")
    responsable = models.ForeignKey(Employe, on_delete=models.CASCADE, verbose_name="Responsable")
    type_action = models.CharField("Type d'action", max_length=20)
    description = models.TextField("Description", blank=True)
    date_debut = models.DateField("Date de début")
    date_fin = models.DateField("Date de fin")
    budget = models.IntegerField("Budget (FCFA)")

    class Meta:
        verbose_name = "Action marketing"
        verbose_name_plural = "Actions marketing"

    def __str__(self):
        return f"{self.type_action} — {self.date_debut}"


class Commande(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="commandes", null=True, blank=True)
    client = models.ForeignKey(Client, on_delete=models.CASCADE)
    date = models.DateTimeField("Date")
    type = models.CharField("Type", max_length=30)
    montant_total = models.IntegerField("Montant total (FCFA)")
    mode_de_paiement = models.CharField("Mode de paiement", max_length=45, blank=True)

    class Meta:
        verbose_name = "Commande"
        verbose_name_plural = "Commandes"

    def __str__(self):
        return f"Commande #{self.id} — {self.client}"


class LigneCommande(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="lignes_commande")
    commande = models.ForeignKey(Commande, on_delete=models.CASCADE, related_name="lignes")
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE)
    quantite = models.DecimalField("Quantité", max_digits=10, decimal_places=2)
    prix_unitaire = models.IntegerField("Prix unitaire (FCFA)")

    class Meta:
        verbose_name = "Ligne de commande"
        verbose_name_plural = "Lignes de commande"
        unique_together = ("commande", "produit")

    def __str__(self):
        return f"{self.produit.nom} x{self.quantite}"


class Livraison(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, null=True, blank=True, related_name="livraisons")
    commande = models.OneToOneField(Commande, on_delete=models.CASCADE)
    deplacement = models.ForeignKey(Deplacement, on_delete=models.CASCADE)

    class Meta:
        verbose_name = "Livraison"
        verbose_name_plural = "Livraisons"

    def __str__(self):
        return f"Livraison #{self.id} — Commande #{self.commande.id}"


class Facture(models.Model):
    boutique = models.ForeignKey(RestaurantBoutique, on_delete=models.CASCADE, related_name="factures", null=True, blank=True)
    date = models.DateField("Date")
    montant = models.IntegerField("Montant (FCFA)")
    type = models.CharField("Type", max_length=45)

    class Meta:
        verbose_name = "Facture"
        verbose_name_plural = "Factures"

    def __str__(self):
        return f"Facture #{self.id} — {self.type} ({self.date})"
