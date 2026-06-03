import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { generateDesign } from "@/lib/design";
import { getDishesByType, fmtXAF } from "@/lib/data";
import { Loader2, TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Star, BarChart3, Download, ChevronRight, MapPin, Clock, Award } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/directeur")({ component: Directeur });

const AKJP = new Intl.NumberFormat("fr-FR");

function Directeur() {
  const { id } = Route.useParams();
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    if (authLoading) return;
    api.get<any>(`/boutiques/${id}/`).then(setData);
  }, [id, authLoading]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;

  const identity = generateDesign(data);
  const c = identity.palette.colors;
  const dishes = getDishesByType(data.business_type);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 grid place-items-center text-black text-sm font-bold">{data.name.charAt(0)}</div>
            <div><div className="font-display text-sm font-semibold">{data.name}</div><div className="text-[10px] text-white/40 uppercase tracking-widest">Tableau de bord</div></div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">En ligne</span>
            <Link to="/boutique/$id" params={{ id }} className="text-xs text-white/40 hover:text-white px-3 py-1.5 rounded-full border border-white/10">Voir le site</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-amber-400/80">Executive Overview</div>
            <h1 className="text-3xl font-display mt-1">Direction · {data.name}</h1>
          </div>
          <button className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-white/60 hover:text-white inline-flex items-center gap-2"><Download className="size-3.5" /> Rapport PDF</button>
        </div>

        {/* KPI Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: DollarSign, label: "Chiffre d'affaires (mois)", value: `${AKJP.format(2840000)} FCFA`, trend: "+18%", up: true, color: "from-emerald-400 to-emerald-600" },
            { icon: TrendingUp, label: "Bénéfice net", value: `${AKJP.format(1004280)} FCFA`, trend: "+12%", up: true, color: "from-blue-400 to-blue-600" },
            { icon: Users, label: "Clients totaux", value: "89", trend: "+24%", up: true, color: "from-violet-400 to-violet-600" },
            { icon: ShoppingCart, label: "Commandes (mois)", value: "142", trend: "+8%", up: true, color: "from-amber-400 to-amber-600" },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-white/40">{k.label}</span>
                <div className={`size-8 rounded-lg bg-gradient-to-br ${k.color} grid place-items-center`}><k.icon className="size-4 text-black" /></div>
              </div>
              <div className="mt-3 font-display text-2xl">{k.value}</div>
              <div className={`mt-1 text-xs inline-flex items-center gap-1 ${k.up ? "text-emerald-400" : "text-red-400"}`}>{k.up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}{k.trend}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="mt-6 grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
            <h3 className="font-display text-sm text-white/80 mb-4">Évolution du chiffre d'affaires (30j)</h3>
            <div className="flex items-end gap-2 h-40">
              {[28, 35, 22, 48, 52, 38, 45, 62, 58, 42, 55, 68, 72, 60].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-md bg-gradient-to-t from-amber-500/40 to-amber-400/20 transition-all duration-500" style={{ height: `${h}%` }} />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
            <h3 className="font-display text-sm text-white/80 mb-4">Meilleures ventes</h3>
            <div className="space-y-3">
              {dishes.slice(0, 5).map((d, i) => (
                <div key={d.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><span className="text-[10px] text-white/20 w-4">{i + 1}.</span><span className="text-sm">{d.nom}</span></div>
                  <div className="flex items-center gap-2"><span className="text-xs text-white/60">{d.prix.toLocaleString()} FCFA</span><Star className="size-3 text-amber-400 fill-amber-400" /></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-transparent to-emerald-500/10 border border-white/[0.06] p-6">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-amber-400/60"><Award className="size-3.5" /> AI Insights</div>
          <div className="mt-3 grid md:grid-cols-3 gap-4">
            {[
              { title: "Plat à optimiser", desc: "Le Ndolé a une marge de 22% — suggéré : augmenter le prix de 500 FCFA pour atteindre 35%", icon: TrendingDown },
              { title: "Demande prédite", desc: "Le Poisson braisé devrait augmenter de 40% ce weekend — prévoyez le stock", icon: BarChart3 },
              { title: "Heure de pointe", desc: "12h30-13h15 concentre 38% des commandes — ajustez les effectifs cuisine", icon: Clock },
            ].map((ins) => (
              <div key={ins.title} className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.05]">
                <ins.icon className="size-4 text-amber-400 mb-2" />
                <div className="text-xs font-semibold text-white/80">{ins.title}</div>
                <div className="text-[11px] text-white/40 mt-1">{ins.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Financial table */}
        <div className="mt-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
          <h3 className="font-display text-sm text-white/80 mb-4">Rapport financier</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-white/[0.06]"><th className="text-left py-3 text-[10px] text-white/40 uppercase tracking-wider">Indicateur</th><th className="text-right py-3 text-[10px] text-white/40 uppercase tracking-wider">Valeur</th><th className="text-right py-3 text-[10px] text-white/40 uppercase tracking-wider">Variation</th></tr></thead>
              <tbody>
                {[
                  { label: "Revenu brut", value: `${AKJP.format(2840000)} FCFA`, variation: "+18%" },
                  { label: "Commission plateforme (14,2%)", value: `${AKJP.format(403280)} FCFA`, variation: "+14%" },
                  { label: "Payouts livreurs", value: `${AKJP.format(312500)} FCFA`, variation: "+22%" },
                  { label: "Coûts B2B entrepôt", value: `${AKJP.format(1120000)} FCFA`, variation: "+5%" },
                  { label: "Bénéfice net", value: `${AKJP.format(1004280)} FCFA`, variation: "+12%" },
                ].map((r) => (
                  <tr key={r.label} className="border-b border-white/[0.04] last:border-0"><td className="py-3 text-white/60">{r.label}</td><td className="py-3 text-right font-semibold">{r.value}</td><td className="py-3 text-right text-emerald-400">{r.variation}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
