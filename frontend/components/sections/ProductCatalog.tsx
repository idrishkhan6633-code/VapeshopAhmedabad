"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Heart,
  MessageCircle,
  Plus,
  Search,
  ShoppingBag,
} from "lucide-react";
import { CATEGORIES, CategoryName, PRODUCTS, Product } from "@/data/catalog";
import { CATEGORY_PAGES } from "@/data/categories";
import { getWhatsAppUrl } from "@/config/site";

export default function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryName>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});
  const [cart, setCart] = useState<Record<string, number>>({});

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryName, number> = {
      All: PRODUCTS.length,
      "Disposable Vapes": 0,
      "Pod Systems": 0,
      "Starter Kits": 0,
      "Premium E-Liquids": 0,
      "Coils & Pods": 0,
    };
    for (const item of PRODUCTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.puffsOrSpec.toLowerCase().includes(q) ||
        product.flavorNote.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCartItem = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = 1;
      }
      return next;
    });
  };

  const cartItems = useMemo(() => {
    return PRODUCTS.filter((p) => cart[p.id] > 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * cart[item.id], 0);
  }, [cartItems, cart]);

  const buildCartWhatsAppMessage = (items: Product[]) => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} - ₹${item.price.toLocaleString("en-IN")}`
    );
    return `Hi! I want to order these items in Ahmedabad:\n${lines.join("\n")}\nTotal: ₹${cartTotal.toLocaleString("en-IN")}`;
  };

  return (
    <section
      id="products"
      className="w-full bg-[#FAF6EE] border-b border-[#E5DCCB] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-[#442d84]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#442d84]" />
              <span>Verified 100% Authentic Catalog</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E1633] mt-1">
              Trending Devices &amp; Flavors
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5470] mt-1">
              Showing {filteredProducts.length} verified products with same-day
              Ahmedabad dispatch (30-60 Mins Delivery)
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="h-4 w-4 text-[#5C5470] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search IGET, ELFBAR, IQOS, VGOD..."
              aria-label="Search products"
              className="w-full rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] focus:border-[#442d84] focus:outline-none focus:ring-2 focus:ring-[#442d84]/15 pl-10 pr-4 py-2.5 text-sm text-[#1E1633] placeholder:text-[#8E85A3]"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div id="brands" className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    active
                      ? "bg-[#442d84] text-[#FAF6EE] border-[#442d84] shadow-xs"
                      : "bg-[#FFFDF9] text-[#1E1633] border-[#E5DCCB] hover:border-[#442d84]/40 hover:bg-[#F3ECDE]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F3ECDE] text-[#5C5470]"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#5C5470]">
            <span className="font-bold text-[#442d84]">Category Pages:</span>
            {CATEGORY_PAGES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="underline hover:text-[#442d84] transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Selected Cart Summary Bar */}
        {cartItems.length > 0 && (
          <div className="rounded-2xl bg-[#211442] text-[#FAF6EE] px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-2.5 text-sm">
              <ShoppingBag className="h-4 w-4 text-[#D4C8F0]" />
              <span>
                <strong>{cartItems.length}</strong>{" "}
                {cartItems.length === 1 ? "item" : "items"} selected • Total:{" "}
                <strong className="text-white">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCart({})}
                className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-semibold text-[#D4C8F0] hover:text-white cursor-pointer"
              >
                Clear
              </button>
              <a
                href={getWhatsAppUrl(buildCartWhatsAppMessage(cartItems))}
                data-whatsapp-link=""
                data-whatsapp-text={buildCartWhatsAppMessage(cartItems)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#442d84] hover:bg-[#5538a3] border border-[#8b6ee0]/50 px-4 py-1.5 text-xs font-bold text-[#FAF6EE]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
                <span>Order Selected on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-10 text-center space-y-2">
            <p className="text-base font-bold text-[#1E1633]">
              No matching products found
            </p>
            <p className="text-sm text-[#5C5470]">
              Try clearing your search or switching back to &ldquo;All&rdquo;
              categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => {
              const discountPct =
                product.mrp && product.mrp > product.price
                  ? Math.round(
                      ((product.mrp - product.price) / product.mrp) * 100
                    )
                  : null;
              const isWishlisted = Boolean(wishlist[product.id]);
              const isAdded = Boolean(cart[product.id]);

              return (
                <article
                  key={product.id}
                  className="group rounded-[22px] bg-[#FFFDF9] border border-[#E5DCCB] hover:border-[#442d84]/45 p-3.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-3.5"
                >
                  {/* Top Image Box */}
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

                    {/* Top-Left Discount Pill */}
                    {discountPct && (
                      <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-[#211442]/90 backdrop-blur-xs px-3 py-1 text-[11px] font-extrabold tracking-wide text-[#FAF6EE] shadow-xs">
                        {discountPct}% OFF
                      </span>
                    )}

                    {/* Top-Right Wishlist Heart */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      className="absolute top-2.5 right-2.5 h-9 w-9 rounded-full bg-[#FFFDF9]/95 hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 transition-colors ${
                          isWishlisted
                            ? "fill-[#442d84] text-[#442d84]"
                            : "text-[#442d84]"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="px-0.5 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <p className="text-[11px] font-extrabold tracking-wider uppercase text-[#442d84]">
                        {product.brand} &bull; {product.category}
                      </p>
                      <Link
                        href={`/products/${product.id}`}
                        className="block text-[15px] font-extrabold text-[#1E1633] group-hover:text-[#442d84] transition-colors leading-snug line-clamp-2 min-h-[2.6rem]"
                      >
                        {product.name}
                      </Link>
                    </div>

                    <div className="space-y-3">
                      {/* Price + In Stock */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-[#1E1633]">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                          {product.mrp && (
                            <span className="text-xs text-[#8E85A3] line-through">
                              ₹{product.mrp.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>In Stock</span>
                        </span>
                      </div>

                      {/* 2-Button Action Row (+ Add & Order) */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleCartItem(product.id)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 px-3 text-xs font-bold border transition-colors cursor-pointer ${
                            isAdded
                              ? "bg-[#EEE9FA] border-[#442d84] text-[#442d84]"
                              : "bg-[#FFFDF9] border-[#E5DCCB] hover:border-[#442d84] text-[#1E1633]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add</span>
                            </>
                          )}
                        </button>

                        <a
                          href={getWhatsAppUrl(
                            `Hi! I want to order ${product.name} (₹${product.price.toLocaleString("en-IN")}) in Ahmedabad.`
                          )}
                          data-whatsapp-link=""
                          data-whatsapp-text={`Hi! I want to order ${product.name} (₹${product.price.toLocaleString("en-IN")}) in Ahmedabad.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#442d84] hover:bg-[#36226b] text-[#FAF6EE] font-bold py-2.5 px-3 text-xs shadow-xs transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
                          <span>Order</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
