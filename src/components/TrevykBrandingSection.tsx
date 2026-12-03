import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '../motion';
import {
  TREVIK_TECHNOLOGIES_NAME,
  TREVIK_TECHNOLOGIES_URL,
} from './SiteCredit';

type TrevykBrandingSectionProps = {
  variant?: 'contact' | 'about';
};

export function TrevykBrandingSection({
  variant = 'contact',
}: TrevykBrandingSectionProps) {
  const isContact = variant === 'contact';
  /** Matches the “Digital experience” eyebrow per page variant. */
  const sectionAccentClass = isContact ? 'text-[#FFB35C]' : 'text-[#2F6FED]';

  return (
    <section
      className={
        isContact
          ? 'relative isolate overflow-hidden border-t border-[#173B35]/40 text-[#FAF7F2]'
          : 'border-y border-[#12295A]/10 bg-white text-[#161B22]'
      }
      aria-label="Website by Trevyk Technologies"
    >
      {isContact && (
        <>
          <div
            className="pointer-events-none absolute inset-0 bg-[#31574F]"
            aria-hidden="true"
          />
          <div
            className="trevyk-teal-flow-base pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="trevyk-teal-flow-blob trevyk-teal-flow-blob-a pointer-events-none absolute -left-[18%] top-[8%] h-[72%] w-[58%] rounded-full bg-[#3d6b62] opacity-55 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="trevyk-teal-flow-blob trevyk-teal-flow-blob-b pointer-events-none absolute -right-[12%] bottom-[-18%] h-[68%] w-[52%] rounded-full bg-[#244a42] opacity-70 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="trevyk-teal-flow-blob trevyk-teal-flow-blob-c pointer-events-none absolute left-[32%] top-[-22%] h-[48%] w-[40%] rounded-full bg-[#4a8578] opacity-35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#173B35]/25 via-transparent to-[#0f2e28]/45"
            aria-hidden="true"
          />
        </>
      )}
      <ScrollReveal
        className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isContact ? 'py-14 sm:py-16' : 'py-16 sm:py-20'
        }`}
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p
              className={`text-xs font-mono font-bold uppercase tracking-[0.2em] ${sectionAccentClass}`}
            >
              Digital experience
            </p>
            <h2
              className={`font-heading mt-3 text-2xl font-bold sm:text-3xl lg:text-4xl ${
                isContact ? 'text-white' : 'text-[#0A1930]'
              }`}
            >
              This website was built by{' '}
              <span className={sectionAccentClass}>
                {TREVIK_TECHNOLOGIES_NAME}
              </span>
            </h2>
            <p
              className={`mt-4 text-sm leading-relaxed sm:text-base ${
                isContact ? 'text-white/90' : 'text-[#161B22]/75'
              }`}
            >
              Strategy, design, and engineering for a fast, polished packaging
              catalogue and inquiry experience — produced in partnership with
              Trevyk Technologies.
            </p>
          </div>
          <span
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-6 py-3.5 text-sm font-bold shadow-lg ${
              isContact
                ? 'bg-[#FF9933] text-[#0A1930]'
                : 'border border-[#0A1930]/15 bg-[#FAF7F2] text-[#0A1930]'
            }`}
          >
            <span className="select-none">Visit</span>
            <a
              href={TREVIK_TECHNOLOGIES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 underline-offset-4 transition-colors hover:underline ${
                isContact
                  ? 'text-[#0A1930] hover:text-[#12295A]'
                  : 'text-[#2F6FED] hover:text-[#0A1930]'
              }`}
            >
              trevyk.in
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </span>
        </div>
      </ScrollReveal>
    </section>
  );
}