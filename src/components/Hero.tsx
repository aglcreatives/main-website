import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MOTION_EASE, entranceTransition } from '../motion/presets';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

const SLIDES = [
  { eyebrow: 'Premium packaging solutions', title: 'Packaging that arrives with purpose.', copy: 'Strong, considered boxes, bags, and finishing touches built to protect your product and make every delivery feel like your brand.', image: '/images/hero/kraft-mailer-studio.png', imagePosition: 'object-left', alt: 'Burgundy premium boxes and paper bags in a studio' },
  { eyebrow: 'Premium folding cartons', title: 'Shelf presence, made tangible.', copy: 'From first sketch to finished carton, we shape memorable packaging for products that deserve a second look.', image: '/images/hero/folding-cartons-studio.png', imagePosition: 'object-center', alt: 'Warm toned folding cartons in a product studio' },
  { eyebrow: 'Retail bags and finishing', title: 'Every detail carries your brand.', copy: 'Thoughtful bags, sleeves, labels, and finishing touches that bring a complete retail experience together.', image: '/images/hero/sustainable-retail-studio.png', imagePosition: 'object-center', alt: 'Sustainable retail packaging arranged on a green studio set' },
];

const HERO_TYPEWRITER_MS = 42;
const HERO_FIRST_SLIDE_HOLD_MS = 5000;
const HERO_SLIDE_INTERVAL_MS = 5000;
const HERO_CONTENT_RISE_PX = 72;
const HERO_CONTENT_ENTRANCE_S = 0.72;

function prefersReducedMotionNow() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const skipBackgroundEntranceRef = useRef(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [contentEntranceDone, setContentEntranceDone] = useState(() =>
    prefersReducedMotionNow(),
  );
  const [initialTitleTyped, setInitialTitleTyped] = useState(() =>
    prefersReducedMotionNow(),
  );
  const [typedTitle, setTypedTitle] = useState(() =>
    prefersReducedMotionNow() ? SLIDES[0].title : '',
  );
  const typewriterTimerRef = useRef<number | null>(null);
  const carouselIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    skipBackgroundEntranceRef.current = false;
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setContentEntranceDone(true);
      setTypedTitle(SLIDES[0].title);
      setInitialTitleTyped(true);
    }
  }, [reduceMotion]);

  useEffect(() => {
    if (!contentEntranceDone || initialTitleTyped) return;
    if (reduceMotion) return;

    const fullTitle = SLIDES[0].title;
    if (typedTitle.length >= fullTitle.length) {
      setInitialTitleTyped(true);
      return;
    }

    typewriterTimerRef.current = window.setTimeout(() => {
      setTypedTitle(fullTitle.slice(0, typedTitle.length + 1));
    }, HERO_TYPEWRITER_MS);

    return () => {
      if (typewriterTimerRef.current !== null) {
        window.clearTimeout(typewriterTimerRef.current);
      }
    };
  }, [typedTitle, initialTitleTyped, contentEntranceDone, reduceMotion]);

  useEffect(() => {
    if (!initialTitleTyped) return;

    const startCarousel = () => {
      setActiveSlide((current) => (current + 1) % SLIDES.length);
      carouselIntervalRef.current = window.setInterval(
        () => setActiveSlide((current) => (current + 1) % SLIDES.length),
        HERO_SLIDE_INTERVAL_MS,
      );
    };

    const firstAdvanceTimer = window.setTimeout(
      startCarousel,
      HERO_FIRST_SLIDE_HOLD_MS,
    );

    return () => {
      window.clearTimeout(firstAdvanceTimer);
      if (carouselIntervalRef.current !== null) {
        window.clearInterval(carouselIntervalRef.current);
        carouselIntervalRef.current = null;
      }
    };
  }, [initialTitleTyped]);

  const goToSlide = (index: number) => {
    if (!initialTitleTyped) {
      setTypedTitle(SLIDES[0].title);
      setInitialTitleTyped(true);
    }
    setActiveSlide(index);
  };

  const slide = SLIDES[activeSlide];
  const heroTitle =
    !initialTitleTyped && activeSlide === 0 ? typedTitle : slide.title;
  const showTypewriterCaret =
    !initialTitleTyped && activeSlide === 0 && typedTitle.length > 0;

  const backgroundInitial =
    skipBackgroundEntranceRef.current ? false : { opacity: 0, scale: 1.025 };

  return (
    <section id="home" className="relative h-[100dvh] min-h-[100svh] overflow-hidden bg-[#f2eee7]">
      <AnimatePresence>
        <motion.div
          key={slide.image}
          initial={backgroundInitial}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img src={slide.image} alt={slide.alt} className={`h-full w-full object-cover ${slide.imagePosition}`} />
          <div className="absolute inset-0 bg-[#0A1930]/10" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081426]/72 via-[#081426]/38 to-transparent" aria-hidden="true" />
        </motion.div>
      </AnimatePresence>

      <motion.div
        className="relative z-10 mx-auto flex h-[100dvh] min-h-[100svh] max-w-7xl flex-col justify-center px-4 pb-28 pt-32 sm:px-6 sm:pt-36 lg:px-8"
        initial={reduceMotion ? false : { opacity: 0, y: HERO_CONTENT_RISE_PX }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: HERO_CONTENT_ENTRANCE_S, ease: MOTION_EASE }
        }
        onAnimationComplete={() => {
          if (!reduceMotion) setContentEntranceDone(true);
        }}
      >
        <div className="max-w-2xl text-white">
          <p className="mb-5 inline-flex items-center border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] backdrop-blur-sm">
            {slide.eyebrow}
          </p>

          <h1
            className="font-heading text-5xl font-bold leading-[1.03] sm:text-6xl lg:text-7xl"
            aria-live={!initialTitleTyped ? 'polite' : 'off'}
          >
            {heroTitle}
            {showTypewriterCaret ? (
              <span
                className="ml-0.5 inline-block w-[3px] animate-pulse bg-[#FF9933] align-middle motion-reduce:animate-none motion-reduce:opacity-70"
                style={{ height: '0.85em' }}
                aria-hidden="true"
              />
            ) : null}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/88 sm:text-lg">
            {slide.copy}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onOpenQuoteModal} className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#FF9933] px-6 py-3 font-bold text-[#0A1930] transition-colors hover:bg-[#FFB35C]">Get a free quote <ArrowRight className="h-4 w-4" /></button>
            <button type="button" onClick={() => navigate('/products')} className="inline-flex min-h-12 items-center justify-center border border-white/50 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15">View product formats</button>
          </div>
        </div>

        <motion.div
          className="absolute bottom-7 left-0 right-0 mx-auto flex max-w-7xl px-4 sm:px-6 lg:px-8"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : entranceTransition(HERO_CONTENT_ENTRANCE_S * 0.35)
          }
        >
          <div className="flex gap-2" role="tablist" aria-label="Hero slides">
            {SLIDES.map((item, index) => (
              <button
                key={item.image}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`Show slide ${index + 1}`}
                onClick={() => goToSlide(index)}
                className={`h-1.5 transition-all ${activeSlide === index ? 'w-12 bg-[#FF9933]' : 'w-6 bg-white/55 hover:bg-white'}`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};