export type CategoryName =
  | "All"
  | "Disposable Vapes"
  | "Pod Systems"
  | "IQOS ILUMA Kits"
  | "Starter Kits";

export interface Product {
  id: string;
  image: string;
  name: string;
  brand:
    | "IGET"
    | "ELFBAR"
    | "IQOS"
    | "PRO TUBE"
    | "VGOD"
    | "SMOK"
    | "ELFWORLD"
    | "ARABISK";
  category: Exclude<CategoryName, "All">;
  puffsOrSpec: string;
  flavorNote: string;
  price: number;
  mrp?: number;
  badgeText?: string;
  description: string;
  highlights: string[];
}

export const CATEGORIES: CategoryName[] = [
  "All",
  "Disposable Vapes",
  "Pod Systems",
  "IQOS ILUMA Kits",
  "Starter Kits",
];

export const AHMEDABAD_NEIGHBORHOODS = [
  { name: "SG Highway", eta: "25-35m", count: 28 },
  { name: "Satellite", eta: "25-35m", count: 24 },
  { name: "Prahlad Nagar", eta: "30m", count: 26 },
  { name: "Bodakdev", eta: "30m", count: 22 },
  { name: "Vastrapur", eta: "30-40m", count: 25 },
  { name: "Navrangpura", eta: "35-45m", count: 20 },
  { name: "CG Road", eta: "35-45m", count: 22 },
  { name: "Sindhu Bhavan Road", eta: "25-35m", count: 30 },
  { name: "Bopal & South Bopal", eta: "35-50m", count: 28 },
  { name: "Thaltej", eta: "30-40m", count: 24 },
  { name: "Maninagar", eta: "45-60m", count: 18 },
  { name: "Chandkheda", eta: "45-60m", count: 18 },
];

