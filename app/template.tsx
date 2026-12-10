'use client';
import { useEffect, useState, type ReactNode } from 'react';

let firstLoad = true;

// Transição de página: a cortina preta descobre a nova página (600ms, ease-in-out).
export default function Template({ children }: { children: ReactNode }) {
  const [animate] = useState(() => !firstLoad);
  useEffect(() => {
    firstLoad = false;
  }, []);
  return (
    <>
      {animate && <div aria-hidden className="page-curtain" />}
      {children}
    </>
  );
}
