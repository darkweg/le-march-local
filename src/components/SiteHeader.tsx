import { Link, useLocation } from "@tanstack/react-router";
import { Utensils, Menu as MenuIcon, X, UserCircle } from "lucide-react";
import { useState } from "react";
import { useProfile } from "@/lib/profile";
import { useAuth } from "@/lib/auth";
import { hasAccess } from "@/lib/require-auth";
import { CurrencySwitcher } from "@/components/CurrencySwitcher";

type NavLink = { to: string; label: string };

export function SiteHeader() {
  const loc = useLocation();
  const profile = useProfile();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  const isSolo = profile.equipe === "solo";
  const isLivOnly = profile.service === "livraison_only" || profile.etab === "patisserie";
  const boutiqueId = user?.boutique_id;
  const userRole = user?.role ?? null;

  const all: (NavLink & { hide?: boolean })[] = [
    { to: "/", label: "Accueil" },
    { to: "/le-bercail", label: "Boutique" },
    { to: "/markerhub", label: "Maker Hub", hide: !hasAccess("/markerhub", userRole) },
    // Solo: tableau unifié remplace cuisine + marges + staff
    { to: "/dashboard-solo", label: "Mon Tableau", hide: !isSolo || !hasAccess("/dashboard-solo", userRole) },
    { to: "/personnel", label: "Personnel", hide: isSolo || !hasAccess("/personnel", userRole) },
    { to: "/cuisine", label: "Cuisine", hide: isSolo || !hasAccess("/cuisine", userRole) },
    { to: "/serveur", label: "Serveur", hide: isLivOnly || !hasAccess("/serveur", userRole) },
    { to: "/tables", label: "Tables / QR", hide: isLivOnly || !hasAccess("/tables", userRole) },
    { to: "/marges", label: "Marges", hide: !hasAccess("/marges", userRole) },
    { to: "/livreur", label: "Livreur", hide: !hasAccess("/livreur", userRole) },
    { to: "/boost", label: "Boost", hide: !hasAccess("/boost", userRole) },
    { to: "/admin", label: "Admin", hide: !hasAccess("/admin", userRole) },
  ];
  const links = all.filter((l) => !l.hide);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link to={boutiqueId ? "/boutique/$id" : "/le-bercail"} params={boutiqueId ? { id: String(boutiqueId) } : undefined} className="flex items-center gap-2 shrink-0">
          <span className="size-9 rounded-full bg-primary text-primary-foreground grid place-items-center">
            <Utensils className="size-4" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg">{user?.boutique_name ?? "Le Bercail"}</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{user?.boutique_id ? "Ma Boutique" : "Yaoundé · Bastos"}</div>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
          {links.map((l) => {
            const active = loc.pathname === l.to || (l.to !== "/" && loc.pathname.startsWith(l.to));
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${
                  active ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          {boutiqueId && (
            <Link
              to="/boutique/$id"
              params={{ id: String(boutiqueId) }}
              className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${
                loc.pathname === `/boutique/${boutiqueId}/` ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              Mon Site
            </Link>
          )}
          {boutiqueId && hasAccess("/directeur", userRole) && (
            <Link to="/boutique/$id/directeur" params={{ id: String(boutiqueId) }}
              className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${loc.pathname.includes("/directeur") ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}>Direction</Link>
          )}
          {boutiqueId && hasAccess("/cuisine", userRole) && (
            <Link to="/boutique/$id/cuisine" params={{ id: String(boutiqueId) }}
              className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${loc.pathname.includes("/cuisine") ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}>Cuisine</Link>
          )}
          {boutiqueId && hasAccess("/serveur", userRole) && (
            <Link to="/boutique/$id/serveur" params={{ id: String(boutiqueId) }}
              className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${loc.pathname.includes("/serveur") ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}>Service</Link>
          )}
          {boutiqueId && hasAccess("/staff", userRole) && (
            <Link to="/boutique/$id/rh" params={{ id: String(boutiqueId) }}
              className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${loc.pathname.includes("/rh") ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}>RH</Link>
          )}
          {boutiqueId && hasAccess("/livreur", userRole) && (
            <Link to="/boutique/$id/livreur" params={{ id: String(boutiqueId) }}
              className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${loc.pathname.includes("/livreur") ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}>Livreur</Link>
          )}
          {boutiqueId && hasAccess("/boost", userRole) && (
            <Link to="/boutique/$id/boost" params={{ id: String(boutiqueId) }}
              className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${loc.pathname.includes("/boost") ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}>Boost</Link>
          )}
          {boutiqueId && (
            <Link to="/boutique/$id/stock" params={{ id: String(boutiqueId) }}
              className={`px-3 py-1.5 text-sm rounded-full transition whitespace-nowrap ${loc.pathname.includes("/stock") ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}>Stock</Link>
          )}
        </nav>
        <div className="flex items-center gap-2">
          {user && (
            <Link to="/profil" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition">
              <UserCircle className="size-4" />
              {user.username}
            </Link>
          )}
          <div className="hidden sm:block"><CurrencySwitcher /></div>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden size-9 grid place-items-center rounded-full border border-border"
            aria-label="Menu"
          >
            {open ? <X className="size-4" /> : <MenuIcon className="size-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-3 grid grid-cols-2 gap-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground"
              >
                {l.label}
              </Link>
            ))}
            {user && (
              <Link to="/profil" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">
                Mon profil
              </Link>
            )}
            {boutiqueId && (
              <Link to="/boutique/$id" params={{ id: String(boutiqueId) }} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">Mon Site</Link>
            )}
            {boutiqueId && hasAccess("/directeur", userRole) && (
              <Link to="/boutique/$id/directeur" params={{ id: String(boutiqueId) }} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">Direction</Link>
            )}
            {boutiqueId && hasAccess("/cuisine", userRole) && (
              <Link to="/boutique/$id/cuisine" params={{ id: String(boutiqueId) }} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">Cuisine</Link>
            )}
            {boutiqueId && hasAccess("/serveur", userRole) && (
              <Link to="/boutique/$id/serveur" params={{ id: String(boutiqueId) }} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">Service</Link>
            )}
            {boutiqueId && hasAccess("/staff", userRole) && (
              <Link to="/boutique/$id/rh" params={{ id: String(boutiqueId) }} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">RH</Link>
            )}
            {boutiqueId && hasAccess("/livreur", userRole) && (
              <Link to="/boutique/$id/livreur" params={{ id: String(boutiqueId) }} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">Livreur</Link>
            )}
            {boutiqueId && hasAccess("/boost", userRole) && (
              <Link to="/boutique/$id/boost" params={{ id: String(boutiqueId) }} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">Boost</Link>
            )}
            {boutiqueId && (
              <Link to="/boutique/$id/stock" params={{ id: String(boutiqueId) }} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm bg-muted text-foreground">Stock</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
