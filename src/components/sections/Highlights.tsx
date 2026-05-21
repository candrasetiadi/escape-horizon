import { Users, BedDouble, Waves, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const STATS = [
  {
    value: "2–8",
    label: "Guests",
    sublabel: "Flexible capacity",
    Icon: Users,
  },
  {
    value: "4",
    label: "Bedrooms",
    sublabel: "Each with en-suite",
    Icon: BedDouble,
  },
  {
    value: "1",
    label: "Infinity Pool",
    sublabel: "Exclusively yours",
    Icon: Waves,
  },
  {
    value: "Seminyak",
    label: "Location",
    sublabel: "Heart of Bali",
    Icon: MapPin,
  },
];

export default function Highlights() {
  return (
    <section className="bg-[#3D3A6B] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-white/10">
          {STATS.map(({ value, label, sublabel, Icon }, i) => (
            <ScrollReveal key={label} delay={i * 80}>
              <div className="flex flex-col items-center text-center px-4 py-4 lg:py-2">
                <Icon size={22} className="text-[#8B84C0] mb-3" />
                <p className="font-serif text-white font-semibold text-3xl lg:text-4xl leading-none">
                  {value}
                </p>
                <p className="text-white font-medium text-sm mt-1.5">{label}</p>
                <p className="text-white/50 text-xs mt-0.5">{sublabel}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
