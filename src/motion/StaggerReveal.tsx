import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MOTION_EASE, motionDurations, scrollViewport } from './presets';

type StaggerRevealProps = {
  children: React.ReactNode;
  className?: string;
};

export function StaggerReveal({ children, className }: StaggerRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={scrollViewport}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: motionDurations.stagger, delayChildren: 0.05 },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = React.PropsWithChildren<{
  className?: string;
}>;

export function StaggerItem({ children, className }: StaggerItemProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: motionDurations.scroll, ease: MOTION_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}