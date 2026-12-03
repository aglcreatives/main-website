import React from 'react';
import { motion } from 'motion/react';
import { RevealFromBottom } from '../motion';
import {
  revealSnapTransition,
  useRevealFromBottom,
} from '../motion/useRevealFromBottom';
import { MOTION_EASE } from '../motion/presets';
import {
  Ruler,
  Layers,
  Printer,
  Box,
  Truck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const PROCESS_HEADER_ENTRANCE_S = 1.1;

interface ProcessStep {
  id: number;
  number: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  badge: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    number: '01',
    title: 'Design & Sizing',
    tagline: 'Custom box sizing and dieline creation',
    description:
      'We take your product measurements and create a custom CAD dieline. This ensures your items fit snugly and stay safe during handling.',
    icon: <Ruler className="w-5 h-5 text-[#FF9933]" />,
    badge: 'Custom Dieline',
  },
  {
    id: 2,
    number: '02',
    title: 'Sample Prototype',
    tagline: 'Plain sample box for size and fit checking',
    description:
      'Before printing the full batch, we can produce an unprinted white sample. You can test your product inside to confirm the fit, folds, and locking tabs.',
    icon: <Layers className="w-5 h-5 text-[#2F6FED]" />,
    badge: 'White Sample Box',
  },
  {
    id: 3,
    number: '03',
    title: 'Printing & Finishing',
    tagline: 'High-quality offset printing and surface coatings',
    description:
      'We run your job on calibrated offset or digital presses with sharp CMYK colors. We apply any requested finishes such as matte lamination, spot UV, or foil stamping.',
    icon: <Printer className="w-5 h-5 text-[#FF9933]" />,
    badge: 'Offset & Digital Print',
  },
  {
    id: 4,
    number: '04',
    title: 'Die-Cutting & Gluing',
    tagline: 'Precise cutting, crease scoring, and box assembly',
    description:
      'Your printed sheets are die-cut with sharp steel blades, folded, and glued. If you need foam or cardboard inserts, we cut them to size and fit them inside.',
    icon: <Box className="w-5 h-5 text-[#2F6FED]" />,
    badge: 'Die-Cutting & Assembly',
  },
  {
    id: 5,
    number: '05',
    title: 'Quality Check & Delivery',
    tagline: 'Final inspection, secure packing, and shipping',
    description:
      'Every batch is inspected for clean folds, strong corners, and color accuracy. We pack your order securely in moisture-safe outer cartons and dispatch it to your address.',
    icon: <Truck className="w-5 h-5 text-[#FF9933]" />,
    badge: 'Checked & Dispatched',
  },
];

