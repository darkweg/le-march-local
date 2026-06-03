import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { getDishesByType, fmtXAF } from "@/lib/data";
import { seedTables } from "@/lib/restaurant-data";
import { Loader2, ClipboardList, Plus, Minus, Send, Printer, ChefHat, User, Clock } from "lucide-react";

type TableSt = { id: string; nom: string; status: "libre" | "occupée" | "réservée" | "commande"; guests?: number; num: number };

export const Route = createFileRoute("/boutique/$id/serveur")({ component: Serveur });

function Serveur() {
  const { id } = Route.useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => { api.get<any>(`/boutiques/${id}/`).then(setData); }, [id]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  return <ServeurDashboard data={data} id={id} />;
}

function ServeurDashboard({ data, id }: { data: any; id: string }) {
  const [tables, setTables] = useState<TableSt[]>(seedTables.map((t, i) => ({ ...t, status: "libre" as const, num: i + 1 })));
  const [selected, setSelected] = useState<TableSt | null>(null);
  const dishes = getDishesByType(data.business_type);
  const [order, setOrder] = useState<{ id: string; nom: string; qty: number; price: number }[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const addItem = (d: any) => setOrder((o) => { const ex = o.find((i) => i.id === d.id); return ex ? o.map((i) => i.id === d.id ? { ...i, qty: i.qty + 1 } : i) : [...o, { id: d.id, nom: d.nom, qty: 1, price: d.prix }]; });
  const rmItem = (id: string) => setOrder((o) => o.map((i) => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter((i) => i.qty > 0));
  const total = order.reduce((s, i) => s + i.qty * i.price, 0);

  const sendOrder = () => { if (!selected || !order.length) return; setTables((prev) => prev.map((t) => t.num === selected.num ? { ...t, status: "occupée" as const } : t)); setOrder([]); setMenuOpen(false); };

  const statusColors: Record<string, string> = { libre: "border-emerald-500/30 bg-emerald-500/5", occupée: "border-orange-500/30 bg-orange-500/5", réservée: "border-blue-500/30 bg-blue-500/5", commande: "border-amber-500/30 bg-amber-500/5" };

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0f0f13]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 grid place-items-center"><ClipboardList className="size-4 text-black" /></div>
            <div><div className="font-display text-sm font-semibold">Service en salle</div><div className="text-[10px] text-white/40 uppercase tracking-widest">{data.name}</div></div>
          </div>
          <div className="flex items-center gap-2"><Link to="/boutique/$id" params={{ id }} className="text-xs text-white/40 hover:text-white">Site</Link></div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-sm font-display text-white/80 mb-3">Tables</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {tables.map((t) => (
                <button key={t.id} onClick={() => { setSelected(t); setMenuOpen(true); }}
                  className={`rounded-xl border p-4 text-center transition hover:scale-[1.02] ${statusColors[t.status] || ""} ${selected?.num === t.num ? "ring-2 ring-sky-400" : ""}`}>
                  <div className="text-lg font-bold">{t.num}</div>
                  <div className="text-[10px] mt-1 capitalize">{t.status}</div>
                  {t.guests && <div className="text-[10px] text-white/40 mt-0.5"><User className="size-2.5 inline mr-1" />{t.guests}</div>}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 sticky top-24">
            <h3 className="font-display text-sm text-white/80 mb-3">Commande {selected ? `Table ${selected.num}` : ""}</h3>
            {menuOpen ? (
              <>
                <div className="space-y-1 max-h-40 overflow-y-auto mb-3">
                  {dishes.map((d) => (
                    <button key={d.id} onClick={() => addItem(d)} className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/[0.05] text-sm">
                      <span>{d.nom}</span><span className="text-white/40 text-xs">{fmtXAF(d.prix)}</span>
                    </button>
                  ))}
                </div>
                <div className="border-t border-white/[0.06] pt-3 space-y-2">
                  {order.map((i) => (
                    <div key={i.id} className="flex items-center justify-between text-sm">
                      <span>{i.qty}× {i.nom}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white/40">{fmtXAF(i.qty * i.price)}</span>
                        <button onClick={() => rmItem(i.id)} className="size-6 rounded-full bg-white/5 grid place-items-center hover:bg-red-500/20"><Minus className="size-3" /></button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between font-semibold"><span>Total</span><span>{fmtXAF(total)}</span></div>
                <button onClick={sendOrder} disabled={!order.length} className="mt-3 w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-30 text-white font-medium text-sm inline-flex items-center justify-center gap-2"><Send className="size-4" /> Envoyer en cuisine</button>
              </>
            ) : (
              <p className="text-xs text-white/30">Sélectionnez une table pour commander</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
