import React, { useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { RevealFromBottom } from '../motion';
import {
  revealSnapTransition,
  useRevealFromBottom,
} from '../motion/useRevealFromBottom';
import { Palette, Printer, Leaf, Clock, Check } from 'lucide-react';

const CARD_ENTRANCE_OFFSET_X = 56;

interface FeatureItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  highlights: string[];
}

const FEATURES: FeatureItem[] = [
  {
    id: 'feature-01',
    tag: 'CUSTOM SIZES & DIELINES',
    title: 'Custom Box Design',
    description: 'We make packaging to fit your exact product dimensions, keeping items protected during shipping and looking sharp on shelves.',
    icon: <Palette className="w-6 h-6 text-[#FF9933]" />,
    highlights: ['Free CAD dieline files (.AI / .PDF)', 'White sample boxes for size testing', 'Paper and board options for any budget'],
  },
  {
    id: 'feature-02',
    tag: 'PRINT QUALITY',
    title: 'Sharp, Accurate Printing',
    description: 'Clean offset and digital printing with accurate CMYK and Pantone color matching so your brand looks consistent across every run.',
    icon: <Printer className="w-6 h-6 text-[#FF9933]" />,
    highlights: ['Accurate CMYK and Pantone colors', 'Gold/silver foil stamping & spot UV', 'Matte, gloss, and soft-touch finishes'],
  },
  {
    id: 'feature-03',
    tag: 'ECO-FRIENDLY',
    title: 'Recyclable Materials',
    description: 'We use FSC-certified kraft paper, recyclable corrugated board, and eco-friendly inks that protect your products and reduce waste.',
    icon: <Leaf className="w-6 h-6 text-[#FF9933]" />,
    highlights: ['FSC-certified kraft paper and card', '100% recyclable corrugated board', 'Plastic-free packaging options'],
  },
  {
    id: 'feature-04',
    tag: 'RELIABLE DELIVERY',
    title: 'On-Time Dispatch',
    description: 'Clear production timelines, strict quality checks before shipping, and dependable dispatch so you never miss a restock date.',
    icon: <Clock className="w-6 h-6 text-[#FF9933]" />,
    highlights: ['Clear timelines with no hidden delays', 'Sample approval before mass printing', 'Carefully packed to prevent damage'],
  },
];

interface WhyCardProps {
  feature: FeatureItem;
  index: number;
}

const WhyCard: React.FC<WhyCardProps> = ({ feature, index }) => {
  const reduceMotion = useReducedMotion();
  const { ref, progress } = useRevealFromBottom<HTMLDivElement>();
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const fromLeft = index % 2 === 0 ? -CARD_ENTRANCE_OFFSET_X : CARD_ENTRANCE_OFFSET_X;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 260 };
  const smoothRotateX = useSpring(rotateX, springConfig);
  const smoothRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const rX = ((mouseY / rect.height) - 0.5) * -12;
    const rY = ((mouseX / rect.width) - 0.5) * 12;
    rotateX.set(rX);
    rotateY.set(rY);
  };

  const p = reduceMotion ? 1 : progress;

  return (
    <motion.div
      ref={ref}
      className="perspective-1000 w-full"
      initial={false}
      animate={{
        opacity: p,
        x: fromLeft * (1 - p),
        y: 40 * (1 - p),
      }}
      transition={revealSnapTransition}
      style={{
        pointerEvents: p < 0.06 ? 'none' : undefined,
        visibility: p > 0.02 ? 'visible' : 'hidden',
      }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          rotateX.set(0);
          rotateY.set(0);
        }}
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{ y: isHovered ? -6 : 0 }}
        transition={{ y: { duration: 0.25, ease: 'easeOut' } }}
        className="relative h-full p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#12295A]/10 shadow-[0_4px_16px_rgba(10,25,48,0.04)] hover:shadow-[0_16px_36px_rgba(10,25,48,0.1)] hover:border-[#2F6FED]/35 transition-shadow duration-300 flex flex-col justify-between overflow-hidden group cursor-pointer"
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div className="w-14 h-14 rounded-2xl bg-[#FF9933]/12 border border-[#FF9933]/25 flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:bg-[#FF9933]/20 group-hover:border-[#FF9933]/50 transition-all duration-300">
              {feature.icon}
            </div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#12295A]/50 bg-[#FAF7F2] px-2.5 py-1 rounded-md border border-[#12295A]/8">
              0{index + 1}
            </span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#2F6FED] font-sans">
            {feature.tag}
          </span>
          <h3 className="font-heading text-2xl sm:text-[26px] font-bold text-[#0A1930] mt-1 mb-3 tracking-tight group-hover:text-[#12295A] transition-colors">
            {feature.title}
          </h3>
          <p className="text-[#161B22]/75 text-sm sm:text-[15px] leading-relaxed mb-6 font-normal">
            {feature.description}
          </p>
        </div>
        <div className="relative z-10 pt-4 border-t border-[#12295A]/8 space-y-2 mt-auto">
          {feature.highlights.map((highlight, hIdx) => (
            <div
              key={hIdx}
              className="flex items-center gap-2 text-xs font-medium text-[#12295A]/85"
            >
              <div className="w-4 h-4 rounded-full bg-[#FF9933]/15 flex items-center justify-center text-[#FF9933] shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </div>
              <span className="group-hover:text-[#0A1930] transition-colors">
                {highlight}
              </span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-[#2F6FED]/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.div>
    </motion.div>
  );
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-agl"
      className="relative py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div
        className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-[#2F6FED]/8 blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -left-20 w-80 h-80 rounded-full bg-[#FF9933]/8 blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
        <RevealFromBottom className="mb-3.5 flex justify-center" rise={20}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF9933]/15 border border-[#FF9933]/30 text-[#0A1930] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#FF9933]" />
            <span className="text-xs font-bold uppercase tracking-widest font-sans">
              WHY CHOOSE US
            </span>
          </div>
        </RevealFromBottom>

        <RevealFromBottom rise={32}>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1930] tracking-tight leading-[1.12]">
            Why Businesses Choose AGL Creatives
          </h2>
        </RevealFromBottom>

        <RevealFromBottom className="mt-3.5" rise={28}>
          <p className="text-[#161B22]/75 text-base sm:text-lg font-normal max-w-2xl mx-auto leading-relaxed">
            We combine sturdy materials, accurate printing, and reliable delivery so your packaging is always ready when you need it.
          </p>
        </RevealFromBottom>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {FEATURES.map((feature, idx) => (
          <WhyCard key={feature.id} feature={feature} index={idx} />
        ))}
      </div>
    </section>
  );
};