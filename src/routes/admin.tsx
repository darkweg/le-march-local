import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ingredients, applicants, fmtXAF } from "@/lib/data";
import { useState } from "react";
import { AlertTriangle, Check, X, TrendingUp, Wallet, Store } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Super-Admin — MarchéEngine" }] }),
  component: Admin,
});

function Admin() {
  const [tab, setTab] = useState<"entrepot" | "drivers" | "finance">("entrepot");

  return (
    <div className="min-h-screen bg-forest-gradient">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 text-primary-foreground">
        <div className="text-xs uppercase tracking-widest text-accent">Plateforme · Super-Admin</div>
        <h1 className="text-3xl font-display">Console opérationnelle</h1>

        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          <Stat icon={Store} label="Boutiques actives" value="1" sub="Le Bercail" />
          <Stat icon={Wallet} label="Revenus 30j" value={fmtXAF(2_840_000)} sub="+18% vs M-1" />
          <Stat icon={TrendingUp} label="Commission moyenne" value="14,2%" sub="Cible 15%" />
        </div>

        <div className="mt-8 inline-flex bg-card text-foreground rounded-full p-1">
          {([
            ["entrepot", "Entrepôt central"],
            ["drivers", "File chauffeurs"],
            ["finance", "Finances"],
          ] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`px-4 py-2 rounded-full text-sm ${tab === id ? "bg-primary text-primary-foreground" : ""}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 bg-card text-foreground rounded-2xl border border-border p-5">
          {tab === "entrepot" && (
            <div>
              <h2 className="font-display text-xl mb-4">Stock matières premières</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-left">
                    <tr><th className="p-3">Ingrédient</th><th className="p-3">Stock</th><th className="p-3">Seuil</th><th className="p-3">Statut</th><th className="p-3">Action</th></tr>
                  </thead>
                  <tbody>
                    {ingredients.map((i) => {
                      const low = i.stock <= i.seuil;
                      return (
                        <tr key={i.id} className={`border-t border-border ${low ? "bg-destructive/5" : ""}`}>
                          <td className="p-3 font-medium">{i.nom}</td>
                          <td className="p-3">{i.stock}</td>
                          <td className="p-3 text-muted-foreground">{i.seuil}</td>
                          <td className="p-3">
                            {low ? (
                              <span className="inline-flex items-center gap-1 text-xs text-destructive font-medium"><AlertTriangle className="size-3.5"/> Réapprovisionner</span>
                            ) : (
                              <span className="text-xs text-success">OK</span>
                            )}
                          </td>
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
              <h2 className="font-display text-xl mb-4">Candidatures en attente</h2>
              <div className="grid gap-3">
                {applicants.map((a) => (
                  <div key={a.id} className="border border-border rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{a.nom}</div>
                      <div className="text-xs text-muted-foreground">{a.role} · {a.zone} · soumis le {a.date}</div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 rounded-full text-xs border border-border">Documents</button>
                      <button className="px-3 py-1.5 rounded-full text-xs bg-success text-success-foreground inline-flex items-center gap-1"><Check className="size-3.5"/>Approuver</button>
                      <button className="px-3 py-1.5 rounded-full text-xs bg-destructive text-destructive-foreground inline-flex items-center gap-1"><X className="size-3.5"/>Rejeter</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "finance" && (
            <div className="grid md:grid-cols-2 gap-4">
              <Box title="Revenus boutiques" value={fmtXAF(2_840_000)} sub="30 derniers jours" />
              <Box title="Commission plateforme" value={fmtXAF(403_280)} sub="14,2% effectif" />
              <Box title="Payouts livreurs" value={fmtXAF(312_500)} sub="1 245 courses" />
              <Box title="Achats B2B (entrepôt)" value={fmtXAF(1_120_000)} sub="Approvisionnement Makers" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, sub }: { icon: React.ElementType; label: string; value: string; sub: string }) {
  return (
    <div className="bg-card/95 text-foreground rounded-2xl p-5 border border-border">
      <div className="flex items-center justify-between">
        <div className="text-xs text-muted-foreground">{label}</div>
        <Icon className="size-4 text-clay" />
      </div>
      <div className="font-display text-2xl mt-1">{value}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}
function Box({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border border-border p-4">
      <div className="text-xs text-muted-foreground">{title}</div>
      <div className="font-display text-2xl mt-1">{value}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}
