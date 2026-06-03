import dataclasses
import random
import httpx
from django.conf import settings

from .models import AgentRegistry


@dataclasses.dataclass
class DesignIdentity:
    """Unique visual identity generated for each boutique to differentiate AI outputs."""
    palette_name: str
    colors: dict  # primary, secondary, accent, background, text
    font_pairing: str
    layout_style: str
    vibe: str
    tone: str
    emoji_mood: str

    def system_instruction(self) -> str:
        return (
            f"DESIGN IDENTITY: \"{self.palette_name}\"\n"
            f"Palette: primary={self.colors['primary']}, secondary={self.colors['secondary']}, "
            f"accent={self.colors['accent']}, bg={self.colors['background']}\n"
            f"Fonts: {self.font_pairing}\n"
            f"Layout: {self.layout_style}\n"
            f"Vibe: {self.vibe}\n"
            f"Tone: {self.tone}\n"
            f"Mood: {self.emoji_mood}\n"
            "Every visual element MUST follow this identity strictly."
        )


class DesignIdentityAgent:
    """Generates a unique design identity per boutique so no two generated sites look alike."""

    _PALETTES = [
        {
            "name": "Sahara Dusk",
            "colors": {"primary": "#C25B3A", "secondary": "#2D5016", "accent": "#E8B84B", "background": "#FDF6EC", "text": "#2C1810"},
            "font_pairing": "Playfair Display + Inter",
            "layout_style": "centered hero, asymmetric cards",
            "vibe": "warm earthy elegance",
            "tone": "sophisticated yet welcoming",
            "emoji_mood": "🌅🌴🔥",
        },
        {
            "name": "Savanna Green",
            "colors": {"primary": "#1B4332", "secondary": "#F4A261", "accent": "#E76F51", "background": "#FAF9F6", "text": "#1A1A2E"},
            "font_pairing": "DM Serif Display + Space Grotesk",
            "layout_style": "full-bleed sections, floating cards",
            "vibe": "fresh organic vitality",
            "tone": "warm energetic",
            "emoji_mood": "🌿🌞🥑",
        },
        {
            "name": "Urban Spice",
            "colors": {"primary": "#6B2737", "secondary": "#D4A373", "accent": "#E9C46A", "background": "#1A1A1A", "text": "#F5F5F5"},
            "font_pairing": "Clash Display + Satoshi",
            "layout_style": "dark mode, grid-heavy, glassmorphism",
            "vibe": "modern street food edge",
            "tone": "bold youthful",
            "emoji_mood": "🌆🔥🍜",
        },
        {
            "name": "Coastal Breeze",
            "colors": {"primary": "#0077B6", "secondary": "#90E0EF", "accent": "#F9C74F", "background": "#F0F8FF", "text": "#023047"},
            "font_pairing": "Manrope + Cormorant Garamond",
            "layout_style": "wide horizontal scroll, layered",
            "vibe": "fresh airy coastal",
            "tone": "light friendly",
            "emoji_mood": "🌊🦐🍋",
        },
        {
            "name": "Golden Harvest",
            "colors": {"primary": "#8B4513", "secondary": "#DAA520", "accent": "#556B2F", "background": "#FFFAF0", "text": "#3E2723"},
            "font_pairing": "Old Standard TT + Work Sans",
            "layout_style": "classic centered, ornate borders",
            "vibe": "rustic homely abundance",
            "tone": "warm generous",
            "emoji_mood": "🌾🍞🥘",
        },
        {
            "name": "Electric Sunset",
            "colors": {"primary": "#9B1B30", "secondary": "#FF6B35", "accent": "#FFD166", "background": "#0D0D0D", "text": "#FFE66D"},
            "font_pairing": "Neue Machina + JetBrains Mono",
            "layout_style": "brutalist, oversized typography, neon accents",
            "vibe": "nightlife vibrant",
            "tone": "loud confident",
            "emoji_mood": "🌇🎸🥩",
        },
        {
            "name": "Mint Forest",
            "colors": {"primary": "#2D6A4F", "secondary": "#95D5B2", "accent": "#FFB703", "background": "#F1FAEE", "text": "#1B4332"},
            "font_pairing": "Libre Baskerville + Jost",
            "layout_style": "nature-inspired, organic shapes, soft shadows",
            "vibe": "calm natural wellness",
            "tone": "gentle trustworthy",
            "emoji_mood": "🌱🥗🍵",
        },
        {
            "name": "Terracotta Sun",
            "colors": {"primary": "#A44C3B", "secondary": "#E0A96D", "accent": "#2B9348", "background": "#FFF8F0", "text": "#2D1B14"},
            "font_pairing": "Playfair Display + DM Sans",
            "layout_style": "single-column, scrollable story",
            "vibe": "mediterranean warmth",
            "tone": "passionate inviting",
            "emoji_mood": "🏺🍝☀️",
        },
    ]

    _VIBES = ["luxe moderne", "street art", "minimal chic", "boho naturel", "dark élégant", "fun pop"]

    def generate(self, boutique) -> DesignIdentity:
        seed = hash(f"{boutique.name}{boutique.business_type}{boutique.neighborhood}{boutique.id}")
        random.seed(seed % (2**31))
        pal = random.choice(self._PALETTES)
        random.seed()
        return DesignIdentity(
            palette_name=pal["name"],
            colors=pal["colors"],
            font_pairing=pal["font_pairing"],
            layout_style=pal["layout_style"],
            vibe=pal["vibe"],
            tone=pal["tone"],
            emoji_mood=pal["emoji_mood"],
        )


