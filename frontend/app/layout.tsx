import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} | 100% Authentic & 30-Min Delivery`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Best Vape Shop in Ahmedabad for 100% genuine IGET, ELFBAR, Uwell Caliburn, Vaporesso & SMOK vapes. QR-verified stock with 30-60 min discreet cash on delivery across SG Highway, Satellite, Prahlad Nagar & Bopal.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — #1 Authentic Store & 30-Min Express Delivery`,
    description:
      "Order 100% original QR-verified vapes, IQOS ILUMA kits, and pods in Ahmedabad with 30-60 minute discreet doorstep delivery.",
    url: SITE_CONFIG.siteUrl,
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogBannerPath,
        width: 2120,
        height: 742,
        alt: `${SITE_CONFIG.name} — Express Delivery Banner`,
      },
      {
        url: SITE_CONFIG.logoPath,
        width: 800,
        height: 600,
        alt: `${SITE_CONFIG.name} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — #1 Authentic Vape Store in Ahmedabad`,
    description:
      "100% genuine IGET, ELFBAR, IQOS ILUMA, SMOK & VGOD delivered in 30-60 minutes across Ahmedabad.",
    images: [SITE_CONFIG.ogBannerPath],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF6EE] text-[#1E1633]">
        {children}
        <Script
          src="https://analog-mediumvioletred-starling-21.hostingersite.com/embed.js"
          data-site="vape-shop-ahmedabad-idresh-khan"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
