import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { fmtXAF, drivers, courses, applicants } from "@/lib/data";
import { Loader2, Bike, Star, Phone, Navigation, CheckCircle2, Zap, MapPin, Trophy, ClipboardList, Send } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/livreur")({ component: Livreur });

function Livreur() {
  const { id } = Route.useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => { api.get<any>(`/boutiques/${id}/`).then(setData); }, [id]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  return <LivreurDashboard data={data} id={id} />;
}

function LivreurDashboard({ data, id }: { data: any; id: string }) {
  const [tab, setTab] = useState<"tasks" | "drivers" | "apply">("tasks");
  const [appForm, setAppForm] = useState({ nom: "", zone: "", telephone: "" });
  const [appSent, setAppSent] = useState(false);

  const todayEarnings = 15800;
  const monthEarnings = 312500;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 grid place-items-center"><Bike className="size-4 text-black" /></div>
            <div><div className="font-display text-sm font-semibold">Espace Livreur</div><div className="text-[10px] text-white/40 uppercase tracking-widest">{data.name}</div></div>
          </div>
          <Link to="/boutique/$id" params={{ id }} className="text-xs text-white/40 hover:text-white">Site</Link>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-6">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6">
          {[["tasks", "Courses"], ["drivers", "Classement"], ["apply", "Postuler"]].map(([t, l]) => (
            <button key={t} onClick={() => setTab(t as any)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition ${tab === t ? "bg-amber-500 text-black" : "bg-white/5 text-white/60 hover:text-white"}`}>{l}</button>
          ))}
        </div>

        {/* Earnings bar */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/20 p-4">
            <div className="text-[10px] text-amber-400/60 uppercase tracking-wider">Gains aujourd'hui</div>
            <div className="font-display text-2xl mt-1">{fmtXAF(todayEarnings)}</div>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
            <div className="text-[10px] text-white/40 uppercase tracking-wider">Gains (30 jours)</div>
            <div className="font-display text-2xl mt-1">{fmtXAF(monthEarnings)}</div>
          </div>
        </div>

        {tab === "tasks" && (
          <div className="space-y-3">
            {courses.map((c) => (
              <div key={c.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1"><MapPin className="size-3.5 text-amber-400" /><span className="text-sm font-medium">{c.zone}</span><span className={`text-[10px] px-2 py-0.5 rounded-full ${c.statut === "À récupérer" ? "bg-blue-500/15 text-blue-300" : "bg-amber-500/15 text-amber-300"}`}>{c.statut}</span></div>
                    <div className="text-sm text-white/60">{c.client} · <span className="text-white/40">{c.adresse}</span></div>
                    <div className="text-xs text-white/40 mt-1">{fmtXAF(c.montant)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="size-9 rounded-xl border border-white/[0.1] grid place-items-center hover:bg-emerald-500/10"><Phone className="size-4 text-emerald-400" /></button>
                    <button className="size-9 rounded-xl border border-white/[0.1] grid place-items-center hover:bg-blue-500/10"><Navigation className="size-4 text-blue-400" /></button>
                    <button className="size-9 rounded-xl bg-amber-500 hover:bg-amber-600 grid place-items-center"><CheckCircle2 className="size-4 text-black" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "drivers" && (
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-white/[0.06]"><th className="text-left py-3 px-4 text-[10px] text-white/40 uppercase">Chauffeur</th><th className="text-left py-3 px-4 text-[10px] text-white/40 uppercase">Zone</th><th className="text-right py-3 px-4 text-[10px] text-white/40 uppercase">Courses</th><th className="text-right py-3 px-4 text-[10px] text-white/40 uppercase">Note</th></tr></thead>
              <tbody>
                {[...drivers].sort((a, b) => b.note - a.note).map((d, i) => (
                  <tr key={d.id} className="border-b border-white/[0.04] last:border-0">
                    <td className="py-3 px-4 flex items-center gap-2">
                      {i === 0 && <Trophy className="size-3.5 text-amber-400" />}
                      <span>{d.nom}</span>
                    </td>
                    <td className="py-3 px-4 text-white/40">{d.zone}</td>
                    <td className="py-3 px-4 text-right">{d.courses}</td>
                    <td className="py-3 px-4 text-right"><span className="inline-flex items-center gap-1"><Star className="size-3 text-amber-400 fill-amber-400" />{d.note}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "apply" && !appSent && (
          <div className="max-w-md mx-auto rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6">
            <h3 className="font-display text-sm text-white/80 mb-4">Devenir livreur partenaire</h3>
            <div className="space-y-3">
              <input placeholder="Nom complet" value={appForm.nom} onChange={(e) => setAppForm((p) => ({ ...p, nom: e.target.value }))} className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none" />
              <input placeholder="Zone de livraison" value={appForm.zone} onChange={(e) => setAppForm((p) => ({ ...p, zone: e.target.value }))} className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none" />
              <input placeholder="Téléphone" value={appForm.telephone} onChange={(e) => setAppForm((p) => ({ ...p, telephone: e.target.value }))} className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none" />
              <button onClick={() => { setAppSent(true); }} className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-black text-sm font-medium inline-flex items-center justify-center gap-2"><Send className="size-4" /> Envoyer ma candidature</button>
            </div>
          </div>
        )}
        {tab === "apply" && appSent && (
          <div className="max-w-md mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-6 text-center">
            <CheckCircle2 className="size-8 text-emerald-400 mx-auto mb-2" />
            <h3 className="font-display text-sm text-emerald-300">Candidature envoyée !</h3>
            <p className="text-xs text-white/40 mt-1">Nous vous recontacterons dans les plus brefs délais.</p>
          </div>
        )}
      </div>
    </div>
  );
}