export const PRODUCTS: Product[] = [
  {
    id: "iget-move-b50000-blueberry-raspberry-ice",
    image: "/product/1.png",
    name: "IGET Move B50000 Blueberry Raspberry Ice",
    brand: "IGET",
    category: "Disposable Vapes",
    puffsOrSpec: "50,000 Puffs • Rechargeable",
    flavorNote: "Blueberry Raspberry Ice",
    price: 2700,
    mrp: 3200,
    badgeText: "Bestseller",
    description:
      "Ultra-high capacity IGET Move B50000 delivering up to 50,000 smooth puffs with rich Blueberry Raspberry Ice flavor, mesh coil consistency, and USB-C fast recharging.",
    highlights: [
      "Up to 50,000 puffs ultra-long lifespan",
      "Crisp Blueberry & Raspberry menthol finish",
      "USB-C rechargeable battery with smart indicator",
      "100% original IGET QR scratch verification",
    ],
  },
  {
    id: "elfbar-ice-king-40k-blue-razz-miami-mint",
    image: "/product/2.png",
    name: "ELFBAR Ice King 40K Puffs (Blue Razz / Miami Mint)",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "40,000 Puffs • Adjustable Ice",
    flavorNote: "Blue Razz / Miami Mint",
    price: 2500,
    mrp: 3000,
    badgeText: "Trending",
    description:
      "ELFBAR Ice King 40K lets you customize your cooling level with dual-flavor Blue Razz and Miami Mint freshness, built for smooth all-day vaping.",
    highlights: [
      "Up to 40,000 puffs with adjustable ice control",
      "Dual popular profile: Blue Razz & Miami Mint",
      "Dual mesh coil for rich vapor density",
      "Factory-sealed ELFBAR authenticity sticker",
    ],
  },
  {
    id: "iget-move-b50000-cherry-berry-ice",
    image: "/product/3.png",
    name: "IGET Move B50000 Cherry Berry Ice",
    brand: "IGET",
    category: "Disposable Vapes",
    puffsOrSpec: "50,000 Puffs • Rechargeable",
    flavorNote: "Cherry Berry Ice",
    price: 2700,
    mrp: 3200,
    description:
      "Sweet dark cherry blended with mixed berries and a cool icy exhale. Powered by IGET's 50K Move platform for consistent flavor from first puff to last.",
    highlights: [
      "50,000 puff capacity with steady flavor output",
      "Balanced Cherry Berry Ice blend",
      "Leak-resistant internal tank architecture",
      "Same-day 30-60 min delivery in Ahmedabad",
    ],
  },
  {
    id: "iget-b5000-blueberry-ice-40k-digital",
    image: "/product/4.png",
    name: "IGET B5000 Blueberry Ice (40K Digital Display)",
    brand: "IGET",
    category: "Disposable Vapes",
    puffsOrSpec: "40,000 Puffs • Digital Display",
    flavorNote: "Blueberry Ice",
    price: 2500,
    mrp: 2950,
    description:
      "IGET B5000 40K Digital Display edition features a real-time screen for battery and e-liquid levels paired with classic chilled Blueberry Ice.",
    highlights: [
      "Smart digital display for battery & juice level",
      "Up to 40,000 puffs performance",
      "Pure Blueberry Ice flavor profile",
      "QR-verified original IGET packaging",
    ],
  },
  {
    id: "iget-move-b50000-2in1-strawberry-kiwi-watermelon",
    image: "/product/5.png",
    name: "IGET Move B50000 2-in-1 (Strawberry Kiwi & Watermelon)",
    brand: "IGET",
    category: "Disposable Vapes",
    puffsOrSpec: "50,000 Puffs • 2-in-1 Switch",
    flavorNote: "Strawberry Kiwi & Watermelon",
    price: 2700,
    mrp: 3200,
    badgeText: "2-in-1",
    description:
      "Two distinct fruit favorites in one device. Switch effortlessly between tangy Strawberry Kiwi and juicy Watermelon anytime you want.",
    highlights: [
      "Dual-flavor 2-in-1 switch mechanism",
      "50,000 puffs total capacity",
      "Strawberry Kiwi + Watermelon combo",
      "USB-C rechargeable & leak-proof design",
    ],
  },
  {
    id: "elfbar-raya-d1-blue-razz-ice",
    image: "/product/6.png",
    name: "ELFBAR Raya D1 Blue Razz Ice",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "13,000 Puffs • Sunit Edition",
    flavorNote: "Blue Razz Ice",
    price: 2000,
    mrp: 2450,
    description:
      "Compact, pocket-friendly ELFBAR Raya D1 featuring a crisp LED display and signature Blue Razz Ice flavor with smooth throat hit.",
    highlights: [
      "Sleek ergonomic Raya D1 chassis",
      "Integrated battery & liquid level screen",
      "Classic Blue Razz Ice blend",
      "100% genuine ELFBAR security code",
    ],
  },
  {
    id: "iget-move-b50000-2in1-original-blue-monster",
    image: "/product/7.png",
    name: "IGET Move B50000 2-in-1 (Original & Blue Monster)",
    brand: "IGET",
    category: "Disposable Vapes",
    puffsOrSpec: "50,000 Puffs • 2-in-1 Switch",
    flavorNote: "Original & Blue Monster",
    price: 2700,
    mrp: 3200,
    badgeText: "2-in-1",
    description:
      "IGET Move B50000 2-in-1 pairing classic Original smooth notes with bold Blue Monster energy chill in a single rechargeable unit.",
    highlights: [
      "Instant flavor switch: Original & Blue Monster",
      "Up to 50,000 puffs high-endurance battery",
      "Dual mesh coil technology",
      "Discreet doorstep delivery in Ahmedabad",
    ],
  },
  {
    id: "iget-b5000-strawberry-raspberry",
    image: "/product/8.png",
    name: "IGET B5000 Strawberry Raspberry",
    brand: "IGET",
    category: "Disposable Vapes",
    puffsOrSpec: "40,000 Puffs • Digital Display",
    flavorNote: "Strawberry Raspberry",
    price: 2500,
    mrp: 2950,
    description:
      "A vibrant fusion of sweet ripe strawberries and tart raspberries on the IGET B5000 40K digital display platform.",
    highlights: [
      "40,000 puffs with digital status display",
      "Sweet Strawberry & tart Raspberry blend",
      "Smooth airflow & USB-C charging",
      "Verified authentic scratch seal",
    ],
  },
  {
    id: "iqos-iluma-i-prime-heated-tobacco-kit",
    image: "/product/9.png",
    name: "IQOS ILUMA i Prime Heated Tobacco Kit",
    brand: "IQOS",
    category: "IQOS ILUMA Kits",
    puffsOrSpec: "Flagship Smartcore Induction Kit",
    flavorNote: "Touch Screen • Pause Mode • FlexPuff",
    price: 22500,
    mrp: 25000,
    badgeText: "Flagship",
    description:
      "The flagship IQOS ILUMA i Prime heated tobacco system featuring an interactive Touch Screen, Pause Mode, FlexPuff, and bladeless Smartcore Induction heating.",
    highlights: [
      "Touch Screen for heating status & remaining puffs",
      "Pause Mode & FlexPuff adaptive experience",
      "Bladeless Smartcore Induction — zero cleaning",
      "Brand-new sealed luxury Prime kit",
    ],
  },
  {
    id: "iqos-iluma-i-one-slate-blue-kit",
    image: "/product/10.png",
    name: "IQOS ILUMA i One Slate Blue Kit",
    brand: "IQOS",
    category: "IQOS ILUMA Kits",
    puffsOrSpec: "All-in-One • 20 Consecutive Uses",
    flavorNote: "Slate Blue Finish • AutoStart",
    price: 12500,
    mrp: 14500,
    description:
      "Compact all-in-one IQOS ILUMA i One in Slate Blue. Delivers up to 20 consecutive uses on a single charge with AutoStart and FlexPuff support.",
    highlights: [
      "Pocket-sized all-in-one anodized aluminum body",
      "Up to 20 consecutive uses per full charge",
      "AutoStart heating & FlexPuff technology",
      "No blade, no ash, zero cleaning required",
    ],
  },
  {
    id: "elfbar-raya-d3-pro-30k-black-gold",
    image: "/product/11.png",
    name: "ELFBAR Raya D3 Pro 30K Black Gold Edition",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "30,000 Puffs • Lite / Smooth / Turbo",
    flavorNote: "Black Gold Luxury Edition",
    price: 2500,
    mrp: 2999,
    badgeText: "Limited",
    description:
      "ELFBAR Raya D3 Pro 30K Black Gold Edition combines 3 power modes (Lite, Smooth, Turbo) with a large side digital screen and premium matte-gold finish.",
    highlights: [
      "Up to 30,000 puffs with 3 adjustable power modes",
      "Large curved LED display for mode & battery",
      "Adjustable airflow slider at the base",
      "100% authentic ELFBAR QR verification",
    ],
  },
  {
    id: "elfbar-raya-d3-25k-flavor-showcase",
    image: "/product/12.png",
    name: "ELFBAR Raya D3 25K Puffs Flavor Showcase",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "25,000 Puffs • Triple Mode",
    flavorNote: "Multiple Signature Flavors",
    price: 2000,
    mrp: 2500,
    description:
      "ELFBAR Raya D3 25K offers Lite, Smooth, and Turbo vaping modes with a crisp side display and rich selection of fruity and icy flavors.",
    highlights: [
      "25,000 puffs across Lite, Smooth & Turbo modes",
      "Digital tube side display",
      "Fast USB-C rechargeable 850mAh battery",
      "Available in top-selling ELFBAR flavors",
    ],
  },
  {
    id: "elfbar-ice-king-40k-fruit-edition",
    image: "/product/13.png",
    name: "ELFBAR Ice King 40K Fruit Edition",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "40,000 Puffs • 5-Level Cooling",
    flavorNote: "Mixed Tropical Fruits",
    price: 2500,
    mrp: 3000,
    description:
      "ELFBAR Ice King 40K Fruit Edition packs 40,000 puffs of vibrant tropical fruit flavors with 5-level adjustable coolness control.",
    highlights: [
      "5-level personalized ice/cooling adjustment",
      "Up to 40,000 puffs high-capacity tank",
      "Rich tropical fruit aroma & dense clouds",
      "Genuine scannable ELFBAR seal",
    ],
  },
  {
    id: "elfbar-raya-sobo-40k-gold-edition",
    image: "/product/14.png",
    name: "ELFBAR Raya Sobo 40K Puffs Gold Edition",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "40,000 Puffs • Gold Edition",
    flavorNote: "Premium Gold Series",
    price: 2500,
    mrp: 3000,
    badgeText: "Gold Edition",
    description:
      "ELFBAR Raya Sobo 40K Gold Edition pairs striking metallic styling with 40,000 puffs of ultra-smooth mesh coil performance.",
    highlights: [
      "40,000 puffs extended performance",
      "Luxury Gold Edition finish with LED readout",
      "Consistent flavor delivery & USB-C charging",
      "Same-day Ahmedabad express dispatch",
    ],
  },
  {
    id: "elfbar-ice-king-40k-summer-edition",
    image: "/product/15.png",
    name: "ELFBAR Ice King 40K Summer Edition",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "40,000 Puffs • Summer Chill",
    flavorNote: "Refreshing Summer Blends",
    price: 2500,
    mrp: 3000,
    description:
      "Built for refreshing all-day sessions, the ELFBAR Ice King 40K Summer Edition delivers crisp icy fruit blends with customizable cooling.",
    highlights: [
      "40,000 puffs with adjustable ice strength",
      "Refreshing Summer fruit flavor profiles",
      "Dual mesh coil for clean taste",
      "100% original factory-sealed stock",
    ],
  },
  {
    id: "iqos-iluma-i-one-neon-multi-color",
    image: "/product/16.png",
    name: "IQOS ILUMA i One Neon Multi-Color Edition",
    brand: "IQOS",
    category: "IQOS ILUMA Kits",
    puffsOrSpec: "Limited Neon • 20 Uses/Charge",
    flavorNote: "Vibrant Neon Multi-Color",
    price: 12500,
    mrp: 15000,
    badgeText: "Limited Edition",
    description:
      "Standout Limited Neon Multi-Color Edition of the IQOS ILUMA i One. Features Smartcore Induction heating, AutoStart, and 20 consecutive uses.",
    highlights: [
      "Collector's Neon Multi-Color anodized finish",
      "Smartcore Induction bladeless heating",
      "Up to 20 consecutive sessions per charge",
      "Sealed box with official warranty support",
    ],
  },
  {
    id: "iqos-iluma-i-one-moss-green",
    image: "/product/17.png",
    name: "IQOS ILUMA i One Moss Green Edition",
    brand: "IQOS",
    category: "IQOS ILUMA Kits",
    puffsOrSpec: "All-in-One • Moss Green",
    flavorNote: "Moss Green Matte Finish",
    price: 12500,
    mrp: 14500,
    description:
      "Refined Moss Green edition of the IQOS ILUMA i One all-in-one device. Lightweight, durable, and effortless with AutoStart and FlexPuff.",
    highlights: [
      "Matte Moss Green aluminum unibody",
      "20 consecutive uses on a single USB-C charge",
      "Zero tobacco residue or blade cleaning",
      "Discreet 30-60 min delivery in Ahmedabad",
    ],
  },
  {
    id: "pro-tube-60w-refillable-vape-pen-kit",
    image: "/product/18.png",
    name: "Pro Tube 60W Refillable Vape Pen Kit",
    brand: "PRO TUBE",
    category: "Starter Kits",
    puffsOrSpec: "60W Output • Refillable Tank",
    flavorNote: "Adjustable Wattage • Sub-Ohm",
    price: 4999,
    mrp: 5999,
    badgeText: "60W Kit",
    description:
      "Powerful 60W cylindrical Pro Tube refillable vape pen kit built for dense cloud production and rich flavor with any freebase or high-VG e-liquid.",
    highlights: [
      "Up to 60W regulated output",
      "Refillable leak-resistant glass tank",
      "Replaceable mesh coils for crisp flavor",
      "USB-C fast charging & ergonomic grip",
    ],
  },
  {
    id: "vgod-cubano-black-tobacco-60w-kit-nic-salt",
    image: "/product/19.png",
    name: "VGOD Cubano Black Tobacco 60W Kit + Nic Salt 30ml",
    brand: "VGOD",
    category: "Starter Kits",
    puffsOrSpec: "60W Kit + 30ml Nic Salt Included",
    flavorNote: "Cubano Black Tobacco & Custard",
    price: 3000,
    mrp: 3800,
    badgeText: "Combo Kit",
    description:
      "Complete combo featuring a 60W refillable device paired with authentic VGOD Cubano Black 30ml Nic Salt — bold aged cigar tobacco with rich vanilla custard.",
    highlights: [
      "Includes 60W refillable device + 30ml VGOD Nic Salt",
      "Authentic Cubano Black rich tobacco & vanilla blend",
      "Ready-to-vape complete starter bundle",
      "QR-verified original VGOD e-liquid",
    ],
  },
  {
    id: "vgod-cubano-black-tobacco-50w-ice-kit-nic-salt",
    image: "/product/20.png",
    name: "VGOD Cubano Black Tobacco 50W Ice Kit + Nic Salt 30ml",
    brand: "VGOD",
    category: "Starter Kits",
    puffsOrSpec: "50W Ice Kit + 30ml Nic Salt",
    flavorNote: "Cubano Black Tobacco + Cool Ice",
    price: 3000,
    mrp: 3800,
    badgeText: "Combo Kit",
    description:
      "Complete 50W Ice starter combo bundled with VGOD Cubano Black 30ml Nic Salt, delivering bold dark tobacco notes with a smooth, refreshing menthol finish.",
    highlights: [
      "Includes 50W device + 30ml VGOD Nic Salt bottle",
      "Bold tobacco profile with cool icy finish",
      "Compact, leak-resistant pod/tank setup",
      "Same-day express delivery across Ahmedabad",
    ],
  },
  {
    id: "elfbar-raya-d3-pro-30000-disposable-pod",
    image: "/product/11.png",
    name: "Elfbar Raya D3 Pro 30000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "30,000 Puffs • Triple Power Modes",
    flavorNote: "Lite / Smooth / Turbo Modes",
    price: 2900,
    mrp: 3500,
    badgeText: "Pro 30K",
    description:
      "Elfbar Raya D3 Pro 30000 Disposable Pod Device with large side curved LED screen, adjustable airflow, and three power modes for tailored cloud density.",
    highlights: [
      "Up to 30,000 puffs high-capacity performance",
      "Lite, Smooth & Turbo selectable power modes",
      "USB-C fast charging & digital e-liquid readout",
      "100% genuine ELFBAR QR verification",
    ],
  },
  {
    id: "elfbar-raya-d3-25000-disposable-pod",
    image: "/product/12.png",
    name: "Elfbar Raya D3 25000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "25,000 Puffs • Digital Display",
    flavorNote: "Triple Mode • Rich Fruit Blends",
    price: 2300,
    mrp: 3200,
    description:
      "Elfbar Raya D3 25000 delivers smooth, consistent vapor across 25,000 puffs with an integrated side digital display and rechargeable 850mAh battery.",
    highlights: [
      "25,000 puffs extended endurance",
      "Clear side screen for battery & juice level",
      "Smooth dual-mesh flavor delivery",
      "Same-day 30-60 min delivery in Ahmedabad",
    ],
  },
  {
    id: "elfbar-raya-d2-20000-disposable-pod",
    image: "/product/12.png",
    name: "Elfbar Raya D2 20000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "20,000 Puffs • Dual Mode",
    flavorNote: "Smooth & Turbo Modes",
    price: 1800,
    mrp: 2800,
    description:
      "Compact and powerful Elfbar Raya D2 20000 Disposable Pod Device offering up to 20,000 puffs with dual power modes and crisp mesh coil flavor.",
    highlights: [
      "Up to 20,000 puffs capacity",
      "Dual vaping modes with battery indicator",
      "Ergonomic pocket-friendly body",
      "Factory-sealed authentic ELFBAR stock",
    ],
  },
  {
    id: "elfbar-moonnight-40000-disposable-pod",
    image: "/product/14.png",
    name: "Elfbar Moonnight 40000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "40,000 Puffs • Curved Display",
    flavorNote: "Moonnight 40K Edition",
    price: 3200,
    mrp: 3999,
    badgeText: "40K Puffs",
    description:
      "Elfbar Moonnight 40000 Disposable Pod Device engineered for ultra-long 40K puff sessions with a sleek night-inspired display and USB-C recharging.",
    highlights: [
      "Massive 40,000 puffs capacity",
      "Curved LED battery & liquid monitor",
      "Rich, clean flavor from dual mesh coils",
      "Discreet express delivery across Ahmedabad",
    ],
  },
  {
    id: "smok-nord-pod-kit-1100mah",
    image: "/product/18.png",
    name: "SMOK Nord Pod Kit 1100mAh",
    brand: "SMOK",
    category: "Pod Systems",
    puffsOrSpec: "1100mAh • Refillable Pod System",
    flavorNote: "Button-Triggered • Mesh Coils",
    price: 3500,
    mrp: 4200,
    badgeText: "Pod Kit",
    description:
      "Classic SMOK Nord Pod Kit with a long-lasting 1100mAh internal battery, refillable 3ml pod cartridge, and compatibility with both nic salts and freebase e-liquids.",
    highlights: [
      "1100mAh battery with LED charge indicator",
      "Refillable pod compatible with Nord mesh coils",
      "Compact, leak-resistant ergonomic design",
      "100% original sealed SMOK box",
    ],
  },
  {
    id: "elfbar-bc10000-disposable-pod",
    image: "/product/6.png",
    name: "Elfbar BC10000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "10,000 Puffs • Quaq Mesh",
    flavorNote: "Dry-Hit Prevention • USB-C",
    price: 1650,
    mrp: 2200,
    description:
      "Elfbar BC10000 combines shimmering multilayer styling with QUAQ mesh coil technology and dry-hit prevention for up to 10,000 pure puffs.",
    highlights: [
      "Up to 10,000 puffs with QUAQ mesh coil",
      "Smart dry-hit prevention chip",
      "Real-time e-liquid & battery indicator",
      "QR-verified genuine ELFBAR product",
    ],
  },
  {
    id: "elfbar-raya-d1-disposable-pod-device",
    image: "/product/6.png",
    name: "Elfbar Raya D1 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "13,000 Puffs • Sunit Edition",
    flavorNote: "Rich Fruit & Ice Blends",
    price: 1650,
    mrp: 2400,
    description:
      "Elfbar Raya D1 Disposable Pod Device delivering smooth airflow, clear battery/e-liquid readout, and signature ELFBAR flavors in a slim profile.",
    highlights: [
      "Sleek Raya D1 pocket-friendly design",
      "Built-in LED juice & battery indicator",
      "USB-C rechargeable for zero wasted e-liquid",
      "30-60 min Ahmedabad doorstep delivery",
    ],
  },
  {
    id: "elfbar-raya-d1-black-gold",
    image: "/product/11.png",
    name: "Elfbar Raya D1 Disposable Pod Device (Black Gold)",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    puffsOrSpec: "13,000 Puffs • Black Gold Finish",
    flavorNote: "Black Gold Luxury Edition",
    price: 1650,
    mrp: 2400,
    badgeText: "Black Gold",
    description:
      "Special Black Gold finish of the Elfbar Raya D1 Disposable Pod Device, offering premium matte-gold aesthetics and crisp mesh-coil vapor.",
    highlights: [
      "Limited Black Gold matte finish",
      "Digital battery & e-liquid display",
      "Consistent smooth draw activation",
      "100% authentic scratch-verified seal",
    ],
  },
  {
    id: "elfworld-12000-puffs-mint-menthol",
    image: "/product/elfworld-12000-mint.webp",
    name: "Elfworld 12000 Puffs Mint Menthol",
    brand: "ELFWORLD",
    category: "Disposable Vapes",
    puffsOrSpec: "12,000 Puffs • Rechargeable",
    flavorNote: "Crisp Mint Menthol",
    price: 1500,
    mrp: 2000,
    description:
      "Refreshing Elfworld 12000 Puffs Mint Menthol disposable vape delivering icy cool peppermint freshness with every puff and USB-C rechargeability.",
    highlights: [
      "Up to 12,000 puffs crisp Mint Menthol",
      "USB-C rechargeable battery",
      "Clean, cooling throat hit all day",
      "Sealed original packaging",
    ],
  },
  {
    id: "arabisk-premium-disposable-vape-40k-puffs",
    image: "/product/arabisk-40k.webp",
    name: "Arabisk Premium Disposable Vape 40K Puffs",
    brand: "ARABISK",
    category: "Disposable Vapes",
    puffsOrSpec: "40,000 Puffs • Premium Shisha Style",
    flavorNote: "Luxury Shisha & Fruit Blends",
    price: 3200,
    mrp: 6200,
    badgeText: "48% OFF",
    description:
      "Arabisk Premium Disposable Vape 40K Puffs crafted for deep, aromatic shisha-inspired clouds and ultra-long 40,000 puff endurance.",
    highlights: [
      "Up to 40,000 puffs ultra-high capacity",
      "Rich shisha-style dense vapor output",
      "USB-C fast rechargeable battery",
      "Same-day discreet Ahmedabad delivery",
    ],
  },
];

