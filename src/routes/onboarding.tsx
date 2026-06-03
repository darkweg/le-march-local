import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { setProfile, type EtabType, type EquipeType, type ServiceMode } from "@/lib/profile";
import { api } from "@/lib/api";
import { Utensils, Cake, Coffee, Truck, User, Users, MapPin, Bike, Check, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Configurons votre AfroBoutique" }] }),
  component: Onboarding,
});

function Onboarding() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [etab, setEtab] = useState<EtabType | null>(null);
  const [equipe, setEquipe] = useState<EquipeType | null>(null);
  const [service, setService] = useState<ServiceMode | null>(null);
  const [loading, setLoading] = useState(false);

  const next = () => setStep((s) => Math.min(3, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const finish = async () => {
    setLoading(true);
    setProfile({ etab: etab!, equipe: equipe!, service: service! });

    try {
      const boutique = await api.post<any>("/boutiques/create", {
        etab,
        equipe,
        service,
        name: "Ma Boutique",
      });

      localStorage.setItem("last_boutique", JSON.stringify({ id: boutique.boutique_id, name: boutique.boutique_name || "Ma Boutique", neighborhood: "", business_type: etab === "patisserie" ? "PASTRY" : etab === "fastfood" ? "FAST_FOOD" : etab === "traiteur" ? "TRAITEUR" : "RESTAURANT" }));
      const agents = boutique.provisioned_agents || [];
      const generatedCount = agents.filter((a: any) => a.generated_output).length;
      toast.success(
        `Boutique créée avec ${agents.length} agents · connectez-vous pour accéder au tableau de bord`
      );

      nav({ to: "/boutique/$id", params: { id: String(boutique.boutique_id) } });
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la création");
      setLoading(false);
    }
  };

  const canNext = (step === 1 && etab) || (step === 2 && equipe) || (step === 3 && service);

  return (
    <div className="min-h-screen bg-forest-gradient text-primary-foreground grid place-items-center px-4 py-10">
      <div className="w-full max-w-3xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-2">
            <span className="size-9 rounded-xl bg-accent text-accent-foreground grid place-items-center font-display">A</span>
            <span className="font-display text-2xl">AfroBoutique</span>
          </div>
          <h1 className="mt-5 font-display text-3xl sm:text-4xl">Configurons votre AfroBoutique</h1>
          <p className="opacity-70 text-sm mt-1">Trois étapes pour adapter le tableau de bord à votre réalité.</p>
        </div>

        <div className="mt-8 flex items-center gap-3 max-w-md mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex-1 h-1.5 rounded-full bg-primary-foreground/20 overflow-hidden">
              <div className={`h-full bg-accent transition-all`} style={{ width: i <= step ? "100%" : "0%" }} />
            </div>
          ))}
        </div>
        <div className="text-center text-xs uppercase tracking-widest mt-3 opacity-70">Étape {step} / 3</div>

        <div className="mt-8 bg-card text-foreground rounded-3xl border border-border p-6 sm:p-8">
          {step === 1 && (
            <Section title="Type d'établissement" subtitle="Quel genre de cuisine proposez-vous ?">
              <div className="grid sm:grid-cols-2 gap-3">
                <Card icon={Utensils} label="Restaurant Classique" desc="Service à table + plats traditionnels" active={etab === "restaurant"} onClick={() => setEtab("restaurant")} />
                <Card icon={Cake} label="Pâtisserie / Boulangerie" desc="Créations à emporter ou livrer" active={etab === "patisserie"} onClick={() => setEtab("patisserie")} />
                <Card icon={Coffee} label="Fast Food / Cafétéria" desc="Service rapide, comptoir" active={etab === "fastfood"} onClick={() => setEtab("fastfood")} />
                <Card icon={Truck} label="Cuisine à Domicile (Traiteur)" desc="Sur commande, événements" active={etab === "traiteur"} onClick={() => setEtab("traiteur")} />
              </div>
            </Section>
          )}

          {step === 2 && (
            <Section title="Organisation de l'équipe" subtitle="Combien de personnes participent à l'opération ?">
              <div className="grid sm:grid-cols-2 gap-3">
                <Card icon={User} label="Solo / Indépendant" desc="Je gère la cuisine, les finances et les recettes moi-même." active={equipe === "solo"} onClick={() => setEquipe("solo")} />
                <Card icon={Users} label="Équipe Structurée" desc="J'ai des cuisiniers, des serveurs ou des managers dédiés." active={equipe === "structure"} onClick={() => setEquipe("structure")} />
              </div>
            </Section>
          )}

          {step === 3 && (
            <Section title="Mode de service" subtitle="Comment vos clients consomment-ils ?">
              <div className="grid sm:grid-cols-2 gap-3">
                <Card icon={MapPin} label="Sur Place & Livraison" desc="Tables physiques + livraison via AfroBoutique" active={service === "sur_place_livraison"} onClick={() => setService("sur_place_livraison")} />
                <Card icon={Bike} label="Livraison / À Emporter Uniquement" desc="Aucune table sur place, tout part en livraison" active={service === "livraison_only"} onClick={() => setService("livraison_only")} />
              </div>
            </Section>
          )}

          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={prev}
              disabled={step === 1}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm border border-border disabled:opacity-30"
            >
              <ArrowLeft className="size-4" /> Précédent
            </button>
            {step < 3 ? (
              <button
                onClick={next}
                disabled={!canNext}
                className="inline-flex items-center gap-1 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-40"
              >
                Suivant <ArrowRight className="size-4" />
              </button>
            ) : (
              <button
                onClick={finish}
                disabled={!canNext || loading}
                className="inline-flex items-center gap-1 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-40"
              >
                {loading ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
                {loading ? "Génération en cours…" : "Lancer mon tableau"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-primary">{title}</h2>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function Card({ icon: Icon, label, desc, active, onClick }: { icon: React.ElementType; label: string; desc: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`text-left rounded-2xl border-2 p-5 transition ${active ? "border-primary bg-primary/5" : "border-border hover:border-primary/40 bg-card"}`}
    >
      <div className="flex items-start justify-between">
        <Icon className="size-7 text-clay" />
        {active && <Check className="size-5 text-primary" />}
      </div>
      <div className="mt-3 font-display text-lg text-primary">{label}</div>
      <p className="text-xs text-muted-foreground mt-1">{desc}</p>
    </button>
  );
}
