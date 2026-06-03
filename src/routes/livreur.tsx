import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { courses, fmtXAF, drivers } from "@/lib/data";
import { useState } from "react";
import { useRequireRole } from "@/lib/require-auth";
import { Bike, MapPin, CheckCircle2, Upload, TrendingUp, Star, Clock, DollarSign, Trophy } from "lucide-react";

export const Route = createFileRoute("/livreur")({ component: Livreur });

function Livreur() {
  useRequireRole("/livreur");
  const [tab, setTab] = useState<"courses" | "stats" | "candidature">("courses");
  const zone = "Bastos";
  const online = drivers.filter((d) => d.statut === "disponible").length;
  const totalEarnings = 124500;
  const completedToday = 8;

  return (
    <div className="min-h-screen bg-muted/40">
      <SiteHeader />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Portail indépendants</div>
            <h1 className="text-3xl font-display text-primary">Livreurs & livraisons</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-1 rounded-full bg-success/15 text-success flex items-center gap-1"><Bike className="size-3" /> {online} en ligne</span>
            <span className="text-xs bg-card border border-border rounded-full px-3 py-1.5">{completedToday} livrées aujourd'hui</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-2xl px-4 py-3">
            <div className="text-xs text-muted-foreground inline-flex items-center gap-1"><DollarSign className="size-3" /> Gains du jour</div>
            <div className="text-xl font-bold">18 500 FCFA</div>
          </div>
          <div className="bg-card border border-border rounded-2xl px-4 py-3">
            <div className="text-xs text-muted-foreground inline-flex items-center gap-1"><TrendingUp className="size-3" /> Gains 30 jours</div>
            <div className="text-xl font-bold">{fmtXAF(totalEarnings)}</div>
          </div>
          <div className="bg-card border border-border rounded-2xl px-4 py-3">
            <div className="text-xs text-muted-foreground inline-flex items-center gap-1"><Star className="size-3" /> Note moyenne</div>
            <div className="text-xl font-bold">4.7 ★</div>
          </div>
        </div>

        <div className="mt-6 inline-flex bg-card border border-border rounded-full p-1">
          {([["courses", "Mes courses"], ["stats", "Classement"], ["candidature", "Devenir livreur"]] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`px-4 py-2 rounded-full text-sm ${tab === id ? "bg-primary text-primary-foreground" : ""}`}>{label}</button>
          ))}
        </div>

        {tab === "courses" && (
          <div className="mt-6 space-y-3">
            <div className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm"><MapPin className="size-4 text-clay" /> Zone : <strong>{zone}</strong></div>
              <span className="text-xs px-2 py-1 rounded-full bg-success/15 text-success">En ligne</span>
            </div>
            {courses.map((c) => (
              <div key={c.id} className="bg-card border border-border rounded-2xl p-5">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="text-xs text-muted-foreground">Commande {c.id.toUpperCase()}</div>
                    <div className="font-display text-lg">{c.restaurant} → {c.client}</div>
                    <div className="text-sm text-muted-foreground mt-1">{c.adresse}</div>
                  </div>
                  <div className="text-right"><div className="font-semibold">{fmtXAF(c.montant)}</div><div className="text-xs text-muted-foreground">{c.zone}</div></div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm">Naviguer</button>
                  <button className="px-4 py-2 rounded-full border border-border text-sm">Appeler client</button>
                  <button className="px-4 py-2 rounded-full bg-success text-success-foreground text-sm inline-flex items-center gap-1"><CheckCircle2 className="size-4" /> Livré</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "stats" && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-4"><Trophy className="size-5 text-amber-500" /><h2 className="font-display text-lg text-primary">Classement des livreurs</h2></div>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted"><tr><th className="p-3">#</th><th className="p-3">Livreur</th><th className="p-3">Zone</th><th className="p-3">Courses</th><th className="p-3">Note</th><th className="p-3">Gains</th><th className="p-3">Statut</th></tr></thead>
                <tbody>
                  {[...drivers].sort((a, b) => b.courses - a.courses).map((d, i) => (
                    <tr key={d.id} className="border-t border-border">
                      <td className="p-3 font-bold">{i + 1}</td>
                      <td className="p-3 font-medium">{d.nom}</td>
                      <td className="p-3 text-xs text-muted-foreground">{d.zone}</td>
                      <td className="p-3">{d.courses}</td>
                      <td className="p-3">{d.note}★</td>
                      <td className="p-3 font-semibold">{fmtXAF(d.courses * 1500)}</td>
                      <td className="p-3"><span className={`text-xs px-2 py-1 rounded-full ${d.statut === "disponible" ? "bg-success/15 text-success" : "bg-warning/20 text-warning-foreground"}`}>{d.statut}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "candidature" && (
          <form onSubmit={(e) => { e.preventDefault(); alert("Candidature envoyée !"); }} className="mt-6 bg-card border border-border rounded-2xl p-6 grid gap-4">
            <h2 className="font-display text-lg text-primary">Devenir livreur partenaire</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block"><span className="text-sm font-medium">Nom complet *</span><input required className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm" /></label>
              <label className="block"><span className="text-sm font-medium">Téléphone MoMo *</span><input required placeholder="+237 6XX XXX XXX" className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm" /></label>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block"><span className="text-sm font-medium">Type de poste *</span><select required className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm"><option>Livreur indépendant</option><option>Magasinier entrepôt</option></select></label>
              <label className="block"><span className="text-sm font-medium">Zone *</span><select required className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm"><option>Bastos</option><option>Mvan</option><option>Nlongkak</option><option>Bonamoussadi</option><option>Mvog-Mbi</option><option>Essos</option></select></label>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {["CNI (recto-verso)", "Permis de conduire", "Carte grise"].map((l) => (
                <label key={l} className="block"><span className="text-sm font-medium">{l}</span><div className="mt-1 rounded-xl border border-dashed border-border bg-background px-4 py-3 text-sm text-muted-foreground flex items-center gap-2"><Upload className="size-4" /><input type="file" accept="image/*,.pdf" className="text-xs" /></div></label>
              ))}
            </div>
            <button type="submit" className="mt-2 py-3 rounded-full bg-primary text-primary-foreground font-semibold">Envoyer ma candidature</button>
          </form>
        )}
      </div>
    </div>
  );
}
