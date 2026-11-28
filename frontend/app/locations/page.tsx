import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import LocationsDirectory from "@/components/sections/LocationsDirectory";
import Footer from "@/components/sections/Footer";
import { SITE_CONFIG } from "@/config/site";
import { AHMEDABAD_LOCATIONS } from "@/data/locations";

export const metadata: Metadata = {
  title: `Store Locations & 120 Express Hubs | ${SITE_CONFIG.name}`,
  description: `Explore all ${AHMEDABAD_LOCATIONS.length} Ahmedabad neighborhoods and PIN codes covered by ${SITE_CONFIG.name} for 15-60 minute discreet doorstep vape delivery.`,
};

export default function LocationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <Navbar />
      <main className="flex-1">
        <LocationsDirectory />
      </main>
      <Footer />
    </div>
  );
}
