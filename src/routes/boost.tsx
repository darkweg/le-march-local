import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState } from "react";
import { TrendingUp, Users, ShoppingBag, Eye, Megaphone, Plus, Target, BarChart3, Percent } from "lucide-react";
import { Price } from "@/lib/currency";
import { useRequireRole } from "@/lib/require-auth";

export const Route = createFileRoute("/boost")({ component: Boost });

const trend = [12, 18, 22, 19, 28, 34, 41, 38, 52, 60, 58, 71, 84, 92];
const acqui = [2, 4, 3, 6, 5, 9, 8, 12, 11, 15, 18, 22, 20, 28];

function Spark({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const w = 280, h = 80;
  const step = w / (data.length - 1);
  const pts = data.map((d, i) => `${i * step},${h - (d / max) * h}`).join(" ");
  return (<svg viewBox={`0 0 ${w} ${h}`} className="w-full h-20"><polygon points={`0,${h} ${pts} ${w},${h}`} fill={color} opacity="0.15" /><polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" /></svg>);
}

function Boost() {
  useRequireRole("/boost");
  const [tab, setTab] = useState<"stats" | "campagnes">("stats");

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">SaaS Visibility</div>
            <h1 className="text-3xl font-display text-primary">Visibilité AfroBoutique Boost</h1>
            <p className="text-sm text-muted-foreground max-w-2xl mt-1">Données de croissance offertes par la plateforme — aucun budget publicitaire investi.</p>
          </div>
          <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-1.5"><Plus className="size-4" /> Nouvelle campagne</button>
        </div>

        <div className="mt-4 inline-flex bg-card border border-border rounded-full p-1">
          {([["stats", "Statistiques"], ["campagnes", "Campagnes"]] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`px-4 py-2 rounded-full text-sm ${tab === id ? "bg-primary text-primary-foreground" : ""}`}>{label}</button>
          ))}
        </div>

        {tab === "stats" && (
          <>
            <div className="mt-6 grid md:grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><Eye className="size-3.5" /> Impressions</span><span className="text-[11px] text-success font-semibold">+ 28%</span></div>
                <div className="mt-2 font-display text-3xl text-primary">42 380</div>
                <div className="mt-3"><Spark data={trend} color="hsl(var(--primary, 155 30% 30%))" /></div>
              </div>
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><Users className="size-3.5" /> Nouveaux clients</span><span className="text-[11px] text-success font-semibold">+ 42%</span></div>
                <div className="mt-2 font-display text-3xl text-primary">184</div>
                <div className="mt-3"><Spark data={acqui} color="oklch(0.62 0.13 45)" /></div>
              </div>
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><ShoppingBag className="size-3.5" /> CA additionnel</span><span className="text-[11px] text-success font-semibold">+ 15%</span></div>
                <div className="mt-2 font-display text-3xl text-primary"><Price xaf={2_450_000} showBase={false} /></div>
                <div className="mt-3"><Spark data={trend.map((x) => x * 1.4)} color="oklch(0.78 0.15 85)" /></div>
              </div>
            </div>
            <div className="mt-4 bg-card border border-border rounded-2xl p-5 grid md:grid-cols-3 gap-4">
              <div><div className="text-xs text-muted-foreground">CA additionnel (mois)</div><Price xaf={2_450_000} className="font-display text-2xl text-primary block mt-1" /></div>
              <div><div className="text-xs text-muted-foreground">Paniers groupés finalisés</div><div className="font-display text-2xl">37</div></div>
              <div><div className="text-xs text-muted-foreground">Vidéos UGC publiées</div><div className="font-display text-2xl">12</div></div>
            </div>
            <section className="mt-6 bg-forest-gradient text-primary-foreground rounded-3xl p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80"><TrendingUp className="size-3.5" /> Insight</div>
              <p className="mt-2 font-display text-xl">73% de vos nouveaux clients sont arrivés sans aucune publicité — uniquement via la découverte AfroBoutique, l'achat groupé et les recommandations entre boutiques voisines.</p>
            </section>
          </>
        )}

        {tab === "campagnes" && (
          <div className="mt-6 space-y-4">
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-base text-primary">Campagnes actives</h2>
                <button className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1"><Megaphone className="size-3" /> Nouvelle</button>
              </div>
              <div className="space-y-3">
                {[
                  { nom: "Réduction Ndolé", type: "Flash", statut: "Actif", reach: 1250, conv: 8.4, budget: "0 FCFA" },
                  { nom: "Achat groupé · Poisson braisé", type: "Groupé", statut: "Actif", reach: 3400, conv: 12.1, budget: "0 FCFA" },
                  { nom: "Fidélité · 10e plat offert", type: "Loyalty", statut: "Brouillon", reach: 0, conv: 0, budget: "—" },
                ].map((c) => (
                  <div key={c.nom} className="border border-border rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div><span className="font-medium text-sm">{c.nom}</span><span className="text-[10px] px-2 py-0.5 rounded-full bg-muted ml-2">{c.type}</span></div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${c.statut === "Actif" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`}>{c.statut}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1"><Target className="size-3" /> {c.reach} touchés</span>
                      <span className="inline-flex items-center gap-1"><Percent className="size-3" /> {c.conv}% conversion</span>
                      <span className="inline-flex items-center gap-1"><ShoppingBag className="size-3" /> Budget: {c.budget}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="font-display text-base text-primary mb-4">Créer une campagne</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { icon: Megaphone, title: "Promotion flash", desc: "Réduction temporaire sur un plat" },
                  { icon: Users, title: "Achat groupé", desc: "Prix dégressif selon le nombre" },
                  { icon: BarChart3, title: "Visibilité boostée", desc: "Mise en avant dans l'application" },
                ].map(({ icon: Icon, title, desc }) => (
                  <button key={title} className="border border-border rounded-xl p-4 text-left hover:bg-muted transition">
                    <Icon className="size-5 mb-2 text-clay" />
                    <div className="font-medium text-sm">{title}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
