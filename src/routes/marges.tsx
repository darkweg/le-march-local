import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState, useMemo } from "react";
import { dishes, fmtXAF } from "@/lib/data";
import { dishCosts } from "@/lib/restaurant-data";
import { useRequireRole } from "@/lib/require-auth";
import { TrendingUp, TrendingDown, Percent, Download, BarChart3, ArrowUpDown } from "lucide-react";

export const Route = createFileRoute("/marges")({ component: MargesPage });

type Row = { id: string; nom: string; ingredients: number; overhead: number; price: number };

function MargesPage() {
  useRequireRole("/marges");
  const [period, setPeriod] = useState<"7j" | "30j" | "12m">("30j");
  const [sortKey, setSortKey] = useState<string>("pct");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [rows, setRows] = useState<Row[]>(
    dishes.map((d) => ({
      id: d.id, nom: d.nom,
      ingredients: dishCosts[d.id]?.ingredients ?? 1000,
      overhead: dishCosts[d.id]?.overhead ?? 500,
      price: d.prix,
    })),
  );

  const enriched = useMemo(() =>
    rows.map((r) => { const cost = r.ingredients + r.overhead; const margin = r.price - cost; const pct = r.price ? (margin / r.price) * 100 : 0; return { ...r, cost, margin, pct }; }),
    [rows]);

  const sorted = useMemo(() => {
    const arr = [...enriched];
    arr.sort((a, b) => {
      const va = (a as any)[sortKey] ?? 0;
      const vb = (b as any)[sortKey] ?? 0;
      return sortDir === "desc" ? vb - va : va - vb;
    });
    return arr;
  }, [enriched, sortKey, sortDir]);

  const best = [...enriched].sort((a, b) => b.pct - a.pct)[0];
  const worst = [...enriched].sort((a, b) => a.pct - b.pct)[0];
  const avg = enriched.reduce((s, r) => s + r.pct, 0) / (enriched.length || 1);

  const toggleSort = (key: string) => { if (sortKey === key) setSortDir((d) => (d === "desc" ? "asc" : "desc")); else { setSortKey(key); setSortDir("desc"); } };

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Direction · Comptabilité</div>
            <h1 className="text-3xl font-display text-primary">Marges & Contrôle des coûts</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-card border border-border rounded-full p-0.5">
              {(["7j", "30j", "12m"] as const).map((p) => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${period === p ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{p}</button>
              ))}
            </div>
            <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5"><Download className="size-3.5" /> Export</button>
          </div>
        </div>

        {/* Bar chart mini */}
        <div className="mt-6 bg-card border border-border rounded-2xl p-5">
          <h2 className="font-display text-sm text-primary mb-4">Marges par plat</h2>
          <div className="flex items-end gap-2 h-32">
            {enriched.map((r) => (
              <div key={r.id} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] text-muted-foreground">{r.pct.toFixed(0)}%</span>
                <div className="w-full rounded-t-md transition-all duration-500" style={{ height: `${Math.max(r.pct, 5)}%`, backgroundColor: r.pct >= 60 ? "hsl(142 76% 36%)" : r.pct >= 30 ? "hsl(38 92% 50%)" : "hsl(0 72% 51%)" }} />
                <span className="text-[8px] text-muted-foreground truncate w-full text-center">{r.nom.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-success/30 bg-success/5 p-5">
            <div className="flex items-center justify-between"><span className="text-xs text-muted-foreground">Plat le plus rentable</span><TrendingUp className="size-4 text-clay" /></div>
            <div className="font-display text-xl mt-1 truncate">{best?.nom}</div>
            <div className="text-xs text-muted-foreground">{best?.pct.toFixed(1)}% de marge</div>
          </div>
          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5">
            <div className="flex items-center justify-between"><span className="text-xs text-muted-foreground">Plat le moins rentable</span><TrendingDown className="size-4 text-clay" /></div>
            <div className="font-display text-xl mt-1 truncate">{worst?.nom}</div>
            <div className="text-xs text-muted-foreground">{worst?.pct.toFixed(1)}% de marge</div>
          </div>
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
            <div className="flex items-center justify-between"><span className="text-xs text-muted-foreground">Marge moyenne globale</span><Percent className="size-4 text-clay" /></div>
            <div className="font-display text-xl mt-1">{avg.toFixed(1)}%</div>
            <div className="text-xs text-muted-foreground">Sur l'ensemble du menu</div>
          </div>
        </div>

        <div className="mt-6 bg-card rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[760px]">
              <thead className="bg-muted text-left">
                <tr>
                  {[{ key: "nom", label: "Plat" }, { key: "ingredients", label: "Coût ingrédients" }, { key: "overhead", label: "Main-d'œuvre" }, { key: "price", label: "Prix vente" }, { key: "margin", label: "Marge XAF" }, { key: "pct", label: "Marge %" }].map(({ key, label }) => (
                    <th key={key} className="p-3 cursor-pointer hover:text-foreground" onClick={() => toggleSort(key)}>
                      <span className="inline-flex items-center gap-1">{label}<ArrowUpDown className="size-3" /></span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <td className="p-3 font-medium">{r.nom}</td>
                    <td className="p-3"><input type="number" value={r.ingredients} onChange={(e) => setRows((p) => p.map((x) => x.id === r.id ? { ...x, ingredients: Number(e.target.value) || 0 } : x))} className="w-28 rounded-lg border border-input bg-background px-2 py-1 text-sm" /></td>
                    <td className="p-3"><input type="number" value={r.overhead} onChange={(e) => setRows((p) => p.map((x) => x.id === r.id ? { ...x, overhead: Number(e.target.value) || 0 } : x))} className="w-28 rounded-lg border border-input bg-background px-2 py-1 text-sm" /></td>
                    <td className="p-3"><input type="number" value={r.price} onChange={(e) => setRows((p) => p.map((x) => x.id === r.id ? { ...x, price: Number(e.target.value) || 0 } : x))} className="w-28 rounded-lg border border-input bg-background px-2 py-1 text-sm" /></td>
                    <td className="p-3 font-semibold">{fmtXAF(r.margin)}</td>
                    <td className="p-3"><span className={`text-xs font-bold px-2.5 py-1 rounded-full ${r.pct >= 60 ? "bg-success text-success-foreground" : r.pct >= 30 ? "bg-warning text-warning-foreground" : "bg-destructive text-destructive-foreground"}`}>{r.pct.toFixed(1)}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t border-border text-[10px] text-muted-foreground">Période : {period === "7j" ? "7 jours" : period === "30j" ? "30 jours" : "12 mois"}</div>
        </div>
      </div>
    </div>
  );
}
