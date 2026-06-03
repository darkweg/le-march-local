import ndole from "@/assets/hero-ndole.jpg";
import achu from "@/assets/dish-achu.jpg";
import poisson from "@/assets/dish-poisson.jpg";
import eru from "@/assets/dish-eru.jpg";

export type Dish = {
  id: string;
  nom: string;
  description: string;
  prix: number; // XAF
  image: string;
  stock: number;
  disponible: boolean;
  categorie: string;
  calories?: number;
  allergens?: string[];
  badge?: string;
  note?: number;
  ingredients?: string[];
  weight?: string;
};

export const dishes: Dish[] = [
  { id: "ndole", nom: "Ndolé aux crevettes", description: "Feuilles de ndolé pilées, pâte d'arachide, crevettes et viande fumée. Servi avec plantains mûrs.", prix: 3500, image: ndole, stock: 14, disponible: true, categorie: "Plat signature" },
  { id: "achu", nom: "Achu sauce jaune", description: "Taro pilé accompagné de la fameuse sauce jaune épicée du Nord-Ouest.", prix: 2800, image: achu, stock: 6, disponible: true, categorie: "Tradition" },
  { id: "poisson", nom: "Poisson Braisé entier", description: "Bar entier mariné aux épices de Yaoundé, grillé au feu de bois, servi avec miondo.", prix: 4500, image: poisson, stock: 9, disponible: true, categorie: "Grillades" },
  { id: "eru", nom: "Eru waterleaf", description: "Eru du Sud-Ouest, waterleaf, peau de bœuf et crayfish. Avec waterfufu.", prix: 3200, image: eru, stock: 3, disponible: true, categorie: "Tradition" },
];

export const zonesYaounde = ["Bastos", "Mvan", "Nlongkak", "Bonamoussadi", "Mvog-Mbi", "Essos", "Mendong", "Nkolbisson"];

export const ingredients = [
  { id: "1", nom: "Feuilles de ndolé (kg)", stock: 240, seuil: 50, prix: 1200 },
  { id: "2", nom: "Pâte d'arachide (kg)", stock: 38, seuil: 40, prix: 2500 },
  { id: "3", nom: "Crevettes séchées (kg)", stock: 12, seuil: 15, prix: 8500 },
  { id: "4", nom: "Plantains (régime)", stock: 180, seuil: 30, prix: 3500 },
  { id: "5", nom: "Huile de palme (L)", stock: 95, seuil: 25, prix: 1800 },
  { id: "6", nom: "Taro frais (kg)", stock: 22, seuil: 40, prix: 900 },
];

export const drivers = [
  { id: "d1", nom: "Patrick Mbarga", zone: "Bastos", statut: "disponible", courses: 142, note: 4.8 },
  { id: "d2", nom: "Aïcha Nguemo", zone: "Bastos", statut: "en course", courses: 89, note: 4.9 },
  { id: "d3", nom: "Serge Onana", zone: "Mvan", statut: "disponible", courses: 67, note: 4.6 },
  { id: "d4", nom: "Léa Bidoung", zone: "Nlongkak", statut: "disponible", courses: 213, note: 5.0 },
];

export const applicants = [
  { id: "a1", nom: "Désiré Atangana", role: "Livreur", zone: "Mendong", date: "2026-05-12", statut: "en attente" },
  { id: "a2", nom: "Christelle Eko", role: "Magasinier", zone: "Entrepôt central", date: "2026-05-11", statut: "en attente" },
  { id: "a3", nom: "Yannick Foe", role: "Livreur", zone: "Essos", date: "2026-05-10", statut: "en attente" },
];

export const courses = [
  { id: "c1", restaurant: "Le Bercail", client: "M. Owono", adresse: "Rue 1.234, face pharmacie Bastos", zone: "Bastos", montant: 7800, statut: "À récupérer" },
  { id: "c2", restaurant: "Le Bercail", client: "Mme Ndzié", adresse: "Carrefour Warda, immeuble bleu", zone: "Bastos", montant: 4500, statut: "En cours" },
];

export const fmtXAF = (n: number) => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";

