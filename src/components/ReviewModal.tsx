import { useState } from "react";
import { Star, X, Video, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function ReviewModal({ open, onClose, restoName = "Le Bercail" }: { open: boolean; onClose: () => void; restoName?: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [video, setVideo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return toast.error("Sélectionnez une note");
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      toast.success(`Merci pour votre avis sur ${restoName} !${video ? " +500 FCFA crédités" : ""}`);
      onClose();
      setRating(0); setComment(""); setVideo(null);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4">
      <form onSubmit={submit} className="bg-card w-full max-w-md rounded-3xl border border-border shadow-2xl overflow-hidden">
        <header className="p-5 border-b border-border flex items-start justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Commande livrée ✓</div>
            <h2 className="font-display text-2xl text-primary">Notez votre expérience</h2>
            <p className="text-xs text-muted-foreground">{restoName}</p>
          </div>
          <button type="button" onClick={onClose} className="size-9 grid place-items-center rounded-full hover:bg-muted"><X className="size-4" /></button>
        </header>

        <div className="p-5 space-y-4">
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => {
              const active = (hover || rating) >= n;
              return (
                <button
                  key={n}
                  type="button"
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(n)}
                  className="p-1"
                  aria-label={`${n} étoile${n > 1 ? "s" : ""}`}
                >
                  <Star className={`size-9 transition ${active ? "fill-mustard text-mustard scale-110" : "text-muted-foreground"}`} />
                </button>
              );
            })}
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="Comment était votre repas ? Partagez votre expérience avec la communauté..."
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />

          <label className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-mustard bg-mustard/10 px-4 py-3 cursor-pointer hover:bg-mustard/20">
            <div className="flex items-center gap-3">
              <span className="size-9 rounded-full bg-card grid place-items-center"><Video className="size-4 text-clay" /></span>
              <div>
                <div className="text-sm font-medium">Filmez votre plat chaud</div>
                <div className="text-[11px] text-muted-foreground">{video ? "Vidéo ajoutée ✓" : "Gagnez 500 FCFA de réduction"}</div>
              </div>
            </div>
            <input type="file" accept="video/*" capture="environment" className="hidden" onChange={(e) => { if (e.target.files?.[0]) setVideo(e.target.files[0].name); }} />
            <span className="text-xs font-semibold text-primary underline">{video ? "Changer" : "Ajouter"}</span>
          </label>
        </div>

        <footer className="p-5 pt-0">
          <button type="submit" disabled={busy} className="w-full py-3 rounded-full bg-primary text-primary-foreground font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50">
            {busy && <Loader2 className="size-4 animate-spin" />} Soumettre mon avis
          </button>
        </footer>
      </form>
    </div>
  );
}
