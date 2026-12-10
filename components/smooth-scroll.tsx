'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

// Weighted, eased page scrolling on every page. Turned off for people who ask for reduced motion.
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const instance = new Lenis({ duration: 1.1, anchors: true });
    let frame = requestAnimationFrame(function loop(time) {
      instance.raf(time);
      frame = requestAnimationFrame(loop);
    });
    setLenis(instance);
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // A new page starts at the top. A link to one item (like /experience#cyber) then glides to that
  // item below the nav and briefly rings it, so the visitor sees what they clicked on.
  useEffect(() => {
    if (!lenis) return;
    lenis.scrollTo(0, { immediate: true });
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    const glide = window.setTimeout(() => {
      lenis.scrollTo(target, { offset: -140, duration: 1.2 });
      target.classList.add('is-target');
    }, 300);
    const unring = window.setTimeout(() => target.classList.remove('is-target'), 3200);
    return () => {
      window.clearTimeout(glide);
      window.clearTimeout(unring);
    };
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
