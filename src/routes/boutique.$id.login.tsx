import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Loader2, Eye, EyeOff, Store, Smartphone, Mail, Github } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/login")({
  component: LoginPage,
});

function LoginPage() {
  const { id } = Route.useParams();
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
      await login(username, password);
      nav({ to: "/boutique/$id/backoffice", params: { id } });
    } catch (err: any) {
      setError(err.message || "Identifiants incorrects");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-stone-800 to-amber-900 grid place-items-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.08),transparent_50%)] pointer-events-none" />

      <div className="w-full max-w-sm relative animate-fade-in">
        <div className="text-center mb-8">
          <Link to="/boutique/$id" params={{ id }} className="text-white/60 hover:text-white text-sm inline-flex items-center gap-1 transition-colors">
            ← Retour au site
          </Link>
          <div className="mt-4 size-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 grid place-items-center mx-auto">
            <Store className="size-7 text-white" />
          </div>
          <h1 className="mt-3 text-3xl font-display text-white">Connexion</h1>
          <p className="text-white/60 text-sm mt-1">Accédez à votre tableau de bord</p>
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

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
            <div className="relative flex justify-center text-xs"><span className="px-2 bg-transparent text-white/40">ou</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-medium hover:bg-white/20 transition-all"><Github className="size-4" /> GitHub</button>
            <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-medium hover:bg-white/20 transition-all"><Mail className="size-4" /> Google</button>
          </div>

          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-medium hover:bg-white/10 transition-all">
            <Smartphone className="size-4" /> Connexion par SMS / OTP
          </button>

          <p className="text-center text-xs text-white/40">
            Pas encore de compte ?{" "}
            <Link to="/boutique/$id/register" params={{ id }} className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
              Créez-en un
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
