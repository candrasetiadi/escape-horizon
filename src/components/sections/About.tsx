import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { VillaData } from "@/types";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=85&auto=format";

interface AboutProps {
  villa: VillaData | null;
}

export default function About({ villa }: AboutProps) {
  const description =
    villa?.description ||
    "Nestled in the heart of Seminyak, Escape Horizon is a secluded 4-bedroom sanctuary where Bali's natural beauty meets refined luxury. Wake to the sound of tropical birds, spend languid afternoons by your private infinity pool, and watch the sun melt into the horizon from your open-air pavilion. Every detail — from hand-selected local furnishings to the lush garden — has been crafted to offer you a deeply restorative escape. Whether you're celebrating a milestone, seeking solitude, or gathering with loved ones, Escape Horizon is where time slows down and memories are made.";

  return (
    <section id="about" className="py-24 lg:py-32 bg-[#FAFAFE]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <ScrollReveal>
            <div className="relative rounded-sm overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
              <Image
                src={ABOUT_IMAGE}
                alt="Escape Horizon villa exterior with tropical garden and private infinity pool"
                fill
                quality={85}
                className="object-cover gallery-img"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Decorative frame */}
              <div className="absolute inset-0 border border-white/20 pointer-events-none" />
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-sm px-4 py-3 shadow-lg">
                <p className="font-serif text-[#575086] font-semibold text-sm">
                  Est. Seminyak, Bali
                </p>
                <p className="text-[#9990C8] text-xs mt-0.5">
                  4 Bedrooms · Private Pool
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Text */}
          <ScrollReveal delay={150}>
            <div>
              <p className="text-[#9990C8] text-xs uppercase tracking-[0.4em] mb-4 font-medium">
                About the Villa
              </p>
              <span className="divider-gold-left divider-gold mb-6 block" />
              <h2 className="font-serif text-[#1E1B2E] leading-tight mb-6"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                Elevate Your
                <br />
                <em className="italic text-[#575086]">Getaway</em>
              </h2>
              <p className="text-[#1E1B2E]/70 leading-relaxed text-base mb-6">
                {description}
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="border-l-2 border-[#8B84C0] pl-4">
                  <p className="font-serif text-2xl text-[#575086] font-semibold">4</p>
                  <p className="text-sm text-[#1E1B2E]/60 mt-0.5">En-Suite Bedrooms</p>
                </div>
                <div className="border-l-2 border-[#8B84C0] pl-4">
                  <p className="font-serif text-2xl text-[#575086] font-semibold">2–8</p>
                  <p className="text-sm text-[#1E1B2E]/60 mt-0.5">Guests Capacity</p>
                </div>
                <div className="border-l-2 border-[#8B84C0] pl-4">
                  <p className="font-serif text-2xl text-[#575086] font-semibold">1</p>
                  <p className="text-sm text-[#1E1B2E]/60 mt-0.5">Private Infinity Pool</p>
                </div>
                <div className="border-l-2 border-[#8B84C0] pl-4">
                  <p className="font-serif text-2xl text-[#575086] font-semibold">∞</p>
                  <p className="text-sm text-[#1E1B2E]/60 mt-0.5">Bali Memories</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