export const REVIEWS = [
  {
    name: "Rahul M.",
    initial: "R",
    area: "Satellite, Ahmedabad",
    product: "IGET Move B50000",
    time: "Yesterday",
    quote:
      "Ordered the IGET Move B50000 Blueberry Raspberry Ice around 3 PM and received it near Jodhpur Cross Road, Satellite by 3:35 PM. Scanned the QR code and it verified 100% genuine!",
  },
  {
    name: "Arjun K.",
    initial: "A",
    area: "SG Highway, Prahlad Nagar",
    product: "IQOS ILUMA i One",
    time: "2 days ago",
    quote:
      "Really smooth ordering experience on WhatsApp. Plain discreet packaging was tamper-proof and delivered within 30 minutes to my Prahlad Nagar office tower.",
  },
  {
    name: "Vikram S.",
    initial: "V",
    area: "Sindhu Bhavan Road",
    product: "ELFBAR Ice King 40K",
    time: "3 days ago",
    quote:
      "Liked the variety of devices in stock and how easy it was to order. The ELFBAR Ice King 40K has crisp flavor and adjustable cooling. Delivered in 28 minutes!",
  },
  {
    name: "Pooja P.",
    initial: "P",
    area: "Vastrapur Lake Area",
    product: "ELFBAR Raya D3 Pro 30K",
    time: "4 days ago",
    quote:
      "Fast delivery right near Alpha One Mall, Vastrapur. Original Black Gold edition with scratch-off verification seal. Battery lasts super long and flavor stays consistent.",
  },
  {
    name: "Aman D.",
    initial: "A",
    area: "Navrangpura, CG Road",
    product: "VGOD Cubano Black Kit",
    time: "5 days ago",
    quote:
      "Got the VGOD Cubano Black 60W combo near CG Road in 35 minutes. Sealed 30ml bottle and genuine device. Paid via UPI on doorstep.",
  },
  {
    name: "Rohan B.",
    initial: "R",
    area: "Bodakdev & Thaltej",
    product: "IQOS ILUMA i Prime",
    time: "5 days ago",
    quote:
      "Genuine sealed IQOS ILUMA i Prime kit delivered safely to Bodakdev. Super responsive WhatsApp support and completely discreet packaging.",
  },
  {
    name: "Karan S.",
    initial: "K",
    area: "South Bopal, Ahmedabad",
    product: "ELFBAR Moonnight 40000",
    time: "6 days ago",
    quote:
      "Delivered to Gala Gymkhana, South Bopal in 40 minutes. Curved display looks super clean and battery backup is amazing. Paid via GPay on delivery.",
  },
  {
    name: "Neha T.",
    initial: "N",
    area: "Science City Road",
    product: "SMOK Nord Pod Kit",
    time: "1 week ago",
    quote:
      "Ordered the SMOK Nord 1100mAh pod kit near CIMS Hospital. Sealed box, original coil inside, and zero leakage. Best vape store in Ahmedabad!",
  },
  {
    name: "Devansh P.",
    initial: "D",
    area: "Maninagar, Kankaria",
    product: "IGET Move B50000 2-in-1",
    time: "1 week ago",
    quote:
      "Wasn't sure if they deliver to Maninagar, but the rider reached near Kankaria Lake in 45 minutes. The 2-in-1 Strawberry Kiwi & Watermelon switch is awesome.",
  },
  {
    name: "Siddharth V.",
    initial: "S",
    area: "Thaltej Cross Road",
    product: "Elfbar Raya D1 Black Gold",
    time: "1 week ago",
    quote:
      "Ordered the Black Gold Raya D1 near Zydus Hospital. Verified QR code on ELFBAR's site immediately. Plain unbranded parcel as promised.",
  },
  {
    name: "Mehul R.",
    initial: "M",
    area: "Chandkheda & Motera",
    product: "Arabisk Premium 40K",
    time: "2 weeks ago",
    quote:
      "Super smooth shisha-style draw on the Arabisk 40K. Delivered right near 4D Square Mall, Chandkheda within 45 minutes. Totally worth it.",
  },
  {
    name: "Yash G.",
    initial: "Y",
    area: "Bopal Cross Road",
    product: "Elfworld 12000 Mint",
    time: "2 weeks ago",
    quote:
      "Crisp mint menthol flavor without any harshness. Quick WhatsApp confirmation and fast doorstep delivery in Bopal.",
  },
];

