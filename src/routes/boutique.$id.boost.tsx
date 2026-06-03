import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { fmtXAF } from "@/lib/data";
import { Loader2, TrendingUp, Megaphone, Target, Sparkles, Zap, Gift, Users, BarChart3, Clock, Plus } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/boost")({ component: Boost });

function Boost() {
  const { id } = Route.useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => { api.get<any>(`/boutiques/${id}/`).then(setData); }, [id]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  return <BoostDashboard data={data} id={id} />;
}

function BoostDashboard({ data, id }: { data: any; id: string }) {
  const [tab, setTab] = useState<"overview" | "campaigns">("overview");

  return (
    <div className="min-h-screen bg-[#0b0b12] text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0b0b12]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 grid place-items-center"><Megaphone className="size-4 text-white" /></div>
            <div><div className="font-display text-sm font-semibold">Marketing · Boost</div><div className="text-[10px] text-white/40 uppercase tracking-widest">{data.name}</div></div>
          </div>
          <Link to="/boutique/$id" params={{ id }} className="text-xs text-white/40 hover:text-white">Site</Link>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-6">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6">
          {[["overview", "Vue d'ensemble"], ["campaigns", "Campagnes"]].map(([t, l]) => (
            <button key={t} onClick={() => setTab(t as any)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition ${tab === t ? "bg-pink-500 text-white" : "bg-white/5 text-white/60 hover:text-white"}`}>{l}</button>
          ))}
        </div>

        {tab === "overview" && (
          <>
            {/* Sparkline metrics */}
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {[
                { icon: TrendingUp, label: "Impressions (30j)", value: "14 280", spark: [12, 19, 15, 22, 28, 20, 35, 42, 38, 45, 52, 48, 55, 60], change: "+32%" },
                { icon: Users, label: "Nouveaux clients", value: "89", spark: [5, 8, 6, 12, 10, 15, 18, 14, 20, 22, 25, 28, 30, 27], change: "+24%" },
                { icon: BarChart3, label: "CA attribué", value: fmtXAF(840000), spark: [20, 28, 22, 35, 42, 38, 45, 52, 48, 55, 60, 58, 65, 72], change: "+18%" },
              ].map((m) => (
                <div key={m.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider">{m.label}</span>
                    <span className="text-[10px] text-emerald-400">{m.change}</span>
                  </div>
                  <div className="mt-2 font-display text-2xl">{m.value}</div>
                  <div className="mt-2 flex items-center justify-end">
                    <Sparkline data={m.spark} />
                  </div>
                </div>
              ))}
            </div>

            {/* Campaign creation cards */}
            <h3 className="font-display text-sm text-white/80 mb-3">Lancer une campagne</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Zap, title: "Flash Deal", desc: "Réduction limitée dans le temps. Créez l'urgence et augmentez les ventes.", color: "from-rose-500 to-pink-600", btn: "Créer une offre flash" },
                { icon: Users, title: "Offre Groupe", desc: "Ciblez un segment (étudiants, entreprises). Personnalisez votre audience.", color: "from-violet-500 to-purple-600", btn: "Créer une audience" },
                { icon: Gift, title: "Programme Fidélité", desc: "Fidélisez vos clients avec des récompenses et avantages exclusifs.", color: "from-emerald-500 to-teal-600", btn: "Configurer" },
              ].map((c) => (
                <div key={c.title} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:bg-white/[0.05] transition">
                  <div className={`size-10 rounded-xl bg-gradient-to-br ${c.color} grid place-items-center mb-3`}><c.icon className="size-5 text-white" /></div>
                  <h4 className="font-display text-sm">{c.title}</h4>
                  <p className="text-[11px] text-white/40 mt-1">{c.desc}</p>
                  <button className="mt-4 px-4 py-2 rounded-full bg-white/5 border border-white/[0.1] text-xs text-white/60 hover:text-white inline-flex items-center gap-2"><Plus className="size-3" />{c.btn}</button>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "campaigns" && (
          <div className="space-y-3">
            {campaigns.map((c) => (
              <div key={c.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{c.nom}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${c.statut === "Actif" ? "bg-emerald-500/15 text-emerald-300" : "bg-blue-500/15 text-blue-300"}`}>{c.statut}</span>
                      <span className="text-[10px] text-white/30 bg-white/5 px-2 py-0.5 rounded-full">{c.type}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-white/40">
                      <span><Target className="size-3 inline mr-1" />{c.reach.toLocaleString()} touchés</span>
                      <span><Sparkles className="size-3 inline mr-1" />{c.conversions} conversions</span>
                      <span><Clock className="size-3 inline mr-1" />Fin {c.fin}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/40">Budget</div>
                    <div className="font-semibold text-sm">{fmtXAF(c.budget)}</div>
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