class AfroBoutiqueOrchestrator:
    def __init__(self):
        self.api_url = getattr(settings, "EXTERNAL_AGENT_API_URL", "https://api.openai.com/v1/chat/completions")
        self.api_key = getattr(settings, "EXTERNAL_AGENT_API_KEY", "")
        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        self.design_agent = DesignIdentityAgent()

    def orchestrate_new_stack(self, boutique):
        # Step 0: Generate a unique design identity for this boutique
        identity = self.design_agent.generate(boutique)

        # Store design identity on the boutique for frontend use
        # (boutique.design_identity = dataclasses.asdict(identity) — requires model field)
        required_agents = []

        if boutique.business_type == "RESTAURANT":
            if boutique.operation_mode == "SOLO":
                required_agents = [AgentRegistry.AgentRoles.CONSUMER_UI, AgentRegistry.AgentRoles.SOLO_UI]
            else:
                required_agents = [
                    AgentRegistry.AgentRoles.CONSUMER_UI,
                    AgentRegistry.AgentRoles.DIRECTOR_UI,
                    AgentRegistry.AgentRoles.CHEF_KDS,
                    AgentRegistry.AgentRoles.WAITER_MAP,
                ]
        elif boutique.business_type == "PASTRY":
            if boutique.operation_mode == "SOLO":
                required_agents = [AgentRegistry.AgentRoles.CONSUMER_UI, AgentRegistry.AgentRoles.SOLO_UI]
            else:
                required_agents = [
                    AgentRegistry.AgentRoles.CONSUMER_UI,
                    AgentRegistry.AgentRoles.DIRECTOR_UI,
                    AgentRegistry.AgentRoles.CHEF_KDS,
                ]

        required_agents.append(AgentRegistry.AgentRoles.LIVREUR_FLEET)
        required_agents.append(AgentRegistry.AgentRoles.STOCK_WAREHOUSE)

        for role in required_agents:
            prompt_context = self._fetch_ai_prompt_blueprint_from_api(
                role, boutique.name, boutique.business_type
            )
            agent = AgentRegistry.objects.create(
                boutique=boutique,
                agent_role=role,
                custom_system_instruction=prompt_context,
            )
            self._generate_agent_output(agent, boutique, identity)

    _OUTPUT_INSTRUCTIONS = {
        AgentRegistry.AgentRoles.CONSUMER_UI: (
            "Génère le code HTML complet (avec Tailwind CSS + Tailwind CDN) du site vitrine public du restaurant. "
            "Le site DOIT ÊTRE INTERACTIF avec un vrai système de commande en JavaScript. "
            "IMPORTANT : utilise de vraies images Unsplash dans les balises <img>. "
            "INCLUS DANS LE HTML :\n"
            "1. Hero section avec grande image de fond et nom du restaurant en superposition\n"
            "2. Section 'Notre Menu' avec des cartes élégantes contenant images, noms des plats, "
            "descriptions et prix, et pour chaque plat un bouton 'Ajouter au panier' (🛒)\n"
            "3. Un panier flottant (slide-in latéral ou modal) qui s'ouvre quand on clique sur un bouton 'Panier (N)'\n"
            "4. Dans le panier : liste des articles sélectionnés, quantité, prix total, et bouton 'Commander'\n"
            "5. Formulaire de commande qui apparaît au clic sur 'Commander' : nom, prénom, téléphone\n"
            "6. JavaScript inclus dans le HTML qui :\n"
            "   - Gère l'ajout/retrait du panier\n"
            "   - Au submit du formulaire, fait un fetch POST vers /api/clients/ puis /api/commandes/ "
            "et /api/lignes-commande/ (l'URL de base est window.location.origin + '/api')\n"
            "   - Le payload pour /api/clients/ : {nom, prenom, tel, boutique: ID_DU_RESTAURANT}\n"
            "   - Le payload pour /api/commandes/ : {client: CLIENT_ID, type: 'sur_place', "
            "montant_total: MONTANT, mode_de_paiement: 'especes', boutique: ID_DU_RESTAURANT}\n"
            "   - Affiche un message de confirmation après la commande\n"
            "7. Galerie photos, section avis clients, section contact et footer\n"
            "Palette chaude africaine (terracotta, ocre, vert émeraude, or). Design responsive."
        ),
        AgentRegistry.AgentRoles.DIRECTOR_UI: (
            "Génère le code HTML complet (avec Tailwind CSS + Tailwind CDN) du tableau de bord administrateur. "
            "IMPORTANT : utilise des icônes (émojis ou SVG inline) et des couleurs modernes. "
            "Inclus : barre latérale de navigation, en-tête avec recherche et notifications, "
            "cartes statistiques (chiffre d'affaires, commandes, employés, tables) avec icônes et couleurs distinctes, "
            "graphique d'évolution des ventes (barres CSS), "
            "tableau des dernières commandes avec statuts colorés (payé/attente/annulé), "
            "et section de gestion du menu rapide. "
            "Design sombre ou clair au choix, professionnel, avec ombres et espacements parfaits."
        ),
        AgentRegistry.AgentRoles.CHEF_KDS: (
            "Génère le code HTML complet (avec Tailwind CSS + Tailwind CDN) du tableau de bord cuisine (KDS). "
            "IMPORTANT : utilise un design sombre (dark mode cuisine) avec couleurs vives pour les alertes. "
            "Inclus : en-tête avec le nom du restaurant et horloge en temps réel, "
            "file d'attente des commandes entrantes avec minuteur visuel (barre de progression CSS), "
            "chaque commande affichée comme une carte avec numéro de table, plats commandés, "
            "temps écoulé, et boutons de statut (En attente → En préparation → Prêt → Servi) "
            "avec un code couleur (rouge/jaune/vert/bleu). "
            "Alertes visuelles clignotantes pour les commandes en retard. "
            "Design professionnel optimisé pour un écran tactile en cuisine."
        ),
        AgentRegistry.AgentRoles.WAITER_MAP: (
            "Génère le code HTML complet (avec Tailwind CSS + Tailwind CDN) de l'interface serveur. "
            "IMPORTANT : design clair et épuré, idéal sur tablette. "
            "Inclus : en-tête avec logo du restaurant et nom du serveur, "
            "grille de toutes les tables sous forme de cartes (occupée avec nombre de clients, libre, en attente de commande) "
            "avec code couleur (vert/rouge/jaune), "
            "au clic sur une table : modal ou panneau latéral avec détails (clients, commandes en cours, montant), "
            "bouton 'Prendre commande' qui ouvre un formulaire de sélection des plats, "
            "et section 'Envoyer en cuisine' avec confirmation. "
            "Utilise des icônes émoji pour représenter les statuts. Design responsive tablette d'abord."
        ),
        AgentRegistry.AgentRoles.SOLO_UI: (
            "Génère le code HTML complet (avec Tailwind CSS + Tailwind CDN) d'un tableau de bord unifié split-screen pour indépendant. "
            "IMPORTANT : design moderne avec dégradés subtils et icônes. "
            "Inclus : en-tête avec le nom du restaurant et la date, "
            "panneau cuisine à gauche (50%) : file des commandes entrantes, minuteur, boutons de statut, "
            "panneau caisse/service à droite (50%) : encaissement du jour, total, dernières transactions, "
            "et en bas : un mini récapitulatif (commandes en cours, terminées, chiffre d'affaires). "
            "Les deux panneaux doivent avoir des couleurs de fond légèrement différentes pour se distinguer. "
            "Utilise des emojis comme icônes (👨‍🍳, 💰, 📋). Design responsive."
        ),
        AgentRegistry.AgentRoles.LIVREUR_FLEET: (
            "Génère le code HTML complet (avec Tailwind CSS + Tailwind CDN) du panneau de dispatch livraison. "
            "IMPORTANT : utilise un design sportif et moderne avec couleurs vives (bleu/vert/ambre). "
            "Inclus : en-tête avec nombre de livreurs actifs/total, "
            "grille des livreurs avec photo/avatar (utilisation d'images Unsplash), nom, statut (disponible/en course/en pause) "
            "avec pastille colorée, type de véhicule (moto, vélo, voiture), "
            "file d'attente des courses avec adresses et montant, "
            "et section d'assignation par glisser-déposer simulée (boutons 'Assigner'). "
            "Design responsive avec cartes arrondies et ombres."
        ),
        AgentRegistry.AgentRoles.STOCK_WAREHOUSE: (
            "Génère le code HTML complet (avec Tailwind CSS + Tailwind CDN) du tableau de bord entrepôt. "
            "IMPORTANT : design sobre et professionnel, comme un vrai logiciel de gestion. "
            "Inclus : en-tête avec navigation par onglets (Inventaire / Alertes / Fournisseurs / Mouvements), "
            "tableau de l'inventaire avec nom du produit, catégorie, quantité actuelle, seuil minimum, "
            "et statut (OK / Alerte / Rupture) avec barre de progression visuelle, "
            "section alertes de réapprovisionnement avec bouton 'Commander', "
            "et un graphique simple (barres CSS) des entrées/sorties du mois. "
            "Design épuré, polices lisibles, couleurs sobres (ardoise, émeraude)."
        ),
    }

    def _generate_agent_output(self, agent, boutique, identity: DesignIdentity | None = None):
        output_instruction = self._OUTPUT_INSTRUCTIONS.get(
            agent.agent_role,
            "Génère le code HTML complet (avec Tailwind CSS) pour ce tableau de bord.",
        )

        design_block = identity.system_instruction() if identity else ""

        payload = {
            "model": "gpt-4o",
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "Tu es un développeur front-end expert en Tailwind CSS, spécialisé dans la création de "
                        "sites vitrines et tableaux de bord professionnels de type Lovable / v0. "
                        f"{design_block}\n"
                        "Génère uniquement du HTML complet et fonctionnel, avec Tailwind CDN "
                        "(<script src='https://cdn.tailwindcss.com'></script>). "
                        "UTILISE OBLIGATOIREMENT de vraies images Unsplash dans les <img> — "
                        "par exemple : https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800 "
                        "(cuisine), https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800 (plat), "
                        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800 (restaurant), etc. "
                        f"Le design DOIT respecter strictement l'identité '{identity.palette_name if identity else 'par défaut'}' ci-dessus. "
                        f"Palette de couleurs : utilise EXACTEMENT les couleurs fournies. "
                        f"Vibe : {identity.vibe if identity else 'moderne'}. "
                        f"Tone : {identity.tone if identity else 'professionnel'}. "
                        "Ajoute des ombres (shadow-lg, shadow-xl), des coins arrondis (rounded-2xl), "
                        "des dégradés subtils (bg-gradient-to-r) et des icônes (émojis ou SVG inline). "
                        "Sois créatif et produis un résultat professionnel et élégant."
                    ),
                },
                {
                    "role": "user",
                    "content": (
                        f"{output_instruction}\n\n"
                        f"Restaurant : {boutique.name}\n"
                        f"Type : {boutique.get_business_type_display()}\n"
                        f"Quartier : {boutique.neighborhood}\n"
                        f"Téléphone : {boutique.phone}\n"
                        f"Instruction système : {agent.custom_system_instruction}\n"
                        f"Design Identity: {identity.palette_name if identity else 'N/A'} - {identity.vibe if identity else ''}"
                    ),
                },
            ],
            "temperature": 0.7,
        }

        try:
            with httpx.Client(timeout=30.0) as client:
                response = client.post(self.api_url, json=payload, headers=self.headers)
                if response.status_code == 200:
                    html = response.json()["choices"][0]["message"]["content"]
                    html = html.replace("```html", "").replace("```", "").strip()
                    agent.generated_output = html
                    agent.save(update_fields=["generated_output"])
        except Exception:
            agent.generated_output = self._fallback_html(agent, boutique)
            agent.save(update_fields=["generated_output"])

    @staticmethod
    def _consumer_ui_html(agent, boutique):
        _HTML = """<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>%s · Site vitrine</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-amber-50 text-stone-900"><div class="relative h-[70vh] bg-gradient-to-br from-emerald-900 via-stone-800 to-amber-900 flex items-center justify-center"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200" alt="" class="absolute inset-0 w-full h-full object-cover opacity-30"><div class="relative text-center text-white px-6"><h1 class="font-serif text-5xl sm:text-7xl drop-shadow-lg">%s</h1><p class="mt-3 text-xl text-amber-200">%s</p><p class="mt-1 text-sm opacity-70">📍 %s · 📞 %s</p><a href="#menu" class="inline-block mt-6 px-8 py-3 bg-amber-500 text-stone-900 font-semibold rounded-full hover:bg-amber-400 transition">📖 Voir le menu</a><a href="#order" class="inline-block mt-6 ml-3 px-8 py-3 bg-white/20 backdrop-blur text-white font-semibold rounded-full hover:bg-white/30 transition">🛒 Commander</a></div></div><main class="max-w-5xl mx-auto p-6"><section id="menu" class="mb-12"><h2 class="font-serif text-3xl text-emerald-800 mb-6 border-b border-amber-200 pb-2">🍽️ Notre Menu</h2><div class="grid md:grid-cols-3 gap-6" id="menu-grid"><div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"><img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600" alt="Plat" class="w-full h-48 object-cover"><div class="p-4"><h3 class="font-bold text-xl">Poulet DG</h3><p class="text-stone-500 text-sm mt-1">Poulet braisé, plantain mûr, légumes frais.</p><div class="flex items-center justify-between mt-3"><span class="text-emerald-700 font-semibold text-lg">4 500 FCFA</span><button onclick="addToCart('Poulet DG',4500,this)" class="bg-amber-500 hover:bg-amber-400 text-stone-900 px-4 py-1.5 rounded-full text-sm font-medium transition">🛒 Ajouter</button></div></div></div><div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600" alt="Salade" class="w-full h-48 object-cover"><div class="p-4"><h3 class="font-bold text-xl">Ndolé</h3><p class="text-stone-500 text-sm mt-1">Feuilles de ndolé, crevettes, arachides.</p><div class="flex items-center justify-between mt-3"><span class="text-emerald-700 font-semibold text-lg">3 500 FCFA</span><button onclick="addToCart('Ndolé',3500,this)" class="bg-amber-500 hover:bg-amber-400 text-stone-900 px-4 py-1.5 rounded-full text-sm font-medium transition">🛒 Ajouter</button></div></div></div><div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"><img src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600" alt="Boisson" class="w-full h-48 object-cover"><div class="p-4"><h3 class="font-bold text-xl">Jus de Bissap</h3><p class="text-stone-500 text-sm mt-1">Hibiscus frais, menthe, gingembre.</p><div class="flex items-center justify-between mt-3"><span class="text-emerald-700 font-semibold text-lg">1 000 FCFA</span><button onclick="addToCart('Jus de Bissap',1000,this)" class="bg-amber-500 hover:bg-amber-400 text-stone-900 px-4 py-1.5 rounded-full text-sm font-medium transition">🛒 Ajouter</button></div></div></div><div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"><img src="https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600" alt="Dessert" class="w-full h-48 object-cover"><div class="p-4"><h3 class="font-bold text-xl">Beignets</h3><p class="text-stone-500 text-sm mt-1">Beignets moelleux, sauce chocolat.</p><div class="flex items-center justify-between mt-3"><span class="text-emerald-700 font-semibold text-lg">1 500 FCFA</span><button onclick="addToCart('Beignets',1500,this)" class="bg-amber-500 hover:bg-amber-400 text-stone-900 px-4 py-1.5 rounded-full text-sm font-medium transition">🛒 Ajouter</button></div></div></div><div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"><img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600" alt="Plat" class="w-full h-48 object-cover"><div class="p-4"><h3 class="font-bold text-xl">Poisson Braisé</h3><p class="text-stone-500 text-sm mt-1">Poisson frais grillé, légumes vapeur.</p><div class="flex items-center justify-between mt-3"><span class="text-emerald-700 font-semibold text-lg">5 000 FCFA</span><button onclick="addToCart('Poisson Braisé',5000,this)" class="bg-amber-500 hover:bg-amber-400 text-stone-900 px-4 py-1.5 rounded-full text-sm font-medium transition">🛒 Ajouter</button></div></div></div><div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"><img src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600" alt="Plat" class="w-full h-48 object-cover"><div class="p-4"><h3 class="font-bold text-xl">Riz Sauté</h3><p class="text-stone-500 text-sm mt-1">Riz parfumé, légumes croquants, crevettes.</p><div class="flex items-center justify-between mt-3"><span class="text-emerald-700 font-semibold text-lg">2 500 FCFA</span><button onclick="addToCart('Riz Sauté',2500,this)" class="bg-amber-500 hover:bg-amber-400 text-stone-900 px-4 py-1.5 rounded-full text-sm font-medium transition">🛒 Ajouter</button></div></div></div></div></section><section class="mb-12"><h2 class="font-serif text-3xl text-emerald-800 mb-6 border-b border-amber-200 pb-2">📸 Galerie</h2><div class="grid grid-cols-2 md:grid-cols-4 gap-3"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400" alt="" class="rounded-xl w-full h-40 object-cover hover:scale-105 transition"><img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" alt="" class="rounded-xl w-full h-40 object-cover hover:scale-105 transition"><img src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400" alt="" class="rounded-xl w-full h-40 object-cover hover:scale-105 transition"><img src="https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=400" alt="" class="rounded-xl w-full h-40 object-cover hover:scale-105 transition"></div></section><section class="mb-12 bg-gradient-to-r from-emerald-800 to-stone-800 text-white rounded-3xl p-8 text-center"><h2 class="font-serif text-3xl mb-4">📞 Contactez-nous</h2><p class="text-lg">%s</p><p class="text-lg">%s</p><p class="mt-4 text-amber-200 text-sm">Ouvert du lundi au samedi · 8h – 22h</p></section></main><footer class="bg-stone-900 text-white text-center p-6 text-sm">© %s · Propulsé par <span class="text-amber-400">AfroBoutique</span></footer><!-- Icône panier flottant --><button id="cart-fab" onclick="toggleCart()" class="fixed bottom-6 right-6 bg-amber-500 hover:bg-amber-400 text-stone-900 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl z-40 transition">🛒<span id="cart-count" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold hidden">0</span></button><!-- Panier latéral --><div id="cart-sidebar" class="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform translate-x-full transition-transform duration-300 flex flex-col"><div class="flex items-center justify-between p-4 border-b"><h2 class="font-bold text-xl">🛒 Votre panier</h2><button onclick="toggleCart()" class="text-stone-400 hover:text-stone-600 text-2xl">✕</button></div><div id="cart-items" class="flex-1 overflow-y-auto p-4 space-y-3"></div><div class="border-t p-4 space-y-3"><div class="flex justify-between text-lg font-bold"><span>Total</span><span id="cart-total">0 FCFA</span></div><button onclick="showCheckout()" class="w-full bg-emerald-700 hover:bg-emerald-600 text-white py-3 rounded-full font-semibold text-sm transition">Commander</button></div></div><!-- Modal de commande --><div id="checkout-modal" class="fixed inset-0 bg-black/50 z-[60] hidden items-center justify-center p-4"><div class="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl"><h2 class="font-bold text-xl mb-4">📋 Finaliser la commande</h2><div id="checkout-summary" class="bg-stone-50 rounded-xl p-3 mb-4 text-sm"></div><input id="checkout-nom" placeholder="Nom" class="w-full rounded-xl border border-stone-200 px-4 py-2.5 mb-3 text-sm"><input id="checkout-prenom" placeholder="Prénom" class="w-full rounded-xl border border-stone-200 px-4 py-2.5 mb-3 text-sm"><input id="checkout-tel" placeholder="Téléphone" class="w-full rounded-xl border border-stone-200 px-4 py-2.5 mb-3 text-sm"><select id="checkout-paiement" class="w-full rounded-xl border border-stone-200 px-4 py-2.5 mb-4 text-sm"><option value="especes">💵 Espèces</option><option value="mobile">📱 Mobile Money</option><option value="carte">💳 Carte bancaire</option></select><button onclick="submitOrder()" class="w-full bg-emerald-700 hover:bg-emerald-600 text-white py-3 rounded-full font-semibold text-sm transition">✅ Confirmer la commande</button><button onclick="closeCheckout()" class="w-full text-stone-500 py-2 text-sm mt-2">Annuler</button></div></div><!-- Message de confirmation --><div id="confirmation" class="fixed inset-0 bg-black/50 z-[70] hidden items-center justify-center p-4"><div class="bg-white rounded-3xl p-8 text-center max-w-sm shadow-2xl"><div class="text-5xl mb-4">✅</div><h2 class="font-bold text-2xl text-emerald-700 mb-2">Commande confirmée !</h2><p class="text-stone-500">Votre commande a été envoyée au restaurant. Vous serez notifié quand elle sera prête.</p><button onclick="closeConfirmation()" class="mt-6 bg-emerald-700 hover:bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold transition">Fermer</button></div></div><script>%s</script></body></html>"""
        _JS = """const API='http://localhost:8000/api';const BOUTIQUE_ID=%s;let cart=[];function addToCart(name,price,btn){const existing=cart.find(i=>i.name===name);if(existing){existing.qty++}else{cart.push({name,price,qty:1})}updateCart();btn.textContent='✅ Ajouté';setTimeout(()=>btn.textContent='🛒 Ajouter',1500)}function removeFromCart(name){cart=cart.filter(i=>i.name!==name);updateCart()}function updateQty(name,delta){const item=cart.find(i=>i.name===name);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.name!==name);updateCart()}function updateCart(){const count=cart.reduce((s,i)=>s+i.qty,0);document.getElementById('cart-count').textContent=count;document.getElementById('cart-count').classList.toggle('hidden',count===0);const container=document.getElementById('cart-items');if(cart.length===0){container.innerHTML='<p class="text-stone-400 text-center py-8">Votre panier est vide</p>';document.getElementById('cart-total').textContent='0 FCFA';return}container.innerHTML=cart.map(i=>`<div class="flex items-center justify-between bg-stone-50 rounded-xl p-3"><div><p class="font-medium">${i.name}</p><p class="text-sm text-stone-500">${i.price.toLocaleString('fr-FR')} FCFA</p></div><div class="flex items-center gap-2"><button onclick="updateQty('${i.name}',-1)" class="w-7 h-7 rounded-full bg-stone-200 hover:bg-stone-300 text-sm">−</button><span class="w-6 text-center font-bold">${i.qty}</span><button onclick="updateQty('${i.name}',1)" class="w-7 h-7 rounded-full bg-stone-200 hover:bg-stone-300 text-sm">+</button><button onclick="removeFromCart('${i.name}')" class="text-red-500 hover:text-red-700 ml-2">✕</button></div></div>`).join('');const total=cart.reduce((s,i)=>s+i.price*i.qty,0);document.getElementById('cart-total').textContent=total.toLocaleString('fr-FR')+' FCFA'}function toggleCart(){const el=document.getElementById('cart-sidebar');el.classList.toggle('translate-x-full')}function showCheckout(){if(cart.length===0)return;const total=cart.reduce((s,i)=>s+i.price*i.qty,0);let html='<div class="font-medium mb-2">Récapitulatif :</div>';cart.forEach(i=>{html+=`<div class="flex justify-between text-sm"><span>${i.name} x${i.qty}</span><span>${(i.price*i.qty).toLocaleString('fr-FR')} FCFA</span></div>`});html+=`<div class="flex justify-between font-bold mt-2 pt-2 border-t">Total : ${total.toLocaleString('fr-FR')} FCFA</div>`;document.getElementById('checkout-summary').innerHTML=html;document.getElementById('cart-sidebar').classList.add('translate-x-full');document.getElementById('checkout-modal').classList.remove('hidden');document.getElementById('checkout-modal').classList.add('flex')}function closeCheckout(){document.getElementById('checkout-modal').classList.add('hidden');document.getElementById('checkout-modal').classList.remove('flex')}async function submitOrder(){const nom=document.getElementById('checkout-nom').value;const prenom=document.getElementById('checkout-prenom').value;const tel=document.getElementById('checkout-tel').value;const paiement=document.getElementById('checkout-paiement').value;if(!nom||!prenom||!tel){alert('Veuillez remplir tous les champs');return}const btn=document.querySelector('#checkout-modal button');btn.textContent='⏳ Envoi en cours...';btn.disabled=true;try{const clientRes=await fetch(API+'/clients/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nom,prenom,tel,boutique:BOUTIQUE_ID})});if(!clientRes.ok)throw new Error('Erreur client');const client=await clientRes.json();const total=cart.reduce((s,i)=>s+i.price*i.qty,0);const cmdRes=await fetch(API+'/commandes/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({client:client.id,type:'sur_place',montant_total:total,mode_de_paiement:paiement,boutique:BOUTIQUE_ID})});if(!cmdRes.ok)throw new Error('Erreur commande');const cmd=await cmdRes.json();for(const item of cart){await fetch(API+'/lignes-commande/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({commande:cmd.id,produit:1,quantite:item.qty,prix_unitaire:item.price})})}closeCheckout();document.getElementById('confirmation').classList.remove('hidden');document.getElementById('confirmation').classList.add('flex');cart=[];updateCart()}catch(e){alert('Erreur : '+e.message)}finally{btn.textContent='✅ Confirmer la commande';btn.disabled=false}}"""
        return _HTML % (boutique.name, boutique.name, boutique.get_business_type_display(), boutique.neighborhood, boutique.phone, boutique.neighborhood, boutique.phone, boutique.name, _JS % boutique.id)

    def _fallback_html(self, agent, boutique):
        tpl = _FALLBACK_TEMPLATES.get(agent.agent_role)
        if tpl:
            return tpl(agent, boutique)
        return f"<!-- {agent.get_agent_role_display()} — génération désactivée -->"

    def _fetch_ai_prompt_blueprint_from_api(self, role, boutique_name, business_type):
        payload = {
            "model": "gpt-4o",
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "You are a Meta-Agent Generator. Write a brief, highly targeted operational prompt "
                        "defining the duties, data inputs, and system boundaries for an AI specialized in this specific role."
                    ),
                },
                {
                    "role": "user",
                    "content": (
                        f"Generate a system blueprint prompt for a {role} running "
                        f"inside a {business_type} named {boutique_name}."
                    ),
                },
            ],
            "temperature": 0.3,
        }

        try:
            with httpx.Client(timeout=15.0) as client:
                response = client.post(self.api_url, json=payload, headers=self.headers)
                if response.status_code == 200:
                    return response.json()["choices"][0]["message"]["content"]
        except Exception:
            pass
        return f"Fallback core instructions for active execution role: {role}"