export const FAQS = [
  {
    question: "Which is the best and most trusted vape shop in Ahmedabad?",
    answer:
      "Vape Shop Ahmedabad is trusted by thousands of adult customers across the city for 100% authentic, QR-verifiable devices from IGET, ELFBAR, IQOS ILUMA, Pro Tube, and VGOD, backed by 30-60 minute doorstep delivery.",
  },
  {
    question: "How fast is delivery in Satellite, SG Highway, and Prahlad Nagar?",
    answer:
      "We dispatch immediately from our Ahmedabad Express Hubs. Most orders to SG Highway, Satellite, Prahlad Nagar, Bodakdev, Sindhu Bhavan Road, and Vastrapur arrive within 30-45 minutes, and outer zones like Bopal, Maninagar, and Chandkheda within 45-60 minutes.",
  },
  {
    question: "How can I verify that my vape or IQOS kit is 100% original?",
    answer:
      "Every single product ships in factory-sealed packaging with an official manufacturer hologram scratch sticker and scannable QR code that verifies directly on the brand's official website.",
  },
  {
    question: "Is the packaging discreet and private?",
    answer:
      "Yes. All orders are packed in completely plain, unbranded, tamper-evident outer packaging with zero product names or shop branding visible on the parcel.",
  },
  {
    question: "What payment options are available for Ahmedabad delivery?",
    answer:
      "You can pay conveniently via UPI (GPay, PhonePe, Paytm) or Cash on Delivery (COD) right at your doorstep after inspecting the sealed package.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Simply browse our catalog, click any product to view details or click 'Order on WhatsApp', share your delivery area in Ahmedabad, and our team will confirm stock and dispatch within minutes.",
  },
];

