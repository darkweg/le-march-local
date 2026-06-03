import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { dishes, drivers, ingredients, fmtXAF, zonesYaounde } from "@/lib/data";
import { useState } from "react";
import { useRequireRole } from "@/lib/require-auth";
import { ChefHat, Package, Bike, MapPin, AlertTriangle, TrendingUp, Bell, Clock, CheckCircle2, X, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/markerhub")({
  component: MakerHub,
});

const pendingOrders = [
  { id: "B-2401", client: "Paul B.", items: 2, adresse: "Rue 4.321, Bastos", total: 5500, status: "en_attente", heure: "12:30" },
  { id: "B-2402", client: "Marie K.", items: 1, adresse: "Avenue Kennedy, Nlongkak", total: 3200, status: "preparation", heure: "12:15" },
  { id: "B-2403", client: "Jean M.", items: 4, adresse: "Rue Onana, Mvog-Mbi", total: 9800, status: "en_attente", heure: "12:45" },
  { id: "B-2404", client: "Esther T.", items: 3, adresse: "Quartier Fouda", total: 7600, status: "preparation", heure: "12:10" },
];

function MakerHub() {
  useRequireRole("/markerhub");
  const [tab, setTab] = useState<"menu" | "stock" | "dispatch" | "commandes">("commandes");
  const [zone, setZone] = useState("Bastos");

  const tabs = [
    { id: "commandes", label: "Commandes", icon: Bell },
    { id: "menu", label: "Carte B2C", icon: ChefHat },
    { id: "stock", label: "Approvisionnement", icon: Package },
    { id: "dispatch", label: "Dispatch livreurs", icon: Bike },
  ] as const;

  const liveCount = pendingOrders.filter((o) => o.status !== "livree").length;

  return (
    <div className="min-h-screen bg-muted/40">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-clay">Maker Hub</div>
            <h1 className="text-3xl font-display text-primary">Le Bercail · Bastos</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/boost" className="hidden sm:inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-full bg-mustard/30 text-foreground font-semibold hover:bg-mustard/40">
              <TrendingUp className="size-3.5" /> Visibilité Boost
            </Link>
            <div className="flex items-center gap-2 text-sm bg-card border border-border rounded-full px-4 py-2">
              <span className="size-2 rounded-full bg-success" /> Cuisine ouverte
            </div>
            {liveCount > 0 && (
              <div className="flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-3 py-2 rounded-full">
                <Bell className="size-3.5" /> {liveCount} en cours
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 inline-flex bg-card border border-border rounded-full p-1">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm transition ${tab === t.id ? "bg-primary text-primary-foreground" : "text-foreground/70"}`}>
              <t.icon className="size-4" /> {t.label}
            </button>
          ))}
        </div>

        {tab === "commandes" && (
          <div className="mt-6 grid gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg text-primary">Commandes en direct</h2>
              <span className="text-xs text-muted-foreground">{pendingOrders.length} aujourd'hui</span>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {pendingOrders.map((o) => (
                <div key={o.id} className="bg-card border border-border rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">#{o.id}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                      o.status === "en_attente" ? "bg-amber-50 text-amber-700" :
                      o.status === "preparation" ? "bg-blue-50 text-blue-700" :
                      o.status === "livree" ? "bg-green-50 text-green-700" : "bg-muted text-muted-foreground"
                    }`}>{o.status}</span>
                  </div>
                  <div className="mt-2">
                    <span className="font-medium text-sm">{o.client}</span>
                    <span className="text-xs text-muted-foreground ml-2">· {o.items} plats</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <MapPin className="size-3" /> {o.adresse}
                    <Clock className="size-3 ml-1" /> {o.heure}
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-sm font-bold">{fmtXAF(o.total)}</span>
                    <div className="flex-1" />
                    {o.status === "en_attente" && (
                      <><button className="px-3 py-1.5 rounded-full bg-success text-success-foreground text-xs font-medium inline-flex items-center gap-1"><CheckCircle2 className="size-3.5" />Accepter</button>
                      <button className="px-3 py-1.5 rounded-full bg-destructive/10 text-destructive text-xs font-medium inline-flex items-center gap-1"><X className="size-3.5" />Refuser</button></>
                    )}
                    {o.status === "preparation" && (
                      <button className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">Prêt</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "menu" && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg text-primary">Carte du menu</h2>
              <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-1.5"><ShoppingBag className="size-4" /> Ajouter un plat</button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {dishes.map((d) => (
                <div key={d.id} className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
                  <img src={d.image} alt={d.nom} className="aspect-square w-full object-cover" />
                  <div className="p-4 flex flex-col gap-2">
                    <div className="text-[10px] uppercase tracking-wider text-clay">{d.categorie}</div>
                    <h3 className="font-display text-base leading-tight">{d.nom}</h3>
                    <label className="text-xs mt-1">Prix (XAF)
                      <input name={`price_${d.id}`} type="number" defaultValue={d.prix} className="mt-1 w-full rounded-lg border border-input px-2 py-1.5 bg-background text-sm" />
                    </label>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Stock : <strong className="text-foreground">{d.stock}</strong></span>
                      <label className="inline-flex items-center gap-1.5">
                        <input type="checkbox" defaultChecked={d.disponible} className="accent-primary" />
                        <span>Visible</span>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "stock" && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg text-primary">Approvisionnement B2B</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{ingredients.filter((i) => i.stock <= i.seuil).length} alertes</span>
                <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium">Tout réapprovisionner</button>
              </div>
            </div>
            <div className="grid lg:grid-cols-3 gap-4">
              {ingredients.map((i) => {
                const low = i.stock <= i.seuil;
                return (
                  <div key={i.id} className={`bg-card border rounded-2xl p-4 ${low ? "border-destructive/30 bg-destructive/5" : "border-border"}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-xs text-muted-foreground">B2B Entrepôt</div>
                        <div className="font-medium">{i.nom}</div>
                      </div>
                      {low && <span className="inline-flex items-center gap-1 text-xs text-destructive"><AlertTriangle className="size-3.5" /> Alerte stock</span>}
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                      <div>Stock : <strong className={low ? "text-destructive" : "text-foreground"}>{i.stock}</strong></div>
                      <div>Seuil : {i.seuil}</div>
                      <div>Prix unitaire : <strong>{fmtXAF(i.prix)}</strong></div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <input type="number" min={1} defaultValue={Math.max(i.seuil - i.stock, 1)} className="w-20 rounded-lg border border-input px-2 py-1.5 text-sm bg-background" />
                      <button className="flex-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">Commander</button>
                    </div>
                  </div>
                );
              })}
            </div>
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
              <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                <div className="bg-muted rounded-xl py-3"><div className="text-lg font-bold text-success">{drivers.filter((d) => d.zone === zone && d.statut === "disponible").length}</div><div className="text-[10px] text-muted-foreground">Disponibles</div></div>
                <div className="bg-muted rounded-xl py-3"><div className="text-lg font-bold">{drivers.filter((d) => d.zone === zone).length}</div><div className="text-[10px] text-muted-foreground">Total</div></div>
              </div>
            </div>
            <div className="lg:col-span-2 grid gap-3">
              {drivers.filter((d) => d.zone === zone).map((d) => (
                <div key={d.id} className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-muted grid place-items-center text-sm font-bold">{d.nom.charAt(0)}</div>
                    <div>
                      <div className="font-medium">{d.nom}</div>
                      <div className="text-xs text-muted-foreground">{d.zone} · {d.courses} courses · {d.note}★</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${d.statut === "disponible" ? "bg-success/15 text-success" : "bg-warning/20 text-warning-foreground"}`}>{d.statut}</span>
                    <button disabled={d.statut !== "disponible"} className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm disabled:opacity-40">Attribuer</button>
                  </div>
                </div>
              ))}
              {drivers.filter((d) => d.zone === zone).length === 0 && (
                <div className="bg-card border border-dashed border-border rounded-2xl p-8 text-center text-sm text-muted-foreground">Aucun chauffeur sur cette zone.</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
