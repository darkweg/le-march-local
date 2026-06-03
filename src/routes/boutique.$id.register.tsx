import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Loader2, Eye, EyeOff, Store, UserPlus } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const { id } = Route.useParams();
  const nav = useNavigate();
  const { register } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }
    setLoading(true);
    try {
      await register(username, email, password);
      nav({ to: "/boutique/$id/backoffice", params: { id } });
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-stone-800 to-amber-900 grid place-items-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.1),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(251,191,36,0.1),transparent_50%)] pointer-events-none" />

      <div className="w-full max-w-sm relative animate-fade-in">
        <div className="text-center mb-8">
          <Link to="/boutique/$id" params={{ id }} className="text-white/60 hover:text-white text-sm inline-flex items-center gap-1 transition-colors">
            ← Retour au site
          </Link>
          <div className="mt-4 size-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 grid place-items-center mx-auto">
            <UserPlus className="size-7 text-white" />
          </div>
          <h1 className="mt-3 text-3xl font-display text-white">Inscription</h1>
          <p className="text-white/60 text-sm mt-1">Créez votre compte pour gérer votre boutique</p>
        </div>

        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/10 shadow-2xl space-y-4">
          {error && (
            <div className="bg-red-500/15 border border-red-500/20 text-red-200 text-sm rounded-xl px-4 py-3">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-white/80">Nom d'utilisateur</label>
              <input value={username} onChange={(e) => setUsername(e.target.value)}
                className="mt-1 w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all"
                placeholder="patrick" required />
            </div>

            <div>
              <label className="text-sm font-medium text-white/80">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all"
                placeholder="patrick@exemple.com" required />
            </div>

            <div>
              <label className="text-sm font-medium text-white/80">Mot de passe</label>
              <div className="relative mt-1">
                <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all pr-10"
                  placeholder="••••••••" minLength={6} required />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80">
                  {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-white/80">Confirmer le mot de passe</label>
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)}
                className="mt-1 w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all"
                placeholder="••••••••" required />
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold text-sm disabled:opacity-50 transition-all shadow-lg shadow-emerald-500/20">
              {loading ? <Loader2 className="size-4 animate-spin mx-auto" /> : "Créer mon compte"}
            </button>
          </form>

          <p className="text-center text-xs text-white/40">
            Vous avez déjà un compte ?{" "}
            <Link to="/boutique/$id/login" params={{ id }} className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
              Connectez-vous
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
