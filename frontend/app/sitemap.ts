import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { PRODUCTS } from "@/data/catalog";
import { CATEGORY_PAGES } from "@/data/categories";
import { AHMEDABAD_LOCATIONS } from "@/data/locations";
import { BLOG_POSTS } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/locations`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/age-policy`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORY_PAGES.map((cat) => ({
    url: `${base}/category/${cat.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${base}/products/${product.id}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Prioritize top 15 high-volume Ahmedabad hubs in sitemap to maximize crawl budget
  const locationRoutes: MetadataRoute.Sitemap = AHMEDABAD_LOCATIONS.slice(0, 15).map(
    (loc) => ({
      url: `${base}/locations/${loc.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...locationRoutes,
    ...blogRoutes,
  ];
}
