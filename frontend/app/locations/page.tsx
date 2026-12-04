import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import LocationsDirectory from "@/components/sections/LocationsDirectory";
import Footer from "@/components/sections/Footer";
import { SITE_CONFIG } from "@/config/site";
import { AHMEDABAD_LOCATIONS } from "@/data/locations";

export const metadata: Metadata = {
  title: `Vape Shop Near Me in Ahmedabad — 120+ Express Delivery Locations`,
  description: `Find a verified vape shop near you in Ahmedabad. ${SITE_CONFIG.name} covers ${AHMEDABAD_LOCATIONS.length} Ahmedabad areas & PIN codes with 15-60 min discreet cash-on-delivery dispatch.`,
  alternates: {
    canonical: "/locations",
  },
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
