'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const TARGETS = 'h1, h2, h3, p, li, img, .card, .btn';

// Content flows in from below as it scrolls into view, a beat apart, and flows in again when it
// comes back from below. Cards keep a slight drift against the scroll so the page never sits still.
export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const main = document.querySelector('main');
    if (!main) return;
    const items = Array.from(main.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => {
      if (el.classList.contains('sr-only') || el.closest('[data-no-flow]')) return false;
      const card = el.parentElement?.closest('.card, .btn');
      return !card;
    });
    items.forEach((el) => el.classList.add('flow'));

    const observer = new IntersectionObserver(
      (entries) => {
        let batch = 0;
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.style.transitionDelay = `${Math.min(batch++ * 60, 360)}ms`;
            el.classList.add('flow-in');
          } else if (entry.boundingClientRect.top > 0) {
            el.style.transitionDelay = '0ms';
            el.classList.remove('flow-in');
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    items.forEach((el) => observer.observe(el));

    const cards = items.filter((el) => el.classList.contains('card'));
    let raf = 0;
    const drift = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      for (const c of cards) {
        const r = c.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        const off = (r.top + r.height / 2 - mid) / window.innerHeight;
        c.style.setProperty('--drift', `${(off * -14).toFixed(1)}px`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(drift);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    drift();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      items.forEach((el) => {
        el.classList.remove('flow', 'flow-in');
        el.style.removeProperty('--drift');
        el.style.transitionDelay = '';
      });
    };
  }, [pathname]);

  return null;
}
