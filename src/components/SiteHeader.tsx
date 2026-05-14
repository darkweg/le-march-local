import { Link, useLocation } from "@tanstack/react-router";
import { Utensils } from "lucide-react";

const links = [
  { to: "/", label: "AfroBoutique" },
  { to: "/le-bercail", label: "Boutique" },
  { to: "/maker", label: "Maker Hub" },
  { to: "/livreur", label: "Livreur" },
  { to: "/admin", label: "Super-Admin" },
];

export function SiteHeader() {
  const loc = useLocation();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/le-bercail" className="flex items-center gap-2">
          <span className="size-9 rounded-full bg-primary text-primary-foreground grid place-items-center">
            <Utensils className="size-4" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg">Le Bercail</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Yaoundé · Bastos</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = loc.pathname === l.to || (l.to !== "/" && loc.pathname.startsWith(l.to));
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`px-3 py-1.5 text-sm rounded-full transition ${
                  active ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link
          to="/le-bercail"
          className="md:hidden text-xs px-3 py-1.5 rounded-full bg-accent text-accent-foreground"
        >
          Commander
        </Link>
      </div>
    </header>
  );
}
