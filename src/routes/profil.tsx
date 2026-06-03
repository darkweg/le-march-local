import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { useAuth } from "@/lib/auth";
import { useRequireAuth } from "@/lib/require-auth";
import { api } from "@/lib/api";
import { Loader2, Check, X, Eye, EyeOff, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/profil")({
  component: ProfilePage,
});

function ProfilePage() {
  useRequireAuth("/profil");
  const nav = useNavigate();
  const { user, logout } = useAuth();

  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwError, setPwError] = useState("");
  const [pwSuccess, setPwSuccess] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);

  if (!user) return null;

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError("");
    setPwSuccess(false);
    if (newPw.length < 6) { setPwError("Minimum 6 caractères"); return; }
    if (newPw !== confirmPw) { setPwError("Les mots de passe ne correspondent pas"); return; }
    setPwLoading(true);
    try {
      await api.post("/auth/change-password/", { old_password: oldPw, new_password: newPw }, true);
      setPwSuccess(true);
      setOldPw("");
      setNewPw("");
      setConfirmPw("");
    } catch (err: any) {
      setPwError(err?.response?.data?.error || err.message || "Erreur");
    } finally {
      setPwLoading(false);
    }
  };

  const ROLE_LABEL: Record<string, string> = {
    admin: "Admin (tout accès)",
    cuisine: "Cuisine",
    staff: "Personnel",
    serveur: "Serveur",
    livreur: "Livreur",
    commercial: "Commercial / Boost",
    financier: "Financier / Marges",
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-xl px-4 sm:px-6 py-8">
        <button onClick={() => nav({ to: "/" as any })} className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 mb-6">
          <ArrowLeft className="size-3.5" /> Retour à l'accueil
        </button>

        <h1 className="text-2xl font-display text-primary mb-6">Mon profil</h1>

        <section className="bg-card border border-border rounded-2xl p-5 mb-6">
          <h2 className="font-display text-base text-primary mb-4">Informations</h2>
          <div className="grid gap-3">
            <Field label="Nom d'utilisateur" value={user.username} />
            <Field label="Email" value={user.email} />
            <Field label="Téléphone" value={user.phone || "--"} />
            <Field label="Rôle" value={ROLE_LABEL[user.role] || user.role} />
            <Field label="Boutique" value={user.boutique_name || "--"} />
          </div>
        </section>

        <section className="bg-card border border-border rounded-2xl p-5">
          <h2 className="font-display text-base text-primary mb-4">Changer le mot de passe</h2>
          <form onSubmit={handleChangePassword} className="space-y-4">
            {pwSuccess && (
              <div className="bg-green-50 text-green-700 text-sm rounded-xl px-4 py-3 flex items-center gap-2">
                <Check className="size-4" /> Mot de passe mis à jour
              </div>
            )}
            {pwError && (
              <div className="bg-red-50 text-red-700 text-sm rounded-xl px-4 py-3">{pwError}</div>
            )}

            <div>
              <label className="text-sm font-medium text-foreground">Ancien mot de passe</label>
              <div className="relative mt-1">
                <input type={showOld ? "text" : "password"} value={oldPw} onChange={(e) => setOldPw(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-4 py-2.5 pr-10 text-sm outline-none focus:ring-2 focus:ring-primary/30" required />
                <button type="button" onClick={() => setShowOld((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showOld ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Nouveau mot de passe</label>
              <div className="relative mt-1">
                <input type={showNew ? "text" : "password"} value={newPw} onChange={(e) => setNewPw(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-4 py-2.5 pr-10 text-sm outline-none focus:ring-2 focus:ring-primary/30" required />
                <button type="button" onClick={() => setShowNew((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showNew ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Confirmer le nouveau mot de passe</label>
              <input type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)}
                className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30" required />
            </div>

            <button type="submit" disabled={pwLoading}
              className="w-full py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-50 transition">
              {pwLoading ? <Loader2 className="size-4 animate-spin mx-auto" /> : "Mettre à jour"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
