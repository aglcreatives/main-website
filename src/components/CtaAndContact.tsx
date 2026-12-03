import React from "react";
import { useNavigate } from "react-router-dom";
import { RevealFromBottom } from "../motion";
import { ContactGetInTouchSection } from "./ContactGetInTouchSection";
import { ArrowRight, Sparkles } from "lucide-react";

interface CtaAndContactProps {
  onOpenQuoteModal: () => void;
}

export const CtaAndContact: React.FC<CtaAndContactProps> = ({
  onOpenQuoteModal,
}) => {
  const navigate = useNavigate();

  const scrollToContact = () => {
    const el = document.getElementById("contact-form-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full relative">
      <section
        id="cta-banner"
        className="w-full py-20 sm:py-24 bg-[#FF9933] text-[#0A1930] relative overflow-hidden shadow-inner border-y border-[#FF9933]/40"
        aria-label="Ready to Pack Your Brand's Story"
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="diagonal-fold-lines"
              width="40"
              height="40"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="40"
                stroke="#0A1930"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <line
                x1="20"
                y1="0"
                x2="20"
                y2="40"
                stroke="#0A1930"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonal-fold-lines)" />
        </svg>

        <div className="absolute -top-12 -right-12 w-48 h-48 border-2 border-[#0A1930]/15 rounded-full pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 border border-[#0A1930]/20 rotate-12 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <RevealFromBottom className="flex justify-center mb-4" rise={20}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1930]/10 border border-[#0A1930]/20 text-[#0A1930] text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>COMMENCE PRODUCTION</span>
            </div>
          </RevealFromBottom>

          <RevealFromBottom rise={40}>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0A1930] max-w-4xl mx-auto leading-[1.1]">
              Ready to Pack Your Brand&apos;s Story?
            </h2>
          </RevealFromBottom>

          <RevealFromBottom className="mt-4" rise={30}>
            <p className="text-base sm:text-lg text-[#0A1930]/85 font-medium max-w-2xl mx-auto leading-relaxed">
              From bespoke structural prototyping to high-volume luxury print runs,
              let&apos;s engineer unboxing experiences your customers will never
              forget.
            </p>
          </RevealFromBottom>

          <RevealFromBottom className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4" rise={26}>
            <button
              id="cta-start-project-btn"
              type="button"
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#0A1930] text-white font-bold text-base shadow-[0_10px_25px_rgba(10,25,48,0.35)] hover:bg-[#12295A] hover:shadow-[0_14px_32px_rgba(10,25,48,0.45)] hover:-translate-y-1 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-5 h-5 text-[#FF9933] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/30 border border-[#0A1930]/20 text-[#0A1930] font-bold text-sm hover:bg-white/50 transition-colors sm:hidden"
            >
              Contact Us Directly
            </button>
            <button
              type="button"
              onClick={scrollToContact}
              className="hidden w-full sm:w-auto px-7 py-4 rounded-full bg-white/30 border border-[#0A1930]/20 text-[#0A1930] font-bold text-sm hover:bg-white/50 transition-colors sm:inline-flex sm:items-center sm:justify-center"
            >
              Contact Us Directly
            </button>
          </RevealFromBottom>
        </div>
      </section>

      <ContactGetInTouchSection showCompactBranding />
    </div>
  );
};