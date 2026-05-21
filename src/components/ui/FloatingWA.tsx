"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { buildGeneralMessage, WA_PHONE_DISPLAY } from "@/lib/whatsapp";

export default function FloatingWA() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Popup card */}
      {open && (
        <div className="bg-white rounded-lg shadow-2xl border border-gray-100 w-72 overflow-hidden animate-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-[#25d366] px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle size={18} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">Escape Horizon</p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/80 animate-pulse" />
                <p className="text-white/80 text-xs">Typically replies instantly</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/70 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          {/* Message */}
          <div className="p-4">
            <div className="bg-[#F0EEF8] rounded-lg px-4 py-3 text-sm text-[#1E1B2E] leading-relaxed mb-4">
              👋 Hello! Looking for a luxury escape in Bali?
              <br />
              <br />
              Chat with us to check availability and get our{" "}
              <strong>best direct rates</strong> — no booking fees.
            </div>
            <a
              href={buildGeneralMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25d366] hover:bg-[#1da851] text-white font-medium text-sm py-3 rounded-lg transition-colors"
              onClick={() => setOpen(false)}
            >
              <MessageCircle size={16} />
              Chat Now — Book Direct
            </a>
            <p className="text-center text-[#1E1B2E]/40 text-xs mt-2">
              {WA_PHONE_DISPLAY}
            </p>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Chat with us on WhatsApp"
        className={`w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#1da851] text-white flex items-center justify-center shadow-xl transition-all hover:-translate-y-0.5 ${
          open ? "" : "wa-pulse"
        }`}
      >
        {open ? <X size={22} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
