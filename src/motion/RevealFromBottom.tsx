import React from 'react';
import { motion } from 'motion/react';
import { revealSnapTransition, useRevealFromBottom } from './useRevealFromBottom';

type RevealFromBottomProps = {
  children: React.ReactNode;
  className?: string;
  rise?: number;
  fromLeft?: number;
  as?: 'div' | 'li' | 'section' | 'article';
};

export function RevealFromBottom({
  children,
  className,
  rise = 28,
  fromLeft = 0,
  as = 'div',
}: RevealFromBottomProps) {
  const { ref, progress } = useRevealFromBottom<HTMLElement>();
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      initial={false}
      animate={{
        opacity: progress,
        y: rise * (1 - progress),
        x: fromLeft * (1 - progress),
      }}
      transition={revealSnapTransition}
      style={{
        visibility: progress > 0.02 ? 'visible' : 'hidden',
        pointerEvents: progress < 0.06 ? 'none' : undefined,
      }}
    >
      {children}
    </Tag>
  );
}