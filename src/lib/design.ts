type Palette = {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fontPairing: string;
  layoutStyle: string;
  vibe: string;
  tone: string;
  emojiMood: string;
};

type DesignIdentity = {
  palette: Palette;
  heroImage: string;
  cuisineLabel: string;
};

const PALETTES: Palette[] = [
  {
    name: "Sahara Dusk",
    colors: { primary: "#C25B3A", secondary: "#2D5016", accent: "#E8B84B", background: "#FDF6EC", text: "#2C1810" },
    fontPairing: "Playfair Display + Inter",
    layoutStyle: "centered hero, asymmetric cards",
    vibe: "warm earthy elegance",
    tone: "sophisticated yet welcoming",
    emojiMood: "🌅🌴🔥",
  },
  {
    name: "Savanna Green",
    colors: { primary: "#1B4332", secondary: "#F4A261", accent: "#E76F51", background: "#FAF9F6", text: "#1A1A2E" },
    fontPairing: "DM Serif Display + Space Grotesk",
    layoutStyle: "full-bleed sections, floating cards",
    vibe: "fresh organic vitality",
    tone: "warm energetic",
    emojiMood: "🌿🌞🥑",
  },
  {
    name: "Urban Spice",
    colors: { primary: "#6B2737", secondary: "#D4A373", accent: "#E9C46A", background: "#1A1A1A", text: "#F5F5F5" },
    fontPairing: "Clash Display + Satoshi",
    layoutStyle: "dark mode, grid-heavy, glassmorphism",
    vibe: "modern street food edge",
    tone: "bold youthful",
    emojiMood: "🌆🔥🍜",
  },
  {
    name: "Coastal Breeze",
    colors: { primary: "#0077B6", secondary: "#90E0EF", accent: "#F9C74F", background: "#F0F8FF", text: "#023047" },
    fontPairing: "Manrope + Cormorant Garamond",
    layoutStyle: "wide horizontal scroll, layered",
    vibe: "fresh airy coastal",
    tone: "light friendly",
    emojiMood: "🌊🦐🍋",
  },
  {
    name: "Golden Harvest",
    colors: { primary: "#8B4513", secondary: "#DAA520", accent: "#556B2F", background: "#FFFAF0", text: "#3E2723" },
    fontPairing: "Old Standard TT + Work Sans",
    layoutStyle: "classic centered, ornate borders",
    vibe: "rustic homely abundance",
    tone: "warm generous",
    emojiMood: "🌾🍞🥘",
  },
  {
    name: "Electric Sunset",
    colors: { primary: "#9B1B30", secondary: "#FF6B35", accent: "#FFD166", background: "#0D0D0D", text: "#FFE66D" },
    fontPairing: "Neue Machina + JetBrains Mono",
    layoutStyle: "brutalist, oversized typography, neon accents",
    vibe: "nightlife vibrant",
    tone: "loud confident",
    emojiMood: "🌇🎸🥩",
  },
  {
    name: "Mint Forest",
    colors: { primary: "#2D6A4F", secondary: "#95D5B2", accent: "#FFB703", background: "#F1FAEE", text: "#1B4332" },
    fontPairing: "Libre Baskerville + Jost",
    layoutStyle: "nature-inspired, organic shapes, soft shadows",
    vibe: "calm natural wellness",
    tone: "gentle trustworthy",
    emojiMood: "🌱🥗🍵",
  },
  {
    name: "Terracotta Sun",
    colors: { primary: "#A44C3B", secondary: "#E0A96D", accent: "#2B9348", background: "#FFF8F0", text: "#2D1B14" },
    fontPairing: "Playfair Display + DM Sans",
    layoutStyle: "single-column, scrollable story",
    vibe: "mediterranean warmth",
    tone: "passionate inviting",
    emojiMood: "🏺🍝☀️",
  },
];

export const HERO_IMAGES: Record<string, string> = {
  RESTAURANT: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
  PASTRY: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1200&q=80",
  FAST_FOOD: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=1200&q=80",
  TRAITEUR: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&q=80",
};

function seededHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function generateDesign(boutique: {
  id: number | string;
  name: string;
  business_type: string;
  neighborhood?: string;
}): DesignIdentity {
  const seed = seededHash(`${boutique.name}${boutique.business_type}${boutique.neighborhood || ""}${boutique.id}`);
  const palette = PALETTES[seed % PALETTES.length];

  const imageKey = Object.keys(HERO_IMAGES).includes(boutique.business_type)
    ? boutique.business_type
    : "RESTAURANT";
  const heroImage = HERO_IMAGES[imageKey];

  const cuisineLabel = businessTypeLabel(boutique.business_type);

  return { palette, heroImage, cuisineLabel };
}

export function designToCssVars(identity: DesignIdentity): Record<string, string> {
  const c = identity.palette.colors;
  return {
    "--dt-primary": c.primary,
    "--dt-secondary": c.secondary,
    "--dt-accent": c.accent,
    "--dt-background": c.background,
    "--dt-text": c.text,
  };
}

function businessTypeLabel(type: string): string {
  switch (type) {
    case "RESTAURANT": return "Cuisine camerounaise";
    case "PASTRY": return "Pâtisserie / Boulangerie";
    case "FAST_FOOD": return "Fast Food";
    case "TRAITEUR": return "Traiteur";
    default: return "Cuisine camerounaise";
  }
}
