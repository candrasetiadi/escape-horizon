import { MessageCircle } from "lucide-react";
import { buildGeneralMessage, AIRBNB_URL } from "@/lib/whatsapp";
import AirbnbLogo from "@/components/ui/AirbnbLogo";
import type { VillaData } from "@/types";

interface BookingCTAProps {
  villa: VillaData | null;
}

export default function BookingCTA({ villa: _villa }: BookingCTAProps) {
  return (
    <section
      id="booking"
      className="relative py-28 lg:py-36 bg-[#3D3A6B] overflow-hidden"
    >
      {/* Subtle organic texture via CSS radial gradients */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #6F69A8 0%, transparent 50%), radial-gradient(circle at 80% 20%, #2A2755 0%, transparent 40%), radial-gradient(circle at 60% 80%, #7B75B4 0%, transparent 45%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <p className="text-[#8B84C0] text-xs uppercase tracking-[0.45em] mb-5 font-medium">
          Ready to Escape?
        </p>
        <h2
          className="font-serif text-white leading-tight mb-5"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
        >
          Elevate Your
          <br />
          <em className="italic text-[#8B84C0]">Getaway</em>
        </h2>
        <p className="text-white/65 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
          Reserve your dates directly for the best available rates and
          personalised service — or book instantly via Airbnb.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={buildGeneralMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa text-base w-full sm:w-auto"
          >
            <MessageCircle size={20} />
            WhatsApp — Best Rates
          </a>
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-airbnb text-base w-full sm:w-auto"
          >
            <AirbnbLogo size={18} color="currentColor" />
            Book on Airbnb
          </a>
        </div>

        <p className="text-white/35 text-xs mt-8">
          Check-in: 14:00 · Check-out: 12:00 · Early/late subject to availability
        </p>
      </div>
    </section>
  );
}
