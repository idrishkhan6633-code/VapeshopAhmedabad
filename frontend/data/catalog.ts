export type CategoryName =
  | "All"
  | "Disposable Vapes"
  | "Pod Systems"
  | "Starter Kits"
  | "Premium E-Liquids"
  | "Coils & Pods";

export interface Product {
  id: string;
  image: string;
  name: string;
  brand: string;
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
  "Starter Kits",
  "Premium E-Liquids",
  "Coils & Pods",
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

type RawProductInput = [
  slug: string,
  image: string,
  name: string,
  brand: string,
  category: Exclude<CategoryName, "All">,
  price: number,
  mrp: number,
  puffsOrSpec: string,
  flavorNote: string,
  badgeText?: string,
];

const RAW_PRODUCTS: RawProductInput[] = [
  ["elfbar-bc5000-grape-energy", "/product2/1.jpg", "Elfbar BC5000 Disposable Vape (Grape Energy)", "ELFBAR", "Disposable Vapes", 2000, 2500, "5,000 Puffs • USB-C Rechargeable", "Grape Energy", "Bestseller"],
  ["nasty-bolt-50k-hyper-puff", "/product2/2.jpg", "Nasty Bolt 50K Hyper Puff Disposable Vape", "NASTY", "Disposable Vapes", 2599, 3400, "50,000 Puffs • Hyper Puff Mode", "Rich Fruit & Ice", "50K Puffs"],
  ["lost-mary-mt35000-turbo-pineapple-lime", "/product2/3.jpg", "Lost Mary MT35000 Turbo Disposable Vape (Pineapple Lime)", "LOST MARY", "Disposable Vapes", 2399, 3000, "35,000 Puffs • Turbo Smart Screen", "Pineapple Lime", "Turbo"],
  ["iget-10000-puffs-disposable-pod", "/product2/4.jpg", "iGET 10000 Puffs Disposable Pod Device", "IGET", "Disposable Vapes", 2000, 2600, "10,000 Puffs • Mesh Coil", "Signature IGET Blends"],
  ["geekvape-b60-aegis-boost-2-60w-kit", "/product2/5.jpg", "Geekvape B60 (Aegis Boost 2) 60W Pod Mod Kit", "GEEKVAPE", "Starter Kits", 4499, 5500, "60W IP68 Tri-Proof • 2000mAh", "Smart AS-Chip 3.0", "60W Kit"],
  ["lost-mary-bm6000-disposable-vape", "/product2/6.jpg", "Lost Mary BM6000 Disposable Vape (Power Display Screen)", "LOST MARY", "Disposable Vapes", 2000, 2500, "6,000 Puffs • Power Display Screen", "Refillable Pod + Battery"],
  ["elfbar-af5000-rechargeable-disposable", "/product2/7.jpg", "Elfbar AF5000 Rechargeable Disposable Vape", "ELFBAR", "Disposable Vapes", 2000, 2500, "5,000 Puffs • QUAQ Mesh", "USB-C Rechargeable"],
  ["voopoo-drag-vmate-dual-gift-set", "/product2/8.jpg", "VOOPOO Drag & VMATE Pod Limited Edition Dual Device Gift Set", "VOOPOO", "Starter Kits", 4400, 5500, "Dual Device Gift Set", "Drag + VMATE Pod Combo", "Gift Set"],
  ["voopoo-argus-top-fill-pod-v2-3pcs", "/product2/9.jpg", "VOOPOO Argus Top Fill Pod Cartridge V2 (3ml, 0.7Ω - Pack of 3)", "VOOPOO", "Coils & Pods", 2000, 2500, "3ml • 0.7Ω • Pack of 3", "Leak-Proof Top Fill"],
  ["voopoo-argus-g2-mini-double-pack", "/product2/10.jpg", "VOOPOO Argus G2 Mini Pod Kit (Special Value Double Pack)", "VOOPOO", "Pod Systems", 2499, 3400, "1200mAh • Double Pack", "30W Max Output", "Value Pack"],
  ["uwell-caliburn-g4-mini-pod-kit", "/product2/11.jpg", "Uwell Caliburn G4 Mini Pod System Kit", "UWELL", "Pod Systems", 2600, 3300, "Compact Pod System • GPP Pods", "PRO-FOCS Flavor Tech"],
  ["uwell-caliburn-g5-koko-pod-system", "/product2/12.jpg", "Uwell Caliburn G5 KOKO Pod System (1600mAh, LED Full Screen)", "UWELL", "Pod Systems", 3099, 3900, "1600mAh • LED Full Screen", "Square KOKO Design", "New"],
  ["uwell-caliburn-g3-pro-35w-pod-system", "/product2/13.jpg", "Uwell Caliburn G3 Pro 35W Pod System (Full Screen Dynamic UI)", "UWELL", "Pod Systems", 3199, 4000, "35W • Full Screen Dynamic UI", "0.4Ω RDL & MTL", "Top Rated"],
  ["uwell-caliburn-g3-pod-kit-25w", "/product2/14.jpg", "Uwell Caliburn G3 Pod Kit (25W OLED Screen, 900mAh)", "UWELL", "Pod Systems", 2699, 3400, "25W OLED • 900mAh", "Dual Airflow System"],
  ["bang-box-30000-puffs-disposable", "/product2/15.jpg", "Bang Box 30000 Puffs Disposable Vape (LED Smart Display & Boost Mode)", "BANG BOX", "Disposable Vapes", 2499, 3200, "30,000 Puffs • LED Smart Display", "Boost Mode"],
  ["uwell-caliburn-classic-pod-kit", "/product2/16.jpg", "Uwell Caliburn Classic Pod System Kit (Original Edition)", "UWELL", "Pod Systems", 2699, 3400, "Original Edition • 520mAh", "Classic MTL Draw"],
  ["vaporesso-gtx-one-pro-40w-kit", "/product2/17.jpg", "Vaporesso GTX ONE Pro 40W Starter Kit with GTX Tank", "VAPORESSO", "Starter Kits", 3299, 4200, "40W • GTX Tank Included", "Adjustable Wattage"],
  ["bang-box-30k-double-flavour", "/product2/18.jpg", "Bang Box 30K Puffs Double Flavour Disposable Vape (Dual Switch)", "BANG BOX", "Disposable Vapes", 2499, 3200, "30,000 Puffs • Dual Switch", "Double Flavour"],
  ["vaporesso-armour-g-80w-pod-mod", "/product2/19.jpg", "Vaporesso Armour G 80W Pod Mod Kit (Built-in Battery)", "VAPORESSO", "Starter Kits", 4499, 5500, "80W • 3000mAh Built-in", "GTX Coil Compatible", "80W Mod"],
  ["smok-priv-n19-30w-starter-kit", "/product2/20.jpg", "SMOK Priv N19 30W Starter Kit (1200mAh, Nord Dual Coil)", "SMOK", "Starter Kits", 3399, 4200, "30W • 1200mAh • Nord Coils", "Compact Box Kit"],
  ["vaporesso-xros-3-mini-pod-kit", "/product2/21.jpg", "Vaporesso XROS 3 Mini Pod System Kit (1000mAh)", "VAPORESSO", "Pod Systems", 3199, 3999, "1000mAh • COREX Heating", "SSS Leak-Resistant"],
  ["pod-salt-hit-the-spot-tobacco-30ml", "/product2/22.jpg", "Pod Salt Hit The Spot Classic Tobacco Nic Salt E-Liquid (30ml)", "POD SALT", "Premium E-Liquids", 2000, 2500, "30ml • UK Nicotine Salt", "Classic Tobacco"],
  ["vaporesso-gtx-one-40w-full-colour", "/product2/23.jpg", "Vaporesso GTX ONE 40W Starter Kit (Full Colour Edition)", "VAPORESSO", "Starter Kits", 3299, 4200, "40W • 2000mAh • OLED", "Full Colour Edition"],
  ["uwell-caliburn-g3-pro-colors", "/product2/24.jpg", "Uwell Caliburn G3 Pro Colors Edition (Emerald, Gold, Rose Pink)", "UWELL", "Pod Systems", 3199, 4000, "35W • Colors Edition", "Emerald / Gold / Rose Pink"],
  ["nasty-bolt-50k-twin-flavors", "/product2/25.jpg", "Nasty Bolt 50K Hyper Puff Twin Flavors Edition (Watermelon & Blueberry Ice)", "NASTY", "Disposable Vapes", 2599, 3400, "50,000 Puffs • Twin Flavors", "Watermelon & Blueberry Ice", "Twin 50K"],
  ["ebcreate-bc5000-us-edition", "/product2/ebcreate-bc5000-disposable-pod-device.webp", "EBCREATE BC5000 Disposable Pod Device (US Edition)", "EBCREATE", "Disposable Vapes", 2000, 2500, "5,000 Puffs • US Edition", "Dual Mesh Coil"],
  ["geek-bar-burj-80000-disposable", "/product2/geek-bar-burj-80000-disposable-vape.webp", "Geek Bar Burj 80000 Disposable Vape", "GEEK BAR", "Disposable Vapes", 4000, 5200, "80,000 Puffs • Flagship Display", "Luxury Edition", "80K Puffs"],
  ["yuoto-digi-15000-disposable", "/product2/yuoto-digi-15000-disposable-vape.webp", "Yuoto Digi 15000 Disposable Vape", "YUOTO", "Disposable Vapes", 2000, 2500, "15,000 Puffs • Digital Screen", "USB-C Rechargeable"],
  ["geekvape-q-replacement-pods-3pcs", "/product2/geekvape-q-replacement-pod-cartridge-3pcs.webp", "Geekvape Q Replacement Pod Cartridges (Pack of 3)", "GEEKVAPE", "Coils & Pods", 2000, 2500, "2ml Top-Fill • Pack of 3", "Sonder Q / Wenax Q Compatible"],
  ["elfliq-ice-king-nic-salts", "/product2/elfliq-ice-king-nic-salts.webp", "Elfliq Ice King Nic Salts Premium E-Liquid", "ELFLIQ", "Premium E-Liquids", 2000, 2500, "30ml • Original Elfbar Salt", "Chilled Fruit Profiles"],
  ["al-fakher-crown-bar-40k-megamax", "/product2/al-fakher-crown-bar-40k-megamax-disposable.webp", "Al Fakher Crown Bar 40K MegaMax Disposable Vape", "AL FAKHER", "Disposable Vapes", 3150, 4200, "40,000 Puffs • DTL Shisha", "Authentic Shisha Blends", "40K Shisha"],
  ["geek-bar-clr-25k-50k-disposable", "/product2/geek-bar-clr-25k-50k-disposable-pod-device.webp", "Geek Bar CLR 25K / 50K Disposable Pod Device", "GEEK BAR", "Disposable Vapes", 3200, 4200, "25K / 50K Puffs • Dual Mode", "Curved Screen"],
  ["lost-mary-nera-fullview-70000", "/product2/lost-mary-nera-fullview-70000-disposable-kit.webp", "Lost Mary Nera FullView 70000 Disposable Kit", "LOST MARY", "Disposable Vapes", 3300, 4600, "70,000 Puffs • FullView Screen", "Dual Pod System", "70K Kit"],
  ["voopoo-drag-h40-pro-pod-mod", "/product2/voopoo-drag-h40-pro-pod-mod-kit.webp", "VOOPOO Drag H40 Pro Pod Mod Kit", "VOOPOO", "Starter Kits", 4500, 6200, "40W • 1500mAh • PnP Coils", "Compact Leather Finish"],
  ["nasty-juice-premium-saltnic-30ml", "/product2/nasty-juice-premium-saltnic-30ml.webp", "Nasty Juice Premium Salt Nic 30ML", "NASTY", "Premium E-Liquids", 2000, 2500, "30ml • Imported Salt Nic", "Cush Man / Bad Blood / Menthol"],
  ["juul-starter-kit-with-4-pods", "/product2/juul-starter-kit-with-4-pods.webp", "JUUL Starter Kit (Device + 4 Pods)", "JUUL", "Starter Kits", 2500, 3200, "Device + 4 Pods + Charger", "Classic Ultra-Slim"],
  ["uoto-50000-puffs-disposable", "/product2/uoto-50000-puffs-disposable-vape.webp", "Uoto 50000 Puffs Disposable Vape", "UOTO", "Disposable Vapes", 3300, 4200, "50,000 Puffs • Smart Display", "Long-Lasting Mesh"],
  ["vaporesso-xros-5-pod-system", "/product2/vaporesso-xros-5-pod-system-kit.webp", "Vaporesso XROS 5 Pod System Kit", "VAPORESSO", "Pod Systems", 4500, 5400, "1500mAh • COREX 3.0 Tech", "Flagship XROS Series", "Flagship"],
  ["elfbar-nic-king-30000-disposable", "/product2/elfbar-nic-king-30000-disposable-pod-device.webp", "Elfbar Nic King 30000 Disposable Pod Device", "ELFBAR", "Disposable Vapes", 2800, 3600, "30,000 Puffs • Adjustable Nic", "Smart Control Display"],
  ["uwell-caliburn-a2-pod-system", "/product2/uwell-caliburn-a2-pod-system.webp", "Uwell Caliburn A2 Pod System", "UWELL", "Pod Systems", 4000, 4800, "15W • 520mAh • Aluminum", "E-Liquid Check Window"],
  ["iget-move-b50000-disposable", "/product2/iget-move-b50000-disposable-pod-device.webp", "iGET Move B50000 Disposable Pod Device", "IGET", "Disposable Vapes", 3000, 3800, "50,000 Puffs • USB-C", "Smart Battery & Juice Display", "50K Puffs"],
  ["iget-astro-b18000-disposable", "/product2/iget-astro-b18000-disposable-pod-device.webp", "iGET Astro B18000 Disposable Pod Device", "IGET", "Disposable Vapes", 2000, 2999, "18,000 Puffs • Dual Mesh", "Sleek Astro Design"],
  ["elfbar-raya-d3-pro-30000", "/product2/elfbar-raya-d3-pro-30000-disposable-pod-device.webp", "Elfbar Raya D3 Pro 30000 Disposable Pod Device", "ELFBAR", "Disposable Vapes", 2600, 3500, "30,000 Puffs • Lite/Smooth/Turbo", "Curved LED Side Screen"],
  ["elfbar-raya-d3-25000", "/product2/elfbar-raya-d3-25000-disposable-pod-device.webp", "Elfbar Raya D3 25000 Disposable Pod Device", "ELFBAR", "Disposable Vapes", 2500, 3200, "25,000 Puffs • Triple Mode", "Digital Tube Display"],
  ["elfbar-raya-d2-20000", "/product2/elfbar-raya-d2-20000-disposable-pod-device.webp", "Elfbar Raya D2 20000 Disposable Pod Device", "ELFBAR", "Disposable Vapes", 2300, 2800, "20,000 Puffs • Dual Mode", "Smooth & Turbo"],
  ["elfbar-moonnight-40000", "/product2/elfbar-moonnight-40000-disposable-pod-device.webp", "Elfbar Moonnight 40000 Disposable Pod Device", "ELFBAR", "Disposable Vapes", 3200, 3999, "40,000 Puffs • Curved Display", "Moonnight 40K Edition"],
  ["smok-nord-pod-kit-1100mah", "/product2/smok-nord-pod-kit-1100mah.webp", "SMOK Nord Pod Kit 1100mAh", "SMOK", "Pod Systems", 3500, 4200, "1100mAh • 3ml Refillable Pod", "Classic Button Pod Kit"],
  ["elfbar-bc10000-disposable", "/product2/elfbar-bc10000-disposable-pod-device.webp", "Elfbar BC10000 Disposable Pod Device", "ELFBAR", "Disposable Vapes", 2000, 2500, "10,000 Puffs • QUAQ Mesh", "Dry-Hit Prevention"],
  ["elfbar-raya-d1-disposable", "/product2/elfbar-raya-d1-13000-puffs.webp", "Elfbar Raya D1 Disposable Pod Device", "ELFBAR", "Disposable Vapes", 2000, 2500, "13,000 Puffs • Sunit Edition", "LED Juice & Battery Screen"],
  ["elfbar-raya-d1-black-gold", "/product2/elfbar-raya-d1-black-gold.webp", "Elfbar Raya D1 Disposable Pod Device (Black Gold)", "ELFBAR", "Disposable Vapes", 2000, 2500, "13,000 Puffs • Black Gold", "Luxury Matte Gold Finish", "Black Gold"],
  ["elfworld-12000-puffs-mint-menthol", "/product2/elfworld-12000-mint.webp", "Elfworld 12000 Puffs Mint Menthol", "ELFWORLD", "Disposable Vapes", 16000, 19500, "12,000 Puffs • Rechargeable", "Crisp Mint Menthol"],
  ["arabisk-premium-disposable-40k", "/product2/arabisk-premium-disposable-vape-40k-puffs.webp", "Arabisk Premium Disposable Vape 40K Puffs", "ARABISK", "Disposable Vapes", 7000, 9500, "40,000 Puffs • Shisha Style", "Luxury Shisha Clouds", "Premium"],
  ["iget-soul-40k-disposable", "/product/4.png", "iGET Soul Disposable Pod Device", "IGET", "Disposable Vapes", 2800, 3400, "40,000 Puffs • Digital Display", "Signature IGET Soul Blends", "Popular"],
  ["elfbar-ice-king-40k-puffs", "/product/2.png", "Elfbar Ice King 40K Puffs Disposable Vape", "ELFBAR", "Disposable Vapes", 2800, 3400, "40,000 Puffs • Adjustable Ice", "Blue Razz / Miami Mint", "Ice Control"],
  ["iqos-iluma-one-azure-blue", "/product/10.png", "IQOS Iluma One – Azure Blue", "IQOS", "Starter Kits", 12500, 14500, "All-in-One • 20 Uses/Charge", "Azure Blue • Smartcore Induction", "IQOS"],
  ["iqos-iluma-one-pebble-gray", "/product/17.png", "IQOS Iluma One – Pebble Gray", "IQOS", "Starter Kits", 12500, 14500, "All-in-One • 20 Uses/Charge", "Pebble Gray • Smartcore Induction", "IQOS"],
  ["iqos-iluma-i-prime", "/product/9.png", "IQOS ILUMA i PRIME", "IQOS", "Starter Kits", 22000, 25000, "Flagship • Touch Screen & Pause", "Smartcore Induction Kit", "Flagship"],
];

export const PRODUCTS: Product[] = RAW_PRODUCTS.map(
  ([id, image, name, brand, category, price, mrp, puffsOrSpec, flavorNote, badgeText]) => ({
    id,
    image,
    name,
    brand,
    category,
    price,
    mrp,
    puffsOrSpec,
    flavorNote,
    badgeText,
    description: `Order 100% genuine ${name} in Ahmedabad with scannable QR authenticity verification, sealed factory packaging, and 30-60 minute discreet doorstep delivery.`,
    highlights: [
      `${puffsOrSpec} — ${flavorNote}`,
      `100% authentic ${brand} product with QR scratch verification`,
      "Same-day 30-60 minute express delivery across Ahmedabad",
      "Plain discreet packaging with UPI & Cash on Delivery",
    ],
  })
);

export const REVIEWS = [
  {
    name: "Rahul M.",
    initial: "R",
    area: "Satellite, Ahmedabad",
    product: "Elfbar BC5000",
    time: "Yesterday",
    quote:
      "Ordered the Elfbar BC5000 Grape Energy around 3 PM and received it near Jodhpur Cross Road, Satellite by 3:35 PM. Scanned the QR code and it verified 100% genuine!",
  },
  {
    name: "Arjun K.",
    initial: "A",
    area: "SG Highway, Prahlad Nagar",
    product: "Uwell Caliburn G3 Pro",
    time: "2 days ago",
    quote:
      "Really smooth ordering experience on WhatsApp. Plain discreet packaging was tamper-proof and delivered within 30 minutes to my Prahlad Nagar office tower.",
  },
  {
    name: "Vikram S.",
    initial: "V",
    area: "Sindhu Bhavan Road",
    product: "Lost Mary MT35000",
    time: "3 days ago",
    quote:
      "Liked the variety of devices in stock and how easy it was to order. The Lost Mary Turbo has crisp flavor and dynamic screen. Delivered in 28 minutes!",
  },
  {
    name: "Pooja P.",
    initial: "P",
    area: "Vastrapur Lake Area",
    product: "iGET 10000 Puffs",
    time: "4 days ago",
    quote:
      "Fast delivery right near Alpha One Mall, Vastrapur. Original iGET device with scratch-off verification seal. Battery lasts super long and flavor stays consistent.",
  },
  {
    name: "Aman D.",
    initial: "A",
    area: "Navrangpura, CG Road",
    product: "Nasty Bolt 50K",
    time: "5 days ago",
    quote:
      "The Nasty Bolt 50K is top notch. Ordered near CG Road in the evening and their rider arrived in 35 minutes. Paid via UPI on doorstep.",
  },
  {
    name: "Rohan B.",
    initial: "R",
    area: "Bodakdev & Thaltej",
    product: "Geekvape B60",
    time: "5 days ago",
    quote:
      "Genuine sealed Geekvape Aegis Boost 2 kit delivered safely to Bodakdev. Super responsive WhatsApp support and completely discreet packaging.",
  },
  {
    name: "Karan S.",
    initial: "K",
    area: "South Bopal, Ahmedabad",
    product: "Elfbar Moonnight 40000",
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
    product: "Vaporesso XROS 5",
    time: "1 week ago",
    quote:
      "Wasn't sure if they deliver to Maninagar, but the rider reached near Kankaria Lake in 45 minutes. Original Vaporesso XROS 5 with COREX flavor!",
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
    product: "Al Fakher Crown Bar 40K",
    time: "2 weeks ago",
    quote:
      "Super smooth shisha-style draw on the Al Fakher 40K. Delivered right near 4D Square Mall, Chandkheda within 45 minutes. Totally worth it.",
  },
  {
    name: "Yash G.",
    initial: "Y",
    area: "Bopal Cross Road",
    product: "Nasty Juice Salt Nic",
    time: "2 weeks ago",
    quote:
      "Authentic sealed 30ml Nasty Salt Nic delivered to Bopal. Quick WhatsApp confirmation and fast doorstep delivery.",
  },
];

export const FAQS = [
  {
    question: "Which is the best and most trusted vape shop in Ahmedabad?",
    answer:
      "Vape Shop Ahmedabad is trusted by thousands of adult customers across the city for 100% authentic, QR-verifiable devices from Elfbar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, Nasty, and iGET, backed by 30-60 minute doorstep delivery.",
  },
  {
    question: "How fast is delivery in Satellite, SG Highway, and Prahlad Nagar?",
    answer:
      "We dispatch immediately from our Ahmedabad Express Hubs. Most orders to SG Highway, Satellite, Prahlad Nagar, Bodakdev, Sindhu Bhavan Road, and Vastrapur arrive within 30-45 minutes, and outer zones like Bopal, Maninagar, and Chandkheda within 45-60 minutes.",
  },
  {
    question: "How can I verify that my vape or pod kit is 100% original?",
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
      "Simply browse our catalog, click any product to view details or click 'Order' on WhatsApp, share your delivery area in Ahmedabad, and our team will confirm stock and dispatch within minutes.",
  },
];

export const FOOTER_BRANDS = [
  "Elfbar Disposable Vapes (BC5000, Raya D1/D2/D3, Moonnight)",
  "Lost Mary Turbo & Nera FullView (MT35000, BM6000, 70K)",
  "Uwell Caliburn Pod Kits (G3 Pro, G4 Mini, G5 KOKO, A2)",
  "Vaporesso Pod Systems (XROS 5, XROS 3 Mini, Armour G, GTX)",
  "Geekvape Aegis B60 & Q Replacement Pods",
  "Nasty Bolt 50K & Nasty Salt Nic 30ml",
  "VOOPOO Drag H40 Pro & Argus G2 Mini",
  "iGET Move B50000, Astro B18000 & 10000 Puffs",
  "Geek Bar Burj 80K, Al Fakher 40K & Pod Salt UK",
];

export const FOOTER_CATEGORIES = [
  "High-Puff Disposable Vapes (5K to 80K)",
  "Refillable Pod Systems & Kits",
  "Starter Mod Kits (40W to 80W)",
  "Premium Nicotine Salt E-Liquids (30ml)",
  "Original Replacement Pods & Cartridges",
  "Dual Flavour & Boost Mode Devices",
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
  "Vape Shop Near Me in Ahmedabad",
  "Buy Vape Online Ahmedabad",
  "Disposable Vape Ahmedabad Price",
  "Elfbar BC5000 & Raya D3 Ahmedabad",
  "Uwell Caliburn G3 Pro Ahmedabad",
  "Lost Mary MT35000 Ahmedabad",
  "Vaporesso XROS 5 & Armour G Ahmedabad",
  "Geekvape Aegis B60 Gujarat",
  "Nasty Bolt 50K Ahmedabad",
  "Geek Bar Burj 80000 Ahmedabad",
  "Cash on Delivery Vape Ahmedabad",
  "Same Day Vape Delivery SG Highway",
  "Vape Store Satellite & Prahlad Nagar",
  "Nicotine Salts & E-Liquid Ahmedabad",
  "100% Genuine QR Verified Vapes",
];
