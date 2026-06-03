import ndole from "@/assets/hero-ndole.jpg";
import achu from "@/assets/dish-achu.jpg";
import poisson from "@/assets/dish-poisson.jpg";
import eru from "@/assets/dish-eru.jpg";
import tacos from "@/assets/tacos.jpg";
import burrito from "@/assets/burrito.jpg";
import espanadas from "@/assets/espanadas.jpg";
import guacamolle from "@/assets/guacamolle.jpg";
import chococake from "@/assets/choco-cake.jpg";
import croissant from "@/assets/croissant.jpg";
import creamy from "@/assets/creamy.jpg";
import friedRice from "@/assets/fried-rice.jpg";
import pomme from "@/assets/pomme.jpg";
import dishpasta from "@/assets/dish-pasta.jpg";
import truffe from "@/assets/truffe.jpg";

export type Resto = {
  id: string;
  nom: string;
  zone: string;
  cuisine: string;
  image: string;
  rating: number;
  reviews: number;
  michelin?: number;
  priceTier: 1 | 2 | 3;
  createdDaysAgo: number;
  tags?: string[];
  href?: string;
};

export const restos: Resto[] = [
  { id: "le-bercail", nom: "Le Bercail", zone: "Bastos", cuisine: "Camerounaise", image: ndole, rating: 4.9, reviews: 312, priceTier: 2, createdDaysAgo: 220, href: "/le-bercail" },
  { id: "chez-carlos", nom: "Chez Carlos", zone: "Bastos", cuisine: "Mexicaine", image: pomme, rating: 4.5, reviews: 88, michelin: 1, priceTier: 3, createdDaysAgo: 9, tags: ["Nouveau Partenaire", "1ère commande = Livraison Offerte"] },
  { id: "green-leaf", nom: "Green Leaf Kitchen", zone: "Bastos", cuisine: "Healthy", image: eru, rating: 4.7, reviews: 142, priceTier: 2, createdDaysAgo: 6, tags: ["Nouveau Partenaire"] },
  { id: "la-pasta", nom: "La Pasta d'Or", zone: "Mvan", cuisine: "Italienne", image: creamy, rating: 4.6, reviews: 211, priceTier: 2, createdDaysAgo: 400 },
  { id: "ndole-house", nom: "Ndolé House", zone: "Essos", cuisine: "Camerounaise", image: ndole, rating: 4.4, reviews: 67, priceTier: 1, createdDaysAgo: 18 },
  { id: "michelin-yde", nom: "L'Étoile Yaoundé", zone: "Bastos", cuisine: "Gastronomique", image: friedRice, rating: 4.9, reviews: 198, michelin: 2, priceTier: 3, createdDaysAgo: 800 },
  { id: "patiss-marie", nom: "Pâtisserie Marie", zone: "Nlongkak", cuisine: "Pâtisserie", image: chococake, rating: 4.8, reviews: 54, priceTier: 1, createdDaysAgo: 11, tags: ["Nouveau Partenaire"] },
];

export type SearchItem = { dish: string; restoId: string; restoNom: string; rating: number; michelin?: number };
export const searchIndex: SearchItem[] = [
  { dish: "Tacos Mexicains", restoId: "chez-carlos", restoNom: "Chez Carlos", rating: 4.5, michelin: 1 },
  { dish: "Burrito Bowl", restoId: "chez-carlos", restoNom: "Chez Carlos", rating: 4.5, michelin: 1 },
  { dish: "Quesadilla Poulet", restoId: "chez-carlos", restoNom: "Chez Carlos", rating: 4.4, michelin: 1 },
  { dish: "Ndolé aux crevettes", restoId: "le-bercail", restoNom: "Le Bercail", rating: 4.9 },
  { dish: "Achu sauce jaune", restoId: "le-bercail", restoNom: "Le Bercail", rating: 4.8 },
  { dish: "Poisson Braisé", restoId: "le-bercail", restoNom: "Le Bercail", rating: 4.9 },
  { dish: "Salade détox quinoa", restoId: "green-leaf", restoNom: "Green Leaf Kitchen", rating: 4.7 },
  { dish: "Bowl Saumon grillé", restoId: "green-leaf", restoNom: "Green Leaf Kitchen", rating: 4.8 },
  { dish: "Tagliatelles truffe", restoId: "la-pasta", restoNom: "La Pasta d'Or", rating: 4.6 },
  { dish: "Menu dégustation 7 services", restoId: "michelin-yde", restoNom: "L'Étoile Yaoundé", rating: 4.9, michelin: 2 },
  { dish: "Croissants au beurre", restoId: "patiss-marie", restoNom: "Pâtisserie Marie", rating: 4.8 },
  { dish: "Chouquettes (x12)", restoId: "patiss-marie", restoNom: "Pâtisserie Marie", rating: 4.9 },
];

