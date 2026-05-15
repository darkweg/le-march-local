import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { dishes, fmtXAF } from "@/lib/data";
import { seedTables } from "@/lib/restaurant-data";
import { MapPin, Send, Plus, Minus, Utensils } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/menu/$tableId")({
  head: ({ params }) => ({ meta: [{ title: `Menu · ${params.tableId} — Le Bercail` }] }),
  component: ScanMenu,
});

function ScanMenu() {
  const { tableId } = Route.useParams();
  const table = seedTables.find((t) => t.id === tableId)?.nom ?? `Table ${tableId}`;
  const [cart, setCart] = useState<Record<string, number>>({});

  const total = dishes.reduce((s, d) => s + (cart[d.id] || 0) * d.prix, 0);
  const qty = Object.values(cart).reduce((a, b) => a + b, 0);
  const inc = (id: string) => setCart((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
  const dec = (id: string) => setCart((p) => ({ ...p, [id]: Math.max(0, (p[id] || 0) - 1) }));

  return (
    <div className="min-h-screen bg-muted/30 pb-32">
      <header className="bg-primary text-primary-foreground px-4 py-4">
        <div className="mx-auto max-w-md flex items-center gap-2">
          <span className="size-9 rounded-xl bg-accent text-accent-foreground grid place-items-center font-display">A</span>
          <div className="leading-tight">
            <div className="font-display text-lg">Le Bercail</div>
            <div className="text-[10px] opacity-80 uppercase tracking-widest">AfroBoutique</div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-md px-3 py-4">
        <div className="bg-accent/30 border border-accent rounded-2xl px-4 py-3 flex items-center gap-3">
          <MapPin className="size-5 text-clay" />
          <div className="text-sm">
            <div className="font-semibold">Commande sur place — {table}</div>
            <div className="text-xs text-muted-foreground">Votre commande sera envoyée directement à la cuisine.</div>
          </div>
        </div>

        <h1 className="mt-5 font-display text-2xl text-primary inline-flex items-center gap-2">
          <Utensils className="size-5" /> Notre carte
        </h1>

        <div className="mt-3 grid gap-2">
          {dishes.map((d) => {
            const q = cart[d.id] || 0;
            return (
              <div key={d.id} className="bg-card border border-border rounded-2xl p-3 flex gap-3">
                <img src={d.image} alt="" className="size-20 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{d.nom}</div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{d.description}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-sm font-semibold">{fmtXAF(d.prix)}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => dec(d.id)} disabled={q === 0} className="size-9 grid place-items-center rounded-full bg-muted disabled:opacity-30"><Minus className="size-4" /></button>
                      <span className="w-5 text-center text-sm font-semibold">{q}</span>
                      <button onClick={() => inc(d.id)} className="size-9 grid place-items-center rounded-full bg-primary text-primary-foreground"><Plus className="size-4" /></button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-card border-t border-border p-3">
        <div className="mx-auto max-w-md flex items-center gap-3">
          <div className="flex-1">
            <div className="text-[10px] uppercase text-muted-foreground">{table} · {qty} article{qty > 1 ? "s" : ""}</div>
            <div className="font-display text-lg">{fmtXAF(total)}</div>
          </div>
          <button
            disabled={qty === 0}
            onClick={() => { toast.success(`Commande envoyée — ${table}`); setCart({}); }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-40"
          >
            <Send className="size-4" /> Envoyer en cuisine
          </button>
        </div>
      </div>
    </div>
  );
}
