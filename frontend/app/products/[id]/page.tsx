import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Package,
  QrCode,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { AHMEDABAD_NEIGHBORHOODS, PRODUCTS } from "@/data/catalog";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return {
      title: `Product Not Found | ${SITE_CONFIG.name}`,
    };
  }

  return {
    title: `${product.name} Price in Ahmedabad (₹${product.price.toLocaleString("en-IN")})`,
    description: `Buy 100% original ${product.name} in Ahmedabad at ₹${product.price.toLocaleString("en-IN")}. ${product.puffsOrSpec}. QR-verified with 30-60 min discreet cash on delivery.`,
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: `${product.name} | ${SITE_CONFIG.name}`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const savings =
    product.mrp && product.mrp > product.price
      ? product.mrp - product.price
      : null;

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.brand === product.brand)
  ).slice(0, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: `${SITE_CONFIG.siteUrl}${product.image}`,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${SITE_CONFIG.siteUrl}/products/${product.id}`,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Breadcrumb + Back Link */}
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
                href="/#products"
                className="hover:text-[#442d84] font-medium"
              >
                Products
              </Link>
              <span>/</span>
              <span className="text-[#442d84] font-semibold truncate max-w-[220px] sm:max-w-none">
                {product.name}
              </span>
            </nav>

            <Link
              href="/#products"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFDF9] hover:bg-[#F3ECDE] border border-[#E5DCCB] px-3.5 py-1.5 text-xs font-semibold text-[#1E1633] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#442d84]" />
              <span>Back to Catalog</span>
            </Link>
          </div>

          {/* Main Product Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Image Showcase */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-square w-full rounded-3xl bg-[#FFFDF9] border border-[#E5DCCB] shadow-sm overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-8"
                />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  {savings ? (
                    <span className="inline-flex items-center rounded-full bg-[#442d84] px-3 py-1 text-xs font-bold text-[#FAF6EE] shadow-xs">
                      Save ₹{savings.toLocaleString("en-IN")}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#442d84] px-3 py-1 text-xs font-bold text-[#FAF6EE]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>100% Authentic</span>
                    </span>
                  )}

                  {product.badgeText && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEE9FA] border border-[#442d84]/20 px-3 py-1 text-xs font-bold text-[#442d84]">
                      <Sparkles className="h-3 w-3" />
                      <span>{product.badgeText}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Trust Badges under image */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] p-3 text-center space-y-1">
                  <QrCode className="h-4 w-4 text-[#442d84] mx-auto" />
                  <p className="text-[11px] font-bold text-[#1E1633]">
                    QR Verified
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] p-3 text-center space-y-1">
                  <Clock className="h-4 w-4 text-[#442d84] mx-auto" />
                  <p className="text-[11px] font-bold text-[#1E1633]">
                    30-60m Delivery
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] p-3 text-center space-y-1">
                  <Package className="h-4 w-4 text-[#442d84] mx-auto" />
                  <p className="text-[11px] font-bold text-[#1E1633]">
                    Discreet Pack
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Product Info & CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#442d84] px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#FAF6EE]">
                    {product.brand}
                  </span>
                  <span className="rounded-md bg-[#F3ECDE] border border-[#E5DCCB] px-2.5 py-1 text-[11px] font-semibold text-[#442d84]">
                    {product.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    In Stock • Ahmedabad
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E1633] leading-tight">
                  {product.name}
                </h1>

                <p className="text-sm font-medium text-[#5C5470]">
                  {product.puffsOrSpec} •{" "}
                  <span className="text-[#442d84] font-semibold">
                    {product.flavorNote}
                  </span>
                </p>
              </div>

              {/* Price Box */}
              <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-[#442d84]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  {product.mrp && (
                    <span className="text-base text-[#8E85A3] line-through">
                      ₹{product.mrp.toLocaleString("en-IN")}
                    </span>
                  )}
                  {savings && (
                    <span className="rounded-full bg-[#EEE9FA] px-2.5 py-0.5 text-xs font-bold text-[#442d84]">
                      You save ₹{savings.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#5C5470]">
                  Inclusive of express packaging • Pay via UPI or Cash on
                  Delivery in Ahmedabad
                </p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#442d84]">
                  Product Overview
                </h2>
                <p className="text-sm text-[#5C5470] leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Key Highlights */}
              <div className="space-y-2.5">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#442d84]">
                  Key Highlights
                </h2>
                <ul className="space-y-2">
                  {product.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#1E1633]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#442d84] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary WhatsApp Order CTA */}
              <div className="pt-2 space-y-3">
                <a
                  href={getWhatsAppUrl(
                    `Hi! I want to order *${product.name}* (₹${product.price.toLocaleString("en-IN")}) in Ahmedabad. Please confirm availability.`
                  )}
                  data-whatsapp-link=""
                  data-whatsapp-text={`Hi! I want to order *${product.name}* (₹${product.price.toLocaleString("en-IN")}) in Ahmedabad. Please confirm availability.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#442d84] hover:bg-[#36226b] text-[#FAF6EE] font-bold py-4 px-6 text-base shadow-md transition-all"
                >
                  <MessageCircle className="h-5 w-5 text-emerald-300" />
                  <span>
                    Order on WhatsApp — ₹{product.price.toLocaleString("en-IN")}
                  </span>
                </a>
                <p className="text-center text-xs text-[#5C5470]">
                  Instant WhatsApp confirmation • Express delivery across{" "}
                  {AHMEDABAD_NEIGHBORHOODS.slice(0, 5)
                    .map((n) => n.name)
                    .join(", ")}{" "}
                  &amp; more.
                </p>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="pt-10 border-t border-[#E5DCCB] space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#442d84]">
                    More Authentic Options
                  </p>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1E1633]">
                    You May Also Like
                  </h2>
                </div>
                <Link
                  href="/#products"
                  className="text-xs font-bold text-[#442d84] hover:underline"
                >
                  View All 20 Products &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedProducts.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.id}`}
                    className="group rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] hover:border-[#442d84]/60 p-3.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="relative h-44 rounded-xl bg-[#FAF6EE] border border-[#E5DCCB]/70 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold tracking-wider text-[#442d84]">
                        {item.brand}
                      </span>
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
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