export const healthyDishes = [
  { id: "h1", nom: "Bowl quinoa & légumes", resto: "Green Leaf Kitchen", prix: 4500, image: eru, kcal: 420 },
  { id: "h2", nom: "Saumon grillé asperges", resto: "Green Leaf Kitchen", prix: 6200, image: poisson, kcal: 480 },
  { id: "h3", nom: "Salade César revisitée", resto: "Green Leaf Kitchen", prix: 3800, image: achu, kcal: 350 },
  { id: "h4", nom: "Smoothie açaï baobab", resto: "Green Leaf Kitchen", prix: 2500, image: ndole, kcal: 240 },
];

export const mondeDishes = [
  { id: "m1", nom: "Tacos al pastor (x3)", resto: "Chez Carlos", prix: 4200, image: tacos },
  { id: "m2", nom: "Burrito Bowl XL", resto: "Chez Carlos", prix: 5500, image: burrito},
  { id: "m3", nom: "Espanadas 3 fromages", resto: "Chez Carlos", prix: 3800, image: espanadas },
  { id: "m4", nom: "Guacamole + tortillas", resto: "Chez Carlos", prix: 2500, image: guacamolle},
];

export const topNotes = [
  { id: "t1", nom: "Menu dégustation", resto: "L'Étoile Yaoundé", prix: 35000, image: poisson, michelin: 2, rating: 4.9 },
  { id: "t2", nom: "Ndolé signature", resto: "Le Bercail", prix: 3500, image: ndole, rating: 4.9 },
  { id: "t3", nom: "Pavé de bœuf truffe", resto: "L'Étoile Yaoundé", prix: 18500, image: truffe, michelin: 2, rating: 4.9 },
  { id: "t4", nom: "Poisson braisé royal", resto: "Le Bercail", prix: 4500, image: poisson, rating: 4.8 },
];

export const stockLibrary: Record<string, { id: string; url: string; alt: string }[]> = {
  camerounaise: [
    { id: "c1", url: ndole, alt: "Ndolé" },
    { id: "c2", url: achu, alt: "Achu sauce jaune" },
    { id: "c3", url: poisson, alt: "Poisson braisé" },
    { id: "c4", url: eru, alt: "Eru waterleaf" },
    { id: "c5", url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80", alt: "Plat africain" },
    { id: "c6", url: "https://images.unsplash.com/photo-1565895405227-31cffbe0cf86?w=800&q=80", alt: "Plat africain grillé" },
  ],
  patisserie: [
    { id: "p1", url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80", alt: "Croissants" },
    { id: "p2", url: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80", alt: "Gâteaux" },
    { id: "p3", url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80", alt: "Pâtisserie fine" },
    { id: "p4", url: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=800&q=80", alt: "Pains" },
    { id: "p5", url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80", alt: "Tarte aux fruits" },
    { id: "p6", url: "https://images.unsplash.com/photo-1620980776848-84cdc91afe9c?w=800&q=80", alt: "Macarons" },
  ],
  international: [
    { id: "i1", url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80", alt: "Pizza" },
    { id: "i2", url: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=80", alt: "Burger" },
    { id: "i3", url: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80", alt: "Tacos" },
    { id: "i4", url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80", alt: "Bowl healthy" },
  ],
};

export const shortVideos = [
  { id: "v1", thumb: ndole, author: "@cuisine_yde", resto: "Le Bercail", likes: 1240, caption: "Le Ndolé fume encore 🔥" },
  { id: "v2", thumb: pomme, author: "@foodie237", resto: "Chez Carlos", likes: 890, caption: "Tacos al pastor de folie 🌮" },
  { id: "v3", thumb: chococake, author: "@marie_bastos", resto: "Pâtisserie Marie", likes: 642, caption: "Mes chouquettes craquent" },
  { id: "v4", thumb: eru, author: "@chef_arnaud", resto: "Green Leaf", likes: 1580, caption: "Bowl healthy après gym 💪" },
  { id: "v5", thumb: ndole, author: "@yaoundefood", resto: "Le Bercail", likes: 2104, caption: "Achu sauce jaune authentique" },
  { id: "v6", thumb: dishpasta, author: "@desire_eats", resto: "L'Étoile", likes: 730, caption: "Truffe + bœuf = magique" },
];

export type ComboItem = { id: string; nom: string; resto: string; distance: string; prix: number; image: string };
export const smartCombos: ComboItem[] = [
  { id: "sc1", nom: "Pack chouquettes (x12)", resto: "Pâtisserie Marie", distance: "2 min", prix: 500, image: chococake },
  { id: "sc2", nom: "Smoothie ananas-gingembre", resto: "Green Leaf Kitchen", distance: "3 min", prix: 1500, image: eru },
  { id: "sc3", nom: "Croissants chocolat (x2)", resto: "Pâtisserie Marie", distance: "2 min", prix: 800, image: croissant },
];
