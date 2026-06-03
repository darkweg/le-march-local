import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Loader2, Smartphone, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/otp")({ component: OTPPage });

function OTPPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => { inputs.current[0]?.focus(); }, []);

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[i] = val;
    setOtp(newOtp);
    if (val && i < 5) inputs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  };

  const handleVerify = () => {
    setError("");
    if (otp.some(d => !d)) { setError("Veuillez entrer le code complet"); return; }
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 1500);
  };

  if (verified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-stone-800 to-amber-900 grid place-items-center px-4">
        <div className="text-center">
          <CheckCircle2 className="size-16 text-emerald-400 mx-auto mb-4" />
          <h1 className="text-3xl font-display text-white">Vérifié !</h1>
          <p className="text-white/60 mt-2">Votre identité a été confirmée</p>
          <Link to="/login" className="mt-6 inline-block px-6 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition">
            Continuer
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-stone-800 to-amber-900 grid place-items-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.1),transparent_60%)]" />

      <div className="w-full max-w-sm relative">
        <div className="text-center mb-8">
          <Link to="/login" className="text-white/60 hover:text-white text-sm inline-flex items-center gap-1">
            <ArrowLeft className="size-3.5" /> Retour
          </Link>
          <div className="mt-6 size-14 rounded-2xl bg-white/10 backdrop-blur grid place-items-center mx-auto">
            <Smartphone className="size-7 text-white" />
          </div>
          <h1 className="mt-4 text-3xl font-display text-white">Vérification OTP</h1>
          <p className="text-white/60 text-sm mt-1">Code envoyé au +237 6XX XXX XXX</p>
        </div>

        <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/10 shadow-2xl space-y-4">
          <div className="flex justify-center gap-2">
            {otp.map((d, i) => (
              <input key={i} ref={el => inputs.current[i] = el}
                type="text" inputMode="numeric" maxLength={1} value={d}
                onChange={e => handleChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                className="size-11 rounded-xl bg-white/10 border border-white/20 text-center text-lg text-white font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all" />
            ))}
          </div>

          {error && <p className="text-red-300 text-xs text-center">{error}</p>}

          <button onClick={handleVerify} disabled={verifying}
            className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold text-sm disabled:opacity-50 transition-all">
            {verifying ? <Loader2 className="size-4 animate-spin mx-auto" /> : "Vérifier"}
          </button>

          <p className="text-center text-xs text-white/40">
            Code non reçu ? <button className="text-amber-400 hover:underline font-medium">Renvoyer</button>
          </p>
        </div>
      </div>
    </div>
  );
}
