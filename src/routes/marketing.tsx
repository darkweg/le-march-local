import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { TrendingUp, Users, ShoppingBag, Eye } from "lucide-react";
import { Price } from "@/lib/currency";

export const Route = createFileRoute("/marketing")({
  head: () => ({ meta: [{ title: "Visibilité AfroBoutique Boost" }] }),
  component: MarketingPanel,
});

const trend = [12, 18, 22, 19, 28, 34, 41, 38, 52, 60, 58, 71, 84, 92];
const acqui = [2, 4, 3, 6, 5, 9, 8, 12, 11, 15, 18, 22, 20, 28];

function Spark({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const w = 280, h = 80;
  const step = w / (data.length - 1);
  const pts = data.map((d, i) => `${i * step},${h - (d / max) * h}`).join(" ");
  const area = `0,${h} ${pts} ${w},${h}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-20">
      <polygon points={area} fill={color} opacity="0.15" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function MetricCard({
  icon: Icon, title, value, delta, data, color,
}: { icon: typeof Eye; title: string; value: React.ReactNode; delta: string; data: number[]; color: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><Icon className="size-3.5" /> {title}</span>
        <span className="text-[11px] text-success font-semibold">{delta}</span>
      </div>
      <div className="mt-2 font-display text-3xl text-primary">{value}</div>
      <div className="mt-3"><Spark data={data} color={color} /></div>
    </div>
  );
}

function MarketingPanel() {
  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="text-xs uppercase tracking-widest text-clay">SaaS Visibility</div>
        <h1 className="text-3xl font-display text-primary">Visibilité AfroBoutique Boost</h1>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Vos données de croissance offertes par la plateforme. Toute cette visibilité est <strong>gratuite</strong> —
          aucun budget publicitaire investi.
        </p>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <MetricCard
            icon={Eye}
            title="Impressions fournies gratuitement"
            value="42 380"
            delta="+ 28% ce mois"
            data={trend}
            color="hsl(var(--primary, 155 30% 30%))"
          />
          <MetricCard
            icon={Users}
            title="Nouveaux clients via Achat Groupé"
            value="184"
            delta="+ 42% ce mois"
            data={acqui}
            color="oklch(0.62 0.13 45)"
          />
          <MetricCard
            icon={ShoppingBag}
            title="CA additionnel · Recommandations Voisins"
            value={<Price xaf={2_450_000} showBase={false} />}
            delta="+ 15% ce mois"
            data={trend.map((x) => x * 1.4)}
            color="oklch(0.78 0.15 85)"
          />
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 mt-4 grid md:grid-cols-3 gap-4">
          <div>
            <div className="text-xs text-muted-foreground">CA additionnel (mois)</div>
            <Price xaf={2_450_000} className="font-display text-2xl text-primary block mt-1" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Paniers groupés finalisés</div>
            <div className="font-display text-2xl">37</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Vidéos UGC publiées</div>
            <div className="font-display text-2xl">12</div>
          </div>
        </div>

        <section className="mt-6 bg-forest-gradient text-primary-foreground rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80"><TrendingUp className="size-3.5" /> Insight</div>
          <p className="mt-2 font-display text-xl">
            73% de vos nouveaux clients sont arrivés sans aucune publicité — uniquement via la découverte AfroBoutique,
            l'achat groupé et les recommandations entre boutiques voisines.
          </p>
        </section>
      </div>
    </div>
  );
}
