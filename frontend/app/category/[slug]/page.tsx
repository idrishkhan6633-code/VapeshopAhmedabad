import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { CATEGORY_PAGES, getCategoryProducts } from "@/data/categories";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CATEGORY_PAGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { category } = getCategoryProducts(slug);

  if (!category) {
    return { title: `Category Not Found | ${SITE_CONFIG.name}` };
  }

  return {
    title: category.titleTag,
    description: category.metaDescription,
    alternates: {
      canonical: `/category/${category.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const { category, products } = getCategoryProducts(slug);

  if (!category) {
    notFound();
  }

  const categoryJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: category.h1,
        description: category.metaDescription,
        url: `${SITE_CONFIG.siteUrl}/category/${category.slug}`,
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
            name: category.name,
            item: `${SITE_CONFIG.siteUrl}/category/${category.slug}`,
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
          __html: JSON.stringify(categoryJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main className="flex-1 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[#5C5470]"
            >
              <Link href="/" className="hover:text-[#442d84] font-medium">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#442d84] font-semibold">
                {category.name}
              </span>
            </nav>

            <Link
              href="/#products"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFDF9] hover:bg-[#F3ECDE] border border-[#E5DCCB] px-3.5 py-1.5 text-xs font-semibold text-[#1E1633]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#442d84]" />
              <span>All 52 Products</span>
            </Link>
          </div>

          <header className="space-y-3 max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#442d84]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>100% QR Verified • 30-60 Min Ahmedabad Delivery</span>
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E1633] leading-tight">
              {category.h1}
            </h1>
            <p className="text-sm text-[#5C5470] leading-relaxed">
              {category.intro}
            </p>
          </header>

          {/* Other Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORY_PAGES.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors ${
                  c.slug === category.slug
                    ? "bg-[#442d84] text-[#FAF6EE] border-[#442d84]"
                    : "bg-[#FFFDF9] text-[#1E1633] border-[#E5DCCB] hover:border-[#442d84]/40"
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => {
              const discountPct =
                product.mrp && product.mrp > product.price
                  ? Math.round(
                      ((product.mrp - product.price) / product.mrp) * 100
                    )
                  : null;

              return (
                <article
                  key={product.id}
                  className="group rounded-[22px] bg-[#FFFDF9] border border-[#E5DCCB] hover:border-[#442d84]/50 p-3.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
                >
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F3ECDE]">
                    <Link
                      href={`/products/${product.id}`}
                      className="block relative h-full w-full"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    {discountPct && (
                      <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-[#211442]/90 px-3 py-1 text-[11px] font-extrabold text-[#FAF6EE]">
                        {discountPct}% OFF
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#442d84]">
                        {product.brand} &bull; {product.category}
                      </p>
                      <Link
                        href={`/products/${product.id}`}
                        className="block text-sm font-extrabold text-[#1E1633] group-hover:text-[#442d84] line-clamp-2"
                      >
                        {product.name}
                      </Link>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-black text-[#1E1633]">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                          {product.mrp && (
                            <span className="text-xs text-[#8E85A3] line-through">
                              ₹{product.mrp.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                        <Link
                          href={`/products/${product.id}`}
                          className="inline-flex items-center gap-0.5 text-xs font-bold text-[#442d84] hover:underline"
                        >
                          <span>Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <a
                        href={getWhatsAppUrl(
                          `Hi! I want to order ${product.name} (₹${product.price.toLocaleString("en-IN")}) in Ahmedabad.`
                        )}
                        data-whatsapp-link=""
                        data-whatsapp-text={`Hi! I want to order ${product.name} (₹${product.price.toLocaleString("en-IN")}) in Ahmedabad.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#442d84] hover:bg-[#36226b] text-[#FAF6EE] font-bold py-2.5 px-3 text-xs transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
                        <span>Order on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
