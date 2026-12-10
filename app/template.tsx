'use client';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { EASE_ARR } from '@/lib/motion';

let firstLoad = true;

// Transição de página: a cortina preta descobre a nova página (600ms).
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [animate] = useState(() => !firstLoad);
  useEffect(() => {
    firstLoad = false;
  }, []);
  return (
    <>
      {animate && !reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 origin-top bg-black"
          style={{ zIndex: 'var(--z-curtain)' }}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0, transition: { duration: 0.6, ease: EASE_ARR.inOut, delay: 0.05 } }}
        />
      )}
      {children}
    </>
  );
}
