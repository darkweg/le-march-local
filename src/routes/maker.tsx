import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { dishes, drivers, ingredients, fmtXAF, zonesYaounde } from "@/lib/data";
import { useState } from "react";
import { ChefHat, Package, Bike, MapPin, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/maker")({
  head: () => ({ meta: [{ title: "Maker Hub — Le Bercail" }, { name: "description", content: "Tableau de bord restaurateur." }] }),
  component: MakerHub,
});

function MakerHub() {
  const [tab, setTab] = useState<"menu" | "stock" | "dispatch">("menu");
  const [zone, setZone] = useState("Bastos");

  const tabs = [
    { id: "menu", label: "Carte B2C", icon: ChefHat },
    { id: "stock", label: "Approvisionnement", icon: Package },
    { id: "dispatch", label: "Dispatch livreurs", icon: Bike },
  ] as const;

  return (
    <div className="min-h-screen bg-muted/40">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Maker Hub</div>
            <h1 className="text-3xl font-display text-primary">Le Bercail · Bastos</h1>
          </div>
          <div className="flex items-center gap-2 text-sm bg-card border border-border rounded-full px-4 py-2">
            <span className="size-2 rounded-full bg-success" /> Cuisine ouverte
          </div>
        </div>

        <div className="mt-6 inline-flex bg-card border border-border rounded-full p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm transition ${
                tab === t.id ? "bg-primary text-primary-foreground" : "text-foreground/70"
              }`}
            >
              <t.icon className="size-4" /> {t.label}
            </button>
          ))}
        </div>

        {tab === "menu" && (
          <div className="mt-6 bg-card rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted text-left">
                <tr>
                  <th className="p-3">Plat</th>
                  <th className="p-3">Prix (XAF)</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Disponibilité</th>
                </tr>
              </thead>
              <tbody>
                {dishes.map((d) => (
                  <tr key={d.id} className="border-t border-border">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img src={d.image} alt="" className="size-10 rounded-lg object-cover" />
                        <div>
                          <div className="font-medium">{d.nom}</div>
                          <div className="text-xs text-muted-foreground">{d.categorie}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      <input name={`price_${d.id}`} type="number" defaultValue={d.prix} className="w-28 rounded-lg border border-input px-2 py-1 bg-background" />
                    </td>
                    <td className="p-3">{d.stock}</td>
                    <td className="p-3">
                      <label className="inline-flex items-center gap-2">
                        <input type="checkbox" defaultChecked={d.disponible} className="accent-primary" />
                        <span className="text-xs">Visible boutique</span>
                      </label>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-3 border-t border-border flex justify-end">
              <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm">Enregistrer</button>
            </div>
          </div>
        )}

        {tab === "stock" && (
          <div className="mt-6 grid lg:grid-cols-3 gap-4">
            {ingredients.map((i) => {
              const low = i.stock <= i.seuil;
              return (
                <div key={i.id} className="bg-card border border-border rounded-2xl p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-xs text-muted-foreground">B2B Entrepôt</div>
                      <div className="font-medium">{i.nom}</div>
                    </div>
                    {low && <span className="inline-flex items-center gap-1 text-xs text-destructive"><AlertTriangle className="size-3.5" /> Bas</span>}
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">Disponible : <strong className="text-foreground">{i.stock}</strong></div>
                  <div className="text-sm">Prix unitaire : <strong>{fmtXAF(i.prix)}</strong></div>
                  <div className="mt-3 flex gap-2">
                    <input type="number" min={1} defaultValue={1} className="w-20 rounded-lg border border-input px-2 py-1.5 text-sm bg-background" />
                    <button className="flex-1 rounded-full bg-accent text-accent-foreground text-sm font-medium">Acheter</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "dispatch" && (
          <div className="mt-6 grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-1 bg-card border border-border rounded-2xl p-5">
              <div className="text-xs text-muted-foreground">Zone détectée</div>
              <div className="text-2xl font-display flex items-center gap-2 mt-1"><MapPin className="size-5 text-clay" />{zone}</div>
              <label className="block mt-4 text-sm">Changer de zone
                <select value={zone} onChange={(e) => setZone(e.target.value)} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2">
                  {zonesYaounde.map((z) => <option key={z}>{z}</option>)}
                </select>
              </label>
              <p className="mt-4 text-xs text-muted-foreground">Seuls les chauffeurs assignés à cette zone municipale apparaissent.</p>
            </div>

            <div className="lg:col-span-2 grid gap-3">
              {drivers.filter((d) => d.zone === zone).map((d) => (
                <div key={d.id} className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{d.nom}</div>
                    <div className="text-xs text-muted-foreground">Zone {d.zone} · {d.courses} courses · {d.note}★</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${d.statut === "disponible" ? "bg-success/15 text-success" : "bg-warning/20 text-warning-foreground"}`}>
                      {d.statut}
                    </span>
                    <button disabled={d.statut !== "disponible"} className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm disabled:opacity-40">Appeler</button>
                  </div>
                </div>
              ))}
              {drivers.filter((d) => d.zone === zone).length === 0 && (
                <div className="bg-card border border-dashed border-border rounded-2xl p-8 text-center text-sm text-muted-foreground">
                  Aucun chauffeur sur cette zone pour le moment.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
