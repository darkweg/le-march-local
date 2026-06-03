import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { MapPin, Phone, Clock, Mail, Instagram, Loader2, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/about")({
  component: AboutPage,
});

type BoutiqueData = {
  id: number;
  name: string;
  business_type: string;
  neighborhood: string;
  phone: string;
};

const contactItems = [
  { icon: MapPin, label: "Adresse", render: (b: BoutiqueData | null) => <>{b?.neighborhood || "Yaoundé"}<br />Cameroun</> },
  { icon: Clock, label: "Horaires", render: () => <><p>Lun – Sam : 11h30 – 22h30</p><p>Dim : 12h00 – 21h00</p></> },
  { icon: Phone, label: "Contact", render: (b: BoutiqueData | null) => <>{b?.phone || "+237 X XX XX XX XX"}<br />contact@afroboutique.cm</> },
  { icon: Instagram, label: "Réseaux", render: (b: BoutiqueData | null) => <>{`@${(b?.name || "boutique").toLowerCase().replace(/\s+/g, "_")}`}<br />#CuisineAfroBoutique</> },
];

function AboutPage() {
  const { id } = Route.useParams();
  const [boutique, setBoutique] = useState<BoutiqueData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<BoutiqueData>(`/boutiques/${id}/`)
      .then(setBoutique)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const identity = generateDesign((boutique ?? { id: Number(id), business_type: "RESTAURANT", name: "Cette boutique", neighborhood: "" }) as any);
  const c = identity.palette.colors;
  const name = boutique?.name || "Cette boutique";

  return (
    <div className="min-h-screen pt-16 pb-24">
      <section
        className="relative h-56 sm:h-72 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${c.primary}dd, ${c.text}cc, ${c.secondary}dd)`,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.1)_0%,_transparent_70%)]" />
        <div className="absolute -top-10 -right-10 size-40 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: c.accent }}
        />
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center text-white px-4 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl font-display">À propos</h1>
            <p className="mt-2 text-white/60 text-sm">{name} — notre histoire, notre passion</p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 space-y-6">
        <div className="bg-card border rounded-3xl p-6 sm:p-8 shadow-lg animate-fade-in"
          style={{ borderColor: `${c.primary}20` }}
        >
          <div className="size-16 rounded-2xl grid place-items-center mb-4"
            style={{ backgroundColor: `${c.primary}11` }}
          >
            <span className="text-3xl">🍲</span>
          </div>
          <h2 className="font-display text-2xl mb-3" style={{ color: c.primary }}>Notre Histoire</h2>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Bienvenue au <strong className="text-foreground">{name}</strong>, un établissement
              situé à {boutique?.neighborhood || "Yaoundé"}. Notre aventure commence avec la passion
              de partager les saveurs authentiques de la cuisine avec notre quartier.
            </p>
            <p>
              Chaque plat est préparé avec des ingrédients frais, sélectionnés chaque jour avec soin.
              Nous croyons que la cuisine est un acte d'amour — chaque recette raconte une histoire.
            </p>
            <p>
              Notre équipe travaille chaque jour pour vous offrir une expérience
              culinaire inoubliable, que ce soit sur place ou chez vous.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {contactItems.map((ci) => (
            <div key={ci.label} className="bg-card border rounded-2xl p-5 card-hover"
              style={{ borderColor: `${c.primary}15` }}
            >
              <div className="size-11 rounded-xl grid place-items-center mb-3"
                style={{ backgroundColor: `${c.primary}11` }}
              >
                <ci.icon className="size-5" style={{ color: c.primary }} />
              </div>
              <h3 className="font-display text-lg" style={{ color: c.primary }}>{ci.label}</h3>
              <div className="text-sm text-muted-foreground mt-1 space-y-0.5">
                {ci.render(boutique)}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card border rounded-2xl p-6 text-center card-hover"
          style={{ borderColor: `${c.primary}15` }}
        >
          <MapPin className="size-6 mx-auto mb-2" style={{ color: c.primary }} />
          <p className="text-sm text-muted-foreground">Carte interactive — {boutique?.neighborhood || "Yaoundé"}</p>
        </div>
      </div>
    </div>
  );
}
