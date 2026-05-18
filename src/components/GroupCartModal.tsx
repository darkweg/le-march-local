import { useState } from "react";
import { X, Copy, Users, Check, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Price } from "@/lib/currency";

const members = [
  { name: "Arnaud", items: "Ndolé + Jus de bissap", total: 4500 },
  { name: "Marie", items: "Chouquettes (x12)", total: 1500 },
  { name: "Patrick", items: "Achu sauce jaune", total: 2800 },
];

export function GroupCartModal({ open, onClose, restoName = "Le Bercail" }: { open: boolean; onClose: () => void; restoName?: string }) {
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState<"create" | "shared">("create");
  if (!open) return null;

  const link = `https://afroboutique.cm/g/${restoName.toLowerCase().replace(/\s+/g, "-")}-x7k2`;
  const subtotal = members.reduce((s, m) => s + m.total, 0);
  const fee = 1500;
  const perPerson = fee / members.length;

  const copy = () => {
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopied(true);
    toast.success("Lien WhatsApp copié");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-card w-full max-w-lg rounded-3xl border border-border shadow-2xl overflow-hidden">
        <header className="p-5 border-b border-border flex items-start justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay flex items-center gap-2"><Users className="size-3.5" /> Achat groupé</div>
            <h2 className="font-display text-xl text-primary">{step === "create" ? "Créer un Panier de Groupe" : "Panier collectif en cours"}</h2>
            <p className="text-xs text-muted-foreground">{restoName} · Bureau / Famille</p>
          </div>
          <button onClick={onClose} className="size-9 grid place-items-center rounded-full hover:bg-muted"><X className="size-4" /></button>
        </header>

        {step === "create" ? (
          <div className="p-5 space-y-4">
            <p className="text-sm text-muted-foreground">Partagez ce lien WhatsApp — chaque collègue ajoute ses plats au même panier. La livraison est partagée.</p>
            <div className="flex gap-2">
              <input readOnly value={link} className="flex-1 rounded-xl border border-input bg-muted px-3 py-2.5 text-xs" />
              <button onClick={copy} className="px-4 py-2.5 rounded-xl bg-success text-success-foreground text-xs font-semibold inline-flex items-center gap-1.5">
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />} Copier le lien WhatsApp
              </button>
            </div>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`Salut ! On commande ensemble chez ${restoName} ? ${link}`)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 rounded-full bg-[#25D366] text-white font-semibold inline-flex items-center justify-center gap-2 text-sm"
            >
              <MessageCircle className="size-4" /> Ouvrir WhatsApp
            </a>
            <button onClick={() => setStep("shared")} className="w-full text-xs underline text-primary">
              Voir le panier collectif en direct →
            </button>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            <div className="rounded-2xl border border-border divide-y divide-border overflow-hidden">
              {members.map((m) => (
                <div key={m.name} className="flex items-center justify-between p-3">
                  <div>
                    <div className="font-medium text-sm">{m.name}</div>
                    <div className="text-xs text-muted-foreground">{m.items}</div>
                  </div>
                  <Price xaf={m.total} className="text-sm font-semibold" />
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-mustard/20 p-3 text-xs">
              Frais de livraison <strong><Price xaf={fee} showBase={false} /></strong> répartis équitablement :
              <strong className="ml-1"><Price xaf={perPerson} showBase={false} /></strong> par personne ({members.length} membres).
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs text-muted-foreground">Total groupe</span>
              <Price xaf={subtotal + fee} className="font-display text-xl text-primary" />
            </div>
            <button className="w-full py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
              Valider la commande groupée
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
