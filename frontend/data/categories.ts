import { PRODUCTS, Product } from "@/data/catalog";

export interface CategoryPageData {
  slug: string;
  name: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  intro: string;
  filterFn: (p: Product) => boolean;
}

export const CATEGORY_PAGES: CategoryPageData[] = [
  {
    slug: "disposable-vapes",
    name: "Disposable Vapes",
    titleTag: "Disposable Vapes in Ahmedabad | Elfbar, iGET & Lost Mary",
    metaDescription:
      "Buy 100% genuine disposable vapes in Ahmedabad (5K–80K puffs). Elfbar, Lost Mary, iGET & Geek Bar with QR check & 30-60 min discreet delivery.",
    h1: "Disposable Vapes in Ahmedabad — 100% Genuine & QR Verified",
    intro:
      "Shop factory-sealed disposable vapes in Ahmedabad from Elfbar, Lost Mary, iGET, Nasty Bolt, Geek Bar, and Al Fakher. Every unit includes a scannable authenticity QR code and 30–60 minute doorstep delivery.",
    filterFn: (p) => p.category === "Disposable Vapes",
  },
  {
    slug: "pod-systems",
    name: "Pod Systems",
    titleTag: "Refillable Pod Systems in Ahmedabad | Caliburn, XROS & SMOK",
    metaDescription:
      "Shop original Uwell Caliburn, Vaporesso XROS & SMOK Nord pod kits in Ahmedabad. Sealed boxes with 30-60 min discreet cash on delivery.",
    h1: "Refillable Pod Systems & Pod Kits in Ahmedabad",
    intro:
      "Upgrade to refillable pod systems including Uwell Caliburn G3 Pro, G4 Mini, G5 KOKO, Vaporesso XROS 5, XROS 3 Mini, VOOPOO Argus G2 Mini, and SMOK Nord with same-day Ahmedabad dispatch.",
    filterFn: (p) => p.category === "Pod Systems",
  },
  {
    slug: "starter-kits",
    name: "Starter Kits",
    titleTag: "Vape Starter & Mod Kits in Ahmedabad | Geekvape & VOOPOO",
    metaDescription:
      "Explore 40W–80W starter kits in Ahmedabad including Geekvape B60, Vaporesso Armour G & VOOPOO Drag H40 Pro. Same-day express dispatch.",
    h1: "Vape Starter Kits & Pod Mods in Ahmedabad",
    intro:
      "Built for adult vapers seeking adjustable wattage and richer vapor production. Browse Geekvape Aegis Boost 2 (B60), Vaporesso Armour G 80W, GTX ONE, VOOPOO Drag H40 Pro, and JUUL starter kits.",
    filterFn: (p) => p.category === "Starter Kits",
  },
  {
    slug: "nicotine-salts",
    name: "Nicotine Salts & E-Liquids",
    titleTag: "Nicotine Salts & E-Liquids in Ahmedabad | Pod Salt, Nasty, Elfliq",
    metaDescription:
      "Order imported 30ml nic salt e-liquids in Ahmedabad. Pod Salt, Nasty Juice & Elfliq Ice King delivered in 30-60 minutes.",
    h1: "Premium Nicotine Salts & E-Liquids in Ahmedabad",
    intro:
      "Genuine imported 30ml nicotine salt e-liquids crafted for refillable pod systems. Choose from Pod Salt Hit The Spot, Nasty Juice Salt Nic, and Elfliq Ice King with sealed tamper-evident caps.",
    filterFn: (p) => p.category === "Premium E-Liquids",
  },
  {
    slug: "coils-and-pods",
    name: "Replacement Coils & Pods",
    titleTag: "Replacement Coils & Pod Cartridges in Ahmedabad | Caliburn, Argus",
    metaDescription:
      "Get genuine replacement pods and mesh coils in Ahmedabad for VOOPOO Argus & Geekvape Q. Fast 30-60 min doorstep delivery.",
    h1: "Original Replacement Coils & Pod Cartridges in Ahmedabad",
    intro:
      "Keep your pod system tasting fresh with authentic leak-proof replacement cartridges including VOOPOO Argus Top Fill V2 pods and Geekvape Q replacement pods.",
    filterFn: (p) => p.category === "Coils & Pods",
  },
  {
    slug: "high-puff-vapes",
    name: "30K–80K High-Puff Vapes",
    titleTag: "30K–80K High-Puff Vapes in Ahmedabad | Nasty 50K, Geek Bar 80K",
    metaDescription:
      "Shop ultra-long 30,000 to 80,000 puff rechargeable vapes in Ahmedabad. Smart displays, dual flavors & 30-60 min express delivery.",
    h1: "High-Puff Rechargeable Vapes (30K–80K) in Ahmedabad",
    intro:
      "Maximum longevity with USB-C fast charging and digital screens. Explore 30K to 80K puff flagships including Geek Bar Burj 80000, Lost Mary Nera FullView 70000, Nasty Bolt 50K, and iGET Move B50000.",
    filterFn: (p) =>
      p.category === "Disposable Vapes" &&
      /30,000|35,000|40,000|50,000|70,000|80,000/i.test(p.puffsOrSpec),
  },
];

export function getCategoryProducts(slug: string): {
  category: CategoryPageData | undefined;
  products: Product[];
} {
  const category = CATEGORY_PAGES.find((c) => c.slug === slug);
  if (!category) return { category: undefined, products: [] };
  return {
    category,
    products: PRODUCTS.filter(category.filterFn),
  };
}
