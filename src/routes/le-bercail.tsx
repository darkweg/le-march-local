import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { dishes } from "@/lib/data";
import { Flame, MapPin, Plus, Minus, Smartphone, Users } from "lucide-react";
import heroImg from "@/assets/hero-ndole.jpg";
import { Price } from "@/lib/currency";
import { DoubleRating } from "@/components/RatingBadges";
import { GroupCartModal } from "@/components/GroupCartModal";
import { SmartCombo } from "@/components/SmartCombo";
import { ReviewModal } from "@/components/ReviewModal";

export const Route = createFileRoute("/le-bercail")({
  head: () => ({
    meta: [
      { title: "Le Bercail — Cuisine camerounaise authentique à Yaoundé" },
      { name: "description", content: "Commandez Ndolé, Achu, Poisson Braisé et plus, livrés chaud à Bastos et tout Yaoundé. Paiement MTN MoMo & Orange Money." },
      { property: "og:title", content: "Le Bercail · Yaoundé" },
      { property: "og:description", content: "La table camerounaise livrée chez vous en moins de 45 minutes." },
    ],
  }),
  component: Boutique,
});

function Boutique() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [checkout, setCheckout] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [orderState, setOrderState] = useState<"idle" | "delivered">("idle");

  const total = Object.entries(cart).reduce((s, [id, q]) => {
    const d = dishes.find((x) => x.id === id);
    return s + (d ? d.prix * q : 0);
  }, 0);
  const itemCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const sub = (id: string) =>
    setCart((c) => {
      const n = (c[id] ?? 0) - 1;
      const next = { ...c };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });

  return (
    <div className="min-h-screen bg-background bg-grain">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/30 px-3 py-1 text-xs font-medium">
              <Flame className="size-3.5" /> Cuisine vivante · Préparé à la commande
            </div>
            <h1 className="mt-4 text-4xl sm:text-6xl font-display text-primary">
              La table de Bastos,<br />livrée fumante.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-md">
              Ndolé, Achu, Poisson Braisé. Recettes de famille, ingrédients du marché Mokolo, livrés chez vous en 45 minutes.
            </p>
            <div className="mt-4"><DoubleRating rating={4.9} reviews={312} /></div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#menu" className="px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">
                Voir le menu
              </a>
              <button
                onClick={() => setGroupOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-mustard text-foreground text-sm font-semibold hover:opacity-90"
              >
                <Users className="size-4" /> Créer un Panier de Groupe (Bureau / Famille)
              </button>
              <div className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-border text-sm">
                <MapPin className="size-4 text-clay" /> Bastos · Bonamoussadi · Nlongkak
              </div>
            </div>
            <div className="mt-8 flex items-center gap-6 text-xs text-muted-foreground">
              <div><span className="block text-2xl font-display text-foreground">12 min</span>préparation moyenne</div>
              <div className="h-8 w-px bg-border" />
              <div><span className="block text-2xl font-display text-foreground">4.9★</span>note clients</div>
              <div className="h-8 w-px bg-border" />
              <div><span className="block text-2xl font-display text-foreground">8 zones</span>desservies</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-accent/40 rounded-[2rem] -rotate-2" />
            <img
              src={heroImg}
              alt="Ndolé aux crevettes Le Bercail"
              width={1536}
              height={1024}
              className="relative rounded-[2rem] shadow-2xl rotate-1 object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-xl p-3 flex items-center gap-3">
              <span className="size-2.5 rounded-full bg-success animate-pulse" />
              <div className="text-xs">
                <div className="font-medium">Cuisine ouverte</div>
                <div className="text-muted-foreground">14 plats en stock</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Notre carte du jour</div>
            <h2 className="text-3xl font-display text-primary mt-1">Spécialités camerounaises</h2>
          </div>
          <div className="text-xs text-muted-foreground hidden sm:block">Stocks live · mis à jour à la minute</div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {dishes.map((d) => {
            const low = d.stock <= 5;
            const qty = cart[d.id] ?? 0;
            return (
              <article key={d.id} className="bg-card rounded-2xl overflow-hidden border border-border flex flex-col">
                <div className="relative aspect-square overflow-hidden">
                  <img src={d.image} alt={d.nom} loading="lazy" width={800} height={800} className="size-full object-cover hover:scale-105 transition duration-500" />
                  <span className={`absolute top-2 left-2 text-[10px] uppercase font-semibold px-2 py-1 rounded-full ${low ? "bg-destructive text-destructive-foreground" : "bg-background/90 text-foreground"}`}>
                    {low ? `Plus que ${d.stock}` : `${d.stock} en cuisine`}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <div className="text-[10px] uppercase tracking-wider text-clay">{d.categorie}</div>
                  <h3 className="font-display text-lg leading-tight">{d.nom}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 flex-1">{d.description}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <Price xaf={d.prix} showBase={false} className="font-semibold text-primary" />
                    {qty === 0 ? (
                      <button onClick={() => add(d.id)} className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                        Ajouter
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 bg-muted rounded-full p-1">
                        <button onClick={() => sub(d.id)} className="size-7 rounded-full bg-card grid place-items-center"><Minus className="size-3.5"/></button>
                        <span className="w-6 text-center text-sm font-medium">{qty}</span>
                        <button onClick={() => add(d.id)} className="size-7 rounded-full bg-primary text-primary-foreground grid place-items-center"><Plus className="size-3.5"/></button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Smart Combo + Checkout */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-6">
        <SmartCombo />
      </section>

      {orderState === "delivered" && (
        <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-4">
          <div className="rounded-2xl bg-success/15 border border-success/30 p-4 text-sm flex items-center justify-between">
            <span><strong>Livré ✓</strong> · Comment était votre repas ?</span>
            <button onClick={() => setReviewOpen(true)} className="text-xs px-3 py-1.5 rounded-full bg-primary text-primary-foreground">Laisser un avis</button>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-20">
        <div className="bg-card rounded-3xl border border-border p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display text-primary">Finaliser la commande</h2>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">{itemCount} article{itemCount > 1 ? "s" : ""}</div>
              <Price xaf={total} className="font-display text-2xl" />
            </div>
          </div>

          {!checkout ? (
            <button
              disabled={itemCount === 0}
              onClick={() => setCheckout(true)}
              className="mt-6 w-full py-3 rounded-full bg-primary text-primary-foreground font-medium disabled:opacity-40"
            >
              {itemCount === 0 ? "Ajoutez d'abord un plat" : "Continuer vers la livraison"}
            </button>
          ) : (
            <form
              method="POST"
              action="/api/orders/create"
              onSubmit={(e) => {
                e.preventDefault();
                setOrderState("delivered");
                setTimeout(() => setReviewOpen(true), 600);
              }}
              className="mt-6 grid gap-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Nom complet" name="full_name" placeholder="Marie Atangana" required />
                <Field label="Téléphone" name="phone" placeholder="+237 6 XX XX XX XX" required />
              </div>
              <Field label="Quartier" name="neighborhood" placeholder="Bastos, Mvan, Essos…" required />
              <Field label="Repère local" name="landmark" placeholder="Face boulangerie La Pasta, immeuble bleu…" required />
              <Field label="Instructions livreur" name="notes" placeholder="Sonner deux fois, 3e étage" />

              <fieldset className="mt-2">
                <legend className="text-sm font-medium mb-2">Mode de paiement</legend>
                <div className="grid sm:grid-cols-3 gap-3">
                  <Pay value="momo" label="MTN MoMo" sub="Mobile Money" color="bg-mustard/30" />
                  <Pay value="om" label="Orange Money" sub="OM Pay" color="bg-clay/20" />
                  <Pay value="cash" label="Espèces" sub="À la livraison" color="bg-muted" />
                </div>
              </fieldset>

              <button type="submit" className="mt-2 w-full py-3 rounded-full bg-accent text-accent-foreground font-semibold inline-flex items-center justify-center gap-2">
                <Smartphone className="size-4" /> Confirmer · <Price xaf={total} showBase={false} />
              </button>
              <p className="text-[11px] text-center text-muted-foreground">
                En confirmant, vous acceptez les CGU. Aucun débit avant validation par <strong>Le Bercail</strong>.
              </p>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 text-sm flex flex-wrap justify-between gap-4">
          <div>© {new Date().getFullYear()} Le Bercail · Yaoundé, Cameroun</div>
          <div className="opacity-70">Propulsé par la plateforme MarchéEngine</div>
        </div>
      </footer>

      <GroupCartModal open={groupOpen} onClose={() => setGroupOpen(false)} restoName="Le Bercail" />
      <ReviewModal open={reviewOpen} onClose={() => setReviewOpen(false)} restoName="Le Bercail" />
    </div>
  );
}

function Field({ label, name, placeholder, required }: { label: string; name: string; placeholder?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}{required && <span className="text-destructive"> *</span>}</span>
      <input
        name={name}
        placeholder={placeholder}
        required={required}
        className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </label>
  );
}

function Pay({ value, label, sub, color }: { value: string; label: string; sub: string; color: string }) {
  return (
    <label className={`relative flex items-start gap-3 rounded-xl border border-border p-3 cursor-pointer hover:border-primary transition ${color}`}>
      <input type="radio" name="payment" value={value} required className="mt-1 accent-primary" />
      <div>
        <div className="font-medium text-sm">{label}</div>
        <div className="text-[11px] text-muted-foreground">{sub}</div>
      </div>
    </label>
  );
}
