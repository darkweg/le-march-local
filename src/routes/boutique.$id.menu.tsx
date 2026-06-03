import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getDishesByType, getCategoriesByType, type Dish } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { Plus, Minus, UtensilsCrossed, Search, Loader2, Heart, Flame, Info, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/menu")({
  component: MenuPage,
});

type BoutiqueData = { id: number; business_type: string };

function MenuPage() {
  const { id } = Route.useParams();
  const cart = useCart();
  const [cat, setCat] = useState("Tous");
  const [q, setQ] = useState("");
  const [boutique, setBoutique] = useState<BoutiqueData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<BoutiqueData>(`/boutiques/${id}/`)
      .then((d) => { setBoutique(d); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const businessType = boutique?.business_type || "RESTAURANT";
  const identity = generateDesign((boutique ?? { id: Number(id), business_type: businessType, name: "", neighborhood: "" }) as any);
  const c = identity.palette.colors;
  const dishes = getDishesByType(businessType);
  const categories = getCategoriesByType(businessType);

  const filtered = dishes.filter((d) => {
    if (q && !d.nom.toLowerCase().includes(q.toLowerCase()) && !d.description.toLowerCase().includes(q.toLowerCase())) return false;
    if (cat !== "Tous" && d.categorie !== cat) return false;
    return true;
  });

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="min-h-screen pt-16 pb-32">
      <div className="sticky top-16 z-30 border-b"
        style={{ backgroundColor: `${c.primary}08`, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderColor: `${c.primary}15` }}
      >
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-2xl grid place-items-center" style={{ backgroundColor: `${c.primary}15` }}>
              <UtensilsCrossed className="size-5" style={{ color: c.primary }} />
            </div>
            <div>
              <h1 className="font-display text-xl" style={{ color: c.primary }}>Notre Menu</h1>
              <p className="text-xs text-muted-foreground">{categories.length} catégories · {dishes.length} plats</p>
            </div>
          </div>
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un plat..."
              className="w-full rounded-xl border px-9 pr-4 py-2.5 text-sm outline-none transition focus:ring-2"
              style={{ backgroundColor: "var(--bg-card)", borderColor: `${c.primary}30`, "--tw-ring-color": `${c.primary}50` } as React.CSSProperties}
            />
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
            {categories.map((cName) => (
              <button key={cName} onClick={() => setCat(cName)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${cat === cName ? "text-white shadow-md" : "text-muted-foreground hover:opacity-80"}`}
                style={{ backgroundColor: cat === cName ? c.primary : `${c.primary}11`, color: cat === cName ? "#fff" : undefined }}
              >{cName}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 grid gap-4">
        {filtered.length === 0 && <p className="text-center text-muted-foreground py-16">Aucun plat trouvé</p>}
        {filtered.map((d) => <DishCard key={d.id} dish={d} c={c} />)}
      </div>
    </div>
  );
}

function DishCard({ dish, c }: { dish: Dish; c: any }) {
  const cart = useCart();
  const wishlist = useWishlist();
  const item = cart.items.find((i) => i.id === dish.id);
  const qty = item?.qty || 0;
  const liked = wishlist.has(dish.id);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="group bg-card border border-border rounded-2xl overflow-hidden card-hover">
      <div className="flex">
        <div className="relative w-28 sm:w-36 shrink-0">
          <img src={dish.image} alt={dish.nom} className="size-full object-cover transition group-hover:scale-105 duration-500" />
          {dish.badge && (
            <span className="absolute top-2 left-2 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full"
              style={{ backgroundColor: c.accent, color: c.text }}
            >{dish.badge}</span>
          )}
          <button onClick={() => wishlist.toggle({ id: dish.id, nom: dish.nom, image: dish.image, prix: dish.prix })}
            className="absolute top-2 right-2 size-7 grid place-items-center rounded-full bg-white/80 backdrop-blur hover:bg-white transition"
          >
            <Heart className={`size-3.5 ${liked ? "fill-red-500 text-red-500" : "text-stone-600"}`} />
          </button>
        </div>
        <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-medium text-sm sm:text-base">{dish.nom}</h3>
                <span className="text-[10px] uppercase tracking-wider" style={{ color: c.accent }}>{dish.categorie}</span>
              </div>
              <span className={`text-xs shrink-0 ${dish.stock > 0 ? "opacity-60" : "text-destructive"}`}>
                {dish.stock > 0 ? "✓" : "Rupture"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{dish.description}</p>

            {/* Nutritional info row */}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {dish.calories && (
                <span className="inline-flex items-center gap-0.5 text-[10px] text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded-md">
                  <Flame className="size-3 text-orange-500" /> {dish.calories} kcal
                </span>
              )}
              {dish.weight && (
                <span className="text-[10px] text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded-md">
                  ⚖️ {dish.weight}
                </span>
              )}
              {dish.note && (
                <span className="text-[10px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-md">
                  ★ {dish.note}
                </span>
              )}
              {dish.allergens && dish.allergens.length > 0 && (
                <button onClick={() => setShowInfo(!showInfo)}
                  className="text-[10px] text-red-500 bg-red-50 px-1.5 py-0.5 rounded-md inline-flex items-center gap-0.5"
                >
                  <Info className="size-3" /> Allergènes
                </button>
              )}
            </div>

            {/* Allergens expand */}
            {showInfo && dish.allergens && dish.allergens.length > 0 && (
              <div className="mt-2 p-2 rounded-xl bg-amber-50 border border-amber-200 text-[10px] text-amber-800">
                <span className="font-medium">Allergènes : </span>
                {dish.allergens.join(", ")}
                {dish.ingredients && <><br /><span className="font-medium">Ingrédients : </span>{dish.ingredients.join(", ")}</>}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mt-3">
            <span className="text-sm sm:text-base font-semibold">{new Intl.NumberFormat("fr-FR").format(dish.prix)} FCFA</span>
            {qty === 0 ? (
              <button onClick={() => cart.add({ id: dish.id, nom: dish.nom, prix: dish.prix, image: dish.image })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white transition hover:scale-105"
                style={{ backgroundColor: c.primary }}
              ><Plus className="size-3.5" /> Ajouter</button>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => cart.updateQty(dish.id, -1)}
                  className="size-9 grid place-items-center rounded-full transition"
                  style={{ backgroundColor: `${c.primary}11`, color: c.primary }}
                ><Minus className="size-4" /></button>
                <span className="w-6 text-center text-sm font-semibold">{qty}</span>
                <button onClick={() => cart.add({ id: dish.id, nom: dish.nom, prix: dish.prix, image: dish.image })}
                  className="size-9 grid place-items-center rounded-full text-white transition hover:scale-110"
                  style={{ backgroundColor: c.primary }}
                ><Plus className="size-4" /></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
