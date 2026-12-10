import * as cheerio from "cheerio";

function parseArgs() {
  const args = process.argv.slice(2);
  let url = process.env.SEO_AUDIT_URL || "http://localhost:3000";
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--url" && args[i + 1]) {
      url = args[i + 1];
      i++;
    }
  }
  return url.replace(/\/+$/, "");
}

async function fetchText(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, { signal: controller.signal, redirect: "follow" });
    const text = await res.text();
    return { status: res.status, headers: res.headers, text };
  } finally {
    clearTimeout(timeout);
  }
}

async function main() {
  const baseUrl = parseArgs();
  const results = [];
  let criticalFailures = 0;

  const record = (status, check, detail) => {
    results.push({ status, check, detail });
    if (status === "FAIL") criticalFailures++;
  };

  console.log(`\nRunning SEO audit against: ${baseUrl}\n`);

  // 1. Homepage HTML check
  const home = await fetchText(`${baseUrl}/`);
  const contentType = home.headers.get("content-type") || "";
  if (home.status === 200 && contentType.includes("text/html")) {
    record("PASS", "Homepage HTTP 200 & HTML", `Status ${home.status}, ${contentType}`);
  } else {
    record("FAIL", "Homepage HTTP 200 & HTML", `Status ${home.status}, ${contentType}`);
  }

  const xRobots = home.headers.get("x-robots-tag") || "";
  if (/noindex/i.test(xRobots)) {
    record("FAIL", "X-Robots-Tag", `Unexpected noindex header: ${xRobots}`);
  } else {
    record("PASS", "X-Robots-Tag", "No noindex header on homepage");
  }

  const $ = cheerio.load(home.text);
  const title = $("title").text().trim();
  const description = $('meta[name="description"]').attr("content")?.trim() || "";
  const canonical = $('link[rel="canonical"]').attr("href")?.trim() || "";
  const robotsMeta = $('meta[name="robots"]').attr("content")?.trim() || "";

  if (title.length >= 20) {
    record("PASS", "Title tag", `"${title}" (${title.length} chars)`);
  } else {
    record("FAIL", "Title tag", `Missing or too short: "${title}"`);
  }

  if (description.length >= 50) {
    record("PASS", "Meta description", `${description.length} chars`);
  } else {
    record("FAIL", "Meta description", `Missing or too short (${description.length} chars)`);
  }

  if (canonical && !/localhost|example\.com/i.test(canonical)) {
    record("PASS", "Canonical URL", canonical);
  } else {
    record("WARN", "Canonical URL", `Check canonical value: "${canonical}"`);
  }

  if (/noindex/i.test(robotsMeta)) {
    record("FAIL", "Robots meta", `Unexpected noindex: "${robotsMeta}"`);
  } else {
    record("PASS", "Robots meta", robotsMeta || "index, follow (default)");
  }

  // 2. Headings & Content
  const h1Count = $("h1").length;
  const h1Text = $("h1").first().text().trim();
  if (h1Count === 1 && h1Text.length > 5) {
    record("PASS", "Primary H1", `"${h1Text}"`);
  } else {
    record("FAIL", "Primary H1", `Expected 1 H1, found ${h1Count}`);
  }

  // 3. Images alt check
  const missingAlt = [];
  $("img").each((_, el) => {
    const alt = $(el).attr("alt");
    if (alt === undefined) {
      missingAlt.push($(el).attr("src") || "unknown");
    }
  });
  if (missingAlt.length === 0) {
    record("PASS", "Image alt attributes", `All ${$("img").length} images have alt attributes`);
  } else {
    record("FAIL", "Image alt attributes", `Missing alt on: ${missingAlt.join(", ")}`);
  }

  // 4. Duplicate IDs
  const seenIds = new Set();
  const dupIds = [];
  $("[id]").each((_, el) => {
    const id = $(el).attr("id");
    if (id) {
      if (seenIds.has(id)) dupIds.push(id);
      seenIds.add(id);
    }
  });
  if (dupIds.length === 0) {
    record("PASS", "Duplicate IDs", "No duplicate IDs");
  } else {
    record("FAIL", "Duplicate IDs", `Duplicates: ${dupIds.join(", ")}`);
  }

  // 5. JSON-LD parsing
  const ldScripts = $('script[type="application/ld+json"]');
  if (ldScripts.length === 0) {
    record("FAIL", "JSON-LD", "No JSON-LD script found");
  } else {
    let validCount = 0;
    ldScripts.each((_, el) => {
      try {
        JSON.parse($(el).html() || "");
        validCount++;
      } catch (err) {
        record("FAIL", "JSON-LD parse", String(err));
      }
    });
    if (validCount === ldScripts.length) {
      record("PASS", "JSON-LD", `${validCount} valid JSON-LD block(s) parsed`);
    }
  }

  // 6. robots.txt & sitemap.xml
  const robots = await fetchText(`${baseUrl}/robots.txt`);
  if (robots.status === 200 && /Sitemap:/i.test(robots.text)) {
    record("PASS", "robots.txt", "HTTP 200 with Sitemap directive");
  } else {
    record("FAIL", "robots.txt", `Status ${robots.status}`);
  }

  const sitemap = await fetchText(`${baseUrl}/sitemap.xml`);
  if (sitemap.status === 200 && /<urlset/i.test(sitemap.text)) {
    const urlCount = (sitemap.text.match(/<loc>/g) || []).length;
    record("PASS", "sitemap.xml", `HTTP 200 with ${urlCount} URL entries`);
  } else {
    record("FAIL", "sitemap.xml", `Status ${sitemap.status}`);
  }

  // 7. Key routes & self-canonical check
  for (const route of [
    "/category/disposable-vapes",
    "/about",
    "/age-policy",
    "/locations",
    "/locations/sg-highway",
    "/products/elfbar-bc5000-grape-energy",
    "/blog",
    "/contact",
    "/non-existent-route-404",
  ]) {
    const res = await fetchText(`${baseUrl}${route}`);
    if (route.includes("404")) {
      record(res.status === 404 ? "PASS" : "FAIL", `404 check (${route})`, `Status ${res.status}`);
    } else {
      const $sub = cheerio.load(res.text);
      const subCanonical = $sub('link[rel="canonical"]').attr("href")?.trim() || "";
      const hasSelfCanonical = subCanonical.endsWith(route);
      record(
        res.status === 200 && hasSelfCanonical ? "PASS" : "FAIL",
        `Route ${route}`,
        `Status ${res.status}, canonical: ${subCanonical}`
      );
    }
  }

  for (const r of results) {
    console.log(`[${r.status}] ${r.check}: ${r.detail}`);
  }

  console.log(`\nSummary: ${results.length} checks, ${criticalFailures} critical failure(s).\n`);
  if (criticalFailures > 0) process.exit(1);
}

main().catch((err) => {
  console.error("Audit failed:", err);
  process.exit(1);
});
