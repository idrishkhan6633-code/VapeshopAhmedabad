"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu, MessageCircle, X, Zap } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Products", href: "/#products" },
  { label: "Brands", href: "/#brands" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-[#180E33] text-[#FAF6EE] text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <Zap className="h-3.5 w-3.5 text-amber-300 shrink-0" />
          <p className="font-medium tracking-wide">
            Same Day Express Delivery in{" "}
            <span className="font-semibold text-white">Ahmedabad</span>{" "}
            <span className="text-[#D4C8F0]">(Within 30-60 Mins)</span> •{" "}
            <span className="font-semibold text-white">100% Original Authentic</span>
          </p>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-[#211442] text-[#FAF6EE] border-b border-[#442d84]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="h-11 w-11 rounded-full bg-white p-1 border-2 border-[#D4C8F0]/60 flex items-center justify-center shadow-sm group-hover:border-[#FAF6EE] transition-colors overflow-hidden">
              <Image
                src="/logo.png"
                alt="Vape Shop Ahmedabad Logo"
                width={40}
                height={40}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-white">
                {SITE_CONFIG.shortName}
              </span>
              <span className="block text-[10px] font-bold tracking-[0.2em] text-[#C8B8F2] uppercase">
                {SITE_CONFIG.city}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#E5DDF7]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C8B8F2] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#442d84] bg-[#2D1C59] px-3.5 py-1.5 text-xs font-medium text-[#E5DDF7] hover:bg-[#442d84]/60 transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 text-[#C8B8F2]" />
              <span>
                Delivering to <strong className="text-white">Ahmedabad</strong>
              </span>
            </Link>

            <a
              href={getWhatsAppUrl(
                "Hi! I want to order a vape in Ahmedabad. Please share available stock."
              )}
              data-whatsapp-link=""
              data-whatsapp-text="Hi! I want to order a vape in Ahmedabad. Please share available stock."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#442d84] hover:bg-[#5538a3] border border-[#795bd1]/50 px-4 py-2 text-xs sm:text-sm font-bold text-[#FAF6EE] shadow-sm transition-all"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#E5DDF7] hover:bg-[#442d84]/50"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#1B1038] px-4 py-4 space-y-3">
            <nav className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#E5DDF7] hover:bg-[#442d84]/40 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <a
                href={getWhatsAppUrl(
                  "Hi! I want to order a vape in Ahmedabad. Please share available stock."
                )}
                data-whatsapp-link=""
                data-whatsapp-text="Hi! I want to order a vape in Ahmedabad. Please share available stock."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#442d84] px-4 py-2.5 text-sm font-bold text-[#FAF6EE]"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
