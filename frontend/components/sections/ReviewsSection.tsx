import { CheckCircle2, Star } from "lucide-react";
import { REVIEWS } from "@/data/catalog";

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="w-full bg-[#FAF6EE] border-b border-[#E5DCCB] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#442d84]">
            Reviews
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1E1633]">
            Loved across Ahmedabad
          </h2>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF9] border border-[#E5DCCB] px-4 py-1.5 text-xs shadow-xs">
            <div className="flex items-center gap-0.5 text-[#442d84]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-[#442d84]" />
              ))}
            </div>
            <span className="font-extrabold text-[#1E1633]">5.0</span>
            <span className="text-[#5C5470]">• 30 verified customer reviews</span>
          </div>
        </div>

        {/* 3x2 Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((review) => (
            <article
              key={`${review.name}-${review.area}`}
              className="rounded-2xl bg-[#FFFDF9] border border-[#E5DCCB] p-5 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#442d84]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#442d84]" />
                    ))}
                  </div>
                  <span className="rounded-md bg-[#EEE9FA] border border-[#442d84]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#442d84]">
                    {review.product}
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] italic text-[#4A425E] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#E5DCCB] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-[#442d84] text-[#FAF6EE] flex items-center justify-center text-xs font-bold shrink-0">
                    {review.initial}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#1E1633] flex items-center gap-1">
                      <span>{review.name}</span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#442d84]" />
                    </p>
                    <p className="text-[11px] text-[#5C5470]">
                      Verified Buyer • {review.area}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-[#8E85A3]">
                  {review.time}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
