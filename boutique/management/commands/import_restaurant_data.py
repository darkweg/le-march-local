from datetime import date, datetime, time
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.utils import timezone

from boutique.models import (
    Client, RestaurantTable, Reservation, Employe, Produit,
    Ingredient, Stock, VariationStock, CompositionProduit,
    Fournisseur, Poste, Affectation, Supervision, Vehicule,
    Deplacement, Approvisionnement, Equipement, Maintenance,
    ActionMarketing, Commande, LigneCommande, Livraison, Facture,
)


class Command(BaseCommand):
    help = "Importe les données d'exemple de Base_Restaurant.sql"

    def handle(self, *args, **options):
        self._import_clients()
        self._import_tables()
        self._import_reservations()
        self._import_employes()
        self._import_produits()
        self._import_ingredients()
        self._import_stocks()
        self._import_variations()
        self._import_compositions()
        self._import_fournisseurs()
        self._import_postes()
        self._import_affectations()
        self._import_supervisions()
        self._import_vehicules()
        self._import_deplacements()
        self._import_approvisionnements()
        self._import_equipements()
        self._import_maintenances()
        self._import_actions_marketing()
        self._import_commandes()
        self._import_lignes_commandes()
        self._import_livraisons()
        self._import_factures()
        self.stdout.write(self.style.SUCCESS("Donnees importees avec succes."))

    # ── helpers ──────────────────────────────────────────
    _clients_cache = {}
    _tables_cache = {}
    _employes_cache = {}
    _produits_cache = {}
    _ingredients_cache = {}
    _fournisseurs_cache = {}
    _postes_cache = {}
    _vehicules_cache = {}
    _deplacements_cache = {}
    _equipements_cache = {}
    _commandes_cache = {}

    # ── data ─────────────────────────────────────────────

    def _import_clients(self):
        rows = [
            (1, "Ngono", "Patrick", "699112233", "patrick@gmail.com", "Particulier"),
            (2, "Tchoumi", "Brigitte", "677889900", "brigitte@yahoo.fr", "Entreprise"),
            (3, "Essono", "Marc", "695443322", "marc@gmail.com", "Particulier"),
            (4, "Manga", "Alice", "674556677", "alice@gmail.com", "Particulier"),
            (5, "Kamdem", "Paul", "698887766", "paul@gmail.com", "Entreprise"),
            (6, "Fopa", "Franck", "687531512", "franckfopa875@gmail.com", "Particulier"),
            (7, "Djeutoga", "Nelson", "691120602", "ndjeutogatofeun@gmail.com", "Particulier"),
            (8, "Payne", "Success", "672506316", "successpayne07@gmail.com", "Particulier"),
            (9, "Wouaba", "Brayan", "687654144", "wouabab@gmail.com", "Particulier"),
        ]
        for pk, n, p, t, e, typ in rows:
            obj, _ = Client.objects.update_or_create(
                id=pk, defaults={"nom": n, "prenom": p, "tel": t, "email": e, "type_de_client": typ}
            )
            self._clients_cache[pk] = obj

    def _import_tables(self):
        rows = [
            (1, "T1", 4, "Fenêtre"),
            (2, "T2", 6, "VIP"),
            (3, "T3", 2, "Couple"),
            (4, "T4", 8, "Famille"),
            (5, "T5", 4, "Standard"),
        ]
        for pk, num, cap, com in rows:
            obj, _ = RestaurantTable.objects.update_or_create(
                id=pk, defaults={"numero_table": num, "capacite": cap, "commentaire": com}
            )
            self._tables_cache[pk] = obj

    def _import_reservations(self):
        rows = [
            (1, 1, 1, "2025-01-10", "19:00", "Confirmée"),
            (2, 2, 2, "2025-01-11", "20:00", "Confirmée"),
            (3, 3, 3, "2025-01-12", "18:30", "Annulée"),
            (4, 4, 4, "2025-01-13", "19:30", "Confirmée"),
            (5, 5, 5, "2025-01-14", "20:15", "Confirmée"),
        ]
        for pk, cid, tid, d, h, s in rows:
            Reservation.objects.update_or_create(
                id=pk,
                defaults={
                    "client": self._clients_cache[cid],
                    "table": self._tables_cache[tid],
                    "date": date.fromisoformat(d),
                    "heure": time.fromisoformat(h),
                    "statut": s,
                },
            )

    def _import_employes(self):
        rows = [
            (1, "Fokou", "Alain", "699887766", 210000, "2022-06-01"),
            (2, "Mballa", "Serge", "677445566", 150000, "2023-11-15"),
            (3, "Essomba", "Jean", "696554433", 150000, "2024-03-20"),
            (4, "Nguefack", "Linda", "655778899", 80000, "2024-02-10"),
            (5, "Tchoua", "Patrick", "670998877", 100000, "2024-07-01"),
            (6, "Pokam", "Justin", "677809865", 80000, "2022-09-06"),
            (7, "Kenfack", "Paul", "672801865", 120000, "2022-01-06"),
            (8, "Fotso", "Mirielle", "655879034", 85000, "2022-02-23"),
            (9, "Ngo", "Alice", "655833031", 85000, "2022-02-24"),
            (10, "Njing", "Ella", "655119030", 85000, "2022-02-23"),
            (11, "Kameni", "Diane", "685829131", 85000, "2022-02-26"),
            (12, "Tchuene", "Eric", "675879047", 95000, "2022-02-20"),
            (13, "Ousmane", "Bakary", "675449044", 90000, "2022-02-28"),
            (14, "Talla", "Jean-Luc", "675867041", 105000, "2022-02-01"),
            (15, "Nyimen", "Anderson", "675060048", 70000, "2022-02-01"),
            (16, "Asha", "Maeva", "681603279", 50000, "2022-01-01"),
            (17, "Zogo", "Brice", "690112233", 70000, "2023-02-01"),
            (18, "Zanga", "Merlin", "690551403", 130000, "2024-03-20"),
        ]
        for pk, n, p, t, s, d in rows:
            obj, _ = Employe.objects.update_or_create(
                id=pk, defaults={"nom": n, "prenom": p, "tel": t, "salaire": s, "date_embauche": d}
            )
            self._employes_cache[pk] = obj

    def _import_produits(self):
        rows = [
            (1, 2, "Poulet DG", "Plat", "2 heures", 3),
            (2, 2, "Ndolé", "Plat", "2 heures", 4),
            (3, 2, "Riz sauté", "Plat", "1 heure", 3),
            (4, 3, "Jus de Gingembre", "Boisson", "45 minutes", 2),
            (5, 3, "Jus de Bissap", "Boisson", "30 minutes", 2),
        ]
        for pk, cid, n, d, dc, nb in rows:
            obj, _ = Produit.objects.update_or_create(
                id=pk,
                defaults={
                    "createur": self._employes_cache[cid],
                    "nom": n,
                    "description": d,
                    "duree_cuisson": dc,
                    "nombre_personnes": nb,
                },
            )
            self._produits_cache[pk] = obj

    def _import_ingredients(self):
        rows = [
            (1, "Poulet", "Kg", "Protéine"),
            (2, "Arachide", "Kg", "Léagineux"),
            (3, "Riz", "Kg", "Féculent"),
            (4, "Gingembre", "Kg", "Plante / Épice"),
            (5, "Bissap", "Kg", "Plante / Épice"),
            (6, "Tomates", "Kg", "Légume"),
            (7, "Plantain", "Regime", "Féculent"),
            (8, "Huile de Soja", "Litre", "Léagineux"),
            (9, "Viande de Boeuf", "Kg", "Protéine"),
            (10, "Sel", "Kg", "Épicerie"),
            (11, "Oignons", "Kg", "Légume"),
            (12, "Poivrons", "Kg", "Légume"),
            (13, "Poisson fumé", "Kg", "Protéine"),
            (14, "Crevettes séchées", "Kg", "Épicerie"),
            (15, "Cube d'assaisonnement", "Paquet", "Épicerie"),
            (16, "Ail & Gingembre moulu", "Kg", "Plante / Épice"),
            (17, "Sucre", "Kg", "Épicerie"),
        ]
        for pk, n, u, t in rows:
            obj, _ = Ingredient.objects.update_or_create(
                id=pk, defaults={"nom": n, "unite_de_mesure": u, "type": t}
            )
            self._ingredients_cache[pk] = obj

    def _import_stocks(self):
        rows = [
            (1, 30, 5), (2, 20, 4), (3, 50, 10), (4, 15, 3), (5, 18, 4),
            (6, 10, 2), (7, 15, 5), (8, 20, 5), (9, 25, 5), (10, 5, 1),
            (11, 15, 3), (12, 10, 2), (13, 8, 2), (14, 5, 1), (15, 20, 5),
            (16, 3, 1), (17, 25, 5),
        ]
        for pk, q, s in rows:
            Stock.objects.update_or_create(
                ingredient=self._ingredients_cache[pk],
                defaults={"quantite_actuelle": Decimal(q), "seuil_alerte": Decimal(s)},
            )

    def _import_variations(self):
        rows = [
            (1, 1, "2025-01-05", "entrée", 20),
            (2, 2, "2025-01-07", "entrée", 5),
            (3, 3, "2025-01-10", "sortie", 25),
            (4, 4, "2025-01-12", "entrée", 2),
            (5, 5, "2025-01-14", "sortie", 3),
        ]
        for pk, iid, d, t, q in rows:
            VariationStock.objects.update_or_create(
                id=pk,
                defaults={
                    "ingredient": self._ingredients_cache[iid],
                    "date": date.fromisoformat(d),
                    "type": t,
                    "quantite": Decimal(q),
                },
            )

    def _import_compositions(self):
        # Poulet DG
        rows = [
            (1, 1, Decimal("0.5")), (1, 7, Decimal("0.25")), (1, 8, Decimal("0.15")),
            (1, 6, Decimal("0.1")), (1, 11, Decimal("0.05")), (1, 12, Decimal("0.05")),
            (1, 15, Decimal("0.02")),
            # Ndolé
            (2, 2, Decimal("0.4")), (2, 9, Decimal("0.3")), (2, 8, Decimal("0.1")),
            (2, 13, Decimal("0.1")), (2, 14, Decimal("0.05")), (2, 11, Decimal("0.05")),
            (2, 10, Decimal("0.01")),
            # Riz sauté
            (3, 3, Decimal("0.3")), (3, 8, Decimal("0.05")), (3, 6, Decimal("0.1")),
            (3, 11, Decimal("0.05")), (3, 9, Decimal("0.1")), (3, 10, Decimal("0.01")),
            # Jus Gingembre
            (4, 4, Decimal("0.15")), (4, 17, Decimal("0.1")),
            # Jus Bissap
            (5, 5, Decimal("0.1")), (5, 17, Decimal("0.1")),
        ]
        for pid, iid, q in rows:
            CompositionProduit.objects.update_or_create(
                produit=self._produits_cache[pid],
                ingredient=self._ingredients_cache[iid],
                defaults={"quantite_utilisee": q},
            )

    def _import_fournisseurs(self):
        rows = [
            (1, "Marché Central", "677112233", "Yaoundé"),
            (2, "Mokolo Vivres", "699223344", "Yaoundé"),
            (3, "Agro Bafoussam", "655667788", "Bafoussam"),
            (4, "Fresh Douala", "690112233", "Douala"),
            (5, "Bio Camer", "698887755", "Yaoundé"),
        ]
        for pk, n, t, a in rows:
            obj, _ = Fournisseur.objects.update_or_create(
                id=pk, defaults={"nom": n, "tel": t, "adresse": a}
            )
            self._fournisseurs_cache[pk] = obj

    def _import_postes(self):
        rows = [
            (1, "Cuisinier"), (2, "Serveur"), (3, "Technicien"), (4, "Chauffeur"),
            (5, "Agent de Marketing"), (6, "Directeur General"), (7, "Chef Cuisinier"),
            (8, "Chef du Magasin"), (9, "Comptable"), (10, "Responsable des Achats"),
            (11, "Gestionnaire de Stock"), (12, "Agent Téléphonique"), (13, "Agent de Sécurité"),
        ]
        for pk, l in rows:
            obj, _ = Poste.objects.update_or_create(id=pk, defaults={"libelle_poste": l})
            self._postes_cache[pk] = obj

    def _import_affectations(self):
        rows = [
            (1, 6, "2022-06-01", None), (2, 7, "2023-11-15", None), (3, 7, "2024-03-20", None),
            (4, 2, "2024-02-10", None), (5, 5, "2024-07-01", None), (6, 4, "2024-09-06", None),
            (7, 3, "2022-01-06", None), (8, 1, "2022-02-23", None), (9, 1, "2022-04-24", None),
            (10, 1, "2022-02-23", None), (11, 1, "2022-02-26", None), (12, 8, "2022-02-20", None),
            (13, 9, "2022-02-28", None), (14, 11, "2022-02-01", None), (15, 10, "2022-02-01", None),
            (16, 12, "2022-01-01", None), (17, 13, "2023-02-01", None), (18, 4, "2023-02-01", None),
        ]
        for eid, pid, dd, df in rows:
            Affectation.objects.update_or_create(
                employe=self._employes_cache[eid],
                poste=self._postes_cache[pid],
                defaults={"date_debut": dd, "date_fin": df},
            )

    def _import_supervisions(self):
        rows = [
            (8, 2, "2022-02-23", None), (9, 2, "2022-04-24", None),
            (10, 3, "2022-02-23", None), (11, 3, "2022-02-26", None),
            (6, 6, "2022-01-01", None), (14, 12, "2022-02-01", None),
        ]
        for sid, eid, dd, df in rows:
            Supervision.objects.update_or_create(
                superviseur=self._employes_cache[sid],
                employe=self._employes_cache[eid],
                defaults={"date_debut": dd, "date_fin": df},
            )

    def _import_vehicules(self):
        rows = [
            (1, "LT-456-CM", "Hilux", "Toyota"), (2, "CE-982-YA", "Sprinter", "Mercedes"),
            (3, "LT-221-CE", "D-Max", "Isuzu"), (4, "SW-889-LT", "Hiace", "Toyota"),
            (5, "CE-101-YA", "Transit", "Ford"),
        ]
        for pk, imm, mod, mar in rows:
            obj, _ = Vehicule.objects.update_or_create(
                id=pk, defaults={"immatriculation": imm, "modele": mod, "marque": mar}
            )
            self._vehicules_cache[pk] = obj

    def _import_deplacements(self):
        rows = [
            (1, 18, 1, "2025-01-05 08:00", "Marché Central", 12.5),
            (2, 18, 2, "2025-01-07 06:45", "Nsam", 18),
            (3, 6, 3, "2025-01-10 09:30", "Mokolo", 9.2),
            (4, 18, 4, "2025-01-12 07:15", "Ekounou", 14.8),
            (5, 18, 5, "2025-01-15 10:00", "Bastos", 6.4),
            (6, 6, 3, "2025-11-10 19:30", "Mimboman", 9.2),
            (7, 18, 2, "2025-10-12 10:30", "Nkoabang", 6.4),
        ]
        for pk, cid, vid, dt, dest, dist in rows:
            obj, _ = Deplacement.objects.update_or_create(
                id=pk,
                defaults={
                    "chauffeur": self._employes_cache[cid],
                    "vehicule": self._vehicules_cache[vid],
                    "date_depart": timezone.make_aware(datetime.strptime(dt, "%Y-%m-%d %H:%M")),
                    "destination": dest,
                    "distance_totale": Decimal(str(dist)),
                },
            )
            self._deplacements_cache[pk] = obj

    def _import_approvisionnements(self):
        rows = [
            (1, 1, 1, 3, "2025-01-05", 20, 2500), (2, 2, 2, 3, "2025-01-07", 15, 1800),
            (3, 3, 3, 3, "2025-01-10", 25, 600), (4, 4, 4, 3, "2025-01-12", 10, 1200),
            (5, 5, 5, 3, "2025-01-15", 12, 1000),
        ]
        for pk, iid, fid, did, d, q, pu in rows:
            Approvisionnement.objects.update_or_create(
                id=pk,
                defaults={
                    "ingredient": self._ingredients_cache[iid],
                    "fournisseur": self._fournisseurs_cache[fid],
                    "deplacement": self._deplacements_cache[did],
                    "date": date.fromisoformat(d),
                    "quantite": Decimal(q),
                    "prix_unitaire": pu,
                },
            )

    def _import_equipements(self):
        rows = [
            (1, "Four", "Fonctionnel", "2023-05-10"), (2, "Congélateur", "Fonctionnel", "2022-11-20"),
            (3, "Mixeur", "En panne", "2021-09-15"), (4, "Réfrigérateur", "Fonctionnel", "2022-03-08"),
            (5, "Hotte", "Fonctionnel", "2023-01-12"),
        ]
        for pk, n, e, da in rows:
            obj, _ = Equipement.objects.update_or_create(
                id=pk, defaults={"nom": n, "etat": e, "date_achat": da}
            )
            self._equipements_cache[pk] = obj

    def _import_maintenances(self):
        rows = [
            (1, 7, 3, "2025-01-08", "Corrective", "Moteur"),
            (2, 7, 1, "2025-01-10", "Préventive", "Nettoyage"),
            (3, 7, 2, "2025-01-12", "Préventive", "Contrôle"),
            (4, 7, 4, "2025-01-14", "Préventive", "Joints"),
            (5, 7, 5, "2025-01-16", "Préventive", "Filtres"),
        ]
        for pk, tid, eid, d, t, c in rows:
            Maintenance.objects.update_or_create(
                id=pk,
                defaults={
                    "technicien": self._employes_cache[tid],
                    "equipement": self._equipements_cache[eid],
                    "date": date.fromisoformat(d),
                    "type": t,
                    "commentaire": c,
                },
            )

    def _import_actions_marketing(self):
        rows = [
            (1, 5, "Promo Week-end", "Promotion", "2025-01-05", "2025-01-07", 50000),
            (2, 5, "Offre Saint-Valentin", "Promotion", "2025-02-10", "2025-02-14", 70000),
            (3, 5, "Campagne Facebook", "Publicité", "2025-01-01", "2025-01-31", 30000),
            (4, 5, "Happy Hour", "Promotion", "2025-01-15", "2025-01-20", 40000),
            (5, 5, "Menu Étudiant", "Promotion", "2025-01-08", "2025-01-31", 25000),
        ]
        for pk, rid, desc, ta, dd, df, b in rows:
            ActionMarketing.objects.update_or_create(
                id=pk,
                defaults={
                    "responsable": self._employes_cache[rid],
                    "type_action": ta,
                    "description": desc,
                    "date_debut": dd,
                    "date_fin": df,
                    "budget": b,
                },
            )

    def _import_commandes(self):
        rows = [
            (1, 1, "2025-01-10 19:30", "Sur place", 6500, "Orange Money"),
            (2, 2, "2025-11-11 20:00", "À livrer", 8000, "Espèces"),
            (3, 3, "2025-01-12 18:45", "Sur place", 12000, "MTN MoMo"),
            (4, 4, "2025-11-13 19:00", "Sur place", 9000, "Espèces"),
            (5, 5, "2025-01-14 20:15", "À livrer", 9800, "Orange Money"),
            (6, 4, "2025-11-13 19:30", "À emporter", 4500, "Orange Money"),
        ]
        for pk, cid, dt, t, mt, mp in rows:
            obj, _ = Commande.objects.update_or_create(
                id=pk,
                defaults={
                    "client": self._clients_cache[cid],
                    "date": timezone.make_aware(datetime.strptime(dt, "%Y-%m-%d %H:%M")),
                    "type": t,
                    "montant_total": mt,
                    "mode_de_paiement": mp,
                },
            )
            self._commandes_cache[pk] = obj

    def _import_lignes_commandes(self):
        rows = [
            (1, 1, 1, 5000), (1, 4, 1, 1500), (2, 2, 1, 8000),
            (3, 1, 2, 5000), (3, 4, 2, 1500), (4, 3, 2, 4500),
            (5, 5, 2, 4900), (6, 3, 1, 4500),
        ]
        for cid, pid, q, pu in rows:
            LigneCommande.objects.update_or_create(
                commande=self._commandes_cache[cid],
                produit=self._produits_cache[pid],
                defaults={"quantite": Decimal(q), "prix_unitaire": pu},
            )

    def _import_livraisons(self):
        rows = [(1, 5, 4), (2, 2, 5)]
        for pk, cid, did in rows:
            Livraison.objects.update_or_create(
                id=pk,
                defaults={
                    "commande": self._commandes_cache[cid],
                    "deplacement": self._deplacements_cache[did],
                },
            )

    def _import_factures(self):
        rows = [
            (1, "2025-01-10", 6500, "Facture Client"),
            (2, "2025-11-11", 8000, "Facture Client"),
            (3, "2025-01-12", 12000, "Facture Client"),
            (4, "2025-11-13", 9000, "Facture Client"),
            (5, "2025-01-14", 9800, "Facture Client"),
            (6, "2025-11-13", 4500, "Facture Client"),
            (7, "2025-01-05", 50000, "Achat"),
            (8, "2025-01-07", 27000, "Achat"),
            (9, "2025-01-10", 15000, "Achat"),
            (10, "2025-01-12", 12000, "Achat"),
            (11, "2025-01-15", 25000, "Achat"),
            (12, "2025-01-05", 50000, "Marketing"),
            (13, "2025-02-10", 70000, "Marketing"),
            (14, "2025-01-01", 30000, "Marketing"),
            (15, "2025-01-15", 40000, "Marketing"),
            (16, "2025-01-08", 25000, "Marketing"),
            (17, "2025-10-31", 1840000, "Paiement Salaires Octobre"),
            (18, "2025-11-30", 1840000, "Paiement Salaires Novembre"),
            (19, "2025-12-31", 1840000, "Paiement Salaires Décembre"),
            (20, "2023-11-05", 150000, "Loyer du local - Novembre"),
            (21, "2023-11-10", 45000, "Facture Électricité (Eneo)"),
            (22, "2023-11-12", 12000, "Facture Eau (Camwater)"),
        ]
        for pk, d, m, t in rows:
            Facture.objects.update_or_create(
                id=pk, defaults={"date": d, "montant": m, "type": t}
            )
