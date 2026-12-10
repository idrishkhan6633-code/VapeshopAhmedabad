import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: `Age Verification & 18+ Compliance Policy | ${SITE_CONFIG.name}`,
  description:
    "Strict 18+ / 21+ adult-only age verification, doorstep ID check policy, and responsible retail disclaimer for Vape Shop Ahmedabad.",
  alternates: {
    canonical: "/age-policy",
  },
};

export default function AgePolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EEE9FA] border border-[#442d84]/20 px-3.5 py-1 text-xs font-bold text-[#442d84]">
            <ShieldAlert className="h-4 w-4" />
            <span>Adult-Only Compliance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#1E1633]">
            Age Restriction &amp; 18+ / 21+ Compliance Policy
          </h1>

          <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-6 sm:p-8 space-y-4 text-sm text-[#5C5470] leading-relaxed">
            <p>
              <strong className="text-[#1E1633]">{SITE_CONFIG.name}</strong>{" "}
              strictly sells to adults of legal smoking/vaping age (18+ / 21+ as
              applicable). We do not sell, promote, or deliver vaping devices or
              nicotine e-liquids to minors under any circumstances.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#1E1633]">
                  ID Verification at Delivery:
                </strong>{" "}
                Our Ahmedabad express riders reserve the right to request a valid
                government-issued photo ID upon doorstep delivery if age is in
                doubt. Orders without valid age confirmation will be cancelled.
              </li>
              <li>
                <strong className="text-[#1E1633]">
                  No Medical or Health Claims:
                </strong>{" "}
                Vaping products are not smoking-cessation devices or medical
                products. Nicotine is an addictive chemical.
              </li>
              <li>
                <strong className="text-[#1E1633]">Safe Storage:</strong> Keep
                all devices, pods, and nicotine salts locked away and out of
                reach of children and pets.
              </li>
            </ul>
            <p className="pt-2">
              Need help? Visit our{" "}
              <Link
                href="/contact"
                className="text-[#442d84] font-bold underline"
              >
                Contact Page
              </Link>{" "}
              or{" "}
              <Link
                href="/about"
                className="text-[#442d84] font-bold underline"
              >
                About Us
              </Link>
              .
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
