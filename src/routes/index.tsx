import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Store, Truck, UtensilsCrossed, ChefHat, PackageSearch, Bike,
  ArrowRight, Sparkles, MapPin, Search, Leaf, Globe2, Trophy,
} from "lucide-react";
import heroImg from "@/assets/hero-ndole.jpg";
import ndole from "@/assets/hero-ndole.jpg";
import { CurrencySwitcher } from "@/components/CurrencySwitcher";
import { Price } from "@/lib/currency";
import { DoubleRating } from "@/components/RatingBadges";
import { TikTokFeed } from "@/components/TikTokFeed";
import { restos, searchIndex, healthyDishes, mondeDishes, topNotes, type Resto } from "@/lib/marketplace";
import { zonesYaounde } from "@/lib/data";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { HERO_IMAGES } from "@/lib/design";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AfroBoutique — Lancez le site de votre restaurant en 5 minutes" },
      { name: "description", content: "AfroBoutique : la plateforme tout-en-un pour les restaurateurs de Yaoundé." },
    ],
  }),
  component: Landing,
});

type LastBoutique = { id: number; name: string; neighborhood: string; business_type?: string };

function Landing() {
  const [zone, setZone] = useState("Bastos");
  const [priceTier, setPriceTier] = useState<0 | 1 | 2 | 3>(0);
  const [apiBoutiques, setApiBoutiques] = useState<Resto[]>([]);
  const [lastBoutique, setLastBoutique] = useState<LastBoutique | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("last_boutique");
    if (raw) {
      try { setLastBoutique(JSON.parse(raw)); } catch {}
    }
    api.get<any[]>("/boutiques/").then((data) => {
      const mapped: Resto[] = data.map((b) => ({
        id: String(b.id),
        nom: b.name,
        zone: b.neighborhood || "Yaoundé",
        cuisine: businessTypeToCuisine(b.business_type),
        image: HERO_IMAGES[b.business_type] || HERO_IMAGES.RESTAURANT,
        rating: 4.0,
        reviews: 0,
        priceTier: 2 as const,
        createdDaysAgo: Math.floor((Date.now() - new Date(b.created_at).getTime()) / 86400000),
        href: `/boutique/${b.id}`,
      }));
      setApiBoutiques(mapped);
    }).catch(() => {});
  }, []);

  const localResto: Resto | null = useMemo(() => {
    if (!lastBoutique) return null;
    const bt = lastBoutique.business_type || "RESTAURANT";
    return {
      id: `local-${lastBoutique.id}`,
      nom: lastBoutique.name,
      zone: lastBoutique.neighborhood || zonesYaounde[0],
      cuisine: businessTypeToCuisine(bt),
      image: HERO_IMAGES[bt] || HERO_IMAGES.RESTAURANT,
      rating: 5.0,
      reviews: 0,
      priceTier: 2 as const,
      createdDaysAgo: 0,
      tags: ["Nouveau Partenaire", "1ère commande = Livraison Offerte"],
      href: `/boutique/${lastBoutique.id}`,
    };
  }, [lastBoutique]);

  const allRestos = useMemo(() => {
    const list = [...apiBoutiques, ...restos];
    if (localResto && !list.some((r) => r.href === localResto.href)) {
      list.unshift(localResto);
    }
    return list;
  }, [apiBoutiques, localResto]);

  // Sort: matching zone first, then by rating
  const sortedRestos = useMemo(() => {
    return [...allRestos]
      .filter((r) => priceTier === 0 || r.priceTier === priceTier)
      .sort((a, b) => (a.zone === zone ? -1 : 0) - (b.zone === zone ? -1 : 0) || b.rating - a.rating);
  }, [allRestos, zone, priceTier]);

  const newBoutiques = allRestos.filter((r) => r.createdDaysAgo <= 14);

  return (
    <div className="min-h-screen bg-background bg-grain">
      <Header />
      <NewBoutiqueBanner items={newBoutiques.filter((r) => r.zone === zone).length ? newBoutiques.filter((r) => r.zone === zone) : newBoutiques} zone={zone} />
      <Hero />
      <DiscoverySection zone={zone} setZone={setZone} priceTier={priceTier} setPriceTier={setPriceTier} restos={sortedRestos} />
      <RecommendationCarousels />
      <TikTokFeed />
      <HowItWorks />
      <GatewayCards />
      <Faq />
      <Footer />
    </div>
  );
}

