import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { AHMEDABAD_LOCATIONS } from "@/data/locations";
import { PRODUCTS } from "@/data/catalog";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return AHMEDABAD_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const loc = AHMEDABAD_LOCATIONS.find((l) => l.slug === slug);

  if (!loc) {
    return {
      title: `Location Not Found | ${SITE_CONFIG.name}`,
    };
  }

  return {
    title: `Vape Shop in ${loc.name}, Ahmedabad (${loc.pinCode}) — ${loc.eta} Delivery`,
    description: `Buy 100% genuine Elfbar, iGET, Uwell Caliburn, Vaporesso & SMOK vapes in ${loc.name}, Ahmedabad (PIN ${loc.pinCode}) with ${loc.eta} discreet cash on delivery.`,
    alternates: {
      canonical: `/locations/${loc.slug}`,
    },
  };
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const loc = AHMEDABAD_LOCATIONS.find((l) => l.slug === slug);

  if (!loc) {
    notFound();
  }

  const featuredProducts = PRODUCTS.slice(0, 4);
  const nearbyLocations = AHMEDABAD_LOCATIONS.filter(
    (l) => l.slug !== loc.slug && l.zone === loc.zone
  ).slice(0, 6);

  const locationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        name: `${SITE_CONFIG.name} — ${loc.name}`,
        url: `${SITE_CONFIG.siteUrl}/locations/${loc.slug}`,
        image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogBannerPath}`,
        logo: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logoPath}`,
        description: `Authentic disposable vapes, pod systems, and e-liquids delivered in ${loc.name}, Ahmedabad (PIN ${loc.pinCode}) within ${loc.eta}.`,
        areaServed: {
          "@type": "Place",
          name: `${loc.name}, Ahmedabad, Gujarat ${loc.pinCode}`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: loc.serviceRange,
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          postalCode: loc.pinCode,
          addressCountry: "IN",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_CONFIG.siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Locations",
            item: `${SITE_CONFIG.siteUrl}/locations`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: loc.name,
            item: `${SITE_CONFIG.siteUrl}/locations/${loc.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(locationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[#5C5470]"
            >
              <Link href="/" className="hover:text-[#442d84] font-medium">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/locations"
                className="hover:text-[#442d84] font-medium"
              >
                Locations
              </Link>
              <span>/</span>
              <span className="text-[#442d84] font-semibold">{loc.name}</span>
            </nav>

            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFDF9] hover:bg-[#F3ECDE] border border-[#E5DCCB] px-3.5 py-1.5 text-xs font-semibold text-[#1E1633]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#442d84]" />
              <span>All {AHMEDABAD_LOCATIONS.length} Locations</span>
            </Link>
          </div>

          {/* Location Hero Card */}
          <section className="rounded-3xl bg-[#FFFDF9] border border-[#E5DCCB] p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FA] border border-[#442d84]/20 px-3 py-1 text-xs font-bold text-[#442d84]">
                  <Zap className="h-3.5 w-3.5" />
                  <span>{loc.zone} Express Hub</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F3ECDE] border border-[#E5DCCB] px-3 py-1 text-xs font-bold text-[#1E1633]">
                  <MapPin className="h-3.5 w-3.5 text-[#442d84]" />
                  <span>PIN Code: {loc.pinCode}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{loc.eta} Delivery</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-[#1E1633] leading-tight">
                Vape Shop in{" "}
                <span className="text-[#442d84]">{loc.name}, Ahmedabad</span> —
                Express {loc.eta} Delivery
              </h1>

              <p className="text-sm sm:text-base text-[#5C5470] leading-relaxed">
                Looking for a trusted vape store near {loc.name}, Ahmedabad (PIN{" "}
                {loc.pinCode})? Order 100% authentic QR-verified IGET, ELFBAR,
                IQOS ILUMA, SMOK, and VGOD products with rapid {loc.eta}{" "}
                doorstep delivery in plain, tamper-proof packaging.
              </p>

              {/* Hotspots */}
              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#442d84]">
                  Key Hotspots Covered in {loc.name}:
                </p>
                <div className="flex flex-wrap gap-2">
                  {loc.hotspots.map((spot) => (
                    <span
                      key={spot}
                      className="rounded-lg bg-[#FAF6EE] border border-[#E5DCCB] px-3 py-1 text-xs font-semibold text-[#1E1633]"
                    >
                      {spot}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#5C5470]">
                  <strong>Service Range:</strong> {loc.serviceRange}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(
                    `Hi! I want to order a vape for delivery in ${loc.name}, Ahmedabad (PIN ${loc.pinCode}).`
                  )}
                  data-whatsapp-link=""
                  data-whatsapp-text={`Hi! I want to order a vape for delivery in ${loc.name}, Ahmedabad (PIN ${loc.pinCode}).`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#442d84] hover:bg-[#36226b] text-[#FAF6EE] font-bold px-5 py-3 text-sm shadow-sm transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" />
                  <span>Order in {loc.name} on WhatsApp</span>
                </a>
                <Link
                  href="/#products"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FAF6EE] hover:bg-[#F3ECDE] border border-[#E5DCCB] text-[#1E1633] font-semibold px-5 py-3 text-sm transition-colors"
                >
                  <span>Browse All 30 Products</span>
                </Link>
              </div>
            </div>

            {/* Right Trust Summary */}
            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-2xl bg-[#FAF6EE] border border-[#E5DCCB] p-4 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-[#442d84] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-extrabold text-[#1E1633]">
                    100% QR Verified Genuine
                  </p>
                  <p className="text-[11px] text-[#5C5470]">
                    Scratch-code authenticity check on every sealed unit.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#FAF6EE] border border-[#E5DCCB] p-4 flex items-start gap-3">
                <Package className="h-5 w-5 text-[#442d84] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-extrabold text-[#1E1633]">
                    Plain Discreet Packaging
                  </p>
                  <p className="text-[11px] text-[#5C5470]">
                    Unbranded tamper-evident parcel for complete privacy.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#FAF6EE] border border-[#E5DCCB] p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#442d84] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-extrabold text-[#1E1633]">
                    UPI &amp; Cash on Delivery
                  </p>
                  <p className="text-[11px] text-[#5C5470]">
                    Pay at your doorstep in {loc.name} after delivery.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Products Ready for Dispatch */}
          <section className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#442d84]">
                  Ready For Immediate Dispatch to {loc.name}
                </p>
                <h2 className="text-xl sm:text-2xl font-black text-[#1E1633]">
                  Popular Devices Available Near {loc.name}
                </h2>
              </div>
              <Link
                href="/#products"
                className="text-xs font-bold text-[#442d84] hover:underline"
              >
                View Full Catalog &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="group rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] hover:border-[#442d84]/60 p-3.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
                >
                  <div className="relative aspect-square rounded-xl bg-[#F3ECDE] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#442d84]">
                      {item.brand} &bull; {item.category}
                    </p>
                    <h3 className="text-sm font-bold text-[#1E1633] group-hover:text-[#442d84] line-clamp-2">
                      {item.name}
                    </h3>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-base font-black text-[#1E1633]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#442d84]">
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Nearby Locations */}
          {nearbyLocations.length > 0 && (
            <section className="pt-8 border-t border-[#E5DCCB] space-y-4">
              <h2 className="text-lg font-extrabold text-[#1E1633]">
                Nearby {loc.zone} Delivery Hubs
              </h2>
              <div className="flex flex-wrap gap-2">
                {nearbyLocations.map((near) => (
                  <Link
                    key={near.slug}
                    href={`/locations/${near.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFDF9] hover:bg-[#442d84] hover:text-[#FAF6EE] border border-[#E5DCCB] px-3 py-2 text-xs font-semibold text-[#1E1633] transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      {near.name} ({near.pinCode})
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
