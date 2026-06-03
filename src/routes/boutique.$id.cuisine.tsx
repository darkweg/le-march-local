import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { getDishesByType, fmtXAF, ingredients } from "@/lib/data";
import { seedKitchenOrders, type KitchenOrder } from "@/lib/restaurant-data";
import { Loader2, ChefHat, Timer, MapPin, AlertTriangle, Bell, UtensilsCrossed, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/cuisine")({ component: Cuisine });

function Cuisine() {
  const { id } = Route.useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    api.get<any>(`/boutiques/${id}/`).then(setData);
  }, [id]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;

  const identity = generateDesign(data);
  const c = identity.palette.colors;

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#1a1a1a]/95 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 grid place-items-center"><ChefHat className="size-4 text-white" /></div>
            <div><div className="font-display text-sm font-semibold">Espace Cuisine</div><div className="text-[10px] text-white/40 uppercase tracking-widest">{data.name}</div></div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 flex items-center gap-1"><Bell className="size-3" /> Cuisine ouverte</span>
            <Link to="/boutique/$id" params={{ id }} className="text-xs text-white/40 hover:text-white">Site</Link>
          </div>
        </div>
      </header>
      <KitchenDashboard data={data} />
    </div>
  );
}

function KitchenDashboard({ data }: { data: any }) {
  const [tab, setTab] = useState<"kds" | "recettes" | "stock">("kds");
  const dishes = getDishesByType(data.business_type);

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      <div className="flex items-center gap-2 mb-6">
        {[["kds", "File cuisine"], ["recettes", "Recettes"], ["stock", "Stock"]].map(([t, l]) => (
          <button key={t} onClick={() => setTab(t as any)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition ${tab === t ? "bg-orange-500 text-white" : "bg-white/5 text-white/60 hover:text-white"}`}>{l}</button>
        ))}
      </div>

      {tab === "kds" && <KDSView />}
      {tab === "recettes" && <RecipesView dishes={dishes} />}
      {tab === "stock" && <StockView />}
    </div>
  );
}

function KDSView() {
  const [orders, setOrders] = useState<KitchenOrder[]>(seedKitchenOrders());
  const [, force] = useState(0);
  useEffect(() => { const t = setInterval(() => force((n) => n + 1), 1000); return () => clearInterval(t); }, []);

  const advance = (id: string) => setOrders((p) => p.map((o) => o.id === id ? { ...o, status: o.status === "en_attente" ? "en_preparation" : o.status === "en_preparation" ? "pret" : "pret" } : o));

  const cols = [
    { id: "en_attente" as const, label: "À démarrer", color: "border-t-orange-500" },
    { id: "en_preparation" as const, label: "En cours", color: "border-t-amber-500" },
    { id: "pret" as const, label: "Prêt", color: "border-t-emerald-500" },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {cols.map((col) => (
        <div key={col.id} className={`rounded-2xl bg-white/[0.03] border border-white/[0.06] border-t-2 ${col.color} p-4 min-h-[60vh]`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/60">{col.label}</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/40">{orders.filter((o) => o.status === col.id).length}</span>
          </div>
          <div className="space-y-3">
            {orders.filter((o) => o.status === col.id).map((o) => {
              const remaining = Math.max(0, Math.floor((o.expiresAt - Date.now()) / 1000));
              const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
              const ss = String(remaining % 60).padStart(2, "0");
              const tagLiv = o.origin === "LIVRAISON";
              return (
                <div key={o.id} className="bg-white/[0.05] rounded-xl p-4 border border-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tagLiv ? "bg-orange-500/20 text-orange-300" : "bg-blue-500/20 text-blue-300"}`}>{tagLiv ? "LIVRAISON" : `TABLE ${o.table}`}</span>
                    {tagLiv && <span className={`text-xs font-mono font-bold ${remaining < 300 ? "text-red-400" : "text-white/60"}`}><Timer className="size-3 inline mr-1" />{mm}:{ss}</span>}
                  </div>
                  <div className="mt-2 space-y-0.5">{o.items.map((it, i) => <div key={i} className="text-sm">· {it.qty}× {it.nom}</div>)}</div>
                  {o.status !== "pret" && (
                    <button onClick={() => advance(o.id)} className="mt-3 w-full py-2 rounded-xl bg-orange-500/80 hover:bg-orange-500 text-white text-xs font-medium transition">
                      {o.status === "en_attente" ? "Démarrer" : "Marquer prêt"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function RecipesView({ dishes }: { dishes: any[] }) {
  const [cost, setCost] = useState(1500);
  const [price, setPrice] = useState(3500);
  const margin = price - cost;
  const pct = price ? Math.round((margin / price) * 100) : 0;
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6">
        <h2 className="font-display text-base text-white/80 mb-4">Constructeur de recette</h2>
        <div className="space-y-4">
          <div><label className="text-xs text-white/40">Nom du plat</label><input placeholder="Ndolé crevettes" className="mt-1 w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none focus:border-orange-500/50" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-xs text-white/40">Coût ingrédients</label><input type="number" value={cost} onChange={(e) => setCost(Number(e.target.value) || 0)} className="mt-1 w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white outline-none focus:border-orange-500/50" /></div>
            <div><label className="text-xs text-white/40">Prix de vente</label><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} className="mt-1 w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white outline-none focus:border-orange-500/50" /></div>
          </div>
          <div className="flex items-center justify-between bg-white/[0.05] rounded-xl px-4 py-3"><span className="text-sm text-white/60">Marge</span><strong className={pct >= 60 ? "text-emerald-400" : pct >= 30 ? "text-amber-400" : "text-red-400"}>{fmtXAF(margin)} · {pct}%</strong></div>
          <div><label className="text-xs text-white/40">Instructions</label><textarea rows={4} placeholder="Étapes de préparation..." className="mt-1 w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none focus:border-orange-500/50" /></div>
          <button className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition">Enregistrer la recette</button>
        </div>
      </div>
      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6">
        <h2 className="font-display text-base text-white/80 mb-4">Recettes existantes</h2>
        <div className="space-y-3">
          {dishes.map((d) => (
            <div key={d.id} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
              <div><div className="text-sm">{d.nom}</div><div className="text-[10px] text-white/40">{d.categorie} · {d.ingredients?.length || 0} ingrédients</div></div>
              <div className="text-right"><div className="text-sm font-semibold">{fmtXAF(d.prix)}</div><div className="text-[10px] text-white/40">{d.calories || "--"} kcal</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StockView() {
  const lowStock = ingredients.filter((i) => i.stock <= i.seuil);
  return (
    <div className="space-y-4">
      {lowStock.length > 0 && (
        <div className="rounded-2xl bg-red-500/5 border border-red-500/20 p-5">
          <h3 className="font-display text-sm text-red-400 inline-flex items-center gap-2"><AlertTriangle className="size-4" /> {lowStock.length} alertes stock</h3>
          <div className="grid sm:grid-cols-2 gap-3 mt-3">
            {lowStock.map((i) => (
              <div key={i.id} className="bg-white/[0.05] rounded-xl px-4 py-3 flex items-center justify-between">
                <div><span className="text-sm">{i.nom}</span><div className="text-[10px] text-white/40">{i.stock} / {i.seuil} seuil</div></div>
                <button className="px-3 py-1.5 rounded-full bg-orange-500 text-white text-[10px] font-medium">Commander</button>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
        <h3 className="font-display text-sm text-white/80 mb-3">Stock OK ({ingredients.length - lowStock.length})</h3>
        <div className="grid sm:grid-cols-3 gap-2">
          {ingredients.filter((i) => i.stock > i.seuil).map((i) => (
            <div key={i.id} className="border border-white/[0.06] rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-sm">{i.nom}</span>
              <span className="text-[10px] text-emerald-400">{i.stock} unités</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
