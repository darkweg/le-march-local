import { Truck, Plus } from "lucide-react";
import { Price } from "@/lib/currency";
import { smartCombos } from "@/lib/marketplace";
import { toast } from "sonner";

export function SmartCombo() {
  return (
    <section className="bg-card border border-border rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-clay">Smart Combo B2B</div>
          <h3 className="font-display text-lg">Complétez votre repas auprès de nos voisins</h3>
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        {smartCombos.map((c) => (
          <div key={c.id} className="border border-border rounded-xl p-2 flex flex-col">
            <img src={c.image} alt={c.nom} className="aspect-square w-full object-cover rounded-lg" />
            <div className="mt-2 text-sm font-medium line-clamp-1">{c.nom}</div>
            <div className="text-[11px] text-muted-foreground">{c.resto} · {c.distance}</div>
            <span className="mt-1 inline-flex items-center gap-1 text-[10px] text-success font-medium">
              <Truck className="size-3" /> Livré ensemble dans le même sac
            </span>
            <div className="mt-2 flex items-center justify-between">
              <Price xaf={c.prix} showBase={false} className="text-sm font-semibold" />
              <button
                onClick={() => toast.success(`${c.nom} ajouté au panier`)}
                className="size-7 rounded-full bg-primary text-primary-foreground grid place-items-center"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
