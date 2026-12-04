import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import BlogDirectory from "@/components/sections/BlogDirectory";
import Footer from "@/components/sections/Footer";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Vape Blog Ahmedabad — Buying Guides, Reviews & Delivery Tips",
  description:
    "20 expert vape buying guides, Elfbar & iGET device reviews, QR authenticity checks, and Ahmedabad same-day vape delivery advice.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <Navbar />
      <main className="flex-1">
        <BlogDirectory />
      </main>
      <Footer />
    </div>
  );
}
