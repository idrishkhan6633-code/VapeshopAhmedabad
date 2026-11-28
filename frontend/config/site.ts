export const SITE_CONFIG = {
  name: "Vape Shop Ahmedabad",
  shortName: "VAPE SHOP",
  city: "Ahmedabad",
  state: "Gujarat",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://vapeshoppahmedabad.com",
  logoPath: "/logo.png",
  ogBannerPath: "/images/Neon IGET Vape Product Showcase.png",
  deliveryTime: "30-60 Mins",
  whatsappNumber: "919002990018",
  whatsappBaseUrl: "https://wa.me/919002990018",
  desktopBanners: [
    {
      src: "/images/Neon IGET Vape Product Showcase.png",
      alt: "Vape Shop Ahmedabad — IGET Vape Product Showcase",
    },
    {
      src: "/images/Vaping Devices Product Range.png",
      alt: "Vape Shop Ahmedabad — Premium Vaping Devices Product Range",
    },
  ],
  mobileBanners: [
    {
      src: "/images/iGET Vape Device Product Poster.png",
      alt: "Vape Shop Ahmedabad — iGET Vape Device Poster",
    },
    {
      src: "/images/Neon Vaping Devices Product Range Poster.png",
      alt: "Vape Shop Ahmedabad — Neon Vaping Devices Poster",
    },
  ],
};

export function getWhatsAppUrl(message: string) {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
