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