const ProcessStepRow: React.FC<{
  step: ProcessStep;
  showLine: boolean;
}> = ({ step, showLine }) => {
  const marker = useRevealFromBottom<HTMLDivElement>();
  const card = useRevealFromBottom<HTMLDivElement>();
  const line = useRevealFromBottom<HTMLDivElement>();

  return (
    <div className="relative flex items-start gap-4 sm:gap-6 group">
      <div className="relative w-10 shrink-0 self-stretch sm:w-12">
        <div className="relative z-20 flex justify-center pt-4 sm:pt-5">
          <motion.div
            ref={marker.ref}
            initial={false}
            animate={{
              opacity: marker.progress,
              scale: 0.85 + marker.progress * 0.15,
              y: 16 * (1 - marker.progress),
            }}
            transition={revealSnapTransition}
            style={{
              visibility: marker.progress > 0.02 ? 'visible' : 'hidden',
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FF9933] bg-[#0A1930] font-heading text-sm font-bold text-[#FF9933] shadow-[0_4px_14px_rgba(10,25,48,0.25)] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#12295A] sm:h-12 sm:w-12 sm:text-base">
              {step.number}
            </div>
          </motion.div>
        </div>

        {showLine && (
          <motion.div
            ref={line.ref}
            className="pointer-events-none absolute left-1/2 top-[3.25rem] bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#FF9933] via-[#2F6FED]/50 to-[#FF9933] sm:top-[3.75rem]"
            aria-hidden="true"
            initial={false}
            animate={{
              scaleY: line.progress,
              opacity: line.progress,
            }}
            transition={revealSnapTransition}
            style={{ transformOrigin: 'top center' }}
          />
        )}
      </div>

      <motion.div
        ref={card.ref}
        className="min-w-0 flex-1"
        initial={false}
        animate={{
          opacity: card.progress,
          y: 32 * (1 - card.progress),
        }}
        transition={revealSnapTransition}
      >
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 border border-[#12295A]/10 shadow-[0_4px_20px_rgba(10,25,48,0.04)] group-hover:border-[#FF9933]/50 group-hover:shadow-[0_12px_32px_rgba(10,25,48,0.08)] transition-all duration-300">
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider text-[#2F6FED] uppercase bg-[#2F6FED]/10 border border-[#2F6FED]/20 px-3 py-1 rounded-lg">
              {step.badge}
            </span>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FAF7F2] border border-[#12295A]/10 flex items-center justify-center shadow-2xs shrink-0">
              {step.icon}
            </div>
          </div>
          <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-[#0A1930] tracking-tight mb-1">
            {step.title}
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-[#FF9933] mb-3">
            {step.tagline}
          </p>
          <p className="text-sm sm:text-base text-[#161B22]/80 leading-relaxed font-normal">
            {step.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

interface OurProcessProps {
  onOpenQuoteModal: () => void;
}

export const OurProcess: React.FC<OurProcessProps> = ({ onOpenQuoteModal }) => {
  const ctaReveal = useRevealFromBottom<HTMLDivElement>();

  return (
    <section
      id="process"
      className="relative w-full py-20 sm:py-28 lg:py-32 bg-[#FAF7F2] text-[#161B22] overflow-hidden"
      aria-label="How We Make Your Packaging"
    >
      <div
        className="absolute top-1/4 -left-32 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-[#FF9933]/8 blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 -right-32 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-[#2F6FED]/8 blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <RevealFromBottom className="flex justify-center mb-4" rise={20}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF9933]/15 border border-[#FF9933]/30 text-[#0A1930] text-xs font-bold uppercase tracking-widest shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9933]" />
              <span>HOW IT WORKS</span>
            </div>
          </RevealFromBottom>
          <RevealFromBottom rise={36}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1930] tracking-tight leading-tight">
              Our 5-Step Production Process
            </h2>
          </RevealFromBottom>
          <RevealFromBottom className="mt-4" rise={28}>
            <p className="text-base sm:text-lg text-[#161B22]/75 leading-relaxed font-normal">
              From sizing and sample approval to printing and final delivery, here
              is how we make your packaging step-by-step.
            </p>
          </RevealFromBottom>
        </div>

        <div className="relative space-y-8 sm:space-y-10">
          {PROCESS_STEPS.map((step, index) => (
            <ProcessStepRow
              key={step.id}
              step={step}
              showLine={index < PROCESS_STEPS.length - 1}
            />
          ))}
        </div>

        <motion.div
          ref={ctaReveal.ref}
          initial={false}
          animate={{
            opacity: ctaReveal.progress,
            y: 36 * (1 - ctaReveal.progress),
          }}
          transition={{ duration: PROCESS_HEADER_ENTRANCE_S, ease: MOTION_EASE }}
          className="mt-12 sm:mt-16 pt-8 border-t border-[#12295A]/10 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left"
        >
          <div>
            <p className="font-heading font-bold text-base sm:text-lg text-[#0A1930]">
              Ready to start step 01 for your brand?
            </p>
            <p className="text-xs sm:text-sm text-[#161B22]/70 mt-0.5">
              Send us your product dimensions and our team will create your
              custom CAD dieline.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF9933] text-[#0A1930] font-bold text-sm shadow-[0_4px_16px_rgba(255,153,51,0.3)] hover:bg-[#FFB35C] hover:shadow-[0_8px_24px_rgba(255,153,51,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer shrink-0 w-full sm:w-auto"
          >
            <span>Get a Fast Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};