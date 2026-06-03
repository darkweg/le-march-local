import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { generateDesign } from "@/lib/design";
import { getDishesByType } from "@/lib/data";
import {
  LayoutDashboard, Package, ShoppingCart, Users, BarChart3, Megaphone, Wallet, Settings,
  LogOut, ChevronLeft, ChevronRight, Plus, Search, Menu, X, Loader2,
  TrendingUp, TrendingDown, DollarSign, Clock, CheckCircle, AlertTriangle,
  MoreHorizontal, Eye, Edit, Trash2, Star, Download, Filter, ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/boutique/$id/backoffice")({
  component: Backoffice,
});

type Tab = "dashboard" | "produits" | "commandes" | "clients" | "equipe" | "marketing" | "finance" | "parametres";

const sidebarTabs: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "produits", label: "Produits", icon: Package },
  { key: "commandes", label: "Commandes", icon: ShoppingCart },
  { key: "clients", label: "Clients", icon: Users },
  { key: "equipe", label: "Équipe", icon: ShieldCheck },
  { key: "marketing", label: "Marketing", icon: Megaphone },
  { key: "finance", label: "Finance", icon: Wallet },
  { key: "parametres", label: "Paramètres", icon: Settings },
];

function Backoffice() {
  const { id } = Route.useParams();
  const nav = useNavigate();
  const { user, loading: authLoading, logout } = useAuth();
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { nav({ to: "/boutique/$id/login", params: { id } }); return; }
    api.get<any>(`/boutiques/${id}/`).then(setData).catch(setError);
  }, [id, user, authLoading]);

  if (authLoading || !data) {
    return <div className="min-h-screen bg-background grid place-items-center"><Loader2 className="size-8 animate-spin text-primary" /></div>;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background grid place-items-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive">Erreur</h1>
          <p className="text-muted-foreground mt-2">{error}</p>
        </div>
      </div>
    );
  }

  const identity = generateDesign(data);
  const c = identity.palette.colors;
  const dishes = getDishesByType(data.business_type);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-card border-r border-border transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex items-center justify-between px-4 h-16 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg grid place-items-center text-white text-sm font-bold" style={{ backgroundColor: c.primary }}>
              {data.name.charAt(0)}
            </div>
            <span className="font-display text-sm font-semibold truncate">{data.name}</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-muted-foreground hover:text-foreground">
            <X className="size-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {sidebarTabs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setTab(t.key); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                tab === t.key
                  ? "text-white shadow-sm" + (tab === t.key ? "" : "")
                  : "text-muted-foreground hover:bg-muted"
              }`}
              style={tab === t.key ? { backgroundColor: c.primary } : {}}
            >
              <t.icon className="size-4" />
              {t.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground">
            <div className="size-8 rounded-full bg-muted grid place-items-center text-xs font-bold">
              {user?.username?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="flex-1 truncate">
              <div className="text-xs font-medium text-foreground">{user?.username}</div>
              <div className="text-[10px]">{data.business_type}</div>
            </div>
            <button onClick={() => { logout(); nav({ to: "/boutique/$id", params: { id } }); }} className="p-1.5 rounded-lg hover:bg-muted transition" title="Déconnexion">
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 bg-background/80 backdrop-blur border-b border-border flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted-foreground hover:text-foreground">
              <Menu className="size-5" />
            </button>
            <h2 className="font-display text-lg text-primary hidden sm:block">
              {sidebarTabs.find((t) => t.key === tab)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/boutique/$id" params={{ id }} className="text-xs text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-full border border-border transition">
              Voir le site
            </Link>
            <div className="h-6 w-px bg-border mx-1" />
            <span className="text-xs text-muted-foreground">{data.operation_mode === "SOLO" ? "Mode Solo" : "Mode Équipe"}</span>
          </div>
        </header>

        {/* Page content */}
        <div className="p-4 sm:p-6">
          {tab === "dashboard" && <DashboardTab data={data} c={c} dishes={dishes} />}
          {tab === "produits" && <ProduitsTab data={data} c={c} dishes={dishes} />}
          {tab === "commandes" && <CommandesTab data={data} c={c} />}
          {tab === "clients" && <ClientsTab data={data} c={c} />}
          {tab === "equipe" && <EquipeTab data={data} c={c} />}
          {tab === "marketing" && <MarketingTab data={data} c={c} />}
          {tab === "finance" && <FinanceTab data={data} c={c} />}
          {tab === "parametres" && <ParametresTab data={data} c={c} user={user} />}
        </div>
      </div>
    </div>
  );
}

/* ── Dashboard ─────────────────────────────────── */
function DashboardTab({ data, c, dishes }: { data: any; c: any; dishes: any[] }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icon={DollarSign} label="Revenu du jour" value="-- FCFA" trend={12} color="text-green-600" bg="bg-green-50" />
        <KpiCard icon={ShoppingCart} label="Commandes aujourd'hui" value="--" trend={-5} color="text-red-600" bg="bg-red-50" />
        <KpiCard icon={Package} label="Produits" value={String(dishes.length)} trend={null} color="text-blue-600" bg="bg-blue-50" />
        <KpiCard icon={Star} label="Note moyenne" value="4.2 ★" trend={null} color="text-amber-600" bg="bg-amber-50" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent orders */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5">
          <h3 className="font-display text-base text-primary mb-4">Commandes récentes</h3>
          <div className="space-y-3">
            {[
              { id: "#001", client: "Paul B.", items: "2 plats", total: "5 500 FCFA", status: "En cours" },
              { id: "#002", client: "Marie K.", items: "1 plat", total: "3 200 FCFA", status: "Livrée" },
              { id: "#003", client: "Jean M.", items: "4 plats", total: "9 800 FCFA", status: "En attente" },
            ].map((o) => (
              <div key={o.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <span className="text-sm font-medium">{o.client}</span>
                  <span className="text-xs text-muted-foreground ml-2">{o.id} · {o.items}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">{o.total}</span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    o.status === "Livrée" ? "bg-green-50 text-green-700" :
                    o.status === "En cours" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"
                  }`}>{o.status}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">Connectez-vous à votre dashboard finance pour voir les vraies données</p>
        </div>

        {/* Quick actions */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-display text-base text-primary mb-4">Actions rapides</h3>
          <div className="grid gap-2">
            <QuickAction icon={Package} label="Ajouter un produit" />
            <QuickAction icon={Megaphone} label="Créer une promotion" />
            <QuickAction icon={ShoppingCart} label="Voir les commandes" />
            <QuickAction icon={BarChart3} label="Analytiques" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Produits ─────────────────────────────────── */
function ProduitsTab({ data, c, dishes }: { data: any; c: any; dishes: any[] }) {
  const [q, setQ] = useState("");
  const filtered = dishes.filter((d) => !q || d.nom.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher..." className="w-full rounded-xl border border-input bg-card pl-9 pr-4 py-2 text-sm outline-none focus:ring-2" style={{ "--tw-ring-color": `${c.primary}40` } as React.CSSProperties} />
          </div>
          <button className="px-3 py-2 rounded-xl border border-border text-xs text-muted-foreground inline-flex items-center gap-1"><Filter className="size-3" /> Filtres</button>
        </div>
        <button className="px-4 py-2 rounded-xl text-white text-sm font-medium inline-flex items-center gap-1.5 transition" style={{ backgroundColor: c.primary }}><Plus className="size-4" /> Ajouter</button>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Produit</th>
                <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Catégorie</th>
                <th className="text-right px-4 py-3 font-medium text-xs text-muted-foreground">Prix</th>
                <th className="text-right px-4 py-3 font-medium text-xs text-muted-foreground">Stock</th>
                <th className="text-right px-4 py-3 font-medium text-xs text-muted-foreground">Ventes</th>
                <th className="text-center px-4 py-3 font-medium text-xs text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={d.image} alt={d.nom} className="size-10 rounded-lg object-cover" />
                      <span className="font-medium text-sm">{d.nom}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{d.categorie}</td>
                  <td className="px-4 py-3 text-right text-sm font-semibold">{new Intl.NumberFormat("fr-FR").format(d.prix)} FCFA</td>
                  <td className="px-4 py-3 text-right"><StockBadge stock={d.stock} /></td>
                  <td className="px-4 py-3 text-right text-xs text-muted-foreground">--</td>
                  <td className="px-4 py-3 text-center">
                    <div className="inline-flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-muted transition"><Eye className="size-3.5" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-muted transition"><Edit className="size-3.5" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-destructive/10 text-destructive transition"><Trash2 className="size-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-red-50 text-red-700">Rupture</span>;
  if (stock <= 5) return <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">Faible ({stock})</span>;
  return <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-green-50 text-green-700">{stock}</span>;
}

/* ── Commandes ───────────────────────────────── */
function CommandesTab({ data, c }: { data: any; c: any }) {
  const statuses = ["Toutes", "En attente", "En cours", "Livrée", "Annulée"];
  const [filter, setFilter] = useState("Toutes");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {statuses.map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${filter === s ? "text-white" : "text-muted-foreground bg-muted hover:bg-muted/80"}`}
            style={filter === s ? { backgroundColor: c.primary } : {}}
          >{s}</button>
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Commande</th>
              <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Client</th>
              <th className="text-right px-4 py-3 font-medium text-xs text-muted-foreground">Montant</th>
              <th className="text-center px-4 py-3 font-medium text-xs text-muted-foreground">Statut</th>
              <th className="text-right px-4 py-3 font-medium text-xs text-muted-foreground">Date</th>
            </tr>
          </thead>
          <tbody>
            {[{ id: "#001", client: "Paul B.", montant: 5500, statut: "En cours" },
              { id: "#002", client: "Marie K.", montant: 3200, statut: "Livrée" },
              { id: "#003", client: "Jean M.", montant: 9800, statut: "En attente" },
            ].filter((o) => filter === "Toutes" || o.statut === filter).map((o) => (
              <tr key={o.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition">
                <td className="px-4 py-3 font-medium">{o.id}</td>
                <td className="px-4 py-3 text-muted-foreground">{o.client}</td>
                <td className="px-4 py-3 text-right font-semibold">{new Intl.NumberFormat("fr-FR").format(o.montant)} FCFA</td>
                <td className="px-4 py-3 text-center"><StatusBadge status={o.statut} /></td>
                <td className="px-4 py-3 text-right text-xs text-muted-foreground">Aujourd'hui</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "Livrée": "bg-green-50 text-green-700",
    "En cours": "bg-blue-50 text-blue-700",
    "En attente": "bg-amber-50 text-amber-700",
    "Annulée": "bg-red-50 text-red-700",
  };
  return <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${styles[status] || "bg-muted text-muted-foreground"}`}>{status}</span>;
}

/* ── Clients ─────────────────────────────────── */
function ClientsTab({ data, c }: { data: any; c: any }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <KpiCard icon={Users} label="Total clients" value="--" trend={null} color="text-blue-600" bg="bg-blue-50" small />
        <KpiCard icon={TrendingUp} label="Nouveaux (30j)" value="--" trend={null} color="text-green-600" bg="bg-green-50" small />
        <KpiCard icon={Star} label="Fidélité" value="--" trend={null} color="text-amber-600" bg="bg-amber-50" small />
      </div>
      <div className="bg-card border border-border rounded-2xl p-8 text-center text-muted-foreground">
        <Users className="size-10 mx-auto mb-3 opacity-40" />
        <p className="text-sm">Les données clients apparaîtront ici après les premières commandes.</p>
      </div>
    </div>
  );
}

/* ── Équipe ─────────────────────────────────── */
function EquipeTab({ data, c }: { data: any; c: any }) {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTeam = () => {
    setLoading(true);
    api.get("/auth/team/", true)
      .then((data: any) => { setMembers(data); setError(null); })
      .catch((err: any) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchTeam(); }, []);

  const handleRoleChange = async (memberId: number, newRole: string) => {
    try {
      await api.patch("/auth/team/", { member_id: memberId, role: newRole }, true);
      fetchTeam();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const ROLE_OPTIONS = [
    { value: "admin", label: "Admin", color: "text-red-600" },
    { value: "cuisine", label: "Cuisine", color: "text-emerald-600" },
    { value: "staff", label: "Personnel", color: "text-blue-600" },
    { value: "serveur", label: "Serveur", color: "text-purple-600" },
    { value: "livreur", label: "Livreur", color: "text-amber-600" },
    { value: "commercial", label: "Commercial", color: "text-cyan-600" },
    { value: "financier", label: "Financier", color: "text-indigo-600" },
  ];

  if (loading) {
    return <div className="grid place-items-center py-20"><Loader2 className="size-6 animate-spin" style={{ color: c.primary }} /></div>;
  }

  return (
    <div className="space-y-5">
      {error && <div className="bg-red-50 text-red-700 text-sm rounded-xl px-4 py-3">{error}</div>}

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="font-display text-base text-primary">Membres de l'équipe</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Assignez un rôle à chaque membre pour contrôler l'accès aux dashboards.</p>
        </div>

        {members.length === 0 ? (
          <div className="px-5 py-12 text-center text-muted-foreground">
            <Users className="size-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">Aucun membre dans cette boutique.</p>
            <p className="text-xs mt-1">Les utilisateurs sont automatiquement rattachés via leur profil.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-5 py-3 font-medium text-xs text-muted-foreground">Membre</th>
                  <th className="text-left px-5 py-3 font-medium text-xs text-muted-foreground">Contact</th>
                  <th className="text-left px-5 py-3 font-medium text-xs text-muted-foreground">Rôle actuel</th>
                  <th className="text-right px-5 py-3 font-medium text-xs text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m: any) => (
                  <tr key={m.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="size-9 rounded-full bg-muted grid place-items-center text-xs font-bold text-foreground">
                          {m.username.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span className="font-medium text-sm">{m.username}</span>
                          <div className="text-[10px] text-muted-foreground">
                            {ROLE_OPTIONS.find((r) => r.value === m.role)?.label || m.role}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{m.email || "--"}</td>
                    <td className="px-5 py-3">
                      <span className={`text-[11px] font-medium ${ROLE_OPTIONS.find((r) => r.value === m.role)?.color || ""}`}>
                        {m.role}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <select
                        value={m.role}
                        onChange={(e) => handleRoleChange(m.id, e.target.value)}
                        className="text-xs rounded-lg border border-input bg-background px-2 py-1.5 outline-none focus:ring-2"
                        style={{ "--tw-ring-color": `${c.primary}40` } as React.CSSProperties}
                      >
                        {ROLE_OPTIONS.map((r) => (
                          <option key={r.value} value={r.value}>{r.label}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="text-xs text-muted-foreground bg-muted/50 rounded-xl px-4 py-3">
        <strong>Info :</strong> Les rôles déterminent quels dashboards chaque membre peut voir dans la barre de navigation.
        Seuls les <strong>admins</strong> peuvent modifier les rôles.
      </div>
    </div>
  );
}

/* ── Marketing ───────────────────────────────── */
function MarketingTab({ data, c }: { data: any; c: any }) {
  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <button className="bg-card border border-border rounded-2xl p-5 text-left card-hover">
          <Megaphone className="size-6 mb-3" style={{ color: c.primary }} />
          <h3 className="font-display text-base text-primary mb-1">Nouvelle promotion</h3>
          <p className="text-xs text-muted-foreground">Créez un coupon ou une réduction flash</p>
        </button>
        <button className="bg-card border border-border rounded-2xl p-5 text-left card-hover">
          <BarChart3 className="size-6 mb-3" style={{ color: c.primary }} />
          <h3 className="font-display text-base text-primary mb-1">Performance marketing</h3>
          <p className="text-xs text-muted-foreground">Suivez vos campagnes et conversions</p>
        </button>
      </div>
    </div>
  );
}

/* ── Finance ─────────────────────────────────── */
function FinanceTab({ data, c }: { data: any; c: any }) {
  const [period, setPeriod] = useState<"7j" | "30j" | "12m">("30j");
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        {["7j", "30j", "12m"].map((p) => (
          <button key={p} onClick={() => setPeriod(p as any)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${period === p ? "text-white" : "text-muted-foreground bg-muted hover:bg-muted/80"}`}
            style={period === p ? { backgroundColor: c.primary } : {}}
          >{p === "7j" ? "7 jours" : p === "30j" ? "30 jours" : "12 mois"}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icon={DollarSign} label="Revenu brut" value="--" trend={null} color="text-green-600" bg="bg-green-50" small />
        <KpiCard icon={Wallet} label="Revenu net" value="--" trend={null} color="text-blue-600" bg="bg-blue-50" small />
        <KpiCard icon={AlertTriangle} label="Frais" value="--" trend={null} color="text-amber-600" bg="bg-amber-50" small />
        <KpiCard icon={Download} label="Export" value="CSV/PDF" trend={null} color="text-purple-600" bg="bg-purple-50" small />
      </div>
      <div className="bg-card border border-border rounded-2xl p-8 text-center text-muted-foreground">
        <Wallet className="size-10 mx-auto mb-3 opacity-40" />
        <p className="text-sm">Connectez vos moyens de paiement (Orange Money, MTN MoMo, Carte) pour voir vos revenus.</p>
      </div>
    </div>
  );
}

/* ── Paramètres ─────────────────────────────── */
function ParametresTab({ data, c, user }: { data: any; c: any; user: any }) {
  return (
    <div className="max-w-2xl space-y-6">
      <section className="bg-card border border-border rounded-2xl p-5">
        <h3 className="font-display text-base text-primary mb-4">Informations de la boutique</h3>
        <div className="grid gap-3">
          <Field label="Nom" value={data.name} />
          <Field label="Type" value={data.business_type} />
          <Field label="Quartier" value={data.neighborhood || "--"} />
          <Field label="Téléphone" value={data.phone || "--"} />
          <Field label="Mode" value={data.operation_mode === "SOLO" ? "Solo" : "Équipe"} />
        </div>
      </section>

      <section className="bg-card border border-border rounded-2xl p-5">
        <h3 className="font-display text-base text-primary mb-4">Votre compte</h3>
        <div className="grid gap-3">
          <Field label="Nom d'utilisateur" value={user?.username || "--"} />
          <Field label="Email" value={user?.email || "--"} />
        </div>
      </section>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}

/* ── Shared components ─────────────────────── */
function KpiCard({ icon: Icon, label, value, trend, color, bg, small }: {
  icon: typeof DollarSign; label: string; value: string; trend: number | null; color: string; bg: string; small?: boolean;
}) {
  return (
    <div className="bg-card border border-border rounded-2xl p-4">
      <div className={`${small ? "size-9" : "size-11"} rounded-xl ${bg} grid place-items-center mb-3`}>
        <Icon className={`${small ? "size-4" : "size-5"} ${color}`} />
      </div>
      <div className={`${small ? "text-xs" : "text-xs"} text-muted-foreground`}>{label}</div>
      <div className={`${small ? "text-lg" : "text-2xl"} font-bold mt-0.5`}>{value}</div>
      {trend !== null && (
        <div className={`inline-flex items-center gap-0.5 text-xs mt-1 ${trend > 0 ? "text-green-600" : "text-red-600"}`}>
          {trend > 0 ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
  );
}

function QuickAction({ icon: Icon, label }: { icon: typeof Package; label: string }) {
  return (
    <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted transition text-sm">
      <Icon className="size-4 text-muted-foreground" />
      {label}
    </button>
  );
}
