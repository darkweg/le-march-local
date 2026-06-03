import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useEffect, useState } from "react";
import { seedKitchenOrders, type KitchenOrder } from "@/lib/restaurant-data";
import { ingredients, fmtXAF } from "@/lib/data";
import { useRequireRole } from "@/lib/require-auth";
import { ChefHat, Timer, MapPin, AlertTriangle, Bell, Utensils } from "lucide-react";

export const Route = createFileRoute("/cuisine")({
  component: KitchenPage,
});

function KitchenPage() {
  useRequireRole("/cuisine");
  const [tab, setTab] = useState<"kds" | "recettes" | "stock">("kds");

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay flex items-center gap-1"><ChefHat className="size-3.5" /> Écran Cuisine</div>
            <h1 className="text-3xl font-display text-primary">Le Bercail · Live</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-1 rounded-full bg-success/15 text-success flex items-center gap-1"><Bell className="size-3" /> Cuisine ouverte</span>
          </div>
        </div>

        <div className="mt-4 inline-flex bg-card border border-border rounded-full p-1">
          {([["kds", "File d'attente"], ["recettes", "Constructeur"], ["stock", "Alertes stock"]] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`px-4 py-2 rounded-full text-sm ${tab === id ? "bg-primary text-primary-foreground" : ""}`}>{label}</button>
          ))}
        </div>

        {tab === "kds" && <KDSTab />}
        {tab === "recettes" && <RecipeTab />}
        {tab === "stock" && <StockAlertTab />}
      </div>
    </div>
  );
}

function KDSTab() {
  const [orders, setOrders] = useState<KitchenOrder[]>(seedKitchenOrders());
  const [, force] = useState(0);
  useEffect(() => { const t = setInterval(() => force((n) => n + 1), 1000); return () => clearInterval(t); }, []);

  const cols = [
    { id: "en_attente" as const, label: "À démarrer" },
    { id: "en_preparation" as const, label: "En préparation" },
    { id: "pret" as const, label: "Prêt" },
  ];

  const advance = (id: string) => setOrders((p) => p.map((o) => o.id === id ? { ...o, status: o.status === "en_attente" ? "en_preparation" : o.status === "en_preparation" ? "pret" : "pret" } : o));

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-muted-foreground">{orders.length} commandes actives · {orders.filter((o) => o.status === "en_attente").length} en attente</span>
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {cols.map((c) => (
          <div key={c.id} className="bg-muted/60 rounded-2xl p-3 min-h-[50vh]">
            <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-foreground/70">{c.label} ({orders.filter((o) => o.status === c.id).length})</div>
            <div className="grid gap-2 mt-2">
              {orders.filter((o) => o.status === c.id).map((o) => {
                const remaining = Math.max(0, Math.floor((o.expiresAt - Date.now()) / 1000));
                const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
                const ss = String(remaining % 60).padStart(2, "0");
                const tagLiv = o.origin === "LIVRAISON";
                return (
                  <div key={o.id} className="bg-card border border-border rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tagLiv ? "bg-clay text-primary-foreground" : "bg-accent text-accent-foreground"}`}>{tagLiv ? "LIVRAISON" : `SUR PLACE · ${o.table?.toUpperCase()}`}</span>
                      {tagLiv ? <span className={`inline-flex items-center gap-1 text-xs font-semibold ${remaining < 300 ? "text-destructive" : "text-foreground"}`}><Timer className="size-3.5" /> {mm}:{ss}</span> : <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="size-3.5" />Salle</span>}
                    </div>
                    <ul className="mt-2 text-sm space-y-0.5">{o.items.map((it, i) => <li key={i}>· {it.qty}× {it.nom}</li>)}</ul>
                    {o.status !== "pret" && <button onClick={() => advance(o.id)} className="mt-3 w-full text-xs py-2 rounded-full bg-primary text-primary-foreground">{o.status === "en_attente" ? "Démarrer" : "Marquer prêt"}</button>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecipeTab() {
  const [cost, setCost] = useState(1500);
  const [price, setPrice] = useState(3500);
  const margin = price - cost;
  const pct = price ? Math.round((margin / price) * 100) : 0;
  return (
    <div className="mt-6 grid lg:grid-cols-2 gap-6">
      <section className="bg-card rounded-2xl border border-border p-6">
        <h2 className="font-display text-lg text-primary">Constructeur de recette</h2>
        <form className="mt-4 grid gap-3" onSubmit={(e) => e.preventDefault()}>
          <label className="block"><span className="text-xs font-medium">Nom du plat</span><input placeholder="Ndolé crevettes" className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" /></label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="text-xs font-medium">Coût ingrédients (XAF)</span><input type="number" value={cost} onChange={(e) => setCost(Number(e.target.value) || 0)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" /></label>
            <label className="block"><span className="text-xs font-medium">Prix de vente (XAF)</span><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" /></label>
          </div>
          <div className="flex items-center justify-between text-sm bg-muted rounded-xl px-4 py-3">
            <span>Marge estimée</span>
            <strong className={pct >= 60 ? "text-success" : pct >= 30 ? "text-warning-foreground" : "text-destructive"}>{fmtXAF(margin)} · {pct}%</strong>
          </div>
          <label className="block"><span className="text-xs font-medium">Instructions</span><textarea rows={4} placeholder="1. Faire revenir l'huile de palme... 2. Ajouter la pâte d'arachide..." className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" /></label>
          <button className="py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold">Enregistrer la recette</button>
        </form>
      </section>
      <section className="bg-card rounded-2xl border border-border p-6">
        <h2 className="font-display text-lg text-primary">Dernières recettes</h2>
        <div className="mt-4 space-y-3">
          {[["Ndolé", 3, 3500], ["Achu", 2, 4200], ["Poisson braisé", 4, 2800]].map(([nom, ingr, cout]) => (
            <div key={String(nom)} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div><div className="font-medium text-sm">{String(nom)}</div><div className="text-xs text-muted-foreground">{ingr} ingrédients</div></div>
              <div className="text-sm font-semibold">{fmtXAF(cout as number)}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StockAlertTab() {
  const lowStock = ingredients.filter((i) => i.stock <= i.seuil);
  const okStock = ingredients.filter((i) => i.stock > i.seuil);
  return (
    <div className="mt-6">
      {lowStock.length > 0 && (
        <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-5 mb-4">
          <h2 className="font-display text-base text-destructive inline-flex items-center gap-2"><AlertTriangle className="size-5" /> {lowStock.length} ingrédients sous seuil</h2>
          <div className="grid sm:grid-cols-2 gap-2 mt-3">
            {lowStock.map((i) => (
              <div key={i.id} className="bg-card border border-destructive/20 rounded-xl px-4 py-3 flex items-center justify-between">
                <div><span className="font-medium text-sm">{i.nom}</span><div className="text-xs text-muted-foreground">Stock: {i.stock} / Seuil: {i.seuil}</div></div>
                <button className="px-3 py-1.5 rounded-full bg-destructive text-destructive-foreground text-xs font-medium">Commander</button>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="bg-card border border-border rounded-2xl p-5">
        <h2 className="font-display text-base text-primary">Stock OK ({okStock.length})</h2>
        <div className="grid sm:grid-cols-3 gap-2 mt-3">
          {okStock.map((i) => (
            <div key={i.id} className="border border-border rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-sm">{i.nom}</span>
              <span className="text-xs text-success">{i.stock} unités</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
