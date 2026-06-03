import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getDishesByType } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { api } from "@/lib/api";
import { generateDesign, designToCssVars } from "@/lib/design";
import { MapPin, Phone, Clock, ChevronRight, Star, Plus, Loader2, Leaf, ChefHat, Bike, Truck, ShieldCheck, Sparkles, Mail, Heart } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/")({
  component: BoutiqueHome,
});

type BoutiqueData = {
  id: number;
  name: string;
  business_type: string;
  operation_mode: string;
  service_mode: string | null;
  neighborhood: string;
  phone: string;
  created_at: string;
};

const infoCards = [
  { icon: Leaf, title: "Produits frais", desc: "Ingrédients locaux du marché de Yaoundé" },
  { icon: ChefHat, title: "Chef expérimenté", desc: "Passion culinaire et savoir-faire" },
  { icon: Bike, title: "Livraison rapide", desc: "Dans tout Yaoundé sous 45 min" },
];

function BoutiqueHome() {
  const { id } = Route.useParams();
  const cart = useCart();
  const [boutique, setBoutique] = useState<BoutiqueData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<BoutiqueData>(`/boutiques/${id}/`)
      .then(setBoutique)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!boutique) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 text-center">
        <h1 className="text-3xl font-display text-primary">Boutique introuvable</h1>
        <p className="text-muted-foreground mt-2">Cette boutique n'existe pas ou a été supprimée.</p>
        <Link to="/" className="mt-6 px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  const identity = generateDesign(boutique);
  const cssVars = designToCssVars(identity);
  const c = identity.palette.colors;
  const featured = getDishesByType(boutique.business_type).slice(0, 4);

  return (
    <div className="pb-20" style={cssVars as React.CSSProperties}>
      <section
        className="relative h-[85vh] min-h-[500px] flex items-end overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${c.primary}dd, ${c.text}cc, ${c.secondary}dd)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${identity.heroImage})` }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.15)_0%,_transparent_70%)]" />
        <div className="absolute -top-20 -right-20 size-80 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: c.accent }}
        />
        <div className="absolute -bottom-20 -left-20 size-60 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: c.secondary }}
        />
        <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 pb-16 text-white animate-fade-in">
          <div
            className="inline-flex items-center gap-2 rounded-full backdrop-blur px-4 py-1.5 text-xs font-medium mb-4"
            style={{ backgroundColor: `${c.accent}33`, color: c.accent }}
          >
            <Star className="size-3.5" style={{ color: c.accent }} /> {identity.cuisineLabel}
          </div>
          <h1 className="text-5xl sm:text-7xl font-display leading-[1.05] animate-slide-up">{boutique.name}</h1>
          <p className="mt-3 text-xl text-white/70 max-w-xl animate-slide-up" style={{ animationDelay: "0.1s" }}>
            {identity.cuisineLabel} · {boutique.neighborhood || "Yaoundé"}
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-white/60 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <span className="inline-flex items-center gap-1"><MapPin className="size-4" /> {boutique.neighborhood || "Yaoundé"}, Cameroun</span>
            <span className="inline-flex items-center gap-1"><Clock className="size-4" /> 11h30 – 22h30</span>
            <span className="inline-flex items-center gap-1"><Phone className="size-4" /> {boutique.phone || "+237 X XX XX XX XX"}</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Link
              to="/boutique/$id/menu"
              params={{ id }}
              className="px-8 py-3.5 rounded-full font-semibold inline-flex items-center gap-2 transition shadow-lg hover:scale-105"
              style={{ backgroundColor: c.accent, color: c.text }}
            >
              Voir le menu <ChevronRight className="size-4" />
            </Link>
            <Link
              to="/boutique/$id/about"
              params={{ id }}
              className="px-8 py-3.5 rounded-full text-white font-medium transition"
              style={{ backgroundColor: `${c.primary}44`, backdropFilter: "blur(8px)" }}
            >
              Notre histoire
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 animate-fade-in">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-display" style={{ color: c.primary }}>Plats populaires</h2>
          <Link to="/boutique/$id/menu" params={{ id }} className="text-sm font-medium inline-flex items-center gap-1 hover:underline" style={{ color: c.secondary }}>
            Tout voir <ChevronRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {featured.map((d) => (
            <div key={d.id} className="group bg-card border border-border rounded-2xl overflow-hidden flex card-hover">
              <img src={d.image} alt={d.nom} className="w-28 sm:w-36 object-cover transition group-hover:scale-105 duration-500" />
              <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                  <div className="font-medium text-sm">{d.nom}</div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{d.description}</p>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-sm font-semibold">{new Intl.NumberFormat("fr-FR").format(d.prix)} FCFA</span>
                  <button
                    onClick={() => cart.add({ id: d.id, nom: d.nom, prix: d.prix, image: d.image })}
                    className="size-10 grid place-items-center rounded-full text-white transition hover:scale-110"
                    style={{ backgroundColor: c.primary }}
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 animate-fade-in">
        <div className="grid sm:grid-cols-3 gap-5">
          {infoCards.map((ic) => (
            <div key={ic.title} className="rounded-2xl p-6 text-center card-hover border"
              style={{ backgroundColor: `${c.primary}08`, borderColor: `${c.primary}15` }}
            >
              <div className="size-14 rounded-2xl grid place-items-center mx-auto mb-4"
                style={{ backgroundColor: `${c.primary}15` }}
              >
                <ic.icon className="size-6" style={{ color: c.primary }} />
              </div>
              <h3 className="font-display text-lg" style={{ color: c.primary }}>{ic.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{ic.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery benefits banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 animate-fade-in">
        <div className="rounded-3xl overflow-hidden" style={{ backgroundColor: `${c.primary}08` }}>
          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x" style={{ borderColor: `${c.primary}15` }}>
            {[
              { icon: Truck, title: "Livraison gratuite", desc: "Dès 10 000 FCFA d'achat" },
              { icon: ShieldCheck, title: "Produits frais", desc: "Ingrédients locaux chaque jour" },
              { icon: Sparkles, title: "Commande express", desc: "Livré sous 45 min dans Yaoundé" },
            ].map((b) => (
              <div key={b.title} className="flex items-center gap-4 p-5">
                <div className="size-12 rounded-2xl grid place-items-center shrink-0" style={{ backgroundColor: `${c.primary}15` }}>
                  <b.icon className="size-5" style={{ color: c.primary }} />
                </div>
                <div>
                  <h4 className="font-display text-sm" style={{ color: c.primary }}>{b.title}</h4>
                  <p className="text-xs text-muted-foreground">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 animate-fade-in">
        <h2 className="text-2xl sm:text-3xl font-display mb-8" style={{ color: c.primary }}>Ce que disent nos clients</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { name: "Sandra M.", text: "Meilleur ndolé de Yaoundé ! Livraison rapide et plat chaud.", note: 5 },
            { name: "Paul B.", text: "Je commande chaque semaine. Toujours frais et délicieux.", note: 5 },
            { name: "Esther K.", text: "Les portions sont généreuses et le rapport qualité-prix est excellent.", note: 4 },
          ].map((t) => (
            <div key={t.name} className="bg-card border rounded-2xl p-5 card-hover" style={{ borderColor: `${c.primary}15` }}>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`size-3.5 ${i < t.note ? "fill-amber-400 text-amber-400" : "text-muted"}`} />
                ))}
              </div>
              <p className="text-sm text-muted-foreground italic">"{t.text}"</p>
              <div className="flex items-center gap-2 mt-3">
                <div className="size-8 rounded-full bg-muted grid place-items-center text-xs font-bold" style={{ backgroundColor: `${c.primary}15`, color: c.primary }}>{t.name.charAt(0)}</div>
                <span className="text-xs font-medium">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 animate-fade-in">
        <div className="rounded-3xl p-8 sm:p-10 text-center text-white" style={{ background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})` }}>
          <Heart className="size-8 mx-auto mb-3 opacity-80" />
          <h2 className="text-2xl sm:text-3xl font-display mb-2">Restez connecté</h2>
          <p className="text-sm opacity-80 max-w-md mx-auto mb-5">Recevez nos offres exclusives, nouveaux plats et actualités</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex max-w-sm mx-auto gap-2">
            <input type="email" placeholder="Votre email" required
              className="flex-1 rounded-full px-4 py-2.5 text-sm text-stone-900 outline-none"
            />
            <button type="submit" className="px-5 py-2.5 rounded-full text-sm font-semibold" style={{ backgroundColor: c.accent, color: c.text }}>
              <Mail className="size-4" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
