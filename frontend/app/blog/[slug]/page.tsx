import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { BLOG_POSTS } from "@/data/blogs";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: `Article Not Found | ${SITE_CONFIG.name}`,
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFDF9] hover:bg-[#F3ECDE] border border-[#E5DCCB] px-3.5 py-1.5 text-xs font-semibold text-[#1E1633]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#442d84]" />
            <span>Back to Vape Blog</span>
          </Link>

          <header className="space-y-3 pb-6 border-b border-[#E5DCCB]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5470]">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <span className="rounded-md bg-[#EEE9FA] border border-[#442d84]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#442d84]">
                {post.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E1633] leading-tight">
              {post.title}
            </h1>

            <p className="text-sm sm:text-base text-[#5C5470] leading-relaxed">
              {post.excerpt}
            </p>
          </header>

          <div className="space-y-6">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#442d84]">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#1E1633]/90 leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* WhatsApp CTA Box */}
          <div className="rounded-2xl bg-[#211442] text-[#FAF6EE] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-extrabold text-white">
                Need 30-60 Min Express Delivery in Ahmedabad?
              </p>
              <p className="text-xs text-[#D4C8F0]">
                Message us on WhatsApp for live stock, flavors, and instant
                dispatch.
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                `Hi! I read "${post.title}" and want to order in Ahmedabad.`
              )}
              data-whatsapp-link=""
              data-whatsapp-text={`Hi! I read "${post.title}" and want to order in Ahmedabad.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#442d84] hover:bg-[#5538a3] border border-[#8b6ee0]/50 px-5 py-3 text-xs font-bold text-[#FAF6EE] shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* More Guides */}
          <div className="pt-8 border-t border-[#E5DCCB] space-y-4">
            <h2 className="text-base font-extrabold text-[#1E1633]">
              More Buying Guides
            </h2>
            <div className="space-y-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="block rounded-xl bg-[#FFFDF9] border border-[#E5DCCB] hover:border-[#442d84]/50 p-4 transition-colors"
                >
                  <p className="text-xs text-[#442d84] font-bold">
                    {item.category} • {item.readTime}
                  </p>
                  <p className="text-sm font-extrabold text-[#1E1633] mt-0.5">
                    {item.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
