import { SITE_CONFIG } from "@/config/site";
import { FAQS } from "@/data/catalog";

export default function HomeJsonLd() {
  const base = SITE_CONFIG.siteUrl;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: SITE_CONFIG.name,
        url: base,
        logo: {
          "@type": "ImageObject",
          url: `${base}${SITE_CONFIG.logoPath}`,
        },
        image: `${base}${SITE_CONFIG.ogBannerPath}`,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          url: SITE_CONFIG.whatsappBaseUrl,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Gujarati"],
        },
      },
      {
        "@type": "Store",
        "@id": `${base}/#store`,
        name: SITE_CONFIG.name,
        url: base,
        logo: `${base}${SITE_CONFIG.logoPath}`,
        image: `${base}${SITE_CONFIG.ogBannerPath}`,
        description:
          "Vape Shop Ahmedabad offers 100% genuine QR-verified disposable vapes, IQOS ILUMA kits, pod systems, and nicotine salts with 30-60 minute discreet delivery across Ahmedabad.",
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: "SG Highway & Satellite Express Corridor",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          postalCode: "380015",
          addressCountry: "IN",
        },
        areaServed: [
          "Ahmedabad",
          "SG Highway",
          "Satellite",
          "Prahlad Nagar",
          "Bodakdev",
          "Vastrapur",
          "Sindhu Bhavan Road",
          "Navrangpura",
          "CG Road",
          "Bopal",
          "Thaltej",
          "Maninagar",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "23:30",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        name: SITE_CONFIG.name,
        url: base,
        publisher: {
          "@id": `${base}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${base}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
