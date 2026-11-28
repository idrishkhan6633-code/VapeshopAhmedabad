"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS, BlogCategory } from "@/data/blogs";

export default function BlogDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>(
    "All"
  );
  const [search, setSearch] = useState("");

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, search]);

  return (
    <section className="w-full bg-[#FAF6EE] py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1E1633]">
            Vape <span className="text-[#442d84]">Blog</span>
          </h1>
          <p className="text-sm text-[#5C5470]">
            Buying guides, brand comparisons and Ahmedabad delivery advice.
          </p>
        </div>

        {/* Category Pills + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#442d84] text-[#FAF6EE] border-[#442d84]"
                      : "bg-[#FFFDF9] text-[#1E1633] border-[#E5DCCB] hover:border-[#442d84]/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="h-3.5 w-3.5 text-[#5C5470] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guides..."
              aria-label="Search blog guides"
              className="w-full rounded-lg bg-[#FFFDF9] border border-[#E5DCCB] focus:border-[#442d84] focus:outline-none pl-9 pr-3 py-1.5 text-xs text-[#1E1633] placeholder:text-[#8E85A3]"
            />
          </div>
        </div>

        {/* Vertical Stack of Blog Cards */}
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-8 text-center text-sm text-[#5C5470]">
            No matching guides found. Try another keyword or select &ldquo;All&rdquo;.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post, idx) => (
              <article
                key={post.slug}
                className={`rounded-2xl bg-[#FFFDF9] p-6 transition-all ${
                  post.featured || idx === 0
                    ? "border-2 border-[#442d84] shadow-sm"
                    : "border border-[#E5DCCB] hover:border-[#442d84]/45 shadow-xs"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5470]">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span className="rounded-md bg-[#EEE9FA] border border-[#442d84]/15 px-2 py-0.5 text-[11px] font-bold text-[#442d84]">
                      {post.category}
                    </span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="block text-lg sm:text-xl font-extrabold text-[#1E1633] hover:text-[#442d84] transition-colors leading-snug"
                  >
                    {post.title}
                  </Link>

                  <p className="text-xs sm:text-sm text-[#5C5470] leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="pt-1">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#442d84] hover:underline"
                    >
                      <span>Read guide &rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
