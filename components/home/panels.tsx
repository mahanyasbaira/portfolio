'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLenis } from '@/components/smooth-scroll';
import { cn } from '@/lib/utils';
import type { GuideLine } from '@/content/guide';
import { ParrotGuide } from '@/components/home/parrot-guide';

export type PanelDef = { id: string; label: string; content: ReactNode };

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// Full-screen panels. On a wheel or trackpad, one gesture glides to exactly the next panel.
// Stepping stays off when a panel is taller than the screen, so nothing gets skipped.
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

  // One wheel gesture moves exactly one stop. Trackpads keep firing small "inertia" events for a
  // second after a flick, so those are swallowed until the glide ends and the wheel goes quiet.
  useEffect(() => {
    if (!lenis) return;
    let moving = false;
    let lastWheel = 0;
    let lastAbs = 0;
    let release = 0;
    let goal = 0;

    const stops = () => {
      const tops = refs.current.filter(Boolean).map((el) => (el as HTMLElement).offsetTop);
      return [...tops, document.documentElement.scrollHeight - window.innerHeight];
    };
    // Checked on every event, so late-loading images or a resized window never leave it stale.
    const enabled = () =>
      window.matchMedia('(min-width: 768px)').matches &&
      refs.current.every((el) => el && el.offsetHeight <= window.innerHeight + 2);
    const step = (dir: 1 | -1) => {
      const list = stops();
      const y = window.scrollY;
      // Step from the nearest stop, so a glide that has not quite settled still counts as arrived.
      let here = 0;
      list.forEach((s, i) => {
        if (Math.abs(s - y) < Math.abs(list[here] - y)) here = i;
      });
      const target = list[here + dir];
      if (target === undefined || Math.abs(target - y) < 2) return false;
      moving = true;
      goal = target;
      window.clearTimeout(release);
      release = window.setTimeout(() => {
        moving = false;
      }, 1100);
      lenis.scrollTo(target, {
        duration: 0.9,
        easing: easeOutExpo,
        force: true,
        onComplete: () => {
          moving = false;
        },
      });
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      if (!enabled()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const now = performance.now();
      const abs = Math.abs(e.deltaY);
      const quiet = now - lastWheel > 160;
      // A fresh swipe during leftover inertia shows up as a sudden jump in speed.
      const fresh = quiet || abs > lastAbs * 1.6 + 6;
      lastWheel = now;
      lastAbs = abs;
      // A new swipe counts once the last glide is nearly home, so quick swipes never feel ignored.
      const busy = moving && Math.abs(goal - window.scrollY) > window.innerHeight * 0.2;
      if (busy || !fresh || abs < 2) return;
      step(e.deltaY > 0 ? 1 : -1);
    };
    const onKey = (e: KeyboardEvent) => {
      if (!enabled() || (moving && Math.abs(goal - window.scrollY) > window.innerHeight * 0.2)) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement)?.isContentEditable) return;
      const down = ['ArrowDown', 'PageDown', ' '].includes(e.key) && !e.shiftKey;
      const up = ['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
      if ((down && step(1)) || (up && step(-1))) e.preventDefault();
    };

    // Lenis also hears every wheel event and would nudge the page by the raw delta, cutting a glide
    // short. While stepping is on, the stepper owns the wheel and Lenis only runs the glides.
    const previous = lenis.options.virtualScroll;
    lenis.options.virtualScroll = (data) =>
      data.event.type === 'wheel' && enabled() ? false : (previous?.(data) ?? true);

    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('keydown', onKey);
    return () => {
      lenis.options.virtualScroll = previous;
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(release);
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
