import { Link, useLocation } from "@tanstack/react-router";
import { Utensils, Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { useProfile } from "@/lib/profile";
import { CurrencySwitcher } from "@/components/CurrencySwitcher";

type NavLink = { to: string; label: string };

export function SiteHeader() {
  const loc = useLocation();
  const profile = useProfile();
  const [open, setOpen] = useState(false);

  const isSolo = profile.equipe === "solo";
  const isLivOnly = profile.service === "livraison_only" || profile.etab === "patisserie";

  const all: (NavLink & { hide?: boolean })[] = [
    { to: "/", label: "Accueil" },
    { to: "/le-bercail", label: "Boutique" },
    { to: "/maker", label: "Maker Hub" },
    // Solo: tableau unifié remplace cuisine + marges + staff
    { to: "/dashboard-solo", label: "Mon Tableau", hide: !isSolo },
    { to: "/staff", label: "Personnel", hide: isSolo },
    { to: "/cuisine", label: "Cuisine", hide: isSolo },
    { to: "/serveur", label: "Serveur", hide: isLivOnly },
    { to: "/tables", label: "Tables / QR", hide: isLivOnly },
    { to: "/marges", label: "Marges" },
    { to: "/livreur", label: "Livreur" },
    { to: "/marketing", label: "Boost" },
    { to: "/admin", label: "Admin" },
  ];
  const links = all.filter((l) => !l.hide);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link to="/le-bercail" className="flex items-center gap-2 shrink-0">
          <span className="size-9 rounded-full bg-primary text-primary-foreground grid place-items-center">
            <Utensils className="size-4" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg">Le Bercail</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Yaoundé · Bastos</div>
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
        </nav>
        <div className="flex items-center gap-2">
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
          </div>
        </div>
      )}
    </header>
  );
}
