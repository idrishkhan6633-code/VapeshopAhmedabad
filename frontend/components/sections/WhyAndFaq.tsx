"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Package,
  ShieldCheck,
} from "lucide-react";
import { FAQS } from "@/data/catalog";

const WHY_CARDS = [
  {
    title: "100% Genuine Guaranteed",
    description:
      "Scan the security hologram scratch sticker on every product package directly on brand official websites.",
    icon: ShieldCheck,
  },
  {
    title: "30-60 Mins Express Delivery",
    description:
      "Got a craving? Our express courier network delivers straight to your doorstep across Ahmedabad in 30 to 60 minutes.",
    icon: Clock,
  },
  {
    title: "100% Discrete Packaging",
    description:
      "Orders are packed in completely plain, secure, unbranded packaging with tamper seals to protect privacy.",
    icon: Package,
  },
];

export default function WhyAndFaq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[#F3ECDE]/65 py-12 sm:py-16 border-b border-[#E5DCCB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Why Choose Us */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <p className="text-[11px] font-bold tracking-wider uppercase text-[#442d84]">
              Unmatched Quality
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E1633]">
              Why We Are Ahmedabad&apos;s #1 Choice
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5470] max-w-xl mx-auto">
              Every single piece is backed by our zero-counterfeit guarantee and
              genuine QR verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {WHY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-6 shadow-xs space-y-3"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#EEE9FA] border border-[#442d84]/15 flex items-center justify-center text-[#442d84]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#1E1633]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5470] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FA] border border-[#442d84]/20 px-3.5 py-1 text-xs font-bold text-[#442d84]">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Got Questions?</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E1633]">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5470]">
              Details regarding ordering, authentic products, and same-day
              delivery in Ahmedabad.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl bg-[#FFFDF9] border transition-colors ${
                    isOpen ? "border-[#442d84]/50 shadow-xs" : "border-[#E5DCCB]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-bold text-[#1E1633]">
                      <CheckCircle2 className="h-4 w-4 text-[#442d84] shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#442d84] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pl-11 text-xs sm:text-sm text-[#5C5470] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
