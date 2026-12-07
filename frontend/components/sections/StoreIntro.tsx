"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
  Truck,
} from "lucide-react";
import { AHMEDABAD_NEIGHBORHOODS } from "@/data/catalog";

export default function StoreIntro() {
  const [selectedArea, setSelectedArea] = useState<string>("SG Highway");
  const [showAllZones, setShowAllZones] = useState(false);

  const visibleAreas = showAllZones
    ? AHMEDABAD_NEIGHBORHOODS
    : AHMEDABAD_NEIGHBORHOODS.slice(0, 10);

  const activeZone = AHMEDABAD_NEIGHBORHOODS.find(
    (z) => z.name === selectedArea
  );

  return (
    <section
      id="locations"
      className="w-full bg-[#FAF6EE] border-b border-[#E5DCCB] py-6 sm:py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Row: Heading + Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9] border border-[#E5DCCB] px-3 py-0.5 text-[11px] font-medium text-[#5C5470] shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#442d84]" />
              <span>100% Genuine Vape Shop</span>
              <span>•</span>
              <span className="font-semibold text-[#442d84]">
                Ahmedabad Express Hub
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-[28px] font-black tracking-tight text-[#1E1633] leading-snug">
              Vape Shop Ahmedabad —{" "}
              <span className="text-[#442d84]">#1 Authentic Store</span> &amp;
              30-Min Fast Delivery
            </h1>

            <p className="text-xs sm:text-[13px] text-[#5C5470] max-w-2xl leading-relaxed">
              Searching for a trusted <strong>vape shop near me in Ahmedabad</strong>?
              Buy 100% genuine disposable vapes (Elfbar, Lost Mary, iGET, Geek
              Bar, Nasty Bolt), Uwell Caliburn &amp; Vaporesso pod systems, and
              imported nicotine salts with 30-60 minute discreet cash on
              delivery across SG Highway, Satellite, Prahlad Nagar &amp; 120+
              Ahmedabad areas.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#products"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#442d84] hover:bg-[#36226b] text-[#FAF6EE] font-bold px-4 py-2 text-xs shadow-sm transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Explore Bestsellers</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="#delivery-zones"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFFDF9] hover:bg-[#F3ECDE] border border-[#E5DCCB] text-[#1E1633] font-semibold px-4 py-2 text-xs transition-colors"
              >
                <Truck className="h-3.5 w-3.5 text-[#442d84]" />
                <span>Delivery Zones</span>
              </a>
            </div>
          </div>

          {/* 3 Stat Cards */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] p-3 sm:p-4 text-center shadow-xs">
              <p className="text-lg sm:text-xl font-black text-[#442d84]">
                100%
              </p>
              <p className="text-[11px] font-medium text-[#5C5470] mt-0.5">
                Authentic
              </p>
            </div>
            <div className="rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] p-3 sm:p-4 text-center shadow-xs">
              <p className="text-lg sm:text-xl font-black text-[#1E1633]">
                30-60m
              </p>
              <p className="text-[11px] font-medium text-[#5C5470] mt-0.5">
                AMD Delivery
              </p>
            </div>
            <div className="rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] p-3 sm:p-4 text-center shadow-xs">
              <p className="text-lg sm:text-xl font-black text-[#442d84]">
                10K+
              </p>
              <p className="text-[11px] font-medium text-[#5C5470] mt-0.5">
                Happy Vapers
              </p>
            </div>
          </div>
        </div>

        {/* Neighborhood Coverage Strip */}
        <div
          id="delivery-zones"
          className="pt-5 border-t border-[#E5DCCB] space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-[#442d84]">
                <MapPin className="h-3 w-3" />
                <span>Express 30-60 Minutes Coverage</span>
              </p>
              <h2 className="text-base sm:text-lg font-extrabold text-[#1E1633] mt-0.5">
                Same-Day Delivery Across Ahmedabad Neighborhoods
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/locations"
                className="rounded-lg bg-[#FFFDF9] hover:bg-[#F3ECDE] border border-[#E5DCCB] px-3 py-1.5 text-[11px] font-semibold text-[#1E1633] transition-colors"
              >
                All 120 Areas &gt;
              </Link>
              <button
                type="button"
                onClick={() => setShowAllZones((prev) => !prev)}
                className="rounded-lg bg-[#442d84] hover:bg-[#36226b] px-3.5 py-1.5 text-[11px] font-bold text-[#FAF6EE] transition-colors cursor-pointer"
              >
                {showAllZones ? "Show Less" : "Quick Preview"}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {visibleAreas.map((zone) => {
              const isSelected = selectedArea === zone.name;
              return (
                <button
                  key={zone.name}
                  type="button"
                  onClick={() => setSelectedArea(zone.name)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#442d84] text-[#FAF6EE] border-[#442d84] shadow-xs"
                      : "bg-[#FFFDF9] text-[#1E1633] border-[#E5DCCB] hover:border-[#442d84]/50"
                  }`}
                >
                  <MapPin
                    className={`h-3 w-3 ${
                      isSelected ? "text-[#E6D9FF]" : "text-[#442d84]"
                    }`}
                  />
                  <span>{zone.name}</span>
                  <span
                    className={`text-[10px] ${
                      isSelected ? "text-[#D4C8F0]" : "text-[#5C5470]"
                    }`}
                  >
                    ({zone.count})
                  </span>
                </button>
              );
            })}
          </div>

          {activeZone && (
            <div className="inline-flex flex-wrap items-center gap-2 rounded-lg bg-[#EEE9FA] border border-[#442d84]/20 px-3 py-1.5 text-[11px] text-[#442d84] font-medium">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>
                Express rider available in <strong>{activeZone.name}</strong> —
                Estimated delivery in <strong>{activeZone.eta}</strong> with
                discreet packaging.
              </span>
              <Link
                href={`/locations/${activeZone.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}`}
                className="font-bold underline hover:text-[#211442]"
              >
                Open {activeZone.name} Hub &rarr;
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
