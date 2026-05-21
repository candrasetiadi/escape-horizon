import {
  Waves,
  Wifi,
  Wind,
  ChefHat,
  UtensilsCrossed,
  Sparkles,
  Car,
  Tv,
  Droplets,
  Flame,
  Leaf,
  Coffee,
  type LucideIcon,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FALLBACK_AMENITIES } from "@/lib/data";
import type { AmenityData } from "@/types";

const ICON_MAP: Record<string, LucideIcon> = {
  Waves,
  Wifi,
  Wind,
  ChefHat,
  UtensilsCrossed,
  Sparkles,
  Car,
  Tv,
  Droplets,
  Flame,
  Leaf,
  Coffee,
};

interface AmenitiesProps {
  amenities?: AmenityData[];
}

const CATEGORY_LABELS: Record<string, string> = {
  outdoor: "Outdoor",
  indoor: "Indoor",
  service: "Services",
};

export default function Amenities({ amenities }: AmenitiesProps) {
  const items = amenities?.length ? amenities : FALLBACK_AMENITIES;

  const grouped = items.reduce<Record<string, AmenityData[]>>((acc, item) => {
    const cat = item.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  return (
    <section id="amenities" className="py-24 lg:py-32 bg-[#FAFAFE]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-[#9990C8] text-xs uppercase tracking-[0.4em] mb-4 font-medium">
              Amenities
            </p>
            <span className="divider-gold block mb-6" />
            <h2
              className="font-serif text-[#1E1B2E]"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Everything You Need
              <br />
              <em className="italic text-[#575086]">For a Perfect Stay</em>
            </h2>
          </div>
        </ScrollReveal>

        {/* Grouped amenities */}
        <div className="space-y-10">
          {Object.entries(grouped).map(([cat, catItems]) => (
            <ScrollReveal key={cat}>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <p className="text-[#575086] font-semibold text-sm uppercase tracking-[0.2em]">
                    {CATEGORY_LABELS[cat] ?? cat}
                  </p>
                  <div className="flex-1 h-px bg-[#D4D0E8]" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {catItems.map((item, i) => {
                    const Icon = ICON_MAP[item.icon] ?? Leaf;
                    return (
                      <ScrollReveal key={item.id} delay={i * 60}>
                        <div className="flex items-center gap-3 bg-[#F0EEF8] rounded-sm px-4 py-4 border border-[#D4D0E8] hover:border-[#8B84C0] hover:shadow-sm transition-all group">
                          <div className="w-8 h-8 rounded-full bg-[#3D3A6B]/10 flex items-center justify-center shrink-0 group-hover:bg-[#3D3A6B]/20 transition-colors">
                            <Icon
                              size={15}
                              className="text-[#575086]"
                            />
                          </div>
                          <p className="text-[#1E1B2E] text-sm font-medium leading-tight">
                            {item.name}
                          </p>
                        </div>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
