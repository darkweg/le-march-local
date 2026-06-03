import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { getDishesByType } from "@/lib/data";
import { seedKitchenOrders, type KitchenOrder } from "@/lib/restaurant-data";
import { Loader2, ChefHat, Timer, AlertTriangle, CheckCircle2, Clock, Flame, BookOpen, Utensils } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/cuisinier")({ component: Cuisinier });

function Cuisinier() {
  const { id } = Route.useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    api.get<any>(`/boutiques/${id}/`).then(setData);
  }, [id]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  return <CookDashboard data={data} id={id} />;
}

const PRIORITY_COLORS: Record<string, string> = {
  haute: "bg-red-500/20 text-red-300 border-red-500/30",
  normale: "bg-amber-500/15 text-amber-300 border-amber-500/20",
  basse: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
};

function CookDashboard({ data, id }: { data: any; id: string }) {
  const [orders, setOrders] = useState<KitchenOrder[]>(seedKitchenOrders().map(o => ({ ...o, priority: o.origin === "LIVRAISON" ? "haute" : "normale" })));
  const [, force] = useState(0);
  const [view, setView] = useState<"orders" | "recipes">("orders");
  const dishes = getDishesByType(data.business_type);

  useEffect(() => { const t = setInterval(() => force(n => n + 1), 1000); return () => clearInterval(t); }, []);

  const markStarted = (id: string) => setOrders(p => p.map(o => o.id === id ? { ...o, status: "en_preparation" as const } : o));
  const markReady = (id: string) => setOrders(p => p.map(o => o.id === id ? { ...o, status: "pret" as const } : o));

  const activeOrders = orders.filter(o => o.status !== "pret");
  const readyOrders = orders.filter(o => o.status === "pret");

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#121212]/95 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 grid place-items-center"><ChefHat className="size-4 text-white" /></div>
            <div><div className="text-sm font-semibold">Poste Cuisson</div><div className="text-[10px] text-white/40 uppercase tracking-widest">{data.name}</div></div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/20 flex items-center gap-1"><Flame className="size-3" /> Cuisson active</span>
            <Link to="/boutique/$id" params={{ id }} className="text-[10px] text-white/40 hover:text-white px-2.5 py-1 rounded-full border border-white/10">Site</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
        {/* View toggle */}
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => setView("orders")} className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${view === "orders" ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "bg-white/5 text-white/60 hover:text-white"}`}>
            <Utensils className="size-3.5 inline mr-1.5" />Commandes
          </button>
          <button onClick={() => setView("recipes")} className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${view === "recipes" ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "bg-white/5 text-white/60 hover:text-white"}`}>
            <BookOpen className="size-3.5 inline mr-1.5" />Recettes
          </button>
        </div>

        {view === "orders" && (
          <div className="grid lg:grid-cols-2 gap-4">
            {/* Active orders */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-display text-white/80 flex items-center gap-2"><Clock className="size-4 text-orange-400" />À préparer</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-300">{activeOrders.length}</span>
              </div>
              <div className="space-y-3">
                {activeOrders.length === 0 && (
                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8 text-center">
                    <CheckCircle2 className="size-8 text-emerald-400 mx-auto mb-2" />
                    <p className="text-sm text-white/40">Toutes les commandes sont prêtes !</p>
                  </div>
                )}
                {activeOrders.map(o => {
                  const elapsed = Math.floor((Date.now() - (o.expiresAt - 18 * 60_000)) / 1000);
                  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
                  const ss = String(elapsed % 60).padStart(2, "0");
                  const isUrgent = o.origin === "LIVRAISON" && elapsed > 600;
                  const priority = o.origin === "LIVRAISON" ? "haute" : "normale";

                  return (
                    <div key={o.id} className={`rounded-2xl border-l-4 ${isUrgent ? "border-l-red-500" : priority === "haute" ? "border-l-orange-500" : "border-l-amber-500"} bg-white/[0.03] border border-white/[0.06] p-4 transition-all hover:bg-white/[0.05]`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${o.origin === "LIVRAISON" ? "bg-orange-500/20 text-orange-300" : "bg-blue-500/20 text-blue-300"}`}>
                            {o.origin === "LIVRAISON" ? "🛵 LIVRAISON" : `📍 TABLE ${o.table}`}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${PRIORITY_COLORS[priority]}`}>
                            {priority === "haute" ? "Prioritaire" : priority === "normale" ? "Normal" : "Basse"}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-white/40"><Timer className="size-3 inline mr-1" />{mm}:{ss}</span>
                      </div>
                      <div className="space-y-1">
                        {o.items.map((item, i) => (
                          <div key={i} className="flex items-center justify-between text-sm">
                            <span><span className="text-orange-400 font-medium">{item.qty}×</span> {item.nom}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 flex gap-2">
                        {o.status === "en_attente" && (
                          <button onClick={() => markStarted(o.id)} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-medium transition-all active:scale-[0.98]">
                            Démarrer la cuisson
                          </button>
                        )}
                        {o.status === "en_preparation" && (
                          <button onClick={() => markReady(o.id)} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-sm font-medium transition-all active:scale-[0.98]">
                            <CheckCircle2 className="size-4 inline mr-1.5" />Prêt à servir
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Ready orders */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-display text-white/80 flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-400" />Prêtes</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">{readyOrders.length}</span>
              </div>
              <div className="space-y-3">
                {readyOrders.map(o => (
                  <div key={o.id} className="rounded-2xl bg-emerald-500/5 border border-emerald-500/15 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="size-5 text-emerald-400" />
                        <span className="text-sm font-medium">{o.origin === "LIVRAISON" ? "🛵 Livraison" : `📍 Table ${o.table}`}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">Prêt</span>
                    </div>
                    <div className="mt-2 space-y-0.5">
                      {o.items.map((item, i) => (
                        <div key={i} className="text-sm text-white/60"><span className="text-emerald-400">{item.qty}×</span> {item.nom}</div>
                      ))}
                    </div>
                  </div>
                ))}
                {readyOrders.length === 0 && (
                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-8 text-center">
                    <ChefHat className="size-8 text-white/20 mx-auto mb-2" />
                    <p className="text-sm text-white/20">Aucune commande prête</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {view === "recipes" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {dishes.map(d => (
              <div key={d.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden hover:bg-white/[0.05] transition-all">
                <div className="h-32 bg-gradient-to-br from-orange-500/20 to-red-600/20 flex items-center justify-center">
                  <Utensils className="size-10 text-orange-400/40" />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base text-white/90">{d.nom}</h3>
                  <p className="text-[11px] text-white/40 mt-1 line-clamp-2">{d.description}</p>
                  <div className="mt-3 space-y-1">
                    <div className="text-[10px] text-white/30 uppercase tracking-wider">Ingrédients</div>
                    <div className="flex flex-wrap gap-1">
                      {d.ingredients?.map((ing, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/50">{ing}</span>
                      )) || <span className="text-[10px] text-white/20">Non renseigné</span>}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-white/40">{d.calories || "--"} kcal</span>
                    <span className="text-orange-400 font-medium">{d.prix.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
