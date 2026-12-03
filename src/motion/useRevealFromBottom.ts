import { useMotionValueEvent, useScroll, useReducedMotion } from 'motion/react';
import { useRef, useState, type RefObject } from 'react';
import { MOTION_EASE } from './presets';

/** Reveal 0→1 as the element's start edge crosses viewport bottom → ~72% from top */
export const REVEAL_ENTER_OFFSET = ['start end', 'start 0.72'] as const;

export function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

export function scrollSegment(
  p: number,
  start: number,
  end: number,
  minSpan = 0.04,
) {
  const span = Math.max(end - start, minSpan);
  return clamp01((p - start) / span);
}

export function staggerFromParent(
  parentP: number,
  index: number,
  total: number,
  spread = 0.9,
) {
  const band = spread / Math.max(total, 1);
  const start = index * band;
  return scrollSegment(parentP, start, start + band + 0.05);
}

export const revealSnapTransition = { duration: 0.12, ease: MOTION_EASE };

export function useRevealFromBottom<T extends Element>(
  externalRef?: RefObject<T | null>,
) {
  const reduceMotion = useReducedMotion();
  const localRef = useRef<T | null>(null);
  const ref = (externalRef ?? localRef) as RefObject<T | null>;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [...REVEAL_ENTER_OFFSET],
  });
  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reduceMotion) {
      setProgress(latest > 0.04 ? 1 : 0);
      return;
    }
    setProgress(clamp01(latest));
  });

  return { ref, progress, reduceMotion };
}