export const FOOTER_BRANDS = [
  "IGET Move B50000 (50K Puffs)",
  "IGET B5000 Digital Display (40K Puffs)",
  "ELFBAR Ice King 40K Puffs",
  "ELFBAR Raya D3 Pro 30K & D3 25K",
  "ELFBAR Raya Sobo 40K & Raya D1",
  "IQOS ILUMA i Prime Heated Tobacco",
  "IQOS ILUMA i One (Slate Blue, Neon, Moss Green)",
  "Pro Tube 60W Refillable Vape Pen Kit",
  "VGOD Cubano Black 60W & 50W Ice Combos",
];

export const FOOTER_CATEGORIES = [
  "High-Puff Disposable Vapes (25K to 50K)",
  "2-in-1 Dual Flavor Disposables",
  "IQOS ILUMA i Heated Tobacco Kits",
  "Refillable 60W Vape Pen Kits",
  "VGOD Nicotine Salt Combo Kits",
  "Digital Display Disposable Vapes",
];

export const FOOTER_HUBS = [
  "Vape Delivery SG Highway (25-35 Mins)",
  "Vape Shop Satellite & Prahlad Nagar",
  "Vape Delivery Sindhu Bhavan Road",
  "Vape Store Bodakdev & Vastrapur",
  "Vape Shop Navrangpura & CG Road",
  "Same-Day Delivery Bopal & South Bopal",
  "Vape Delivery Thaltej & Science City",
  "Vape Delivery Maninagar & Chandkheda",
];

export const TRENDING_SEARCHES = [
  "Buy Vapes Online Ahmedabad",
  "IGET Move B50000 Ahmedabad",
  "ELFBAR Ice King 40K Ahmedabad",
  "IQOS ILUMA i Prime Ahmedabad",
  "IQOS ILUMA i One Price Ahmedabad",
  "ELFBAR Raya D3 Pro 30K",
  "VGOD Cubano Black Kit Ahmedabad",
  "Same Day Vape Delivery Ahmedabad",
  "Discreet Vape Delivery SG Highway",
  "Vape Store Prahlad Nagar Express",
  "100% Genuine Scannable Vapes",
];
