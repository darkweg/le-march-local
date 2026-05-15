export type Staff = {
  id: string;
  nom: string;
  role: "Chef" | "Serveur" | "Manager" | "Caissier";
  telephone: string;
  statut: "Actif" | "Inactif";
};

export const staff: Staff[] = [
  { id: "s1", nom: "Patrick Eyenga", role: "Chef", telephone: "+237 6 77 12 34 56", statut: "Actif" },
  { id: "s2", nom: "Mireille Atangana", role: "Serveur", telephone: "+237 6 99 23 45 67", statut: "Actif" },
  { id: "s3", nom: "Jules Mbida", role: "Serveur", telephone: "+237 6 55 88 21 03", statut: "Actif" },
  { id: "s4", nom: "Carine Nko'o", role: "Manager", telephone: "+237 6 90 11 22 33", statut: "Actif" },
  { id: "s5", nom: "Brice Owona", role: "Caissier", telephone: "+237 6 78 09 88 77", statut: "Inactif" },
];

export type KitchenOrder = {
  id: string;
  origin: "LIVRAISON" | "SUR_PLACE";
  table?: string;
  items: { nom: string; qty: number }[];
  status: "en_attente" | "en_preparation" | "pret";
  expiresAt: number; // ms timestamp for delivery countdown
};

export const seedKitchenOrders = (): KitchenOrder[] => {
  const now = Date.now();
  return [
    { id: "k1", origin: "LIVRAISON", items: [{ nom: "Ndolé crevettes", qty: 2 }, { nom: "Plantain", qty: 1 }], status: "en_attente", expiresAt: now + 18 * 60_000 },
    { id: "k2", origin: "SUR_PLACE", table: "Table 3", items: [{ nom: "Achu sauce jaune", qty: 1 }], status: "en_attente", expiresAt: now + 12 * 60_000 },
    { id: "k3", origin: "LIVRAISON", items: [{ nom: "Poisson braisé", qty: 1 }], status: "en_preparation", expiresAt: now + 9 * 60_000 },
    { id: "k4", origin: "SUR_PLACE", table: "Table VIP", items: [{ nom: "Eru waterleaf", qty: 2 }, { nom: "Jus bissap", qty: 2 }], status: "en_preparation", expiresAt: now + 14 * 60_000 },
    { id: "k5", origin: "SUR_PLACE", table: "Table 1", items: [{ nom: "Ndolé crevettes", qty: 1 }], status: "pret", expiresAt: now + 4 * 60_000 },
  ];
};

export type RestoTable = { id: string; nom: string };
export const seedTables: RestoTable[] = [
  { id: "t1", nom: "Table 1" },
  { id: "t2", nom: "Table 2" },
  { id: "t3", nom: "Table 3" },
  { id: "tvip", nom: "VIP Lounge" },
];

// Cost data for margin calculator: ingrédients XAF + overhead par défaut
export const dishCosts: Record<string, { ingredients: number; overhead: number }> = {
  ndole: { ingredients: 1100, overhead: 600 },
  achu: { ingredients: 850, overhead: 500 },
  poisson: { ingredients: 2200, overhead: 700 },
  eru: { ingredients: 1300, overhead: 550 },
};
