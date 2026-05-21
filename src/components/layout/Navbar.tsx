"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { buildGeneralMessage } from "@/lib/whatsapp";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textClass = scrolled ? "text-[#1E1B2E]" : "text-white";
  const logoSubClass = scrolled ? "text-[#9990C8]" : "text-white/60";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "navbar-solid" : "navbar-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span
            className={`font-serif font-semibold text-lg tracking-wider transition-colors ${textClass}`}
          >
            ESCAPE HORIZON
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.3em] transition-colors ${logoSubClass}`}
          >
            Seminyak, Bali
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-[#8B84C0] ${textClass}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={buildGeneralMessage()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 bg-[#25d366] hover:bg-[#1da851] text-white text-sm font-medium px-5 py-2.5 rounded transition-all hover:shadow-lg hover:shadow-green-500/25 hover:-translate-y-0.5"
        >
          <MessageCircle size={16} />
          Book Now
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 transition-colors ${textClass}`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAFAFE] border-t border-[rgba(87,80,134,0.1)] px-6 py-6">
          <ul className="flex flex-col gap-5 mb-6">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[#1E1B2E] font-medium text-base hover:text-[#575086] transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={buildGeneralMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1da851] text-white font-medium px-5 py-3 rounded transition-colors w-full"
          >
            <MessageCircle size={18} />
            Book via WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
