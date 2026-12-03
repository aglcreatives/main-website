import React from 'react';
import { ScrollReveal } from './ScrollReveal';

type ProductPageSectionProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/** Shared scroll-in block for every product detail route. */
export function ProductPageSection({ children, className, delay = 0 }: ProductPageSectionProps) {
  return (
    <ScrollReveal as="section" className={className} delay={delay}>
      {children}
    </ScrollReveal>
  );
}