import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useEffect, useState } from "react";
import { dishes, fmtXAF } from "@/lib/data";
import { dishCosts, seedKitchenOrders, type KitchenOrder } from "@/lib/restaurant-data";
import { useVocab } from "@/lib/profile";
import { useRequireRole } from "@/lib/require-auth";
import { ChefHat, Calculator, Timer } from "lucide-react";

export const Route = createFileRoute("/dashboard-solo")({
  head: () => ({ meta: [{ title: "Mon Tableau de Bord — Solo" }] }),
  component: SoloDashboard,
});

function SoloDashboard() {
  useRequireRole("/dashboard-solo");
  const vocab = useVocab();
  const [orders, setOrders] = useState<KitchenOrder[]>(seedKitchenOrders());
  const [, force] = useState(0);
  useEffect(() => {
    const t = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="text-xs uppercase tracking-widest text-clay">Mode Solo · Tout-en-un</div>
        <h1 className="text-3xl font-display text-primary">Mon Tableau de Bord</h1>
        <p className="text-sm text-muted-foreground">Vos {vocab.plats.toLowerCase()}, vos marges et votre cuisine en un seul écran.</p>

        <div className="mt-6 grid lg:grid-cols-2 gap-4">
          <section className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-center gap-2 text-primary"><Calculator className="size-4" /><h2 className="font-display text-xl">Marges {vocab.plats.toLowerCase()}</h2></div>
            <table className="w-full text-sm mt-3">
              <thead className="text-left text-muted-foreground">
                <tr><th className="py-2">{vocab.plat}</th><th>Coût</th><th>Prix</th><th>Marge</th></tr>
              </thead>
              <tbody>
                {dishes.map((d) => {
                  const c = (dishCosts[d.id]?.ingredients ?? 1000) + (dishCosts[d.id]?.overhead ?? 500);
                  const pct = ((d.prix - c) / d.prix) * 100;
                  return (
                    <tr key={d.id} className="border-t border-border">
                      <td className="py-2 font-medium">{d.nom}</td>
                      <td>{fmtXAF(c)}</td>
                      <td>{fmtXAF(d.prix)}</td>
                      <td>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${pct >= 60 ? "bg-success text-success-foreground" : pct >= 30 ? "bg-warning text-warning-foreground" : "bg-destructive text-destructive-foreground"}`}>
                          {pct.toFixed(0)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <Link to="/marges" className="mt-3 inline-block text-xs text-primary underline">Vue détaillée →</Link>
          </section>

          <section className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-center gap-2 text-primary"><ChefHat className="size-4" /><h2 className="font-display text-xl">Commandes en cuisine</h2></div>
            <div className="mt-3 grid gap-2 max-h-[60vh] overflow-y-auto">
              {orders.map((o) => {
                const remaining = Math.max(0, Math.floor((o.expiresAt - Date.now()) / 1000));
                const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
                const ss = String(remaining % 60).padStart(2, "0");
                return (
                  <div key={o.id} className="border border-border rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${o.origin === "LIVRAISON" ? "bg-clay text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
                        {o.origin === "LIVRAISON" ? "LIVRAISON" : `${o.table?.toUpperCase()}`}
                      </span>
                      {o.origin === "LIVRAISON" && (
                        <span className="text-xs inline-flex items-center gap-1"><Timer className="size-3" />{mm}:{ss}</span>
                      )}
                      <span className="text-[10px] text-muted-foreground uppercase">{o.status.replace("_", " ")}</span>
                    </div>
                    <div className="text-sm mt-1">{o.items.map((i) => `${i.qty}× ${i.nom}`).join(" · ")}</div>
                    <button
                      onClick={() => setOrders((p) => p.map((x) => x.id === o.id ? { ...x, status: x.status === "en_attente" ? "en_preparation" : "pret" } : x))}
                      className="mt-2 text-xs px-3 py-1 rounded-full bg-primary text-primary-foreground"
                    >
                      Avancer
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="mt-6 bg-accent/30 border border-accent rounded-2xl p-5 text-sm">
          <strong>Mode Solo activé.</strong> Les espaces Personnel, Cuisine séparée et Serveur sont masqués —
          tout est unifié ici. <Link to="/onboarding" className="underline">Modifier mon profil</Link>.
        </div>
      </div>
    </div>
  );
}
