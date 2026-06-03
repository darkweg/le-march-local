import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CreditCard, Smartphone, Landmark, Check, CupSoda, Cookie } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/boutique/$id/cart")({
  component: CartPage,
});

type PaymentMethod = "om" | "momo" | "card" | "cash";

const paymentOptions: { value: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
  { value: "om", label: "Orange Money", icon: Smartphone },
  { value: "momo", label: "MTN MoMo", icon: Smartphone },
  { value: "card", label: "Carte bancaire", icon: CreditCard },
  { value: "cash", label: "Espèces", icon: Landmark },
];

const steps = [
  { key: "cart", label: "Panier" },
  { key: "checkout", label: "Livraison" },
  { key: "confirm", label: "Confirmation" },
];

function CartPage() {
  const { id } = Route.useParams();
  const cart = useCart();
  const [payment, setPayment] = useState<PaymentMethod>("om");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState<"cart" | "checkout" | "confirm">("cart");

  const deliveryFee = cart.total > 10000 ? 0 : 1500;

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen pt-20 pb-24 grid place-items-center">
        <div className="text-center px-4 animate-fade-in">
          <div className="size-20 rounded-3xl bg-muted grid place-items-center mx-auto mb-4">
            <ShoppingBag className="size-10 text-muted-foreground/60" />
          </div>
          <h2 className="font-display text-2xl text-primary mb-2">Votre panier est vide</h2>
          <p className="text-sm text-muted-foreground mb-6">Ajoutez des plats depuis notre menu</p>
          <Link
            to="/boutique/$id/menu"
            params={{ id }}
            className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition"
          >
            Voir le menu
          </Link>
        </div>
      </div>
    );
  }

  const handleOrder = () => {
    toast.success("Commande envoyée ! Vous recevrez une confirmation par appel.");
    cart.clear();
    setStep("cart");
  };

  return (
    <div className="min-h-screen pt-16 pb-32">
      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="size-10 rounded-2xl bg-primary/10 grid place-items-center">
            <ShoppingBag className="size-5 text-primary" />
          </div>
          <h1 className="font-display text-xl text-primary">Mon panier</h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => {
            const idx = steps.findIndex((st) => st.key === step);
            const done = i < idx;
            const active = i === idx;
            return (
              <div key={s.key} className="flex items-center gap-2 flex-1">
                <div className={`size-8 rounded-full grid place-items-center text-xs font-bold transition ${
                  done ? "bg-primary text-primary-foreground" :
                  active ? "bg-primary text-primary-foreground" :
                  "bg-muted text-muted-foreground"
                }`}>
                  {done ? <Check className="size-4" /> : i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:inline ${active ? "text-foreground" : "text-muted-foreground"}`}>
                  {s.label}
                </span>
                {i < steps.length - 1 && <div className={`flex-1 h-px ${done ? "bg-primary" : "bg-border"}`} />}
              </div>
            );
          })}
        </div>

        {step === "cart" && (
          <div className="animate-fade-in">
            <div className="grid gap-3 mb-6">
              {cart.items.map((item) => (
                <div key={item.id} className="bg-card border border-border rounded-2xl p-3 flex gap-3 card-hover">
                  <img src={item.image} alt={item.nom} className="size-16 sm:size-20 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm">{item.nom}</div>
                    <div className="text-sm font-semibold mt-1">{new Intl.NumberFormat("fr-FR").format(item.prix)} FCFA</div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => cart.updateQty(item.id, -1)}
                          className="size-8 grid place-items-center rounded-full bg-muted hover:bg-muted/80 transition"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">{item.qty}</span>
                        <button
                          onClick={() => cart.add({ id: item.id, nom: item.nom, prix: item.prix, image: item.image })}
                          className="size-8 grid place-items-center rounded-full bg-primary text-primary-foreground hover:opacity-90 transition"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => cart.remove(item.id)}
                        className="size-8 grid place-items-center rounded-full text-destructive hover:bg-destructive/10 transition"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Upsell suggestions */}
            <div className="mb-6">
              <h3 className="text-xs font-medium text-muted-foreground mb-3">Suggestions · À ajouter à votre commande</h3>
              <div className="grid gap-2">
                {[
                  { id: "boisson", nom: "Boisson fraîche", prix: 1500, icon: CupSoda, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=100&q=80" },
                  { id: "dessert-plus", nom: "Dessert du jour", prix: 2000, icon: Cookie, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=100&q=80" },
                ].filter((u) => !cart.items.find((i) => i.id === u.id)).map((u) => (
                  <button key={u.id} onClick={() => cart.add({ id: u.id, nom: u.nom, prix: u.prix, image: u.image })}
                    className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-border hover:border-primary/40 bg-card/50 hover:bg-card transition text-left"
                  >
                    <div className="size-10 rounded-xl bg-muted grid place-items-center overflow-hidden">
                      <img src={u.image} alt={u.nom} className="size-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-medium">{u.nom}</div>
                      <div className="text-[10px] text-muted-foreground">{new Intl.NumberFormat("fr-FR").format(u.prix)} FCFA</div>
                    </div>
                    <Plus className="size-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4 mb-6 space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Sous-total</span>
                <span>{new Intl.NumberFormat("fr-FR").format(cart.total)} FCFA</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Livraison</span>
                <span>{deliveryFee === 0 ? "Gratuite" : `${new Intl.NumberFormat("fr-FR").format(deliveryFee)} FCFA`}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between font-semibold text-base">
                <span>Total</span>
                <span>{new Intl.NumberFormat("fr-FR").format(cart.total + deliveryFee)} FCFA</span>
              </div>
              {cart.total < 10000 && (
                <p className="text-[11px] text-amber-600 bg-amber-50 rounded-xl px-3 py-2">
                  Plus que {new Intl.NumberFormat("fr-FR").format(10000 - cart.total)} FCFA pour la livraison gratuite
                </p>
              )}
            </div>

            <button
              onClick={() => setStep("checkout")}
              className="w-full py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition"
            >
              Commander
            </button>
          </div>
        )}

        {step === "checkout" && (
          <div className="space-y-4 animate-fade-in">
            <button onClick={() => setStep("cart")} className="text-sm text-muted-foreground inline-flex items-center gap-1 hover:text-foreground transition">
              <ArrowLeft className="size-4" /> Retour au panier
            </button>

            <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="font-display text-lg text-primary mb-4">Informations de livraison</h2>
              <div className="grid gap-3">
                <label className="block">
                  <span className="text-xs font-medium">Téléphone *</span>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6 XX XX XX XX"
                    className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary/30"
                    required
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium">Adresse de livraison *</span>
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Quartier, rue, point de repère..."
                    className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary/30"
                    required
                  />
                </label>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="font-display text-lg text-primary mb-4">Instructions pour le chef</h2>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ex: Sans oignons, sauce à part, bien cuit..."
                className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary/30 resize-none" rows={2}
              />
            </div>

            <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="font-display text-lg text-primary mb-4">Mode de paiement</h2>
              <div className="grid gap-2">
                {paymentOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setPayment(opt.value)}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition ${
                      payment === opt.value
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    <opt.icon className="size-5" />
                    <span className="text-sm font-medium">{opt.label}</span>
                    {payment === opt.value && (
                      <span className="ml-auto text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                        Sélectionné
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Total à payer</span>
                <span className="font-bold text-foreground text-lg">
                  {new Intl.NumberFormat("fr-FR").format(cart.total + deliveryFee)} FCFA
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                if (!phone || !address) {
                  toast.error("Veuillez remplir tous les champs");
                  return;
                }
                handleOrder();
              }}
              className="w-full py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition"
            >
              Confirmer la commande
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