export const dishesByType: Record<string, Dish[]> = {
  RESTAURANT: [
    { id: "ndole", nom: "Ndolé aux crevettes", description: "Feuilles de ndolé pilées, pâte d'arachide, crevettes et viande fumée. Servi avec plantains mûrs.", prix: 3500, image: ndole, stock: 14, disponible: true, categorie: "Plat signature", calories: 520, allergens: ["Crevettes", "Arachide"], badge: "Populaire", note: 4.8, ingredients: ["Feuilles de ndolé", "Pâte d'arachide", "Crevettes", "Viande fumée", "Plantains"], weight: "350g" },
    { id: "achu", nom: "Achu sauce jaune", description: "Taro pilé accompagné de la fameuse sauce jaune épicée du Nord-Ouest.", prix: 2800, image: achu, stock: 6, disponible: true, categorie: "Tradition", calories: 480, allergens: ["Huile de palme"], badge: "Tradition", note: 4.6, ingredients: ["Taro", "Huile de palme", "Épices"], weight: "400g" },
    { id: "poisson", nom: "Poisson Braisé entier", description: "Bar entier mariné aux épices de Yaoundé, grillé au feu de bois, servi avec miondo.", prix: 4500, image: poisson, stock: 9, disponible: true, categorie: "Grillades", calories: 380, allergens: ["Poisson"], badge: "Chef", note: 4.9, ingredients: ["Bar frais", "Épices", "Miondo", "Sauce"], weight: "500g" },
    { id: "eru", nom: "Eru waterleaf", description: "Eru du Sud-Ouest, waterleaf, peau de bœuf et crayfish. Avec waterfufu.", prix: 3200, image: eru, stock: 3, disponible: true, categorie: "Tradition", calories: 340, allergens: ["Crayfish"], note: 4.5, ingredients: ["Feuilles d'eru", "Waterleaf", "Peau de bœuf", "Crayfish", "Waterfufu"], weight: "380g" },
  ],
  PASTRY: [
    { id: "croissant", nom: "Croissant au beurre", description: "Croissant feuilleté pur beurre, doré à la perfection.", prix: 1200, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80", stock: 20, disponible: true, categorie: "Viennoiserie", calories: 310, allergens: ["Gluten", "Lait"], badge: "Nouveau", note: 4.7, weight: "80g" },
    { id: "tarte", nom: "Tarte aux fruits", description: "Tarte sablée garnie de fruits de saison et crème pâtissière.", prix: 2800, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80", stock: 8, disponible: true, categorie: "Pâtisserie", calories: 420, allergens: ["Gluten", "Lait", "Œufs"], badge: "Saison", note: 4.8, weight: "180g" },
    { id: "macaron", nom: "Macarons assortis (x6)", description: "Macarons aux saveurs variées : framboise, pistache, chocolat.", prix: 3500, image: "https://images.unsplash.com/photo-1620980776848-84cdc91afe9c?w=600&q=80", stock: 15, disponible: true, categorie: "Pâtisserie", calories: 240, allergens: ["Amande", "Œufs", "Lait"], badge: "Populaire", note: 4.9, weight: "120g" },
    { id: "pain chocolat", nom: "Pain au chocolat", description: "Pâte feuilletée garnie de chocolat noir.", prix: 1400, image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600&q=80", stock: 18, disponible: true, categorie: "Viennoiserie", calories: 350, allergens: ["Gluten", "Lait", "Soja"], note: 4.6, weight: "100g" },
  ],
  FAST_FOOD: [
    { id: "tacos", nom: "Tacos al pastor", description: "Tacos garnis de viande marinée, ananas, oignon et coriandre.", prix: 4200, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80", stock: 12, disponible: true, categorie: "Mexicain", calories: 580, allergens: ["Gluten"], badge: "Populaire", note: 4.7, weight: "350g" },
    { id: "burger", nom: "Burger XXL", description: "Steak haché 200g, cheddar, salade, tomate, sauce secrète, frites.", prix: 3800, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80", stock: 10, disponible: true, categorie: "Américain", calories: 750, allergens: ["Gluten", "Lait", "Moutarde"], badge: "Chef", note: 4.8, weight: "450g" },
    { id: "pizza", nom: "Pizza Margherita", description: "Sauce tomate, mozzarella, basilic frais, huile d'olive.", prix: 4500, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80", stock: 8, disponible: true, categorie: "Italien", calories: 680, allergens: ["Gluten", "Lait"], note: 4.6, weight: "400g" },
    { id: "frites", nom: "Frites maison + sauce", description: "Frites fraîches coupées maison, sauce au choix.", prix: 1800, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80", stock: 25, disponible: true, categorie: "Accompagnement", calories: 420, allergens: [], note: 4.4, weight: "250g" },
  ],
  TRAITEUR: [
    { id: "plat traiteur", nom: "Plateau Mixte", description: "Assortiment de viandes, poissons et légumes pour 10 personnes.", prix: 25000, image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80", stock: 5, disponible: true, categorie: "Plateau", calories: 650, allergens: ["Gluten", "Lait", "Poisson"], badge: "Populaire", note: 4.9, ingredients: ["Viandes assorties", "Poissons", "Légumes de saison", "Sauces"], weight: "2.5kg" },
    { id: "salade", nom: "Salade composée", description: "Salade fraîche aux légumes de saison, vinaigrette maison.", prix: 6500, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80", stock: 10, disponible: true, categorie: "Entrée", calories: 220, allergens: ["Moutarde"], badge: "Bio", note: 4.5, ingredients: ["Légumes frais", "Vinaigrette maison"], weight: "300g" },
    { id: "brochette", nom: "Brochettes variées (x20)", description: "Brochettes de bœuf, poulet et agneau marinées.", prix: 15000, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80", stock: 7, disponible: true, categorie: "Grillade", calories: 550, allergens: [], note: 4.7, weight: "1.2kg" },
    { id: "dessert", nom: "Plateau de desserts", description: "Assortiment de pâtisseries pour 8 personnes.", prix: 12000, image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&q=80", stock: 6, disponible: true, categorie: "Dessert", calories: 380, allergens: ["Gluten", "Lait", "Œufs"], note: 4.8, weight: "800g" },
  ],
};

export function getDishesByType(businessType: string): Dish[] {
  return dishesByType[businessType] || dishesByType.RESTAURANT;
}

export function getCategoriesByType(businessType: string): string[] {
  const ds = dishesByType[businessType] || dishesByType.RESTAURANT;
  const cats = ds.map((d) => d.categorie);
  return ["Tous", ...new Set(cats)];
}
