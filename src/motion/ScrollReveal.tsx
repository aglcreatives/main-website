import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { scrollTransition, scrollViewport } from './presets';

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: keyof typeof motionTags;
};

const motionTags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  aside: motion.aside,
  header: motion.header,
  footer: motion.footer,
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = 'div',
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();
  const Tag = motionTags[as];

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={scrollViewport}
      transition={scrollTransition(delay)}
    >
      {children}
    </Tag>
  );
}