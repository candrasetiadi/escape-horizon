import { Star, Quote } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FALLBACK_REVIEWS } from "@/lib/data";
import type { ReviewData } from "@/types";

interface TestimonialsProps {
  reviews?: ReviewData[];
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="stars" aria-label={`Rating: ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < rating ? "currentColor" : "none"}
          strokeWidth={i < rating ? 0 : 1.5}
        />
      ))}
    </div>
  );
}

export default function Testimonials({ reviews }: TestimonialsProps) {
  const items = reviews?.length ? reviews : FALLBACK_REVIEWS;

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-[#FAFAFE]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-[#9990C8] text-xs uppercase tracking-[0.4em] mb-4 font-medium">
              Guest Reviews
            </p>
            <span className="divider-gold block mb-6" />
            <h2
              className="font-serif text-[#1E1B2E]"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Loved By Guests
              <br />
              <em className="italic text-[#575086]">Around the World</em>
            </h2>
          </div>
        </ScrollReveal>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((review, i) => (
            <ScrollReveal key={review.id} delay={i * 100}>
              <article className="bg-[#F0EEF8] border border-[#D4D0E8] rounded-sm p-7 flex flex-col gap-5 hover:shadow-md hover:border-[#8B84C0]/50 transition-all h-full">
                <div className="flex items-start justify-between gap-4">
                  <StarRating rating={review.rating} />
                  <Quote
                    size={20}
                    className="text-[#8B84C0] opacity-60 shrink-0"
                  />
                </div>
                <p className="text-[#1E1B2E]/75 text-sm leading-relaxed flex-1">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-[#D4D0E8]">
                  <div>
                    <p className="text-[#1E1B2E] font-semibold text-sm">
                      {review.name}
                    </p>
                    <p className="text-[#9990C8] text-xs mt-0.5">
                      {review.country}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      review.platform === "Airbnb"
                        ? "bg-[#ff5a5f]/10 text-[#ff5a5f]"
                        : review.platform === "Google"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-[#3D3A6B]/10 text-[#575086]"
                    }`}
                  >
                    {review.platform}
                  </span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Average rating badge */}
        <ScrollReveal delay={300}>
          <div className="mt-12 flex justify-center">
            <div className="flex items-center gap-4 bg-[#3D3A6B] text-white px-8 py-4 rounded-sm">
              <div className="text-center">
                <p className="font-serif text-3xl font-semibold">5.0</p>
                <p className="text-white/60 text-xs mt-0.5">Average Rating</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="stars justify-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-white/60 text-xs mt-1">All Reviews · Airbnb</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
