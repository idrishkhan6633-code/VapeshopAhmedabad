import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import HeroBanner from "@/components/sections/HeroBanner";
import StoreIntro from "@/components/sections/StoreIntro";
import ProductCatalog from "@/components/sections/ProductCatalog";
import AboutSection from "@/components/sections/AboutSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import WhyAndFaq from "@/components/sections/WhyAndFaq";
import Footer from "@/components/sections/Footer";
import HomeJsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <HomeJsonLd />
      <Navbar />
      <main className="flex-1">
        <HeroBanner />
        <StoreIntro />
        <ProductCatalog />
        <AboutSection />
        <ReviewsSection />
        <WhyAndFaq />
      </main>
      <Footer />
    </div>
  );
}
