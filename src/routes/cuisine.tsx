import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useEffect, useState } from "react";
import { seedKitchenOrders, type KitchenOrder } from "@/lib/restaurant-data";
import { fmtXAF } from "@/lib/data";
import { ChefHat, Timer, MapPin } from "lucide-react";

export const Route = createFileRoute("/cuisine")({
  head: () => ({ meta: [{ title: "Écran Cuisine — Le Bercail" }] }),
  component: KitchenPage,
});

function KitchenPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 grid lg:grid-cols-[1fr_1.4fr] gap-6">
        <RecipeBuilder />
        <KDS />
      </div>
    </div>
  );
}

function RecipeBuilder() {
  const [cost, setCost] = useState(1500);
  const [price, setPrice] = useState(3500);
  const margin = price - cost;
  const pct = price ? Math.round((margin / price) * 100) : 0;
  return (
    <section className="bg-card rounded-2xl border border-border p-6">
      <div className="text-xs uppercase tracking-widest text-clay">Chef · Recette & Tarif</div>
      <h1 className="text-2xl font-display text-primary mt-1">Constructeur de recette</h1>

      <form className="mt-5 grid gap-3" onSubmit={(e) => e.preventDefault()}>
        <Input label="Nom du plat" name="dish_name" placeholder="Ndolé crevettes" />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Coût ingrédients (XAF)"
            name="cost"
            type="number"
            value={cost}
            onChange={(v) => setCost(Number(v) || 0)}
          />
          <Input
            label="Prix de vente (XAF)"
            name="price"
            type="number"
            value={price}
            onChange={(v) => setPrice(Number(v) || 0)}
          />
        </div>
        <div className="flex items-center justify-between text-sm bg-muted rounded-xl px-4 py-3">
          <span>Marge estimée</span>
          <strong className={pct >= 60 ? "text-success" : pct >= 30 ? "text-warning-foreground" : "text-destructive"}>
            {fmtXAF(margin)} · {pct}%
          </strong>
        </div>
        <label className="block">
          <span className="text-xs font-medium">Instructions Secrètes de Recette</span>
          <textarea
            name="recipe"
            rows={6}
            placeholder="1. Faire revenir l'huile de palme... 2. Ajouter la pâte d'arachide..."
            className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm"
          />
        </label>
        <button className="py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
          Enregistrer la recette
        </button>
      </form>
    </section>
  );
}

function Input({
  label, name, type = "text", placeholder, value, onChange,
}: { label: string; name: string; type?: string; placeholder?: string; value?: string | number; onChange?: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-xs font-medium">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value as string | number | undefined}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm"
      />
    </label>
  );
}

function KDS() {
  const [orders, setOrders] = useState<KitchenOrder[]>(seedKitchenOrders());
  const [, force] = useState(0);
  useEffect(() => {
    const t = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const cols: { id: KitchenOrder["status"]; label: string }[] = [
    { id: "en_attente", label: "À démarrer" },
    { id: "en_preparation", label: "En préparation" },
    { id: "pret", label: "Prêt" },
  ];

  const advance = (id: string) =>
    setOrders((p) =>
      p.map((o) =>
        o.id === id
          ? { ...o, status: o.status === "en_attente" ? "en_preparation" : o.status === "en_preparation" ? "pret" : "pret" }
          : o,
      ),
    );

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-xs uppercase tracking-widest text-clay flex items-center gap-1"><ChefHat className="size-3.5" /> Live KDS</div>
          <h2 className="text-2xl font-display text-primary">File d'attente cuisine</h2>
        </div>
        <span className="text-xs text-muted-foreground">{orders.length} commandes actives</span>
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {cols.map((c) => (
          <div key={c.id} className="bg-muted/60 rounded-2xl p-3 min-h-[60vh]">
            <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-foreground/70">{c.label}</div>
            <div className="grid gap-2 mt-2">
              {orders.filter((o) => o.status === c.id).map((o) => (
                <OrderCard key={o.id} o={o} onAdvance={() => advance(o.id)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function OrderCard({ o, onAdvance }: { o: KitchenOrder; onAdvance: () => void }) {
  const remaining = Math.max(0, Math.floor((o.expiresAt - Date.now()) / 1000));
  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  const tagLiv = o.origin === "LIVRAISON";
  return (
    <div className="bg-card border border-border rounded-xl p-3">
      <div className="flex items-center justify-between">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tagLiv ? "bg-clay text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
          {tagLiv ? "LIVRAISON" : `SUR PLACE · ${o.table?.toUpperCase()}`}
        </span>
        {tagLiv ? (
          <span className={`inline-flex items-center gap-1 text-xs font-semibold ${remaining < 300 ? "text-destructive" : "text-foreground"}`}>
            <Timer className="size-3.5" /> {mm}:{ss}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="size-3.5" />Salle</span>
        )}
      </div>
      <ul className="mt-2 text-sm space-y-0.5">
        {o.items.map((it, i) => (
          <li key={i}>· {it.qty}× {it.nom}</li>
        ))}
      </ul>
      {o.status !== "pret" && (
        <button onClick={onAdvance} className="mt-3 w-full text-xs py-2 rounded-full bg-primary text-primary-foreground">
          {o.status === "en_attente" ? "Démarrer" : "Marquer prêt"}
        </button>
      )}
    </div>
  );
}
