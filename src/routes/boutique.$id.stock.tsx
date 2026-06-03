import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { ingredients, fmtXAF } from "@/lib/data";
import { Loader2, Package, AlertTriangle, TrendingDown, Plus, Search, ArrowUpDown, Truck } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/stock")({ component: Stock });

function Stock() {
  const { id } = Route.useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => { api.get<any>(`/boutiques/${id}/`).then(setData); }, [id]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  return <StockDashboard data={data} id={id} />;
}

function StockDashboard({ data, id }: { data: any; id: string }) {
  const [items, setItems] = useState(ingredients);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<"nom" | "stock" | "seuil">("nom");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const filtered = items
    .filter((i) => i.nom.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortKey]; const bv = b[sortKey];
      const cmp = typeof av === "string" ? av.localeCompare(bv as string) : (av as number) - (bv as number);
      return sortDir === "asc" ? cmp : -cmp;
    });

  const lowStock = items.filter((i) => i.stock <= i.seuil);
  const totalVal = items.reduce((s, i) => s + i.stock * i.prix, 0);

  const toggleSort = (k: typeof sortKey) => { if (sortKey === k) setSortDir((d) => d === "asc" ? "desc" : "asc"); else { setSortKey(k); setSortDir("asc"); } };

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0b0b0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 grid place-items-center"><Package className="size-4 text-white" /></div>
            <div><div className="font-display text-sm font-semibold">Gestion des stocks</div><div className="text-[10px] text-white/40 uppercase tracking-widest">{data.name}</div></div>
          </div>
          <Link to="/boutique/$id" params={{ id }} className="text-xs text-white/40 hover:text-white">Site</Link>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-6">
        {/* KPI row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: Package, label: "Articles en stock", value: items.length.toString(), color: "from-emerald-400 to-emerald-600" },
            { icon: AlertTriangle, label: "Alertes stock bas", value: lowStock.length.toString(), color: "from-red-400 to-red-600" },
            { icon: TrendingDown, label: "Valeur totale", value: fmtXAF(totalVal), color: "from-blue-400 to-blue-600" },
          ].map((k) => (
            <div key={k.label} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
              <div className="flex items-center justify-between"><span className="text-[10px] text-white/40">{k.label}</span><div className={`size-7 rounded-lg bg-gradient-to-br ${k.color} grid place-items-center`}><k.icon className="size-3.5 text-black" /></div></div>
              <div className="mt-2 font-display text-xl">{k.value}</div>
            </div>
          ))}
        </div>

        {/* Search + add */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/20" />
            <input placeholder="Rechercher un article..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none focus:border-emerald-500/50" />
          </div>
          <button className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-medium inline-flex items-center gap-2"><Plus className="size-3.5" /> Ajouter</button>
        </div>

        {/* Table */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {(["nom", "stock", "seuil"] as const).map((k) => (
                  <th key={k} className="text-left py-3 px-4 text-[10px] text-white/40 uppercase tracking-wider cursor-pointer hover:text-white/80" onClick={() => toggleSort(k)}>
                    <span className="inline-flex items-center gap-1">{k === "nom" ? "Article" : k === "stock" ? "Stock" : "Seuil"}{sortKey === k && <ArrowUpDown className="size-3" />}</span>
                  </th>
                ))}
                <th className="text-right py-3 px-4 text-[10px] text-white/40 uppercase tracking-wider">Prix unitaire</th>
                <th className="text-right py-3 px-4 text-[10px] text-white/40 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((i) => (
                <tr key={i.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                  <td className="py-3 px-4 font-medium">{i.nom}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${i.stock <= i.seuil ? "bg-red-500/15 text-red-300" : "bg-emerald-500/15 text-emerald-300"}`}>{i.stock}</span>
                  </td>
                  <td className="py-3 px-4 text-white/40">{i.seuil}</td>
                  <td className="py-3 px-4 text-right">{fmtXAF(i.prix)}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="size-8 rounded-lg border border-white/[0.1] hover:bg-emerald-500/10 hover:border-emerald-500/30 grid place-items-center transition"><Truck className="size-3.5 text-white/40" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
