import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { courses, fmtXAF } from "@/lib/data";
import { useState } from "react";
import { Upload, MapPin, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/livreur")({
  head: () => ({ meta: [{ title: "Espace Livreur — Le Bercail" }] }),
  component: Livreur,
});

function Livreur() {
  const [tab, setTab] = useState<"taches" | "candidature">("taches");
  const zone = "Bastos";

  return (
    <div className="min-h-screen bg-muted/40">
      <SiteHeader />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <div className="text-xs uppercase tracking-widest text-clay">Portail indépendants</div>
        <h1 className="text-3xl font-display text-primary">Livreurs & magasiniers</h1>

        <div className="mt-6 inline-flex bg-card border border-border rounded-full p-1">
          <button onClick={() => setTab("taches")} className={`px-4 py-2 rounded-full text-sm ${tab === "taches" ? "bg-primary text-primary-foreground" : ""}`}>Mes courses</button>
          <button onClick={() => setTab("candidature")} className={`px-4 py-2 rounded-full text-sm ${tab === "candidature" ? "bg-primary text-primary-foreground" : ""}`}>Devenir livreur</button>
        </div>

        {tab === "taches" && (
          <div className="mt-6">
            <div className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-sm"><MapPin className="size-4 text-clay"/> Zone assignée : <strong>{zone}</strong></div>
              <span className="text-xs px-2 py-1 rounded-full bg-success/15 text-success">En ligne</span>
            </div>

            <div className="grid gap-3">
              {courses.map((c) => (
                <div key={c.id} className="bg-card border border-border rounded-2xl p-5">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="text-xs text-muted-foreground">Commande {c.id.toUpperCase()}</div>
                      <div className="font-display text-lg">{c.restaurant} → {c.client}</div>
                      <div className="text-sm text-muted-foreground mt-1">{c.adresse}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{fmtXAF(c.montant)}</div>
                      <div className="text-xs text-muted-foreground">{c.zone}</div>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm">Naviguer</button>
                    <button className="px-4 py-2 rounded-full border border-border text-sm">Appeler client</button>
                    <button className="px-4 py-2 rounded-full bg-success text-success-foreground text-sm inline-flex items-center gap-1"><CheckCircle2 className="size-4"/>Livré</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "candidature" && (
          <form
            method="POST"
            action="/api/applicants/create"
            encType="multipart/form-data"
            onSubmit={(e) => { e.preventDefault(); alert("Candidature envoyée !"); }}
            className="mt-6 bg-card border border-border rounded-2xl p-6 grid gap-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nom complet" name="full_name" required />
              <Field label="Téléphone MoMo" name="phone" required />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-medium">Type de poste *</span>
                <select name="role" required className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm">
                  <option>Livreur indépendant</option>
                  <option>Magasinier entrepôt</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium">Zone municipale *</span>
                <select name="zone" required className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm">
                  <option>Bastos</option><option>Mvan</option><option>Nlongkak</option>
                  <option>Bonamoussadi</option><option>Mvog-Mbi</option><option>Essos</option>
                </select>
              </label>
            </div>

            <FileField label="CNI (recto-verso)" name="id_card" />
            <FileField label="Permis de conduire" name="driving_license" />
            <FileField label="Carte grise du véhicule" name="vehicle_doc" />

            <button type="submit" className="mt-2 py-3 rounded-full bg-accent text-accent-foreground font-semibold">
              Envoyer ma candidature
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, name, required }: { label: string; name: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}{required && <span className="text-destructive"> *</span>}</span>
      <input name={name} required={required} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm" />
    </label>
  );
}

function FileField({ label, name }: { label: string; name: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1 flex items-center gap-3 rounded-xl border border-dashed border-border bg-background px-4 py-3 text-sm text-muted-foreground">
        <Upload className="size-4 text-clay" />
        <input type="file" name={name} accept="image/*,.pdf" className="text-xs" />
      </div>
    </label>
  );
}
