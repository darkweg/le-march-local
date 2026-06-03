import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState } from "react";
import { useRequireRole } from "@/lib/require-auth";
import { dishes, fmtXAF } from "@/lib/data";
import { seedTables } from "@/lib/restaurant-data";
import { Send, Minus, Plus, Coffee } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/serveur")({
  head: () => ({ meta: [{ title: "Prise de Commande — Serveur" }] }),
  component: WaiterPage,
});

function WaiterPage() {
  useRequireRole("/serveur");
  const [table, setTable] = useState(seedTables[0].id);
  const [cart, setCart] = useState<Record<string, number>>({});
  const tableLabel = seedTables.find((t) => t.id === table)?.nom;
  const total = dishes.reduce((s, d) => s + (cart[d.id] || 0) * d.prix, 0);
  const totalQty = Object.values(cart).reduce((a, b) => a + b, 0);

  const inc = (id: string) => setCart((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
  const dec = (id: string) => setCart((p) => ({ ...p, [id]: Math.max(0, (p[id] || 0) - 1) }));

  const send = () => {
    if (totalQty === 0) return;
    toast.success(`Commande envoyée à la cuisine — ${tableLabel}`);
    setCart({});
  };

  return (
    <div className="min-h-screen bg-muted/30 pb-32">
      <SiteHeader />
      <div className="mx-auto max-w-md px-3 py-4">
        <div className="text-xs uppercase tracking-widest text-clay">Serveur · Prise de commande</div>
        <h1 className="text-2xl font-display text-primary">Salle</h1>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {seedTables.map((t) => {
            const active = t.id === table;
            return (
              <button
                key={t.id}
                onClick={() => setTable(t.id)}
                className={`aspect-square rounded-2xl border-2 grid place-items-center text-center text-xs font-semibold ${
                  active ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground"
                }`}
              >
                <Coffee className="size-5 mb-1 mx-auto" />
                {t.nom}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-2">
          {dishes.map((d) => {
            const qty = cart[d.id] || 0;
            return (
              <div key={d.id} className="bg-card border border-border rounded-2xl p-3 flex items-center gap-3">
                <img src={d.image} alt="" className="size-14 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{d.nom}</div>
                  <div className="text-xs text-muted-foreground">{fmtXAF(d.prix)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => dec(d.id)} disabled={qty === 0} className="size-11 grid place-items-center rounded-full bg-muted disabled:opacity-30">
                    <Minus className="size-5" />
                  </button>
                  <span className="w-6 text-center font-semibold">{qty}</span>
                  <button onClick={() => inc(d.id)} className="size-11 grid place-items-center rounded-full bg-primary text-primary-foreground">
                    <Plus className="size-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-card border-t border-border p-3">
        <div className="mx-auto max-w-md flex items-center gap-3">
          <div className="flex-1">
            <div className="text-[10px] uppercase text-muted-foreground">{tableLabel} · {totalQty} article{totalQty > 1 ? "s" : ""}</div>
            <div className="font-display text-lg">{fmtXAF(total)}</div>
          </div>
          <button
            onClick={send}
            disabled={totalQty === 0}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-40"
          >
            <Send className="size-4" /> Envoyer cuisine
          </button>
        </div>
      </div>
    </div>
  );
}
