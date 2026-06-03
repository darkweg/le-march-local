import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState } from "react";
import { useRequireRole } from "@/lib/require-auth";
import { staff as initial, type Staff } from "@/lib/restaurant-data";
import { UserPlus, UserMinus, Phone, CalendarDays, Wallet, Clock, Search } from "lucide-react";

export const Route = createFileRoute("/personnel")({
  component: StaffPage,
});

const DEFAULT_SHIFTS: Record<string, string[]> = {
  "Lun": ["08:00-16:00", "08:00-16:00", "10:00-18:00", "08:00-16:00", "08:00-16:00"],
  "Mar": ["08:00-16:00", "08:00-16:00", "10:00-18:00", "", "08:00-16:00"],
  "Mer": ["08:00-16:00", "08:00-16:00", "", "08:00-16:00", "08:00-16:00"],
  "Jeu": ["08:00-16:00", "", "10:00-18:00", "08:00-16:00", "08:00-16:00"],
  "Ven": ["08:00-16:00", "08:00-16:00", "10:00-18:00", "08:00-16:00", "08:00-16:00"],
  "Sam": ["10:00-18:00", "", "10:00-18:00", "", ""],
  "Dim": ["", "", "", "", ""],
};

const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const salaires: Record<string, number> = { "Chef": 350000, "Serveur": 150000, "Manager": 400000, "Caissier": 120000, "Cuisinier": 200000, "Plongeur": 80000 };

function StaffPage() {
  useRequireRole("/personnel");
  const [list, setList] = useState<Staff[]>(initial);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"liste" | "planning" | "paie">("liste");
  const [q, setQ] = useState("");

  const filtered = list.filter((s) => !q || s.nom.toLowerCase().includes(q.toLowerCase()));
  const actifs = list.filter((s) => s.statut === "Actif").length;
  const masseSalariale = list.filter((s) => s.statut === "Actif").reduce((sum, s) => sum + (salaires[s.role] || 0), 0);

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Direction · RH & Accès</div>
            <h1 className="text-3xl font-display text-primary">Gestion du Personnel</h1>
            <p className="text-sm text-muted-foreground mt-1">{actifs} actifs sur {list.length} employés</p>
          </div>
          <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
            <UserPlus className="size-4" /> Ajouter un employé
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4 max-w-lg">
          <div className="bg-card border border-border rounded-2xl px-4 py-3"><div className="text-xs text-muted-foreground">Effectif</div><div className="text-xl font-bold">{list.length}</div></div>
          <div className="bg-card border border-border rounded-2xl px-4 py-3"><div className="text-xs text-muted-foreground">Actifs</div><div className="text-xl font-bold text-success">{actifs}</div></div>
          <div className="bg-card border border-border rounded-2xl px-4 py-3"><div className="text-xs text-muted-foreground">Masse salariale</div><div className="text-xl font-bold">{masseSalariale.toLocaleString()} FCFA</div></div>
        </div>

        <div className="mt-6 inline-flex bg-card border border-border rounded-full p-1">
          {([["liste", "Liste employés"], ["planning", "Planning"], ["paie", "Paie"]] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`px-4 py-2 rounded-full text-sm ${tab === id ? "bg-primary text-primary-foreground" : ""}`}>{label}</button>
          ))}
        </div>

        {tab === "liste" && (
          <div className="mt-6 bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-3 border-b border-border"><div className="relative max-w-xs"><Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher..." className="w-full rounded-xl border border-input bg-background pl-9 pr-4 py-2 text-sm outline-none" /></div></div>
            <table className="w-full text-sm">
              <thead className="bg-muted text-left"><tr><th className="p-3">Nom</th><th className="p-3">Rôle</th><th className="p-3">Contact</th><th className="p-3">Statut</th><th className="p-3">Salaire</th><th className="p-3"></th></tr></thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} className="border-t border-border">
                    <td className="p-3 font-medium">{s.nom}</td>
                    <td className="p-3"><span className="text-xs px-2 py-1 rounded-full bg-muted">{s.role}</span></td>
                    <td className="p-3 text-muted-foreground inline-flex items-center gap-1.5"><Phone className="size-3.5" />{s.telephone}</td>
                    <td className="p-3"><span className={`text-xs px-2 py-1 rounded-full ${s.statut === "Actif" ? "bg-success/15 text-success" : "bg-muted-foreground/15 text-muted-foreground"}`}>{s.statut}</span></td>
                    <td className="p-3">{(salaires[s.role] || 0).toLocaleString()} FCFA</td>
                    <td className="p-3 text-right">
                      <button onClick={() => setList((p) => p.map((x) => x.id === s.id ? { ...x, statut: x.statut === "Actif" ? "Inactif" : "Actif" } : x))}
                        className="text-xs px-3 py-1.5 rounded-full border border-border hover:bg-muted">{s.statut === "Actif" ? "Désactiver" : "Réactiver"}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "planning" && (
          <div className="mt-6 bg-card border border-border rounded-2xl overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead className="bg-muted"><tr><th className="p-3 text-left">Employé</th>{days.map((d) => <th key={d} className="p-3 text-center text-xs">{d}</th>)}</tr></thead>
              <tbody>
                {list.filter((s) => s.statut === "Actif").map((s, idx) => (
                  <tr key={s.id} className="border-t border-border">
                    <td className="p-3 font-medium text-sm">{s.nom}</td>
                    {days.map((d, di) => (
                      <td key={d} className="p-2 text-center"><span className={`text-[10px] px-2 py-1 rounded-full ${(DEFAULT_SHIFTS[d]?.[idx] || "") ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{DEFAULT_SHIFTS[d]?.[idx] || "—"}</span></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-3 border-t border-border text-[10px] text-muted-foreground text-center">Planning hebdomadaire indicatif. Modifiable dans la version complète.</div>
          </div>
        )}

        {tab === "paie" && (
          <div className="mt-6 grid gap-3">
            {list.filter((s) => s.statut === "Actif").map((s) => (
              <div key={s.id} className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-muted grid place-items-center text-sm font-bold">{s.nom.charAt(0)}</div>
                  <div><div className="font-medium">{s.nom}</div><div className="text-xs text-muted-foreground">{s.role}</div></div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{(salaires[s.role] || 0).toLocaleString()} FCFA</div>
                  <div className="text-xs text-muted-foreground">/ mois</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 grid place-items-center px-4">
          <form className="bg-card w-full max-w-md rounded-2xl border border-border p-6" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); setList((p) => [...p, { id: `s${p.length + 1}`, nom: String(f.get("full_name") || ""), role: f.get("role") as Staff["role"], telephone: String(f.get("phone") || ""), statut: "Actif" }]); setOpen(false); }}>
            <div className="flex items-center justify-between mb-4"><h2 className="font-display text-xl">Ajouter un employé</h2><button type="button" onClick={() => setOpen(false)} className="size-8 grid place-items-center rounded-full hover:bg-muted"><UserMinus className="size-4" /></button></div>
            <div className="grid gap-3">
              <label className="block"><span className="text-xs font-medium">Nom complet</span><input name="full_name" required className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" /></label>
              <label className="block"><span className="text-xs font-medium">Rôle</span><select name="role" required className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm"><option>Chef</option><option>Cuisinier</option><option>Serveur</option><option>Manager</option><option>Caissier</option><option>Plongeur</option></select></label>
              <label className="block"><span className="text-xs font-medium">Téléphone</span><input name="phone" required placeholder="+237 6 XX XX XX XX" className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" /></label>
            </div>
            <button className="mt-5 w-full py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold">Créer le compte</button>
          </form>
        </div>
      )}
    </div>
  );
}
