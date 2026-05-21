import Image from "next/image";
import { MessageCircle, BedDouble, Waves, Users, MapPin } from "lucide-react";
import { buildGeneralMessage, AIRBNB_URL } from "@/lib/whatsapp";
import AirbnbLogo from "@/components/ui/AirbnbLogo";
import type { VillaData } from "@/types";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&q=85&auto=format";

const STATS = [
  { icon: BedDouble, label: "4 Bedrooms" },
  { icon: Waves, label: "Private Pool" },
  { icon: Users, label: "Sleeps 2–8" },
  { icon: MapPin, label: "Seminyak, Bali" },
];

interface HeroProps {
  villa: VillaData | null;
}

export default function Hero({ villa }: HeroProps) {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[640px] flex flex-col"
    >
      {/* Background image */}
      <Image
        src={HERO_IMAGE}
        alt="Escape Horizon luxury private villa infinity pool at sunset in Seminyak Bali"
        fill
        priority
        quality={85}
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Gradient overlay — heavier at bottom for stats strip legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/85" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 pt-16 w-full">
          <div className="max-w-2xl">
            {/* Social proof badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-5">
              <span className="text-amber-400 text-sm leading-none">★</span>
              <span className="text-white text-sm font-semibold leading-none">
                4.97
              </span>
              <span className="text-white/35 text-sm leading-none">·</span>
              <span className="text-white/65 text-sm leading-none">
                120+ stays on Airbnb
              </span>
            </div>

            <p className="text-[#9990C8] text-xs uppercase tracking-[0.45em] mb-4 font-medium">
              Seminyak, Bali · Private Villa
            </p>
            <h1
              className="font-serif text-white leading-[0.95] mb-5"
              style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}
            >
              Your Horizon
              <br />
              <em className="italic text-[#8B84C0]">Of Relaxation</em>
              <br />
              Awaits
            </h1>
            <p className="text-white/70 text-lg max-w-md mb-8 leading-relaxed">
              {villa?.description
                ? villa.description.slice(0, 130) + "…"
                : "A secluded 4-bedroom haven with private infinity pool in the heart of Seminyak. For 2–8 guests seeking pure Bali bliss."}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-3">
              <a
                href={buildGeneralMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa text-base"
              >
                <MessageCircle size={20} />
                Check Availability
              </a>
              <a
                href={AIRBNB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline text-base"
              >
                <AirbnbLogo size={18} color="currentColor" />
                View on Airbnb
              </a>
            </div>

            {/* Trust line */}
            <p className="text-white/35 text-xs tracking-wide">
              Instant reply · Best rates guaranteed · No booking fees
            </p>
          </div>
        </div>
      </div>

      {/* Property stats strip — anchored at bottom of hero */}
      <div className="relative z-10 border-t border-white/10 bg-black/45 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex divide-x divide-white/10 overflow-x-auto">
            {STATS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 px-5 py-4 whitespace-nowrap flex-1 justify-center min-w-[130px]"
              >
                <Icon size={15} className="text-[#8B84C0] shrink-0" />
                <span className="text-white/80 text-sm font-medium">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
