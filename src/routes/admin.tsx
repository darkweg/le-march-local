import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ingredients, applicants, fmtXAF, drivers } from "@/lib/data";
import { useState } from "react";
import { useRequireRole } from "@/lib/require-auth";
import { AlertTriangle, Check, X, TrendingUp, Wallet, Store, Bike, Package, Users, DollarSign, BarChart3, Download } from "lucide-react";

export const Route = createFileRoute("/admin")({ component: Admin });

function Admin() {
  useRequireRole("/admin");
  const [tab, setTab] = useState<"plateforme" | "entrepot" | "drivers" | "finance">("plateforme");

  return (
    <div className="min-h-screen bg-forest-gradient">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 text-primary-foreground">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-accent">Plateforme · Super-Admin</div>
            <h1 className="text-3xl font-display">Console opérationnelle</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 rounded-full bg-white/10 text-white text-xs font-medium inline-flex items-center gap-1.5 backdrop-blur"><Download className="size-3.5" /> Rapport</button>
          </div>
        </div>

        <div className="mt-4 grid sm:grid-cols-4 gap-4">
          <div className="bg-card/95 text-foreground rounded-2xl p-5 border border-border"><div className="flex items-center justify-between"><div className="text-xs text-muted-foreground">Boutiques actives</div><Store className="size-4 text-clay" /></div><div className="font-display text-2xl mt-1">1</div><div className="text-xs text-muted-foreground">Le Bercail</div></div>
          <div className="bg-card/95 text-foreground rounded-2xl p-5 border border-border"><div className="flex items-center justify-between"><div className="text-xs text-muted-foreground">Revenus 30j</div><Wallet className="size-4 text-clay" /></div><div className="font-display text-2xl mt-1">{fmtXAF(2_840_000)}</div><div className="text-xs text-success">+18% vs M-1</div></div>
          <div className="bg-card/95 text-foreground rounded-2xl p-5 border border-border"><div className="flex items-center justify-between"><div className="text-xs text-muted-foreground">Commission moyenne</div><TrendingUp className="size-4 text-clay" /></div><div className="font-display text-2xl mt-1">14,2%</div><div className="text-xs text-muted-foreground">Cible 15%</div></div>
          <div className="bg-card/95 text-foreground rounded-2xl p-5 border border-border"><div className="flex items-center justify-between"><div className="text-xs text-muted-foreground">Livreurs en ligne</div><Bike className="size-4 text-clay" /></div><div className="font-display text-2xl mt-1">{drivers.filter((d) => d.statut === "disponible").length}</div><div className="text-xs text-success">{drivers.length} inscrits</div></div>
        </div>

        <div className="mt-6 inline-flex bg-card text-foreground rounded-full p-1">
          {([["plateforme", "Plateforme"], ["entrepot", "Entrepôt central"], ["drivers", "Chauffeurs"], ["finance", "Finances"]] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`px-4 py-2 rounded-full text-sm ${tab === id ? "bg-primary text-primary-foreground" : ""}`}>{label}</button>
          ))}
        </div>

        <div className="mt-6 bg-card text-foreground rounded-2xl border border-border p-5">
          {tab === "plateforme" && (
            <div className="space-y-6">
              <h2 className="font-display text-xl">Vue d'ensemble de la plateforme</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-border rounded-xl p-5">
                  <h3 className="font-display text-base text-primary mb-3">Activité récente</h3>
                  <div className="space-y-3">
                    {[
                      { action: "Nouvelle commande", detail: "B-2401 · 5 500 FCFA", time: "Il y a 12 min" },
                      { action: "Inscription livreur", detail: "Nouveau candidat à Bastos", time: "Il y a 2h" },
                      { action: "Réapprovisionnement", detail: "Huile de palme × 20", time: "Il y a 3h" },
                    ].map((e) => (
                      <div key={e.action} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                        <div><div className="text-sm font-medium">{e.action}</div><div className="text-xs text-muted-foreground">{e.detail}</div></div>
                        <span className="text-[10px] text-muted-foreground">{e.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border border-border rounded-xl p-5">
                  <h3 className="font-display text-base text-primary mb-3">Indicateurs clés</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Commandes 30j", value: "142", icon: Package },
                      { label: "Clients uniques", value: "89", icon: Users },
                      { label: "Panier moyen", value: "3 800 FCFA", icon: DollarSign },
                      { label: "Taux completion", value: "94%", icon: BarChart3 },
                    ].map((s) => (
                      <div key={s.label} className="bg-muted/50 rounded-xl p-3">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><s.icon className="size-3" /> {s.label}</div>
                        <div className="font-display text-lg mt-0.5">{s.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === "entrepot" && (
            <div>
              <h2 className="font-display text-xl mb-4">Stock matières premières</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-left"><tr><th className="p-3">Ingrédient</th><th className="p-3">Stock</th><th className="p-3">Seuil</th><th className="p-3">Prix</th><th className="p-3">Statut</th><th className="p-3">Action</th></tr></thead>
                  <tbody>
                    {ingredients.map((i) => {
                      const low = i.stock <= i.seuil;
                      return (
                        <tr key={i.id} className={`border-t border-border ${low ? "bg-destructive/5" : ""}`}>
                          <td className="p-3 font-medium">{i.nom}</td>
                          <td className="p-3">{i.stock}</td>
                          <td className="p-3 text-muted-foreground">{i.seuil}</td>
                          <td className="p-3">{fmtXAF(i.prix)}</td>
                          <td className="p-3">{low ? <span className="inline-flex items-center gap-1 text-xs text-destructive font-medium"><AlertTriangle className="size-3.5" /> Réapprovisionner</span> : <span className="text-xs text-success">OK</span>}</td>
                          <td className="p-3"><button className="text-xs px-3 py-1.5 rounded-full bg-primary text-primary-foreground">Commander</button></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "drivers" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl">Candidatures en attente</h2>
                <span className="text-xs text-muted-foreground">{applicants.length} en attente</span>
              </div>
              <div className="grid gap-3">
                {applicants.map((a) => (
                  <div key={a.id} className="border border-border rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{a.nom}</div>
                      <div className="text-xs text-muted-foreground">{a.role} · {a.zone} · soumis le {a.date}</div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 rounded-full text-xs border border-border">Documents</button>
                      <button className="px-3 py-1.5 rounded-full text-xs bg-success text-success-foreground inline-flex items-center gap-1"><Check className="size-3.5" />Approuver</button>
                      <button className="px-3 py-1.5 rounded-full text-xs bg-destructive text-destructive-foreground inline-flex items-center gap-1"><X className="size-3.5" />Rejeter</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "finance" && (
            <div className="space-y-6">
              <h2 className="font-display text-xl">Finances plateforme</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-border rounded-xl p-4"><div className="text-xs text-muted-foreground">Revenus boutiques</div><div className="font-display text-2xl mt-1">{fmtXAF(2_840_000)}</div><div className="text-xs text-muted-foreground">30 derniers jours</div></div>
                <div className="border border-border rounded-xl p-4"><div className="text-xs text-muted-foreground">Commission plateforme</div><div className="font-display text-2xl mt-1">{fmtXAF(403_280)}</div><div className="text-xs text-muted-foreground">14,2% effectif</div></div>
                <div className="border border-border rounded-xl p-4"><div className="text-xs text-muted-foreground">Payouts livreurs</div><div className="font-display text-2xl mt-1">{fmtXAF(312_500)}</div><div className="text-xs text-muted-foreground">1 245 courses</div></div>
                <div className="border border-border rounded-xl p-4"><div className="text-xs text-muted-foreground">Achats B2B (entrepôt)</div><div className="font-display text-2xl mt-1">{fmtXAF(1_120_000)}</div><div className="text-xs text-muted-foreground">Approvisionnement makers</div></div>
              </div>
              <div className="bg-muted/50 rounded-xl p-4 flex items-center justify-between">
                <span className="text-sm"><strong>Total net (30j)</strong> — après commissions, payouts et coûts B2B</span>
                <span className="font-display text-2xl text-success">{fmtXAF(1_004_280)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