_FALLBACK_TEMPLATES = {
    AgentRegistry.AgentRoles.CONSUMER_UI: AfroBoutiqueOrchestrator._consumer_ui_html,
    AgentRegistry.AgentRoles.DIRECTOR_UI: lambda a, b: f"""<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>{b.name} · Admin</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-gray-50"><nav class="bg-gradient-to-r from-emerald-800 to-stone-800 text-white p-4 flex justify-between items-center"><h1 class="font-bold text-xl">📊 {b.name} · Admin</h1><div class="flex gap-2 text-sm"><span class="px-3 py-1 bg-white/20 rounded-full">{b.get_business_type_display()}</span><span class="px-3 py-1 bg-amber-500/30 rounded-full">👤 Admin</span></div></nav><main class="max-w-6xl mx-auto p-6"><div class="grid md:grid-cols-4 gap-4 mb-8"><div class="bg-white rounded-2xl p-5 shadow-lg border-l-4 border-emerald-500"><p class="text-sm text-stone-500">💰 Revenus du jour</p><p class="text-3xl font-bold text-emerald-700 mt-1">45 500 FCFA</p></div><div class="bg-white rounded-2xl p-5 shadow-lg border-l-4 border-amber-500"><p class="text-sm text-stone-500">📋 Commandes</p><p class="text-3xl font-bold text-amber-600 mt-1">12</p></div><div class="bg-white rounded-2xl p-5 shadow-lg border-l-4 border-blue-500"><p class="text-sm text-stone-500">👥 Employés</p><p class="text-3xl font-bold text-blue-600 mt-1">5</p></div><div class="bg-white rounded-2xl p-5 shadow-lg border-l-4 border-purple-500"><p class="text-sm text-stone-500">🪑 Tables</p><p class="text-3xl font-bold text-purple-600 mt-1">8</p></div></div><div class="grid md:grid-cols-2 gap-6"><div class="bg-white rounded-2xl p-6 shadow-lg"><h2 class="font-bold text-lg text-stone-800 mb-4">📈 Évolution des ventes</h2><div class="flex items-end gap-3 h-32"><div class="flex-1 bg-emerald-200 rounded-t-lg" style="height:60%"></div><div class="flex-1 bg-emerald-300 rounded-t-lg" style="height:75%"></div><div class="flex-1 bg-emerald-400 rounded-t-lg" style="height:45%"></div><div class="flex-1 bg-amber-300 rounded-t-lg" style="height:90%"></div><div class="flex-1 bg-amber-400 rounded-t-lg" style="height:55%"></div><div class="flex-1 bg-emerald-500 rounded-t-lg" style="height:80%"></div></div><div class="flex justify-between text-xs text-stone-400 mt-2"><span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span></div></div><div class="bg-white rounded-2xl p-6 shadow-lg"><h2 class="font-bold text-lg text-stone-800 mb-4">📋 Dernières commandes</h2><div class="space-y-3"><div class="flex justify-between items-center p-3 bg-stone-50 rounded-xl"><div><p class="font-medium">#1024 · Table 3</p><p class="text-sm text-stone-400">4 500 FCFA</p></div><span class="bg-amber-100 text-amber-700 text-xs px-3 py-1 rounded-full">En cours</span></div><div class="flex justify-between items-center p-3 bg-stone-50 rounded-xl"><div><p class="font-medium">#1023 · Table 1</p><p class="text-sm text-stone-400">3 200 FCFA</p></div><span class="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">✅ Servie</span></div><div class="flex justify-between items-center p-3 bg-stone-50 rounded-xl"><div><p class="font-medium">#1022 · Table 5</p><p class="text-sm text-stone-400">6 800 FCFA</p></div><span class="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">Annulée</span></div></div></div></div></main></body></html>""",
    AgentRegistry.AgentRoles.CHEF_KDS: lambda a, b: f"""<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>{b.name} · Cuisine</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-stone-900 text-white"><header class="bg-gradient-to-r from-amber-700 to-red-800 p-4 flex justify-between items-center"><h1 class="font-bold text-xl">👨‍🍳 Cuisine · {b.name}</h1><span class="text-amber-200 text-sm" id="clock"></span></header><main class="max-w-5xl mx-auto p-4"><div class="grid md:grid-cols-2 gap-4"><div class="bg-stone-800 rounded-2xl p-5 border-l-4 border-amber-500"><div class="flex justify-between items-start"><div><span class="font-bold text-lg">Table 3</span><span class="ml-3 text-sm text-stone-400">👤 4 pers.</span></div><span class="text-amber-400 text-sm bg-amber-900/50 px-3 py-1 rounded-full">⏱ 15 min</span></div><p class="mt-2 text-stone-300">1x Poulet DG · 2x Riz sauté · 3x Beignets</p><div class="mt-3 flex gap-2"><button class="bg-amber-600 hover:bg-amber-500 px-4 py-1.5 rounded-full text-sm">En préparation</button><button class="bg-stone-700 px-4 py-1.5 rounded-full text-sm opacity-50">Prêt</button></div><div class="mt-3 w-full bg-stone-700 rounded-full h-2"><div class="bg-amber-500 h-2 rounded-full" style="width:45%"></div></div></div><div class="bg-stone-800 rounded-2xl p-5 border-l-4 border-red-500"><div class="flex justify-between items-start"><div><span class="font-bold text-lg">Table 1</span><span class="ml-3 text-sm text-stone-400">👤 2 pers.</span></div><span class="text-red-400 text-sm bg-red-900/50 px-3 py-1 rounded-full animate-pulse">🔥 25 min</span></div><p class="mt-2 text-stone-300">2x Ndolé · 1x Jus de bissap</p><div class="mt-3 flex gap-2"><button class="bg-stone-700 px-4 py-1.5 rounded-full text-sm opacity-50">En préparation</button><button class="bg-emerald-600 hover:bg-emerald-500 px-4 py-1.5 rounded-full text-sm">✅ Prêt</button></div><div class="mt-3 w-full bg-stone-700 rounded-full h-2"><div class="bg-green-500 h-2 rounded-full" style="width:100%"></div></div></div><div class="bg-stone-800 rounded-2xl p-5 border-l-4 border-gray-500"><div class="flex justify-between items-start"><div><span class="font-bold text-lg">Table 5</span><span class="ml-3 text-sm text-stone-400">👤 6 pers.</span></div><span class="text-stone-400 text-sm bg-stone-700 px-3 py-1 rounded-full">⏱ Nouvelle</span></div><p class="mt-2 text-stone-300">3x Poisson braisé · 2x Frites · 6x Beignets ananas</p><div class="mt-3 flex gap-2"><button class="bg-amber-600 hover:bg-amber-500 px-4 py-1.5 rounded-full text-sm">En préparation</button><button class="bg-stone-700 px-4 py-1.5 rounded-full text-sm opacity-50">Prêt</button></div></div></div></main><script>function updateClock(){{const n=new Date();document.getElementById('clock').textContent=n.toLocaleTimeString('fr-FR')}}setInterval(updateClock,1000);updateClock()</script></body></html>""",
    AgentRegistry.AgentRoles.WAITER_MAP: lambda a, b: f"""<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>{b.name} · Service</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-gray-50"><header class="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-4 flex justify-between items-center"><h1 class="font-bold text-xl">🛎️ Service · {b.name}</h1><span class="text-sm bg-white/20 px-3 py-1 rounded-full">👤 Serveur: Patrick</span></header><main class="max-w-5xl mx-auto p-4"><div class="grid grid-cols-2 md:grid-cols-4 gap-4"><div class="bg-white rounded-2xl p-5 shadow-lg text-center border-2 border-green-500 hover:shadow-xl transition cursor-pointer"><span class="text-3xl font-bold text-green-600">T1</span><p class="text-sm text-stone-500 mt-1">👤 2 clients</p><span class="inline-block mt-2 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">🟢 Occupée</span></div><div class="bg-white rounded-2xl p-5 shadow-lg text-center border-2 border-gray-200 hover:shadow-xl transition cursor-pointer"><span class="text-3xl font-bold text-stone-400">T2</span><p class="text-sm text-stone-500 mt-1">🆓 Libre</p><span class="inline-block mt-2 bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">⚪ Libre</span></div><div class="bg-white rounded-2xl p-5 shadow-lg text-center border-2 border-amber-500 hover:shadow-xl transition cursor-pointer"><span class="text-3xl font-bold text-amber-600">T3</span><p class="text-sm text-stone-500 mt-1">👤 4 clients</p><span class="inline-block mt-2 bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full">🟡 En attente</span></div><div class="bg-white rounded-2xl p-5 shadow-lg text-center border-2 border-green-500 hover:shadow-xl transition cursor-pointer"><span class="text-3xl font-bold text-green-600">T4</span><p class="text-sm text-stone-500 mt-1">👤 3 clients</p><span class="inline-block mt-2 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">🟢 Occupée</span></div></div><div class="mt-6"><h2 class="font-bold text-lg text-stone-800 mb-3">📋 Commandes actives</h2><div class="bg-white rounded-2xl p-4 shadow-lg flex justify-between items-center"><div><p class="font-medium">Table 3 · Poulet DG</p><p class="text-sm text-stone-400">👤 Client: Paul · 15 min</p></div><button class="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm hover:bg-emerald-500">✅ Servi</button></div></div></main></body></html>""",
    AgentRegistry.AgentRoles.SOLO_UI: lambda a, b: f"""<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>{b.name} · Vue unifiée</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-gray-100"><nav class="bg-gradient-to-r from-emerald-800 via-stone-800 to-amber-800 text-white p-4 flex justify-between items-center"><h1 class="font-bold text-xl">🏪 {b.name} · Solo</h1><span class="text-sm opacity-70" id="date"></span></nav><main class="max-w-6xl mx-auto p-4 grid lg:grid-cols-2 gap-4 min-h-[80vh]"><div class="bg-white rounded-2xl p-5 shadow-lg"><h2 class="font-bold text-xl text-amber-700 mb-4">👨‍🍳 Cuisine</h2><div class="bg-amber-50 rounded-xl p-4 mb-3 border-l-4 border-amber-500"><div class="flex justify-between"><span class="font-bold">Table 3</span><span class="text-amber-600 text-sm">⏱ 15 min</span></div><p class="text-sm text-stone-600 mt-1">Poulet DG · Riz sauté</p><div class="mt-2 w-full bg-amber-200 rounded-full h-1.5"><div class="bg-amber-500 h-1.5 rounded-full" style="width:40%"></div></div></div><div class="bg-green-50 rounded-xl p-4 mb-3 border-l-4 border-emerald-500"><div class="flex justify-between"><span class="font-bold">Table 1</span><span class="text-emerald-600 text-sm">✅ Prêt</span></div><p class="text-sm text-stone-600 mt-1">Ndolé · Jus de bissap</p></div><div class="bg-red-50 rounded-xl p-4 border-l-4 border-red-500"><div class="flex justify-between"><span class="font-bold">Table 2</span><span class="text-red-600 text-sm animate-pulse">🔥 30 min</span></div><p class="text-sm text-stone-600 mt-1">Poisson braisé · Plantain</p><div class="mt-2 w-full bg-red-200 rounded-full h-1.5"><div class="bg-red-500 h-1.5 rounded-full" style="width:90%"></div></div></div></div><div class="bg-white rounded-2xl p-5 shadow-lg"><h2 class="font-bold text-xl text-emerald-700 mb-4">💰 Caisse</h2><div class="text-center p-6 bg-gradient-to-br from-emerald-50 to-amber-50 rounded-xl"><p class="text-4xl font-bold text-emerald-700">45 500 FCFA</p><p class="text-sm text-stone-500 mt-1">Chiffre d'affaires du jour</p></div><div class="mt-4 space-y-2"><div class="flex justify-between p-3 bg-stone-50 rounded-xl"><span>💵 Espèces</span><span class="font-semibold">28 000 FCFA</span></div><div class="flex justify-between p-3 bg-stone-50 rounded-xl"><span>💳 Mobile Money</span><span class="font-semibold">17 500 FCFA</span></div></div></div><div class="bg-white rounded-2xl p-5 shadow-lg"><h2 class="font-bold text-xl text-blue-700 mb-4">🚚 Livraison</h2><div class="flex items-center justify-between p-3 bg-blue-50 rounded-xl"><div class="flex items-center gap-3"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop" alt="" class="w-10 h-10 rounded-full object-cover"><div><p class="font-medium">Jean-Paul</p><p class="text-xs text-stone-500">🏍️ Commande #1024</p></div></div><span class="bg-amber-100 text-amber-700 text-xs px-3 py-1 rounded-full">🟡 En cours</span></div></div><div class="bg-white rounded-2xl p-5 shadow-lg"><h2 class="font-bold text-xl text-stone-700 mb-4">📦 Stock</h2><div class="space-y-2"><div class="flex justify-between items-center"><span>🥩 Poulet</span><div class="flex items-center gap-2"><div class="w-24 bg-stone-200 rounded-full h-2"><div class="bg-emerald-500 h-2 rounded-full" style="width:80%"></div></div><span class="text-xs text-stone-500">30 kg</span></div></div><div class="flex justify-between items-center"><span>🥜 Arachide</span><div class="flex items-center gap-2"><div class="w-24 bg-stone-200 rounded-full h-2"><div class="bg-amber-500 h-2 rounded-full" style="width:45%"></div></div><span class="text-xs text-stone-500">20 kg</span></div></div></div></div></main><script>const d=new Date();document.getElementById('date').textContent=d.toLocaleDateString('fr-FR',{{weekday:'long',day:'numeric',month:'long'}})</script></body></html>""",
    AgentRegistry.AgentRoles.LIVREUR_FLEET: lambda a, b: f"""<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Dispatch · Livraison</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-gray-50"><header class="bg-gradient-to-r from-blue-800 to-indigo-800 text-white p-4 flex justify-between items-center"><h1 class="font-bold text-xl">🚚 Dispatch Livraison</h1><span class="bg-green-400 text-green-900 px-3 py-1 rounded-full text-sm font-semibold">3 livreurs actifs</span></header><main class="max-w-5xl mx-auto p-4"><div class="grid md:grid-cols-3 gap-4 mb-6"><div class="bg-white rounded-2xl p-4 shadow-lg flex items-center gap-4"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="" class="w-14 h-14 rounded-full object-cover"><div class="flex-1"><p class="font-bold">Jean-Paul</p><p class="text-sm text-stone-500">🏍️ Moto</p></div><span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">🟢 Disponible</span></div><div class="bg-white rounded-2xl p-4 shadow-lg flex items-center gap-4"><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="" class="w-14 h-14 rounded-full object-cover"><div class="flex-1"><p class="font-bold">Marie</p><p class="text-sm text-stone-500">🚲 Vélo</p></div><span class="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs">🟡 En course</span></div><div class="bg-white rounded-2xl p-4 shadow-lg flex items-center gap-4"><img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="" class="w-14 h-14 rounded-full object-cover"><div class="flex-1"><p class="font-bold">Samuel</p><p class="text-sm text-stone-500">🚗 Voiture</p></div><span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">🟢 Disponible</span></div></div><h2 class="font-bold text-lg text-stone-800 mb-3">📦 Courses en attente</h2><div class="bg-white rounded-2xl p-4 shadow-lg flex justify-between items-center mb-3"><div><p class="font-medium">#1024 · Table 3</p><p class="text-sm text-stone-500">📍 {b.neighborhood} · 4 500 FCFA</p></div><button class="bg-blue-600 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-500">📩 Assigner</button></div><div class="bg-white rounded-2xl p-4 shadow-lg flex justify-between items-center"><div><p class="font-medium">#1025 · Table 1</p><p class="text-sm text-stone-500">📍 {b.neighborhood} · 3 200 FCFA</p></div><button class="bg-blue-600 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-500">📩 Assigner</button></div></main></body></html>""",
    AgentRegistry.AgentRoles.STOCK_WAREHOUSE: lambda a, b: f"""<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Entrepôt · Stock</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-gray-50"><header class="bg-gradient-to-r from-stone-800 to-stone-700 text-white p-4 flex justify-between items-center"><h1 class="font-bold text-xl">📦 Gestion des stocks · {b.name}</h1><nav class="flex gap-1"><button class="px-4 py-1.5 bg-white/20 rounded-full text-sm">📋 Inventaire</button><button class="px-4 py-1.5 bg-amber-600 rounded-full text-sm">🔔 Alertes</button><button class="px-4 py-1.5 bg-white/10 rounded-full text-sm">🚚 Fournisseurs</button></nav></header><main class="max-6xl mx-auto p-6"><div class="grid md:grid-cols-3 gap-4 mb-6"><div class="bg-white rounded-2xl p-5 shadow-lg"><p class="text-sm text-stone-500">📦 Total produits</p><p class="text-3xl font-bold text-stone-800">24</p></div><div class="bg-white rounded-2xl p-5 shadow-lg"><p class="text-sm text-stone-500">🔔 Alertes</p><p class="text-3xl font-bold text-red-600">3</p></div><div class="bg-white rounded-2xl p-5 shadow-lg"><p class="text-sm text-stone-500">📊 Mouvements du mois</p><p class="text-3xl font-bold text-blue-600">142</p></div></div><div class="bg-white rounded-2xl shadow-lg overflow-hidden"><table class="w-full"><thead><tr class="bg-stone-50 text-left text-stone-500 text-sm"><th class="p-4">Produit</th><th>Catégorie</th><th>Quantité</th><th>Seuil</th><th>Statut</th></tr></thead><tbody><tr class="border-t"><td class="p-4 font-medium">🥩 Poulet</td><td class="text-stone-500">Viande</td><td>30 kg</td><td>10 kg</td><td><span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">✅ OK</span></td></tr><tr class="border-t"><td class="p-4 font-medium">🥜 Arachide</td><td class="text-stone-500">Épicerie</td><td>20 kg</td><td>5 kg</td><td><span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">✅ OK</span></td></tr><tr class="border-t"><td class="p-4 font-medium">🫑 Piment</td><td class="text-stone-500">Épicerie</td><td>2 kg</td><td>5 kg</td><td><span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">🔔 Alerte</span></td></tr><tr class="border-t"><td class="p-4 font-medium">🥤 Jus de bissap</td><td class="text-stone-500">Boissons</td><td>15 L</td><td>10 L</td><td><span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">✅ OK</span></td></tr><tr class="border-t"><td class="p-4 font-medium">🫘 Huile de palme</td><td class="text-stone-500">Épicerie</td><td>1 L</td><td>3 L</td><td><span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">🔔 Alerte</span></td></tr></tbody></table></div></main></body></html>""",
}
