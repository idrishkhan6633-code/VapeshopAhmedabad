import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, MessageCircle, Package, QrCode, ShieldCheck } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "About Vape Shop Ahmedabad | Authentic QR-Verified Store",
  description:
    "Learn about Vape Shop Ahmedabad — our QR authenticity verification process, discreet tamper-evident packaging, and 30-60 minute express local delivery.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <header className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#442d84]">
              About Us • Ahmedabad Express Hub
            </p>
            <h1 className="text-3xl sm:text-4xl font-black text-[#1E1633] leading-tight">
              About <span className="text-[#442d84]">{SITE_CONFIG.name}</span>{" "}
              — Authentic Products &amp; Fast Local Dispatch
            </h1>
            <p className="text-sm sm:text-base text-[#5C5470] leading-relaxed">
              Vape Shop Ahmedabad was built to give adult vapers across
              Ahmedabad a reliable, counterfeit-free alternative to unverified
              street stalls and slow outstation couriers. Every device we stock
              — from Elfbar, Lost Mary, and iGET disposables to Uwell Caliburn,
              Vaporesso, and Geekvape pod systems — carries a factory-sealed
              hologram and scannable manufacturer QR code.
            </p>
            <p className="text-sm sm:text-base text-[#5C5470] leading-relaxed">
              Operating across SG Highway, Satellite, Prahlad Nagar, Bodakdev,
              Vastrapur, Bopal, and Maninagar, our dispatch team inspects every
              box before sealing it in plain, unbranded, tamper-evident
              packaging for 30–60 minute doorstep delivery with UPI and Cash on
              Delivery support.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 space-y-2">
              <QrCode className="h-5 w-5 text-[#442d84]" />
              <h2 className="text-base font-extrabold text-[#1E1633]">
                100% QR Scratch Verification
              </h2>
              <p className="text-xs text-[#5C5470] leading-relaxed">
                Every unit ships factory-sealed so you can scan the security
                sticker directly on the manufacturer&apos;s official website.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 space-y-2">
              <Clock className="h-5 w-5 text-[#442d84]" />
              <h2 className="text-base font-extrabold text-[#1E1633]">
                30–60 Min Ahmedabad Dispatch
              </h2>
              <p className="text-xs text-[#5C5470] leading-relaxed">
                Dedicated local riders cover West, Central, North, East, and
                South Ahmedabad daily from 10:00 AM to 11:30 PM.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 space-y-2">
              <Package className="h-5 w-5 text-[#442d84]" />
              <h2 className="text-base font-extrabold text-[#1E1633]">
                Discreet Unbranded Packaging
              </h2>
              <p className="text-xs text-[#5C5470] leading-relaxed">
                Plain outer boxes with tamper-evident seals and zero product
                labels visible on the outside.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 space-y-2">
              <ShieldCheck className="h-5 w-5 text-[#442d84]" />
              <h2 className="text-base font-extrabold text-[#1E1633]">
                Strict 18+ / 21+ Adult Compliance
              </h2>
              <p className="text-xs text-[#5C5470] leading-relaxed">
                We strictly serve adults of legal age. Read our full{" "}
                <Link
                  href="/age-policy"
                  className="text-[#442d84] font-bold underline"
                >
                  Age Policy
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#211442] text-[#FAF6EE] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-extrabold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>Questions or Live Stock Check?</span>
              </p>
              <p className="text-xs text-[#D4C8F0]">
                Message our Ahmedabad support team on WhatsApp (
                <span data-phone="">+91 62653 21741</span>).
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                "Hi! I'd like to know more about Vape Shop Ahmedabad."
              )}
              data-whatsapp-link=""
              data-whatsapp-text="Hi! I'd like to know more about Vape Shop Ahmedabad."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#442d84] hover:bg-[#5538a3] border border-[#8b6ee0]/50 px-5 py-3 text-xs font-bold text-[#FAF6EE]"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
