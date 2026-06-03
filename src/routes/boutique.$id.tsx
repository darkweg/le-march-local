import { createFileRoute, Link, Outlet, useNavigate, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { generateDesign } from "@/lib/design";
import { Loader2, ShoppingCart, Menu, Info, LogIn, ArrowLeft, Home, UtensilsCrossed, Phone } from "lucide-react";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/boutique/$id")({
  component: BoutiqueLayout,
});

type BoutiqueData = {
  id: number;
  name: string;
  business_type: string;
  neighborhood: string;
  phone: string;
};

function BoutiqueLayout() {
  const { id } = Route.useParams();
  const nav = useNavigate();
  const [data, setData] = useState<BoutiqueData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const cart = useCart();

  useEffect(() => {
    api.get<BoutiqueData>(`/boutiques/${id}/`).then(setData).catch((e) => {
      setError(e.message);
    });
  }, [id]);

  if (error) {
    return (
      <div className="min-h-screen bg-background grid place-items-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive">Erreur</h1>
          <p className="text-muted-foreground mt-2">{error}</p>
          <button onClick={() => nav({ to: "/" })} className="mt-4 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm">Retour</button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background grid place-items-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  return <BoutiqueShell data={data} id={id} />;
}

function BoutiqueShell({ data, id }: { data: BoutiqueData; id: string }) {
  const location = useLocation();
  const isHome = location.pathname === `/boutique/${id}`;
  const cart = useCart();
  const cartCount = cart.count;
  const identity = generateDesign(data);
  const c = identity.palette.colors;

  return (
    <div className="min-h-screen bg-background">
      <div
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3"
        style={{
          background: `linear-gradient(to bottom, ${c.primary}cc, ${c.primary}00)`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-2">
          <Link to={isHome ? "/" : "/boutique/$id"} params={isHome ? undefined : { id }} className="text-white/70 hover:text-white transition">
            <ArrowLeft className="size-5" />
          </Link>
          <span className="text-white font-semibold text-sm drop-shadow-lg">{data.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/boutique/$id/cart"
            params={{ id }}
            className="relative px-3 py-2 rounded-full text-white text-sm font-medium transition"
            style={{ backgroundColor: `${c.primary}66`, backdropFilter: "blur(8px)" }}
          >
            <ShoppingCart className="size-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 size-5 rounded-full grid place-items-center text-[10px] font-bold text-stone-900"
                style={{ backgroundColor: c.accent }}
              >
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to="/boutique/$id/menu"
            params={{ id }}
            className="px-5 py-2 rounded-full font-semibold shadow-lg transition hover:scale-105"
            style={{ backgroundColor: c.accent, color: c.text }}
          >
            Commander
          </Link>
          <Link
            to="/boutique/$id/login"
            params={{ id }}
            className="px-3 py-2 rounded-full text-white text-sm font-medium transition hover:bg-white/30"
            style={{ backgroundColor: `${c.primary}44`, backdropFilter: "blur(8px)" }}
          >
            <LogIn className="size-4" />
          </Link>
        </div>
      </div>

      <Outlet />

      <div
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t"
        style={{
          backgroundColor: `${c.primary}11`,
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderColor: `${c.primary}22`,
        }}
      >
        <div className="flex items-center justify-around py-2">
          <NavBottomLink to="/boutique/$id" params={{ id }} icon={Home} label="Accueil" />
          <NavBottomLink to="/boutique/$id/menu" params={{ id }} icon={UtensilsCrossed} label="Menu" />
          <NavBottomLink to="/boutique/$id/about" params={{ id }} icon={Info} label="Infos" />
          <NavBottomLink
            to="/boutique/$id/cart"
            params={{ id }}
            icon={ShoppingCart}
            label="Panier"
            badge={cartCount}
            accent={c.accent}
          />
        </div>
      </div>
    </div>
  );
}

function NavBottomLink({
  to, params, icon: Icon, label, badge, accent,
}: {
  to: string;
  params: Record<string, string>;
  icon: typeof Home;
  label: string;
  badge?: number;
  accent?: string;
}) {
  return (
    <Link
      to={to}
      params={params}
      className="flex flex-col items-center gap-0.5 text-[10px] text-muted-foreground relative transition hover:text-foreground"
    >
      <div className="relative">
        <Icon className="size-5" />
        {badge != null && badge > 0 && (
          <span
            className="absolute -top-1 -right-2 size-4 rounded-full grid place-items-center text-[8px] font-bold text-stone-900"
            style={{ backgroundColor: accent }}
          >
            {badge}
          </span>
        )}
      </div>
      {label}
    </Link>
  );
}
