import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { entranceTransition } from './presets';

type PageEnterProps = {
  children: React.ReactNode;
  className?: string;
};

/** Subtle fade on route change for inner pages (not home hero). */
export function PageEnter({ children, className }: PageEnterProps) {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (location.pathname !== '/') {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }, [location.pathname, reduceMotion]);

  if (reduceMotion || location.pathname === '/') {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      key={location.pathname}
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={entranceTransition(0.02)}
    >
      {children}
    </motion.div>
  );
}