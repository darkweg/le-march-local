import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { fmtXAF } from "@/lib/data";
import { staff, type Staff } from "@/lib/restaurant-data";
import { Loader2, Users, Calendar, Percent, Plus, Search, Mail, X } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/rh")({ component: RH });

function RH() {
  const { id } = Route.useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => { api.get<any>(`/boutiques/${id}/`).then(setData); }, [id]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  return <RHDashboard data={data} id={id} />;
}

function RHDashboard({ data, id }: { data: any; id: string }) {
  const [members, setMembers] = useState<Staff[]>(staff);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newMember, setNewMember] = useState({ nom: "", role: "Serveur" as Staff["role"], telephone: "" });

  const filtered = members.filter((m) => m.nom.toLowerCase().includes(search.toLowerCase()));

  const addMember = () => {
    if (!newMember.nom.trim()) return;
    setMembers((p) => [...p, { id: `s${Date.now()}`, ...newMember, statut: "Actif" }]);
    setNewMember({ nom: "", role: "Serveur", telephone: "" });
    setShowForm(false);
  };

  const active = members.filter((m) => m.statut === "Actif").length;

  return (
    <div className="min-h-screen bg-[#0b0b12] text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0b0b12]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 grid place-items-center"><Users className="size-4 text-white" /></div>
            <div><div className="font-display text-sm font-semibold">Ressources Humaines</div><div className="text-[10px] text-white/40 uppercase tracking-widest">{data.name}</div></div>
          </div>
          <Link to="/boutique/$id" params={{ id }} className="text-xs text-white/40 hover:text-white">Site</Link>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-6">
        {/* KPI */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: Users, label: "Employés actifs", value: active.toString(), color: "from-violet-400 to-violet-600" },
            { icon: Calendar, label: "Planning semaine", value: "5 jours", color: "from-blue-400 to-blue-600" },
            { icon: Percent, label: "Taux présence", value: "94%", color: "from-emerald-400 to-emerald-600" },
          ].map((k) => (
            <div key={k.label} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
              <div className="flex items-center justify-between"><span className="text-[10px] text-white/40">{k.label}</span><div className={`size-7 rounded-lg bg-gradient-to-br ${k.color} grid place-items-center`}><k.icon className="size-3.5 text-black" /></div></div>
              <div className="mt-2 font-display text-xl">{k.value}</div>
            </div>
          ))}
        </div>

        {/* Search + add */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/20" />
            <input placeholder="Rechercher un employé..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none focus:border-violet-500/50" />
          </div>
          <button onClick={() => setShowForm(true)} className="px-4 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-600 text-white text-xs font-medium inline-flex items-center gap-2"><Plus className="size-3.5" /> Ajouter</button>
        </div>

        {/* Employee list */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((m) => (
            <div key={m.id} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-gradient-to-br from-violet-500/20 to-violet-600/20 border border-violet-500/20 grid place-items-center text-sm font-semibold text-violet-300">{m.nom.charAt(0)}{m.nom.split(" ")[1]?.charAt(0)}</div>
                <div><div className="text-sm font-medium">{m.nom}</div><div className="text-[10px] text-white/40">{m.role} · {m.telephone}</div></div>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${m.statut === "Actif" ? "bg-emerald-500/15 text-emerald-300" : "bg-white/10 text-white/30"}`}>{m.statut}</span>
            </div>
          ))}
        </div>

        {/* Planning */}
        <div className="mt-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
          <h3 className="font-display text-sm text-white/80 mb-4 flex items-center gap-2"><Calendar className="size-4 text-violet-400" /> Planning hebdomadaire</h3>
          <div className="grid grid-cols-7 gap-2">
            {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((d) => (
              <div key={d} className="text-center border border-white/[0.06] rounded-xl p-3">
                <div className="text-[10px] text-white/40 mb-2">{d}</div>
                {members.filter((m) => m.statut === "Actif").slice(0, d === "Dim" ? 1 : 3).map((m) => (
                  <div key={m.id} className="text-[10px] bg-white/[0.05] rounded px-1 py-0.5 mb-1">{m.nom.split(" ")[0]}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Add form modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm grid place-items-center z-50" onClick={() => setShowForm(false)}>
            <div className="bg-[#1a1a25] rounded-2xl p-6 w-full max-w-sm border border-white/[0.1]" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4"><h3 className="font-display text-sm">Nouvel employé</h3><button onClick={() => setShowForm(false)}><X className="size-4 text-white/40" /></button></div>
              <div className="space-y-3">
                <div><label className="text-[10px] text-white/40">Nom complet</label><input value={newMember.nom} onChange={(e) => setNewMember((p) => ({ ...p, nom: e.target.value }))} className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white outline-none" /></div>
                <div><label className="text-[10px] text-white/40">Rôle</label><select value={newMember.role} onChange={(e) => setNewMember((p) => ({ ...p, role: e.target.value as Staff["role"] }))} className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white outline-none">
                  <option>Chef</option><option>Serveur</option><option>Manager</option><option>Caissier</option>
                </select></div>
                <div><label className="text-[10px] text-white/40">Téléphone</label><input value={newMember.telephone} onChange={(e) => setNewMember((p) => ({ ...p, telephone: e.target.value }))} className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-2.5 text-sm text-white outline-none" /></div>
                <button onClick={addMember} className="w-full py-3 rounded-xl bg-violet-500 hover:bg-violet-600 text-white text-sm font-medium">Ajouter</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