function businessTypeToCuisine(type: string): string {
  switch (type) {
    case "RESTAURANT": return "Camerounaise";
    case "PASTRY": return "Pâtisserie";
    case "FAST_FOOD": return "Fast Food";
    case "TRAITEUR": return "Traiteur";
    default: return "Camerounaise";
  }
}

function Header() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="size-9 rounded-xl bg-primary text-primary-foreground grid place-items-center font-display text-lg">A</span>
          <span className="font-display text-xl tracking-tight">Afro<span className="text-clay">Boutique</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          <a href="#discover" className="px-3 py-1.5 rounded-full text-foreground/70 hover:text-foreground">Découvrir</a>
          <a href="#comment" className="px-3 py-1.5 rounded-full text-foreground/70 hover:text-foreground">Comment ça marche</a>
          <Link to="/livreur" className="px-3 py-1.5 rounded-full text-foreground/70 hover:text-foreground">Devenir Livreur</Link>
          {user?.boutique_id && (
            <Link to="/boutique/$id" params={{ id: String(user.boutique_id) }} className="px-3 py-1.5 rounded-full text-foreground/70 hover:text-foreground font-semibold text-clay">
              Ma Boutique
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-2">
          <CurrencySwitcher />
          <Link to="/onboarding" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-medium hover:opacity-90">
            Créer ma Boutique <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function NewBoutiqueBanner({ items, zone }: { items: Resto[]; zone: string }) {
  if (!items.length) return null;
  return (
    <section className="bg-gradient-to-r from-mustard/40 via-mustard/20 to-clay/20 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🔥</span>
          <h2 className="font-display text-lg">Nouvelles Boutiques dans votre Quartier · <span className="text-clay">{zone}</span></h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-thin">
          {items.map((r) => (
            <Link key={r.id} to={r.href ?? "/le-bercail"} className="relative w-60 shrink-0 bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition">
              <div className="relative aspect-[5/3]">
                <img src={r.image} alt={r.nom} className="size-full object-cover" />
                <span className="absolute top-2 left-2 text-[10px] font-bold uppercase bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
                  Nouveau Partenaire
                </span>
              </div>
              <div className="p-3">
                <div className="font-display text-base leading-tight">{r.nom}</div>
                <div className="text-[10px] text-muted-foreground">{r.cuisine} · {r.zone}</div>
                <div className="mt-2 text-[10px] font-semibold text-success bg-success/10 inline-block px-2 py-0.5 rounded-full">
                  1ère commande = Livraison Offerte
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hero() {
  const [q, setQ] = useState("");
  const results = q.length >= 1
    ? searchIndex.filter((i) =>
        i.dish.toLowerCase().includes(q.toLowerCase()) ||
        i.restoNom.toLowerCase().includes(q.toLowerCase())
      ).slice(0, 6)
    : [];

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/30 px-3 py-1 text-xs font-medium">
              <Sparkles className="size-3.5" /> Nouveau · Disponible à Yaoundé
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl font-display text-primary leading-[1.05]">
              Trouvez votre prochain repas — <span className="text-clay">livré chaud</span>.
            </h1>
            <p className="mt-4 text-base text-muted-foreground max-w-xl">
              Restaurants gastronomiques, cuisine du monde, healthy, pâtisserie — tout Yaoundé sur une seule plateforme.
            </p>

            {/* Search bar with autocomplete */}
            <div className="mt-6 relative">
              <div className="flex items-center gap-2 bg-card border border-border rounded-full shadow-md pl-5 pr-2 py-2">
                <Search className="size-5 text-clay shrink-0" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Rechercher un plat (ex: Tacos, Ndolé, Salade détox)..."
                  className="flex-1 bg-transparent outline-none text-sm py-1.5"
                />
                <button className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold">Chercher</button>
              </div>
              {results.length > 0 && (
                <div className="absolute z-30 mt-2 w-full bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
                  {results.map((r, i) => (
                    <button
                      key={i}
                      onClick={() => setQ(r.dish)}
                      className="w-full text-left px-4 py-3 hover:bg-muted flex items-center justify-between gap-3 border-b border-border last:border-0"
                    >
                      <div>
                        <div className="text-sm font-medium">{r.dish}</div>
                        <div className="text-[11px] text-muted-foreground">Chez {r.restoNom}</div>
                      </div>
                      <DoubleRating rating={r.rating} reviews={120} michelin={r.michelin} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <a href="#creer" className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2">
                Ouvrir ma boutique <ArrowRight className="size-4" />
              </a>
              <Link to="/le-bercail" className="px-5 py-2.5 rounded-full border border-border text-sm hover:bg-muted inline-flex items-center gap-2">
                <MapPin className="size-4 text-clay" /> Voir Le Bercail
              </Link>
            </div>
          </div>

          <div id="creer" className="lg:pl-6">
            <CreateBoutiqueCard heroImg={heroImg} />
          </div>
        </div>
      </div>
    </section>
  );
}

function CreateBoutiqueCard({ heroImg }: { heroImg: string }) {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const data = {
      restaurant_name: form.get("restaurant_name") as string,
      neighborhood: form.get("neighborhood") as string,
      phone: form.get("phone") as string,
    };
    try {
      const boutique = await api.post<any>("/boutiques/create", data);
      localStorage.setItem("last_boutique", JSON.stringify({ id: boutique.boutique_id, name: data.restaurant_name, neighborhood: data.neighborhood, business_type: "RESTAURANT" }));
      nav({ to: "/boutique/$id", params: { id: String(boutique.boutique_id) } });
    } catch (err: any) {
      setError(err.message || "Erreur lors de la création");
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      <div className="absolute -inset-3 bg-accent/30 rounded-[2rem] -rotate-2" />
      <div className="relative bg-card rounded-[2rem] border border-border shadow-2xl overflow-hidden">
        <div className="relative h-28">
          <img src={heroImg} alt="" className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        </div>
        <div className="p-6 -mt-8 relative">
          <h2 className="font-display text-2xl text-primary">Ouvrez votre boutique</h2>
          <p className="text-sm text-muted-foreground mt-1">Trois informations suffisent.</p>
          {done ? (
            <div className="mt-6 p-5 rounded-2xl bg-success/10 border border-success/30 text-sm">
              <div className="font-medium">Demande reçue ✓</div>
              <p className="text-muted-foreground mt-1">Notre équipe vous contacte sous 24h.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
              <label className="block">
                <span className="text-xs font-medium">Nom du restaurant *</span>
                <input name="restaurant_name" required placeholder="Le Bercail" className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm" />
              </label>
              <label className="block">
                <span className="text-xs font-medium">Quartier *</span>
                <select name="neighborhood" required defaultValue="" className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm">
                  <option value="" disabled>Choisir un quartier…</option>
                  {zonesYaounde.map((z) => <option key={z} value={z}>{z}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium">Téléphone *</span>
                <input name="phone" required placeholder="+237 6 XX XX XX XX" className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm" />
              </label>
              {error && <p className="text-xs text-destructive">{error}</p>}
              <button type="submit" disabled={loading} className="mt-2 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? "Création en cours…" : <><Store className="size-4" /> Créer ma boutique</>}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function DiscoverySection({
  zone, setZone, priceTier, setPriceTier, restos,
}: {
  zone: string; setZone: (z: string) => void;
  priceTier: 0 | 1 | 2 | 3; setPriceTier: (t: 0 | 1 | 2 | 3) => void;
  restos: Resto[];
}) {
  return (
    <section id="discover" className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <div className="text-xs uppercase tracking-widest text-clay">Boutiques recommandées</div>
          <h2 className="text-2xl sm:text-3xl font-display text-primary">Près de chez vous</h2>
        </div>
        <label className="inline-flex items-center gap-2 text-sm bg-card border border-border rounded-full px-3 py-1.5">
          <MapPin className="size-4 text-clay" />
          <span className="text-muted-foreground">Livraison à :</span>
          <select value={zone} onChange={(e) => setZone(e.target.value)} className="bg-transparent outline-none font-semibold">
            {zonesYaounde.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {[
          { v: 0, l: "Tous prix" },
          { v: 1, l: "FCFA" },
          { v: 2, l: "FCFA FCFA" },
          { v: 3, l: "FCFA FCFA FCFA" },
        ].map((p) => (
          <button
            key={p.v}
            onClick={() => setPriceTier(p.v as 0 | 1 | 2 | 3)}
            className={`px-3 py-1.5 rounded-full text-xs border transition ${
              priceTier === p.v
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-foreground/70 hover:border-primary"
            }`}
          >
            {p.l}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {restos.map((r) => (
          <Link
            key={r.id}
            to={r.href ?? "/le-bercail"}
            className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition"
          >
            <div className="relative aspect-[5/3]">
              <img src={r.image} alt={r.nom} className="size-full object-cover" />
              {r.zone === zone && (
                <span className="absolute top-2 left-2 text-[10px] font-bold uppercase bg-success text-success-foreground px-2 py-0.5 rounded-full">
                  Votre quartier
                </span>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg leading-tight">{r.nom}</h3>
                  <div className="text-[11px] text-muted-foreground">{r.cuisine} · {r.zone}</div>
                </div>
                <span className="text-xs text-muted-foreground font-semibold">{Array.from({length: r.priceTier}).map(() => "₣").join("")}</span>
              </div>
              <div className="mt-3"><DoubleRating rating={r.rating} reviews={r.reviews} michelin={r.michelin} /></div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function RecommendationCarousels() {
  return (
    <div className="bg-muted/30 border-y border-border">
      <Carousel
        title="Sélection Healthy & Bien-être"
        icon={<Leaf className="size-4 text-success" />}
        badge={{ text: "Healthy", className: "bg-success/15 text-success" }}
        items={healthyDishes.map((d) => ({ ...d, sub: `${d.kcal} kcal` }))}
      />
      <Carousel
        title="Cuisines du Monde — Mexicain & Évasions"
        icon={<Globe2 className="size-4 text-clay" />}
        items={mondeDishes.map((d) => ({ ...d, sub: "Mexicain" }))}
      />
      <Carousel
        title="Les Plus Hautement Notés (Michelin & Public)"
        icon={<Trophy className="size-4 text-destructive" />}
        items={topNotes.map((d) => ({ ...d, sub: `${d.rating}★${d.michelin ? ` · Michelin ${d.michelin}` : ""}` }))}
        showMichelin
      />
    </div>
  );
}

type CarouselItem = { id: string; nom: string; resto: string; prix: number; image: string; sub?: string; michelin?: number; rating?: number };
function Carousel({
  title, icon, items, badge, showMichelin,
}: { title: string; icon: React.ReactNode; items: CarouselItem[]; badge?: { text: string; className: string }; showMichelin?: boolean }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="flex items-end justify-between mb-4">
        <h3 className="font-display text-xl sm:text-2xl text-primary inline-flex items-center gap-2">
          {icon} {title}
        </h3>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-3 -mx-1 px-1">
        {items.map((d) => (
          <article key={d.id} className="w-56 shrink-0 bg-card border border-border rounded-2xl overflow-hidden">
            <div className="relative aspect-square">
              <img src={d.image} alt={d.nom} className="size-full object-cover" />
              {badge && <span className={`absolute top-2 left-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${badge.className}`}>{badge.text}</span>}
              {showMichelin && d.michelin ? (
                <span className="absolute top-2 right-2 text-[10px] font-bold bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
                  ★ {d.michelin}
                </span>
              ) : null}
            </div>
            <div className="p-3">
              <div className="text-[10px] text-clay uppercase tracking-wider">{d.resto}</div>
              <div className="font-medium text-sm leading-tight mt-0.5 line-clamp-2">{d.nom}</div>
              <div className="flex items-center justify-between mt-2">
                <Price xaf={d.prix} showBase={false} className="font-semibold text-primary text-sm" />
                <span className="text-[11px] text-muted-foreground">{d.sub}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: ChefHat, title: "Créez votre boutique", body: "Remplissez vos informations, ajoutez vos spécialités." },
    { icon: PackageSearch, title: "Commandez vos stocks", body: "Achetez vos matières premières depuis notre entrepôt central." },
    { icon: Bike, title: "Cuisinez, nous livrons", body: "Notre algorithme dépêche un livreur AfroBoutique de votre zone." },
  ];
  return (
    <section id="comment" className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <div className="text-xs uppercase tracking-widest text-clay">Comment ça marche ?</div>
        <h2 className="mt-2 text-3xl sm:text-4xl font-display text-primary">Trois étapes pour digitaliser votre restaurant</h2>
      </div>
      <ol className="mt-10 grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <li key={s.title} className="relative bg-card rounded-3xl border border-border p-7">
            <span className="absolute -top-4 left-7 size-9 rounded-full bg-accent text-accent-foreground font-display grid place-items-center text-sm">{i + 1}</span>
            <s.icon className="size-7 text-primary" />
            <h3 className="mt-4 font-display text-xl">Étape {i + 1} : {s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function GatewayCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-3xl p-7 bg-primary text-primary-foreground flex flex-col">
          <Store className="size-7" />
          <h3 className="mt-4 font-display text-2xl">Propulsez votre business</h3>
          <p className="mt-2 text-sm opacity-80 flex-1">Restaurateurs : votre site, vos stocks et vos livreurs sur une seule plateforme.</p>
          <a href="#creer" className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold">Créer une boutique <ArrowRight className="size-4" /></a>
        </div>
        <div className="rounded-3xl p-7 bg-accent text-accent-foreground flex flex-col">
          <UtensilsCrossed className="size-7" />
          <h3 className="mt-4 font-display text-2xl">Commandez chez nos partenaires</h3>
          <p className="mt-2 text-sm opacity-80 flex-1">Découvrez les meilleures cuisines de Yaoundé.</p>
          <Link to="/le-bercail" className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold">Visiter Le Bercail <ArrowRight className="size-4" /></Link>
        </div>
        <div className="rounded-3xl p-7 bg-card border border-border flex flex-col">
          <Truck className="size-7 text-clay" />
          <h3 className="mt-4 font-display text-2xl text-primary">Gagnez de l'argent avec AfroBoutique</h3>
          <p className="mt-2 text-sm text-muted-foreground flex-1">Rejoignez nos équipes : livraisons moto ou opérations entrepôt.</p>
          <div className="mt-6 grid grid-cols-2 gap-2">
            <Link to="/livreur" className="px-3 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold text-center">Postuler comme Livreur</Link>
            <Link to="/livreur" className="px-3 py-2.5 rounded-full bg-clay text-primary-foreground text-xs font-semibold text-center" style={{ color: "white" }}>Postuler Équipe Stock</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    { q: "Qui gère la livraison des plats ?", a: "AfroBoutique s'en occupe entièrement via nos livreurs partenaires par quartier." },
    { q: "Comment les restaurants gèrent-ils leurs ingrédients ?", a: "Via votre tableau de bord, commandez vos stocks directement de notre entrepôt central." },
    { q: "Quels moyens de paiement ?", a: "MTN MoMo, Orange Money, ou espèces à la livraison." },
  ];
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
      <div className="text-center mb-10">
        <div className="text-xs uppercase tracking-widest text-clay">Foire Aux Questions</div>
        <h2 className="mt-2 text-3xl sm:text-4xl font-display text-primary">Vos questions, nos réponses</h2>
      </div>
      <Accordion type="single" collapsible className="bg-card rounded-2xl border border-border px-6">
        {items.map((it, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-border">
            <AccordionTrigger className="text-left font-display text-lg">{it.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{it.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid sm:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="font-display text-xl">AfroBoutique</div>
          <p className="opacity-70 mt-2 text-xs">La plateforme qui digitalise les restaurants de Yaoundé.</p>
        </div>
        <div>
          <div className="font-medium mb-2">Plateforme</div>
          <ul className="space-y-1 opacity-80 text-xs">
            <li><a href="#creer">Créer ma boutique</a></li>
            <li><Link to="/le-bercail">Trouver un restaurant</Link></li>
            <li><Link to="/livreur">Devenir livreur</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Contact</div>
          <ul className="space-y-1 opacity-80 text-xs">
            <li>Yaoundé, Cameroun</li>
            <li>hello@afroboutique.cm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 text-xs opacity-60">
          © {new Date().getFullYear()} AfroBoutique · Tous droits réservés
        </div>
      </div>
    </footer>
  );
}
