import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: `Contact ${SITE_CONFIG.name} — WhatsApp Order & Delivery Support`,
  description:
    "Order 100% genuine vapes on WhatsApp in Ahmedabad. Instant replies, live stock list, and 30-60 minute discreet cash-on-delivery dispatch.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#1E1633]">
              Contact{" "}
              <span className="text-[#442d84]">{SITE_CONFIG.name}</span>
            </h1>
            <p className="text-sm text-[#5C5470]">
              Fastest way to reach us is WhatsApp — instant replies during
              business hours.
            </p>
          </div>

          {/* 2-Column Contact Cards (WhatsApp Only, No Call System) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Direct Messaging Card */}
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#8E85A3]">
                  Direct Messaging
                </p>
                <h2 className="text-xl font-extrabold text-[#1E1633]">
                  Order on WhatsApp
                </h2>
                <p className="text-base font-extrabold text-[#442d84]">
                  <span data-phone="">+91 62653 21741</span>
                </p>
                <p className="text-xs text-[#5C5470]">
                  WhatsApp chat only — instant stock confirmation, flavor list,
                  and 30-60 min rider dispatch.
                </p>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hi! I want to order from Vape Shop Ahmedabad. Please share available stock."
                )}
                data-whatsapp-link=""
                data-whatsapp-text="Hi! I want to order from Vape Shop Ahmedabad. Please share available stock."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#442d84] hover:bg-[#36226b] text-[#FAF6EE] font-bold py-3.5 px-5 text-sm shadow-sm transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Express Hub / Service Hours Card */}
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#8E85A3]">
                  Ahmedabad Express Hub
                </p>
                <h2 className="text-xl font-extrabold text-[#1E1633]">
                  Dispatch &amp; Service Hours
                </h2>

                <div className="space-y-2.5 text-sm text-[#5C5470]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-[#442d84] shrink-0 mt-0.5" />
                    <span>
                      SG Highway &amp; Satellite Express Corridor, Ahmedabad,
                      Gujarat 380015, India
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#442d84] shrink-0" />
                    <span>Hours: Mon–Sun, 10:00 AM – 11:30 PM</span>
                  </p>
                </div>
              </div>

              <div>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#442d84] hover:underline"
                >
                  <span>View All 120 Ahmedabad Delivery Zones &rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#1E1633]">
              Service areas
            </h2>
            <p className="text-sm text-[#5C5470] leading-relaxed">
              We deliver across Ahmedabad — SG Highway, Satellite, Prahlad
              Nagar, Bodakdev, Vastrapur, Sindhu Bhavan Road, Navrangpura, CG
              Road, Bopal, South Bopal, Thaltej, Science City, Maninagar,
              Chandkheda, Nikol, Vastral, and all Ahmedabad pin codes with 30 to
              60 minutes express same-day courier dispatch.
            </p>
          </div>

          {/* 3 Bottom Trust Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 flex items-start gap-3.5 shadow-xs">
              <ShieldCheck className="h-5 w-5 text-[#442d84] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-extrabold text-[#1E1633]">
                  100% Genuine QR Codes
                </p>
                <p className="text-xs text-[#5C5470] mt-0.5">
                  Zero counterfeit guarantee
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 flex items-start gap-3.5 shadow-xs">
              <Truck className="h-5 w-5 text-[#442d84] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-extrabold text-[#1E1633]">
                  30-60 Mins AMD Delivery
                </p>
                <p className="text-xs text-[#5C5470] mt-0.5">
                  Same-day express dispatch
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 flex items-start gap-3.5 shadow-xs">
              <Package className="h-5 w-5 text-[#442d84] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-extrabold text-[#1E1633]">
                  Discreet Packaging
                </p>
                <p className="text-xs text-[#5C5470] mt-0.5">
                  Completely unbranded boxes
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
