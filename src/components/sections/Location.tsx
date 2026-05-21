import {
  Waves,
  Music,
  Landmark,
  ShoppingBag,
  UtensilsCrossed,
  Plane,
  type LucideIcon,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { NEARBY_ATTRACTIONS } from "@/lib/data";

const NEARBY_ICONS: Record<string, LucideIcon> = {
  Waves,
  Music,
  Landmark,
  ShoppingBag,
  UtensilsCrossed,
  Plane,
};

export default function Location() {
  return (
    <section id="location" className="py-24 lg:py-32 bg-[#F0EEF8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-[#9990C8] text-xs uppercase tracking-[0.4em] mb-4 font-medium">
              Location
            </p>
            <span className="divider-gold block mb-6" />
            <h2
              className="font-serif text-[#1E1B2E]"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              At the Heart of
              <br />
              <em className="italic text-[#575086]">Seminyak, Bali</em>
            </h2>
            <p className="text-[#1E1B2E]/60 text-base mt-4 max-w-md mx-auto">
              Steps from the beach, minutes from Bali's finest dining and nightlife.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Map */}
          <ScrollReveal className="lg:col-span-3">
            <div className="relative rounded-sm overflow-hidden shadow-lg">
              <div className="aspect-[4/3]">
                <iframe
                  src="https://maps.google.com/maps?q=Seminyak,+Bali,+Indonesia&output=embed&z=14"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Escape Horizon location map — Seminyak, Bali"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Nearby attractions */}
          <ScrollReveal delay={150} className="lg:col-span-2">
            <div>
              <h3 className="font-serif text-[#1E1B2E] text-xl mb-6">
                Nearby Attractions
              </h3>
              <ul className="space-y-4">
                {NEARBY_ATTRACTIONS.map(({ name, distance, icon }) => {
                  const Icon = NEARBY_ICONS[icon] ?? Waves;
                  return (
                    <li
                      key={name}
                      className="flex items-center gap-4 py-3 border-b border-[#D4D0E8] last:border-0"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#3D3A6B]/10 flex items-center justify-center shrink-0">
                        <Icon size={15} className="text-[#575086]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[#1E1B2E] font-medium text-sm">
                          {name}
                        </p>
                      </div>
                      <span className="text-[#9990C8] text-xs font-medium whitespace-nowrap bg-[#3D3A6B]/8 px-2.5 py-1 rounded-full">
                        {distance}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
