'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Snap from 'lenis/snap';
import { useLenis } from '@/components/smooth-scroll';
import { cn } from '@/lib/utils';
import type { GuideLine } from '@/content/guide';
import { ParrotGuide } from '@/components/home/parrot-guide';

export type PanelDef = { id: string; label: string; content: ReactNode };

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// Full-screen panels. On a wheel or trackpad, one gesture glides to exactly the next panel.
// Snapping stays off when a panel is taller than the screen, so nothing gets skipped.
export function Panels({ panels, guide }: { panels: PanelDef[]; guide?: GuideLine[] }) {
  const lenis = useLenis();
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          setActive(index);
          setSeen((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
        }
      },
      { threshold: 0.55 },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lenis) return;
    let snap: Snap | null = null;

    const setup = () => {
      snap?.destroy();
      snap = null;
      const fits = refs.current.every((el) => el && el.offsetHeight <= window.innerHeight + 2);
      if (!fits || !window.matchMedia('(min-width: 768px)').matches) return;
      snap = new Snap(lenis, {
        type: 'lock',
        duration: 1,
        easing: easeOutExpo,
        debounce: 60,
        // The default only snaps when already halfway there, which makes small flicks feel dead.
        distanceThreshold: '100%',
      });
      snap.addElements(refs.current.filter(Boolean) as HTMLElement[], { align: ['start'] });
      // The footer sits under the last panel, so give it a stop of its own.
      snap.add(document.documentElement.scrollHeight - window.innerHeight);
    };

    setup();
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(setup, 200);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.clearTimeout(timer);
      snap?.destroy();
    };
  }, [lenis]);

  const goTo = (index: number) => {
    const el = refs.current[index];
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1, easing: easeOutExpo });
    else el.scrollIntoView();
  };

  return (
    <>
      {panels.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          aria-label={p.label}
          data-index={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="flex min-h-[100svh] items-center py-24"
        >
          <div className="reveal container-page w-full" data-in={seen.has(i) ? 'true' : 'false'}>
            {p.content}
          </div>
        </section>
      ))}

      <nav
        aria-label="Home sections"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {panels.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => goTo(i)}
            aria-current={active === i ? 'true' : undefined}
            className="group flex h-6 items-center gap-3 text-xs text-muted"
          >
            <span
              className={cn(
                'transition-opacity duration-200',
                active === i ? 'text-fg opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100',
              )}
            >
              {p.label}
            </span>
            <span
              aria-hidden
              className={cn(
                'block h-px w-6 origin-right bg-current transition-transform duration-300 ease-out',
                active === i ? 'scale-x-150 text-green' : 'scale-x-100',
              )}
            />
          </button>
        ))}
      </nav>
      {guide ? <ParrotGuide lines={guide} active={active} /> : null}
    </>
  );
}
