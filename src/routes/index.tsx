import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Store,
  Truck,
  UtensilsCrossed,
  ChefHat,
  PackageSearch,
  Bike,
  ArrowRight,
  Sparkles,
  MapPin,
} from "lucide-react";
import heroImg from "@/assets/hero-ndole.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AfroBoutique — Lancez le site de votre restaurant en 5 minutes" },
      {
        name: "description",
        content:
          "AfroBoutique : la plateforme tout-en-un pour les restaurateurs de Yaoundé. Site vitrine, gestion des stocks et livraisons assurées.",
      },
      { property: "og:title", content: "AfroBoutique · Plateforme restaurateurs Yaoundé" },
      {
        property: "og:description",
        content:
          "Propulsez votre cuisine. Nous fournissons votre site, vos stocks et vos livreurs.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background bg-grain">
      <Header />
      <Hero />
      <HowItWorks />
      <GatewayCards />
      <Faq />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="size-9 rounded-xl bg-primary text-primary-foreground grid place-items-center font-display text-lg">
            A
          </span>
          <span className="font-display text-xl tracking-tight">
            Afro<span className="text-clay">Boutique</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm">
          <a href="#comment" className="px-3 py-1.5 rounded-full text-foreground/70 hover:text-foreground">
            Comment ça marche
          </a>
          <Link
            to="/le-bercail"
            className="px-3 py-1.5 rounded-full text-foreground/70 hover:text-foreground"
          >
            Trouver un restaurant
          </Link>
          <Link
            to="/livreur"
            className="px-3 py-1.5 rounded-full text-foreground/70 hover:text-foreground"
          >
            Devenir Livreur / Équipe Stock
          </Link>
        </nav>

        <Link
          to="/onboarding"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
        >
          Créer ma Boutique <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/30 px-3 py-1 text-xs font-medium">
            <Sparkles className="size-3.5" /> Nouveau · Disponible à Yaoundé
          </div>
          <h1 className="mt-5 text-4xl sm:text-6xl font-display text-primary leading-[1.05]">
            Lancez le site web de votre restaurant en{" "}
            <span className="text-clay">5 minutes</span> avec AfroBoutique.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl">
            Propulsez votre cuisine à Yaoundé. Nous fournissons votre site vitrine,
            gérons vos stocks d'ingrédients et assurons vos livraisons.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <a
              href="#creer"
              className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 inline-flex items-center gap-2"
            >
              Ouvrir ma boutique maintenant <ArrowRight className="size-4" />
            </a>
            <Link
              to="/le-bercail"
              className="px-5 py-3 rounded-full border border-border text-sm hover:bg-muted inline-flex items-center gap-2"
            >
              <MapPin className="size-4 text-clay" /> Voir Le Bercail (démo live)
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <Stat n="5 min" label="installation" />
            <Stat n="0 FCFA" label="frais d'entrée" />
            <Stat n="8 zones" label="à Yaoundé" />
          </div>
        </div>

        <div id="creer" className="lg:pl-6">
          <CreateBoutiqueCard heroImg={heroImg} />
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl text-foreground">{n}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function CreateBoutiqueCard({ heroImg }: { heroImg: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="relative">
      <div className="absolute -inset-3 bg-accent/30 rounded-[2rem] -rotate-2" />
      <div className="relative bg-card rounded-[2rem] border border-border shadow-2xl overflow-hidden">
        <div className="relative h-32">
          <img
            src={heroImg}
            alt="Cuisine camerounaise"
            className="size-full object-cover"
            width={800}
            height={300}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        </div>
        <div className="p-6 sm:p-7 -mt-8 relative">
          <h2 className="font-display text-2xl text-primary">Ouvrez votre boutique</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Trois informations suffisent pour démarrer.
          </p>

          {done ? (
            <div className="mt-6 p-5 rounded-2xl bg-success/10 border border-success/30 text-sm">
              <div className="font-medium text-foreground">Demande reçue ✓</div>
              <p className="text-muted-foreground mt-1">
                Notre équipe vous contacte dans les 24h pour activer votre boutique.
              </p>
            </div>
          ) : (
            <form
              method="POST"
              action="/api/boutiques/create"
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
              className="mt-5 grid gap-3"
            >
              <Field
                label="Nom du restaurant"
                name="restaurant_name"
                placeholder="Le Bercail"
                required
              />
              <SelectField
                label="Quartier (zone Yaoundé)"
                name="neighborhood"
                options={[
                  "Bastos",
                  "Bonamoussadi",
                  "Tsinga",
                  "Mvan",
                  "Nlongkak",
                  "Essos",
                  "Mvog-Mbi",
                  "Biyem-Assi",
                ]}
              />
              <Field
                label="Téléphone"
                name="phone"
                placeholder="+237 6 XX XX XX XX"
                required
              />
              <button
                type="submit"
                className="mt-2 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 inline-flex items-center justify-center gap-2"
              >
                <Store className="size-4" /> Créer ma boutique
              </button>
              <p className="text-[11px] text-center text-muted-foreground">
                Gratuit · Aucune carte bancaire requise
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-foreground/80">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </span>
      <input
        name={name}
        placeholder={placeholder}
        required={required}
        className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-foreground/80">{label} *</span>
      <select
        name={name}
        required
        defaultValue=""
        className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <option value="" disabled>
          Choisir un quartier…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: ChefHat,
      title: "Créez votre boutique",
      body:
        "Remplissez vos informations, ajoutez vos spécialités (Ndolé, Achu, etc.) et fixez vos prix en XAF.",
    },
    {
      icon: PackageSearch,
      title: "Commandez vos stocks",
      body:
        "Achetez vos matières premières directement depuis notre entrepôt central à prix de gros.",
    },
    {
      icon: Bike,
      title: "Cuisinez, nous livrons",
      body:
        "Dès qu'un client commande, notre algorithme dépêche un livreur AfroBoutique de votre zone.",
    },
  ];
  return (
    <section id="comment" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24">
      <div className="text-center max-w-2xl mx-auto">
        <div className="text-xs uppercase tracking-widest text-clay">Comment ça marche ?</div>
        <h2 className="mt-2 text-3xl sm:text-4xl font-display text-primary">
          Trois étapes pour digitaliser votre restaurant
        </h2>
      </div>

      <ol className="mt-12 grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="relative bg-card rounded-3xl border border-border p-7 hover:shadow-lg transition"
          >
            <span className="absolute -top-4 left-7 size-9 rounded-full bg-accent text-accent-foreground font-display grid place-items-center text-sm">
              {i + 1}
            </span>
            <s.icon className="size-7 text-primary" />
            <h3 className="mt-4 font-display text-xl">Étape {i + 1} : {s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function GatewayCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid md:grid-cols-3 gap-6">
        {/* Restaurateurs */}
        <div className="rounded-3xl p-7 bg-primary text-primary-foreground flex flex-col">
          <Store className="size-7" />
          <h3 className="mt-4 font-display text-2xl">Propulsez votre business</h3>
          <p className="mt-2 text-sm opacity-80 flex-1">
            Restaurateurs : votre site, vos stocks et vos livreurs gérés sur une seule plateforme.
          </p>
          <a
            href="#creer"
            className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold"
          >
            Créer une boutique <ArrowRight className="size-4" />
          </a>
        </div>

        {/* Gourmets */}
        <div className="rounded-3xl p-7 bg-accent text-accent-foreground flex flex-col">
          <UtensilsCrossed className="size-7" />
          <h3 className="mt-4 font-display text-2xl">Commandez chez nos partenaires</h3>
          <p className="mt-2 text-sm opacity-80 flex-1">
            Gourmets : découvrez les meilleures cuisines de Yaoundé. Visitez la boutique de notre
            tenant pilote, Le Bercail.
          </p>
          <Link
            to="/le-bercail"
            className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
          >
            Visiter Le Bercail <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Indépendants */}
        <div className="rounded-3xl p-7 bg-card border border-border flex flex-col">
          <Truck className="size-7 text-clay" />
          <h3 className="mt-4 font-display text-2xl text-primary">
            Gagnez de l'argent avec AfroBoutique
          </h3>
          <p className="mt-2 text-sm text-muted-foreground flex-1">
            Rejoignez nos équipes de terrain : livraisons à moto ou opérations de l'entrepôt
            central.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2">
            <Link
              to="/livreur"
              className="px-3 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold text-center"
            >
              Postuler comme Livreur
            </Link>
            <Link
              to="/livreur"
              className="px-3 py-2.5 rounded-full bg-clay text-primary-foreground text-xs font-semibold text-center"
              style={{ color: "white" }}
            >
              Postuler Équipe Stock
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: "Qui gère la livraison des plats ?",
      a: "AfroBoutique s'en occupe entièrement. Nos livreurs partenaires sont positionnés par quartier (Bastos, Tsinga, etc.) pour garantir une livraison rapide.",
    },
    {
      q: "Comment les restaurants gèrent-ils leurs ingrédients ?",
      a: "Via votre tableau de bord AfroBoutique, vous pouvez commander vos stocks directement de notre entrepôt central. Vos niveaux de stock sur le site web se mettent à jour automatiquement.",
    },
    {
      q: "Quels sont les moyens de paiement disponibles pour les clients ?",
      a: "Vos clients peuvent payer par MTN Mobile Money (MoMo), Orange Money, ou en espèces à la livraison (Cash on Delivery).",
    },
  ];
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-24">
      <div className="text-center mb-10">
        <div className="text-xs uppercase tracking-widest text-clay">Foire Aux Questions</div>
        <h2 className="mt-2 text-3xl sm:text-4xl font-display text-primary">
          Vos questions, nos réponses
        </h2>
      </div>
      <Accordion type="single" collapsible className="bg-card rounded-2xl border border-border px-6">
        {items.map((it, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-border">
            <AccordionTrigger className="text-left font-display text-lg">
              {it.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{it.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid sm:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="font-display text-xl">AfroBoutique</div>
          <p className="opacity-70 mt-2 text-xs">
            La plateforme qui digitalise les restaurants de Yaoundé.
          </p>
        </div>
        <div>
          <div className="font-medium mb-2">Plateforme</div>
          <ul className="space-y-1 opacity-80 text-xs">
            <li><a href="#creer">Créer ma boutique</a></li>
            <li><Link to="/le-bercail">Trouver un restaurant</Link></li>
            <li><Link to="/livreur">Devenir livreur</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Contact</div>
          <ul className="space-y-1 opacity-80 text-xs">
            <li>Yaoundé, Cameroun</li>
            <li>hello@afroboutique.cm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 text-xs opacity-60">
          © {new Date().getFullYear()} AfroBoutique · Tous droits réservés
        </div>
      </div>
    </footer>
  );
}
