import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Loader2, ArrowLeft, Store, Github, Mail, Smartphone, Eye, EyeOff } from "lucide-react";

const ROLE_DASHBOARD: Record<string, string> = {
  admin: "/admin",
  cuisine: "/cuisine",
  cuisinier: "/cuisinier",
  staff: "/personnel",
  serveur: "/serveur",
  livreur: "/livreur",
  commercial: "/boost",
  financier: "/marges",
  client: "/client-dashboard",
};

export const Route = createFileRoute("/login")({
  component: LoginPage,
  validateSearch: (search: Record<string, string>) => ({
    redirect: search.redirect || "",
  }),
});

function LoginPage() {
  const { redirect } = Route.useSearch();
  const nav = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const u = await login(username, password);
      const dest = redirect || ROLE_DASHBOARD[u.role] || "/markerhub";
      nav({ to: dest as any });
    } catch (err: any) {
      setError(err.message || "Identifiants incorrects");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-stone-800 to-amber-900 grid place-items-center px-4 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.1),transparent_50%)] pointer-events-none" />
      <div className="absolute top-20 left-10 size-64 rounded-full bg-emerald-500/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 size-80 rounded-full bg-amber-500/5 blur-3xl" />

      <div className="w-full max-w-sm relative animate-fade-in">
        <div className="text-center mb-8">
          <Link to="/" className="text-white/60 hover:text-white text-sm inline-flex items-center gap-1 transition-colors">
            <ArrowLeft className="size-3.5" /> Retour à l'accueil
          </Link>
          <div className="mt-4 size-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 grid place-items-center mx-auto">
            <Store className="size-7 text-white" />
          </div>
          <h1 className="mt-3 text-3xl font-display text-white">Espace personnel</h1>
          <p className="text-white/60 text-sm mt-1">Accédez aux outils de gestion</p>
        </div>

        {/* Glassmorphism card */}
        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/10 shadow-2xl space-y-4">
          {error && (
            <div className="bg-red-500/15 border border-red-500/20 text-red-200 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-white/80">Nom d'utilisateur</label>
              <input value={username} onChange={(e) => setUsername(e.target.value)}
                className="mt-1 w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all"
                placeholder="patrick" required />
            </div>

            <div>
              <label className="text-sm font-medium text-white/80">Mot de passe</label>
              <div className="relative mt-1">
                <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all pr-10"
                  placeholder="••••••••" required />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80">
                  {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-white/60">
                <input type="checkbox" className="rounded bg-white/10 border-white/20" />
                Se souvenir de moi
              </label>
              <Link to="/forgot-password" className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
                Mot de passe oublié ?
              </Link>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold text-sm disabled:opacity-50 transition-all shadow-lg shadow-amber-500/20">
              {loading ? <Loader2 className="size-4 animate-spin mx-auto" /> : "Se connecter"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
            <div className="relative flex justify-center text-xs"><span className="px-2 bg-transparent text-white/40">ou continuer avec</span></div>
          </div>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-medium hover:bg-white/20 transition-all">
              <Github className="size-4" /> GitHub
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-medium hover:bg-white/20 transition-all">
              <Mail className="size-4" /> Google
            </button>
          </div>

          <button onClick={() => nav({ to: "/otp" })} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-medium hover:bg-white/10 transition-all">
            <Smartphone className="size-4" /> Connexion par SMS / OTP
          </button>

          {/* Demo accounts */}
          <div className="bg-white/5 rounded-xl px-4 py-3 text-xs text-white/60 space-y-1 border border-white/5">
            <strong className="text-white/80">Comptes de démonstration :</strong>
            <div className="grid gap-0.5 mt-1">
              <span><strong className="text-amber-300">patrick</strong> / pass123 → <span className="text-emerald-400">admin</span></span>
              <span><strong className="text-amber-300">cuisinier</strong> / cuisinier123 → <span className="text-emerald-400">cuisinier</span></span>
              <span><strong className="text-amber-300">zara</strong> / pass123 → <span className="text-emerald-400">cuisine (chef)</span></span>
              <span><strong className="text-amber-300">staff</strong> / staff123 → <span className="text-emerald-400">personnel</span></span>
              <span><strong className="text-amber-300">serveur</strong> / serveur123 → <span className="text-emerald-400">serveur</span></span>
              <span><strong className="text-amber-300">koffi</strong> / pass123 → <span className="text-emerald-400">livreur</span></span>
              <span><strong className="text-amber-300">commercial</strong> / boost123 → <span className="text-emerald-400">commercial</span></span>
              <span><strong className="text-amber-300">financier</strong> / marge123 → <span className="text-emerald-400">financier</span></span>
              <span><strong className="text-amber-300">client</strong> / client123 → <span className="text-emerald-400">client</span></span>
            </div>
          </div>

          <p className="text-center text-xs text-white/40">
            Pas encore de compte ? <Link to="/boutique/$id/register" params={{ id: "1" }} className="text-amber-400 hover:text-amber-300 font-medium">Créer un compte</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
