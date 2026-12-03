import React from 'react';
import { Sparkles } from 'lucide-react';
import { ScrollReveal } from '../motion';
import { ContactGetInTouchSection } from '../components/ContactGetInTouchSection';
import { TrevykBrandingSection } from '../components/TrevykBrandingSection';

export const ContactPage: React.FC = () => {
  return (
    <div className="overflow-hidden bg-[#FAF7F2] text-[#161B22]">
      <section className="relative isolate flex min-h-[42vh] items-center overflow-hidden bg-[#0A1930] px-4 py-24 text-white sm:px-6 sm:py-28 lg:px-8">
        <motionHeroPattern />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#081426]/90 via-[#0A1930]/85 to-[#12295A]/80"
          aria-hidden="true"
        />
        <motionHeroAccents />
        <div className="relative mx-auto w-full max-w-7xl">
          <ScrollReveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#FF9933]/35 bg-[#FF9933]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FFB35C]">
              <Sparkles className="h-3.5 w-3.5" /> Contact AGL Creatives
            </p>
            <h1 className="font-heading mt-5 max-w-3xl text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
              Get in touch with our packaging team.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Call, message, or send a project brief — we respond within one
              business day with next steps on structure, materials, and
              production.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <ContactGetInTouchSection />

      <TrevykBrandingSection variant="contact" />
    </div>
  );
};

function motionHeroPattern() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="contact-hero-grid"
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="white"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#contact-hero-grid)" />
    </svg>
  );
}

function motionHeroAccents() {
  return (
    <>
      <div
        className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-[#FF9933]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[#2F6FED]/15 blur-3xl"
        aria-hidden="true"
      />
    </>
  );
}