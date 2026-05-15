import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState, useMemo } from "react";
import { dishes, fmtXAF } from "@/lib/data";
import { dishCosts } from "@/lib/restaurant-data";
import { TrendingUp, TrendingDown, Percent } from "lucide-react";

export const Route = createFileRoute("/marges")({
  head: () => ({ meta: [{ title: "Marges & Coûts — Le Bercail" }] }),
  component: MargesPage,
});

type Row = { id: string; nom: string; ingredients: number; overhead: number; price: number };

function MargesPage() {
  const [rows, setRows] = useState<Row[]>(
    dishes.map((d) => ({
      id: d.id, nom: d.nom,
      ingredients: dishCosts[d.id]?.ingredients ?? 1000,
      overhead: dishCosts[d.id]?.overhead ?? 500,
      price: d.prix,
    })),
  );

  const enriched = useMemo(() =>
    rows.map((r) => {
      const cost = r.ingredients + r.overhead;
      const margin = r.price - cost;
      const pct = r.price ? (margin / r.price) * 100 : 0;
      return { ...r, cost, margin, pct };
    }), [rows]);

  const best = [...enriched].sort((a, b) => b.pct - a.pct)[0];
  const worst = [...enriched].sort((a, b) => a.pct - b.pct)[0];
  const avg = enriched.reduce((s, r) => s + r.pct, 0) / (enriched.length || 1);

  const update = (id: string, key: keyof Row, val: number) =>
    setRows((p) => p.map((r) => (r.id === id ? { ...r, [key]: val } : r)));

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div>
          <div className="text-xs uppercase tracking-widest text-clay">Direction · Comptabilité</div>
          <h1 className="text-3xl font-display text-primary">Marges & Contrôle des coûts</h1>
        </div>

        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          <SummaryCard icon={TrendingUp} label="Plat le plus rentable" value={best?.nom} sub={`${best?.pct.toFixed(1)}% de marge`} tone="success" />
          <SummaryCard icon={TrendingDown} label="Plat le moins rentable" value={worst?.nom} sub={`${worst?.pct.toFixed(1)}% de marge`} tone="destructive" />
          <SummaryCard icon={Percent} label="Marge moyenne globale" value={`${avg.toFixed(1)}%`} sub="Sur l'ensemble du menu" tone="primary" />
        </div>

        <div className="mt-6 bg-card rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[760px]">
              <thead className="bg-muted text-left">
                <tr>
                  <th className="p-3">Plat</th>
                  <th className="p-3">Coût ingrédients (entrepôt)</th>
                  <th className="p-3">Surcoût main-d'œuvre</th>
                  <th className="p-3">Prix de vente</th>
                  <th className="p-3">Marge XAF</th>
                  <th className="p-3">Marge %</th>
                </tr>
              </thead>
              <tbody>
                {enriched.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <td className="p-3 font-medium">{r.nom}</td>
                    <td className="p-3"><NumberCell value={r.ingredients} onChange={(v) => update(r.id, "ingredients", v)} /></td>
                    <td className="p-3"><NumberCell value={r.overhead} onChange={(v) => update(r.id, "overhead", v)} /></td>
                    <td className="p-3"><NumberCell value={r.price} onChange={(v) => update(r.id, "price", v)} /></td>
                    <td className="p-3 font-semibold">{fmtXAF(r.margin)}</td>
                    <td className="p-3"><MarginBadge pct={r.pct} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function NumberCell({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(Number(e.target.value) || 0)}
      className="w-28 rounded-lg border border-input bg-background px-2 py-1 text-sm"
    />
  );
}

function MarginBadge({ pct }: { pct: number }) {
  const tone = pct >= 60 ? "bg-success text-success-foreground" : pct >= 30 ? "bg-warning text-warning-foreground" : "bg-destructive text-destructive-foreground";
  return <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${tone}`}>{pct.toFixed(1)}%</span>;
}

function SummaryCard({ icon: Icon, label, value, sub, tone }: { icon: React.ElementType; label: string; value?: string; sub: string; tone: "success" | "destructive" | "primary" }) {
  const ring = tone === "success" ? "border-success/30 bg-success/5" : tone === "destructive" ? "border-destructive/30 bg-destructive/5" : "border-primary/30 bg-primary/5";
  return (
    <div className={`rounded-2xl border p-5 ${ring}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <Icon className="size-4 text-clay" />
      </div>
      <div className="font-display text-xl mt-1 truncate">{value}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}
