"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FAQ_ITEMS } from "@/lib/data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#F0EEF8]">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-[#9990C8] text-xs uppercase tracking-[0.4em] mb-4 font-medium">
              FAQ
            </p>
            <span className="divider-gold block mb-6" />
            <h2
              className="font-serif text-[#1E1B2E]"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Frequently Asked
              <br />
              <em className="italic text-[#575086]">Questions</em>
            </h2>
          </div>
        </ScrollReveal>

        {/* Accordion */}
        <div className="divide-y divide-[#D4D0E8]">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <ScrollReveal key={i} delay={i * 50}>
                <div>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium text-[#1E1B2E] text-base leading-snug group-hover:text-[#575086] transition-colors pr-2">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-[#9990C8] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div className={`faq-content ${isOpen ? "open" : ""}`}>
                    <div>
                      <p className="text-[#1E1B2E]/65 text-sm leading-relaxed pb-5 pr-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
