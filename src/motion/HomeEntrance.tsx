import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { entranceTransition } from './presets';
import { useHomeFirstVisit } from './useHomeFirstVisit';

type HomeEntranceProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** First home visit: fade/slide in on load. Other routes: no-op wrapper. */
export function HomeEntrance({ children, className, delay = 0, y = 22 }: HomeEntranceProps) {
  const reduceMotion = useReducedMotion();
  const { isFirstVisit } = useHomeFirstVisit();

  if (reduceMotion || !isFirstVisit) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={entranceTransition(delay)}
    >
      {children}
    </motion.div>
  );
}