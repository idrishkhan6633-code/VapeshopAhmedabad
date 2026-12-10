"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, MessageCircle, Search, Zap } from "lucide-react";
import { AHMEDABAD_LOCATIONS, AhmedabadLocation } from "@/data/locations";
import { getWhatsAppUrl } from "@/config/site";

const ZONES: Array<"All" | AhmedabadLocation["zone"]> = [
  "All",
  "West Ahmedabad",
  "SG Highway & Outer",
  "Central Ahmedabad",
  "North Ahmedabad",
  "South Ahmedabad",
  "East Ahmedabad",
];

export default function LocationsDirectory() {
  const [search, setSearch] = useState("");
  const [selectedZone, setSelectedZone] = useState<
    "All" | AhmedabadLocation["zone"]
  >("All");

  const filteredLocations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return AHMEDABAD_LOCATIONS.filter((loc) => {
      const matchesZone = selectedZone === "All" || loc.zone === selectedZone;
      const matchesSearch =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.pinCode.includes(q) ||
        loc.serviceRange.toLowerCase().includes(q) ||
        loc.hotspots.some((h) => h.toLowerCase().includes(q));
      return matchesZone && matchesSearch;
    });
  }, [search, selectedZone]);

  return (
    <section className="w-full bg-[#FAF6EE] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF9] border border-[#E5DCCB] px-3.5 py-1 text-xs font-medium text-[#5C5470] shadow-xs">
            <Zap className="h-3.5 w-3.5 text-[#442d84]" />
            <span>Local Express Hub Network</span>
            <span>•</span>
            <span className="font-bold text-[#442d84]">
              {AHMEDABAD_LOCATIONS.length} Active Ahmedabad Corridors &amp; Areas
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#1E1633] leading-[1.15]">
            Vape Shop Ahmedabad —{" "}
            <span className="text-[#442d84]">
              Store Locations &amp; Express Hubs
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#5C5470] max-w-3xl leading-relaxed">
            We operate {AHMEDABAD_LOCATIONS.length} dedicated local logistics
            corridors across Ahmedabad to guarantee 15 to 60 minutes doorstep
            courier delivery. Select your neighborhood below to view specific
            pincode coverage, estimated dispatch times, and available inventory.
          </p>
        </div>

        {/* Search & Zone Filters */}
        <div className="space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative w-full md:w-96">
              <Search className="h-4 w-4 text-[#5C5470] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search area, PIN code (380015), or landmark..."
                aria-label="Search Ahmedabad locations"
                className="w-full rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] focus:border-[#442d84] focus:outline-none focus:ring-2 focus:ring-[#442d84]/15 pl-10 pr-4 py-2.5 text-sm text-[#1E1633] placeholder:text-[#8E85A3]"
              />
            </div>

            <p className="text-xs font-semibold text-[#5C5470]">
              Showing{" "}
              <span className="text-[#442d84] font-bold">
                {filteredLocations.length}
              </span>{" "}
              of {AHMEDABAD_LOCATIONS.length} Ahmedabad areas
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ZONES.map((zone) => {
              const active = selectedZone === zone;
              return (
                <button
                  key={zone}
                  type="button"
                  onClick={() => setSelectedZone(zone)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#442d84] text-[#FAF6EE] border-[#442d84]"
                      : "bg-[#FFFDF9] text-[#1E1633] border-[#E5DCCB] hover:border-[#442d84]/40"
                  }`}
                >
                  {zone}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Locations Grid */}
        {filteredLocations.length === 0 ? (
          <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-10 text-center space-y-2">
            <p className="text-base font-bold text-[#1E1633]">
              No matching Ahmedabad area found
            </p>
            <p className="text-sm text-[#5C5470]">
              Try searching by PIN code or message us on WhatsApp — we deliver
              across all Ahmedabad pin codes.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredLocations.map((loc) => (
              <article
                key={loc.slug}
                className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] hover:border-[#442d84]/50 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {/* Top Title + ETA Pill */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-extrabold text-[#1E1633] leading-snug">
                        {loc.name}, Ahmedabad
                      </h2>
                      <p className="inline-flex items-center gap-1 text-xs font-bold text-[#442d84] mt-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>PIN Code: {loc.pinCode}</span>
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEE9FA] border border-[#442d84]/15 px-2.5 py-1 text-[11px] font-bold text-[#442d84] shrink-0">
                      <Clock className="h-3 w-3" />
                      <span>{loc.eta}</span>
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#5C5470] leading-relaxed">
                    Looking for an authentic vape shop near {loc.name}{" "}
                    Ahmedabad? Order 100% genuine disposable vapes, IQOS ILUMA
                    kits, refillable pod kits, and premium nic salts with rapid{" "}
                    {loc.eta} doorstep delivery to PIN {loc.pinCode}.
                  </p>

                  {/* Key Hotspots */}
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold tracking-wider uppercase text-[#8E85A3]">
                      Key Hotspots Covered:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {loc.hotspots.map((spot) => (
                        <span
                          key={spot}
                          className="rounded-md bg-[#FAF6EE] border border-[#E5DCCB] px-2 py-0.5 text-[11px] font-medium text-[#1E1633]"
                        >
                          {spot}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Service Range */}
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold tracking-wider uppercase text-[#8E85A3]">
                      Service Range:
                    </p>
                    <p className="text-[11px] text-[#5C5470]">
                      {loc.serviceRange}
                    </p>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-[#E5DCCB] flex items-center justify-between gap-3">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1E1633] hover:text-[#442d84] transition-colors"
                  >
                    <span>View Area Page</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <a
                    href={getWhatsAppUrl(
                      `Hi! I want to order a vape in ${loc.name}, Ahmedabad (PIN ${loc.pinCode}). Please share available stock.`
                    )}
                    data-whatsapp-link=""
                    data-whatsapp-text={`Hi! I want to order a vape in ${loc.name}, Ahmedabad (PIN ${loc.pinCode}). Please share available stock.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#442d84] hover:bg-[#36226b] px-3.5 py-2 text-xs font-bold text-[#FAF6EE] shadow-xs transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Order Now</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
