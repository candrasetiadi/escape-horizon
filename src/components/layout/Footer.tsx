import { MapPin, Phone, MessageCircle } from "lucide-react";
import { buildGeneralMessage, AIRBNB_URL, WA_PHONE_DISPLAY } from "@/lib/whatsapp";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const QUICK_LINKS = [
  { label: "About the Villa", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1E1B2E] text-white/80">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <p className="font-serif font-semibold text-xl text-white tracking-wider">
                ESCAPE HORIZON
              </p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#8B84C0] mt-0.5">
                Seminyak, Bali
              </p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs mb-6">
              Your Horizon Of Relaxation Awaits. A luxury 4-bedroom private
              villa in the heart of Seminyak, Bali.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/escapehorizonbali"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-[#8B84C0] hover:text-[#8B84C0] transition-colors"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={buildGeneralMessage()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-[#25d366] hover:text-[#25d366] transition-colors"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-[0.15em] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-white/60 text-sm hover:text-[#8B84C0] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-[0.15em] mb-5">
              Contact & Booking
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#8B84C0] mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">
                  Seminyak, Bali, Indonesia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-[#8B84C0] shrink-0" />
                <a
                  href={buildGeneralMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 text-sm hover:text-[#25d366] transition-colors"
                >
                  {WA_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={AIRBNB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#ff5a5f] hover:text-white transition-colors"
                >
                  Book on Airbnb →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Escape Horizon. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">Crafted with love in Bali 🌿</p>
        </div>
      </div>
    </footer>
  );
}
