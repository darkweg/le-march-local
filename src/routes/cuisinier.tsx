import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState, useEffect } from "react";
import { useRequireRole } from "@/lib/require-auth";
import { seedKitchenOrders, type KitchenOrder } from "@/lib/restaurant-data";
import { ChefHat, Timer, CheckCircle2, Clock, Utensils, Flame } from "lucide-react";

export const Route = createFileRoute("/cuisinier")({ component: CuisinierPage });

function CuisinierPage() {
  useRequireRole("/cuisinier");
  const [orders, setOrders] = useState<KitchenOrder[]>(seedKitchenOrders().map(o => ({ ...o, priority: "normale" })));
  const [, force] = useState(0);
  useEffect(() => { const t = setInterval(() => force(n => n + 1), 1000); return () => clearInterval(t); }, []);

  const markStarted = (id: string) => setOrders(p => p.map(o => o.id === id ? { ...o, status: "en_preparation" as const } : o));
  const markReady = (id: string) => setOrders(p => p.map(o => o.id === id ? { ...o, status: "pret" as const } : o));

  const activeOrders = orders.filter(o => o.status !== "pret");
  const readyOrders = orders.filter(o => o.status === "pret");

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay flex items-center gap-1"><ChefHat className="size-3.5" /> Poste de Cuisson</div>
            <h1 className="text-3xl font-display text-primary">Cuisinier · Live</h1>
          </div>
          <span className="text-xs px-2 py-1 rounded-full bg-success/15 text-success flex items-center gap-1"><Flame className="size-3" /> Cuisson active</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-sm font-display text-primary flex items-center gap-2 mb-3"><Clock className="size-4 text-clay" />À préparer ({activeOrders.length})</h2>
            <div className="space-y-3">
              {activeOrders.map(o => {
                const elapsed = Math.floor((Date.now() - (o.expiresAt - 18 * 60_000)) / 1000);
                const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
                const ss = String(elapsed % 60).padStart(2, "0");
                return (
                  <div key={o.id} className="bg-card border border-border rounded-2xl p-4 border-l-4 border-l-orange-500">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-600">{o.origin === "LIVRAISON" ? "LIVRAISON" : `TABLE ${o.table}`}</span>
                      <span className="text-xs font-mono text-muted-foreground"><Timer className="size-3 inline mr-1" />{mm}:{ss}</span>
                    </div>
                    <div className="space-y-1">{o.items.map((item, i) => <div key={i} className="text-sm"><span className="text-orange-500 font-medium">{item.qty}×</span> {item.nom}</div>)}</div>
                    <div className="mt-3">
                      {o.status === "en_attente" && <button onClick={() => markStarted(o.id)} className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition">Démarrer la cuisson</button>}
                      {o.status === "en_preparation" && <button onClick={() => markReady(o.id)} className="w-full py-3 rounded-xl bg-success text-success-foreground text-sm font-medium hover:bg-success/90 transition"><CheckCircle2 className="size-4 inline mr-1.5" />Prêt à servir</button>}
                    </div>
                  </div>
                );
              })}
              {activeOrders.length === 0 && <div className="bg-card border border-border rounded-2xl p-8 text-center"><CheckCircle2 className="size-8 text-success mx-auto mb-2" /><p className="text-sm text-muted-foreground">Toutes les commandes sont prêtes !</p></div>}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-display text-primary flex items-center gap-2 mb-3"><CheckCircle2 className="size-4 text-success" />Prêtes ({readyOrders.length})</h2>
            <div className="space-y-3">
              {readyOrders.map(o => (
                <div key={o.id} className="bg-success/5 border border-success/20 rounded-2xl p-4">
                  <div className="flex items-center gap-2"><CheckCircle2 className="size-5 text-success" /><span className="text-sm font-medium">{o.origin === "LIVRAISON" ? "Livraison" : `Table ${o.table}`}</span></div>
                  <div className="mt-1 space-y-0.5">{o.items.map((item, i) => <div key={i} className="text-sm text-muted-foreground"><span className="text-success">{item.qty}×</span> {item.nom}</div>)}</div>
                </div>
              ))}
              {readyOrders.length === 0 && <div className="bg-card border border-border rounded-2xl p-8 text-center"><Utensils className="size-8 text-muted-foreground/20 mx-auto mb-2" /><p className="text-sm text-muted-foreground/40">Aucune commande prête</p></div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
