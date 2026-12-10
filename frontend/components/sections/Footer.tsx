import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import {
  FOOTER_BRANDS,
  TRENDING_SEARCHES,
} from "@/data/catalog";
import { CATEGORY_PAGES } from "@/data/categories";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

const HUB_LINKS = [
  { label: "Vape Delivery SG Highway (25-35 Mins)", href: "/locations/sg-highway" },
  { label: "Vape Shop Satellite & Prahlad Nagar", href: "/locations/satellite" },
  { label: "Vape Delivery Sindhu Bhavan Road", href: "/locations/sindhu-bhavan-road" },
  { label: "Vape Store Bodakdev & Vastrapur", href: "/locations/bodakdev" },
  { label: "Vape Shop Navrangpura & CG Road", href: "/locations/navrangpura" },
  { label: "Same-Day Delivery Bopal & South Bopal", href: "/locations/bopal" },
  { label: "Vape Delivery Thaltej & Science City", href: "/locations/thaltej" },
  { label: "Vape Delivery Maninagar & Chandkheda", href: "/locations/maninagar" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="w-full bg-[#1C1038] text-[#E5DDF7] pt-14 pb-8 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-white p-1 border-2 border-[#D4C8F0]/60 flex items-center justify-center overflow-hidden shrink-0">
                <Image
                  src="/logo.png"
                  alt="Vape Shop Ahmedabad Logo"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block text-lg font-extrabold text-white">
                  {SITE_CONFIG.shortName}
                </span>
                <span className="block text-[10px] font-bold tracking-[0.2em] text-[#C8B8F2] uppercase">
                  {SITE_CONFIG.city}
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#C8B8F2]">
              Vape Shop Ahmedabad is Gujarat&apos;s #1 most trusted online
              destination for 100% verified, original imported disposable vapes,
              refillable pod kits, coils, and premium nicotine salts. Serving
              every Ahmedabad neighborhood with rapid same-day 30 to 60 minutes
              express delivery, unbranded discreet tamper-evident packaging, and
              manufacturer scannable anti-counterfeit QR verification.
            </p>

            {/* 2x2 Trust Badges */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#27174D] border border-[#442d84]/60 px-3 py-2 flex items-center gap-2 text-xs font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-300 shrink-0" />
                <span>100% Authentic</span>
              </div>
              <div className="rounded-xl bg-[#27174D] border border-[#442d84]/60 px-3 py-2 flex items-center gap-2 text-xs font-semibold text-white">
                <Truck className="h-4 w-4 text-[#C8B8F2] shrink-0" />
                <span>30-60m AMD Express</span>
              </div>
              <div className="rounded-xl bg-[#27174D] border border-[#442d84]/60 px-3 py-2 flex items-center gap-2 text-xs font-semibold text-white">
                <QrCode className="h-4 w-4 text-[#C8B8F2] shrink-0" />
                <span>QR Code Verified</span>
              </div>
              <div className="rounded-xl bg-[#27174D] border border-[#442d84]/60 px-3 py-2 flex items-center gap-2 text-xs font-semibold text-white">
                <Zap className="h-4 w-4 text-amber-300 shrink-0" />
                <span>Same-Day Dispatch</span>
              </div>
            </div>
          </div>

          {/* Top Brands */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-extrabold tracking-wider uppercase text-white flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8B8F2]" />
              <span>Top Brands Ahmedabad</span>
            </h3>
            <ul className="space-y-2 text-xs text-[#C8B8F2]">
              {FOOTER_BRANDS.map((item) => (
                <li key={item}>
                  <a
                    href="#products"
                    className="hover:text-white transition-colors"
                  >
                    &rsaquo; {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-extrabold tracking-wider uppercase text-white flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8B8F2]" />
              <span>Categories</span>
            </h3>
            <ul className="space-y-2 text-xs text-[#C8B8F2]">
              {CATEGORY_PAGES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    &rsaquo; {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ahmedabad Express Hubs */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-extrabold tracking-wider uppercase text-white flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8B8F2]" />
              <span>Ahmedabad Express Hubs</span>
            </h3>
            <ul className="space-y-2 text-xs text-[#C8B8F2]">
              {HUB_LINKS.map((hub) => (
                <li key={hub.href}>
                  <Link
                    href={hub.href}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <MapPin className="h-3 w-3 text-[#A78BFA] shrink-0" />
                    <span>{hub.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trending Searches */}
        <div className="pt-8 border-t border-white/10 space-y-3">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#C8B8F2]">
            Trending Ahmedabad Vape Searches • 100% Authentic Stock
          </p>
          <div className="flex flex-wrap gap-2">
            {TRENDING_SEARCHES.map((term) => (
              <a
                key={term}
                href="#products"
                className="rounded-md bg-[#27174D] hover:bg-[#442d84] border border-[#442d84]/60 px-2.5 py-1 text-[11px] text-[#E5DDF7] transition-colors"
              >
                {term}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#A99AC9]">
          <p>
            &copy; 2026 {SITE_CONFIG.name}. All rights
            reserved. Strictly for adults (18+/21+ as applicable).
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/age-policy" className="hover:text-white transition-colors">
              18+ Age Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={getWhatsAppUrl(
          "Hi! I want to order a vape in Ahmedabad. Please help me with available options."
        )}
        data-whatsapp-link=""
        data-whatsapp-text="Hi! I want to order a vape in Ahmedabad. Please help me with available options."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#442d84] hover:bg-[#5538a3] border-2 border-[#FAF6EE]/80 text-[#FAF6EE] font-bold px-4 py-3 text-xs sm:text-sm shadow-xl transition-transform hover:scale-105"
      >
        <MessageCircle className="h-4 w-4 text-emerald-300" />
        <span>Order on WhatsApp</span>
      </a>
    </footer>
  );
}
