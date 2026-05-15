import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState } from "react";
import { staff as initial, type Staff } from "@/lib/restaurant-data";
import { UserPlus, X, Phone } from "lucide-react";

export const Route = createFileRoute("/staff")({
  head: () => ({ meta: [{ title: "Gestion du Personnel — Le Bercail" }] }),
  component: StaffPage,
});

function StaffPage() {
  const [list, setList] = useState<Staff[]>(initial);
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Direction · RH & Accès</div>
            <h1 className="text-3xl font-display text-primary">Gestion du Personnel</h1>
            <p className="text-sm text-muted-foreground mt-1">Équipe active de votre restaurant.</p>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
          >
            <UserPlus className="size-4" /> Ajouter un employé
          </button>
        </div>

        <div className="mt-6 bg-card rounded-2xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left">
              <tr>
                <th className="p-3">Nom complet</th>
                <th className="p-3">Rôle</th>
                <th className="p-3">Téléphone</th>
                <th className="p-3">Statut</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {list.map((s) => (
                <tr key={s.id} className="border-t border-border">
                  <td className="p-3 font-medium">{s.nom}</td>
                  <td className="p-3">{s.role}</td>
                  <td className="p-3 text-muted-foreground inline-flex items-center gap-1.5"><Phone className="size-3.5" />{s.telephone}</td>
                  <td className="p-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        s.statut === "Actif" ? "bg-success/15 text-success" : "bg-muted-foreground/15 text-muted-foreground"
                      }`}
                    >
                      {s.statut}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() =>
                        setList((p) =>
                          p.map((x) => (x.id === s.id ? { ...x, statut: x.statut === "Actif" ? "Inactif" : "Actif" } : x)),
                        )
                      }
                      className="text-xs px-3 py-1.5 rounded-full border border-border hover:bg-muted"
                    >
                      {s.statut === "Actif" ? "Désactiver" : "Réactiver"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <AddEmployeeModal
          onClose={() => setOpen(false)}
          onAdd={(s) => {
            setList((p) => [...p, { ...s, id: `s${p.length + 1}` }]);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

function AddEmployeeModal({ onClose, onAdd }: { onClose: () => void; onAdd: (s: Staff) => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 grid place-items-center px-4">
      <form
        className="bg-card w-full max-w-md rounded-2xl border border-border p-6"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          onAdd({
            id: "",
            nom: String(f.get("full_name") || ""),
            role: f.get("role") as Staff["role"],
            telephone: String(f.get("phone") || ""),
            statut: "Actif",
          });
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl">Ajouter un employé</h2>
          <button type="button" onClick={onClose} className="size-8 grid place-items-center rounded-full hover:bg-muted">
            <X className="size-4" />
          </button>
        </div>
        <div className="grid gap-3">
          <Input name="full_name" label="Nom complet" required />
          <label className="block">
            <span className="text-xs font-medium">Rôle</span>
            <select name="role" required className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm">
              <option>Chef</option><option>Serveur</option><option>Manager</option><option>Caissier</option>
            </select>
          </label>
          <Input name="phone" label="Numéro de téléphone" placeholder="+237 6 XX XX XX XX" required />
          <Input name="password" label="Mot de passe temporaire" type="text" required />
        </div>
        <button className="mt-5 w-full py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
          Créer le compte
        </button>
      </form>
    </div>
  );
}

function Input({ name, label, type = "text", placeholder, required }: { name: string; label: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-medium">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm"
      />
    </label>
  );
}
