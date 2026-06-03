import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Mail, Loader2, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/forgot-password")({ component: ForgotPasswordPage });

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setSent(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-stone-800 to-amber-900 grid place-items-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.1),transparent_50%)]" />

      <div className="w-full max-w-sm relative">
        <div className="text-center mb-8">
          <Link to="/login" className="text-white/60 hover:text-white text-sm inline-flex items-center gap-1">
            <ArrowLeft className="size-3.5" /> Retour à la connexion
          </Link>
          <h1 className="mt-6 text-3xl font-display text-white">Mot de passe oublié</h1>
          <p className="text-white/60 text-sm mt-1">Recevez un lien de réinitialisation</p>
        </div>

        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/10 shadow-2xl">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-white/80">Adresse email</label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/40" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    className="w-full rounded-xl bg-white/10 border border-white/20 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                    placeholder="vous@exemple.com" required />
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold text-sm disabled:opacity-50 transition-all">
                {loading ? <Loader2 className="size-4 animate-spin mx-auto" /> : "Envoyer le lien"}
              </button>
            </form>
          ) : (
            <div className="text-center py-4">
              <CheckCircle2 className="size-12 text-emerald-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold text-lg">Email envoyé !</h3>
              <p className="text-white/60 text-sm mt-1">Vérifiez votre boîte de réception</p>
              <Link to="/login" className="mt-4 inline-block px-6 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition">
                Retour à la connexion
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
