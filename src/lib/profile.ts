import { useEffect, useState } from "react";

export type EtabType = "restaurant" | "patisserie" | "fastfood" | "traiteur";
export type EquipeType = "solo" | "structure";
export type ServiceMode = "sur_place_livraison" | "livraison_only";

export type BoutiqueProfile = {
  etab: EtabType;
  equipe: EquipeType;
  service: ServiceMode;
};

const KEY = "afroboutique_profile";

export const defaultProfile: BoutiqueProfile = {
  etab: "restaurant",
  equipe: "structure",
  service: "sur_place_livraison",
};

export function getProfile(): BoutiqueProfile {
  if (typeof window === "undefined") return defaultProfile;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultProfile;
    return { ...defaultProfile, ...JSON.parse(raw) };
  } catch {
    return defaultProfile;
  }
}

export function setProfile(p: BoutiqueProfile) {
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new Event("profile:update"));
}

export function useProfile() {
  const [profile, setLocal] = useState<BoutiqueProfile>(defaultProfile);
  useEffect(() => {
    setLocal(getProfile());
    const h = () => setLocal(getProfile());
    window.addEventListener("profile:update", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("profile:update", h);
      window.removeEventListener("storage", h);
    };
  }, []);
  return profile;
}

export function useVocab() {
  const p = useProfile();
  const isProduit = p.etab === "patisserie" || p.service === "livraison_only";
  return {
    plats: isProduit ? "Créations" : "Plats",
    plat: isProduit ? "Création" : "Plat",
  };
}
