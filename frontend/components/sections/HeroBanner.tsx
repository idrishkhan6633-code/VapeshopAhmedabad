"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function HeroBanner() {
  const [desktopIdx, setDesktopIdx] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const desktopCount = SITE_CONFIG.desktopBanners.length;
  const mobileCount = SITE_CONFIG.mobileBanners.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDesktopIdx((prev) => (prev + 1) % desktopCount);
      setMobileIdx((prev) => (prev + 1) % mobileCount);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, desktopCount, mobileCount]);

  return (
    <section
      id="home"
      aria-label="Hero Banner"
      className="w-full bg-[#FAF6EE] border-b border-[#E5DCCB]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-3">
        {/* Desktop Carousel (2120x742 banners) */}
        <div className="hidden md:block relative w-full aspect-[2120/742] overflow-hidden rounded-2xl border border-[#442d84]/25 shadow-lg bg-[#211442]">
          {SITE_CONFIG.desktopBanners.map((banner, index) => (
            <Link
              key={banner.src}
              href="#products"
              aria-hidden={desktopIdx !== index}
              tabIndex={desktopIdx === index ? 0 : -1}
              className={`absolute inset-0 transition-opacity duration-700 ${
                desktopIdx === index
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </Link>
          ))}

          {/* Desktop Controls */}
          <button
            type="button"
            onClick={() =>
              setDesktopIdx((prev) => (prev - 1 + desktopCount) % desktopCount)
            }
            aria-label="Previous banner"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-[#211442]/70 hover:bg-[#442d84] text-[#FAF6EE] border border-white/20 flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setDesktopIdx((prev) => (prev + 1) % desktopCount)}
            aria-label="Next banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-[#211442]/70 hover:bg-[#442d84] text-[#FAF6EE] border border-white/20 flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Desktop Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-[#211442]/65 px-3 py-1.5 backdrop-blur-xs border border-white/15">
            {SITE_CONFIG.desktopBanners.map((banner, index) => (
              <button
                key={banner.src}
                type="button"
                onClick={() => setDesktopIdx(index)}
                aria-label={`Show desktop banner ${index + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  desktopIdx === index
                    ? "w-6 bg-[#FAF6EE]"
                    : "w-2 bg-white/45 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile Carousel (1112x1415 portrait banners) */}
        <div className="block md:hidden relative w-full aspect-[1112/1415] overflow-hidden rounded-2xl border border-[#442d84]/25 shadow-lg bg-[#211442]">
          {SITE_CONFIG.mobileBanners.map((banner, index) => (
            <Link
              key={banner.src}
              href="#products"
              aria-hidden={mobileIdx !== index}
              tabIndex={mobileIdx === index ? 0 : -1}
              className={`absolute inset-0 transition-opacity duration-700 ${
                mobileIdx === index
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </Link>
          ))}

          {/* Mobile Controls */}
          <button
            type="button"
            onClick={() =>
              setMobileIdx((prev) => (prev - 1 + mobileCount) % mobileCount)
            }
            aria-label="Previous mobile banner"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 h-8 w-8 rounded-full bg-[#211442]/75 text-[#FAF6EE] border border-white/20 flex items-center justify-center backdrop-blur-xs cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileIdx((prev) => (prev + 1) % mobileCount)}
            aria-label="Next mobile banner"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 h-8 w-8 rounded-full bg-[#211442]/75 text-[#FAF6EE] border border-white/20 flex items-center justify-center backdrop-blur-xs cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Mobile Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-[#211442]/70 px-3 py-1.5 backdrop-blur-xs border border-white/15">
            {SITE_CONFIG.mobileBanners.map((banner, index) => (
              <button
                key={banner.src}
                type="button"
                onClick={() => setMobileIdx(index)}
                aria-label={`Show mobile banner ${index + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  mobileIdx === index
                    ? "w-6 bg-[#FAF6EE]"
                    : "w-2 bg-white/45"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
