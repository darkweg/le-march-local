import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "./auth";

const ROLE_ACCESS: Record<string, string[]> = {
  "/markerhub": ["admin", "cuisine", "cuisinier", "staff", "serveur", "livreur", "commercial", "financier", "client"],
  "/personnel": ["admin", "staff"],
  "/cuisine": ["admin", "cuisine"],
  "/cuisinier": ["admin", "cuisine", "cuisinier"],
  "/serveur": ["admin", "serveur"],
  "/tables": ["admin", "serveur"],
  "/marges": ["admin", "financier"],
  "/livreur": ["admin", "livreur"],
  "/boost": ["admin", "commercial"],
  "/admin": ["admin"],
  "/dashboard-solo": ["admin", "cuisine", "cuisinier", "staff", "serveur", "livreur", "commercial", "financier", "client"],
  "/stock": ["admin", "cuisine", "cuisinier", "staff"],
  "/directeur": ["admin", "financier"],
  "/client-dashboard": ["admin", "client"],
  "/backoffice": ["admin", "cuisine", "cuisinier", "staff", "serveur", "livreur", "commercial", "financier", "client"],
};

export function hasAccess(path: string, role: string | null | undefined): boolean {
  if (!role) return false;
  const allowed = ROLE_ACCESS[path] || ROLE_ACCESS[path.replace(/^\/boutique\/[^/]+\/?/, "/")];
  if (!allowed) return true;
  return allowed.includes(role);
}

export function useRequireAuth(redirectTo?: string) {
  const { user, loading } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      const dest = redirectTo ? `?redirect=${encodeURIComponent(redirectTo)}` : "";
      nav({ to: `/login${dest}` as any });
    }
  }, [user, loading]);

  return { user, loading };
}

const ROLE_HOME: Record<string, string> = {
  admin: "/admin",
  cuisine: "/cuisine",
  cuisinier: "/cuisinier",
  staff: "/personnel",
  serveur: "/serveur",
  livreur: "/livreur",
  commercial: "/boost",
  financier: "/marges",
  client: "/client-dashboard",
};

export function useRequireRole(path: string) {
  const { user, loading } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      const dest = path ? `?redirect=${encodeURIComponent(path)}` : "";
      nav({ to: `/login${dest}` as any });
    } else if (!hasAccess(path, user.role)) {
      nav({ to: (ROLE_HOME[user.role] || "/markerhub") as any });
    }
  }, [user, loading]);

  return { user, loading };
}
