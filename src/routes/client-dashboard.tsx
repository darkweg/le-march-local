import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { useState } from "react";
import { useRequireRole } from "@/lib/require-auth";
import { dishes, fmtXAF } from "@/lib/data";
import { Search, Star, Heart, ShoppingBag, User, Award, Clock } from "lucide-react";

export const Route = createFileRoute("/client-dashboard")({ component: ClientPage });

function ClientPage() {
  useRequireRole("/client-dashboard");
  const [tab, setTab] = useState<"menu" | "orders" | "profile">("menu");
  const [search, setSearch] = useState("");

  const filtered = dishes.filter(d => d.nom.toLowerCase().includes(search.toLowerCase()));

  const recentOrders = [
    { id: "o1", items: "Ndolé crevettes ×2, Plantain ×1", total: 8500, status: "Livré", date: "2026-06-02" },
    { id: "o2", items: "Poisson braisé ×1", total: 4500, status: "En cours", date: "2026-06-03" },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <SiteHeader />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {([["menu", "Carte"], ["orders", "Mes commandes"], ["profile", "Mon profil"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${tab === k ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`}>{l}</button>
          ))}
        </div>

        {tab === "menu" && (
          <div>
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un plat..." className="w-full rounded-xl bg-card border border-border pl-10 pr-4 py-3 text-sm" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(d => (
                <div key={d.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md transition">
                  <div className="h-36 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <span className="text-4xl opacity-30">🍽</span>
                    {d.badge && <span className="absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full bg-primary/90 text-primary-foreground">{d.badge}</span>}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <h3 className="font-display text-base">{d.nom}</h3>
                      {d.note && <span className="text-xs text-muted-foreground flex items-center gap-1"><Star className="size-3 fill-amber-400 text-amber-400" />{d.note}</span>}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{d.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="font-semibold text-lg">{fmtXAF(d.prix)}</span>
                      <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition">Ajouter</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div className="space-y-3">
            <h2 className="font-display text-xl text-primary flex items-center gap-2"><ShoppingBag className="size-5" />Mes commandes</h2>
            {recentOrders.map(o => (
              <div key={o.id} className="bg-card border border-border rounded-2xl p-4 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${o.status === "Livré" ? "bg-success/15 text-success" : "bg-amber-500/15 text-amber-600"}`}>{o.status}</span>
                    <span className="text-xs text-muted-foreground">{o.date}</span>
                  </div>
                  <p className="text-sm">{o.items}</p>
                  <p className="text-sm font-semibold mt-1">{fmtXAF(o.total)}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "profile" && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="text-center">
              <div className="size-16 rounded-full bg-gradient-to-br from-primary to-primary/60 mx-auto grid place-items-center"><User className="size-7 text-primary-foreground" /></div>
              <h2 className="font-display text-xl mt-3">Client</h2>
              <p className="text-sm text-muted-foreground">Membre depuis 2026</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-display text-sm mb-3 flex items-center gap-2"><Award className="size-4 text-amber-500" />Points fidélité</h3>
              <span className="text-3xl font-display font-bold">1 240</span>
              <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600" style={{ width: "62%" }} /></div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-display text-sm mb-2">Informations</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><User className="size-4" />Client</div>
                <div className="flex items-center gap-2"><Clock className="size-4" />12 commandes passées</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
