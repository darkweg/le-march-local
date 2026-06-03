import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { getDishesByType, fmtXAF } from "@/lib/data";
import { Loader2, Search, Star, Heart, Clock, MapPin, Phone, ChevronRight, ShoppingBag, Award, Sparkles, MessageCircle, RefreshCw, Filter, User } from "lucide-react";

export const Route = createFileRoute("/boutique/$id/client-dashboard")({ component: Client });

function Client() {
  const { id } = Route.useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    api.get<any>(`/boutiques/${id}/`).then(setData);
  }, [id]);
  if (!data) return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  return <ClientDashboard data={data} id={id} />;
}

const recentOrders = [
  { id: "o1", items: "Ndolé crevettes ×2, Plantain ×1", total: 8500, status: "Livré", date: "2026-06-02", time: "12:30" },
  { id: "o2", items: "Poisson braisé ×1, Miondo ×2", total: 6200, status: "En cours", date: "2026-06-03", time: "18:45" },
  { id: "o3", items: "Achu sauce jaune ×1", total: 2800, status: "Livré", date: "2026-05-28", time: "19:15" },
];

const favorites = ["Ndolé aux crevettes", "Poisson Braisé", "Eru waterleaf"];

function ClientDashboard({ data, id }: { data: any; id: string }) {
  const [tab, setTab] = useState<"menu" | "orders" | "favorites" | "profile">("menu");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tous");
  const dishes = getDishesByType(data.business_type).map(d => ({ ...d, inFav: favorites.includes(d.nom) }));
  const categories = ["Tous", ...new Set(dishes.map(d => d.categorie))];

  const filtered = dishes.filter(d =>
    (category === "Tous" || d.categorie === category) &&
    d.nom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0f] text-foreground">
      {/* Mobile nav */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 grid place-items-center text-white text-xs font-bold">{data.name.charAt(0)}</div>
            <div><div className="text-sm font-semibold">{data.name}</div><div className="text-[10px] text-muted-foreground">Espace client</div></div>
          </div>
          <Link to="/boutique/$id" params={{ id }} className="text-xs text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-full border border-border">Menu public</Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {([["menu", "Carte"], ["orders", "Commandes"], ["favorites", "Favoris"], ["profile", "Profil"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${tab === k ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-muted text-muted-foreground hover:text-foreground"}`}>{l}</button>
          ))}
        </div>

        {tab === "menu" && (
          <div>
            {/* Hero search */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-emerald-600/5 rounded-2xl" />
              <div className="relative p-6 sm:p-8">
                <h1 className="font-display text-2xl sm:text-3xl">Qu'avez-vous envie de manger ?</h1>
                <p className="text-sm text-muted-foreground mt-1">Découvrez nos plats préparés avec passion</p>
                <div className="relative mt-4 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un plat..." className="w-full rounded-xl bg-background border border-border pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
              {categories.map(c => (
                <button key={c} onClick={() => setCategory(c)} className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${category === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>{c}</button>
              ))}
            </div>

            {/* Dishes grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(d => (
                <div key={d.id} className="group rounded-2xl bg-card border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="h-40 bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 flex items-center justify-center relative">
                    <span className="text-4xl opacity-20">{d.categorie === "Plat signature" ? "🍽" : d.categorie === "Tradition" ? "🥘" : d.categorie === "Grillades" ? "🔥" : "🍲"}</span>
                    {d.badge && (
                      <span className="absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-primary/90 text-primary-foreground font-medium">{d.badge}</span>
                    )}
                    <button className="absolute top-2 right-2 size-7 rounded-full bg-background/80 backdrop-blur grid place-items-center hover:bg-background transition">
                      <Heart className={`size-3.5 ${d.inFav ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <h3 className="font-display text-base">{d.nom}</h3>
                      {d.note && (
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><Star className="size-3 fill-amber-400 text-amber-400" />{d.note}</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{d.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="font-semibold text-lg">{fmtXAF(d.prix)}</span>
                      <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-all active:scale-95">Ajouter</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div>
            <h2 className="font-display text-xl mb-4 flex items-center gap-2"><ShoppingBag className="size-5 text-primary" />Mes commandes</h2>
            <div className="space-y-3">
              {recentOrders.map(o => (
                <div key={o.id} className="rounded-2xl bg-card border border-border p-4 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${o.status === "Livré" ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-amber-500/15 text-amber-600 dark:text-amber-400"}`}>{o.status}</span>
                        <span className="text-[10px] text-muted-foreground">{o.date} à {o.time}</span>
                      </div>
                      <p className="text-sm font-medium">{o.items}</p>
                      <p className="text-xs text-muted-foreground mt-1">{fmtXAF(o.total)}</p>
                    </div>
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "favorites" && (
          <div>
            <h2 className="font-display text-xl mb-4 flex items-center gap-2"><Heart className="size-5 text-red-500" />Mes favoris</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dishes.filter(d => d.inFav).map(d => (
                <div key={d.id} className="rounded-2xl bg-card border border-border p-4 flex items-center gap-4">
                  <div className="size-14 rounded-xl bg-gradient-to-br from-red-500/10 to-red-600/5 flex items-center justify-center text-2xl">🍽</div>
                  <div className="flex-1">
                    <h3 className="font-display text-sm">{d.nom}</h3>
                    <p className="text-xs text-muted-foreground">{d.categorie}</p>
                    <p className="text-sm font-semibold mt-1">{fmtXAF(d.prix)}</p>
                  </div>
                  <Heart className="size-4 fill-red-500 text-red-500" />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "profile" && (
          <div className="max-w-lg mx-auto space-y-4">
            <div className="text-center">
              <div className="size-20 rounded-full bg-gradient-to-br from-primary to-primary/60 mx-auto grid place-items-center text-3xl text-primary-foreground font-display">
                <User className="size-8" />
              </div>
              <h2 className="font-display text-xl mt-3">Client</h2>
              <p className="text-sm text-muted-foreground">Membre depuis juin 2026</p>
            </div>

            <div className="rounded-2xl bg-card border border-border p-5">
              <h3 className="font-display text-sm mb-3 flex items-center gap-2"><Award className="size-4 text-amber-500" />Points fidélité</h3>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-display font-bold">1 240</span>
                <span className="text-xs text-muted-foreground">Prochain palier : 2 000 pts</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600" style={{ width: "62%" }} />
              </div>
            </div>

            <div className="rounded-2xl bg-card border border-border p-5">
              <h3 className="font-display text-sm mb-3">Informations</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm"><MapPin className="size-4 text-muted-foreground" /><span className="text-muted-foreground">Bastos, Yaoundé</span></div>
                <div className="flex items-center gap-3 text-sm"><Phone className="size-4 text-muted-foreground" /><span className="text-muted-foreground">+237 6 XX XX XX XX</span></div>
                <div className="flex items-center gap-3 text-sm"><Clock className="size-4 text-muted-foreground" /><span className="text-muted-foreground">12 commandes passées</span></div>
              </div>
            </div>

            <div className="rounded-2xl bg-card border border-border p-5">
              <h3 className="font-display text-sm mb-3 flex items-center gap-2"><Sparkles className="size-4 text-primary" />Recommandations</h3>
              <div className="space-y-2">
                {dishes.slice(0, 3).map(d => (
                  <div key={d.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <span className="text-sm">{d.nom}</span>
                    <span className="text-xs text-muted-foreground">{fmtXAF(d.prix)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating cart button */}
      <Link to="/boutique/$id/cart" params={{ id }} className="fixed bottom-6 right-6 z-50 size-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 grid place-items-center hover:bg-primary/90 transition-all active:scale-95">
        <ShoppingBag className="size-6" />
      </Link>
    </div>
  );
}
