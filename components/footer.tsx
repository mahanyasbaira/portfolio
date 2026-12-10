'use client';

import { useEffect, useRef } from 'react';
import { profile } from '@/content/profile';
import { CurrentYear } from '@/components/current-year';

// The front range with Horsetooth's notched twin top, in a 1440x200 box.
const RIDGE =
  'M0 150 C120 140 230 128 330 122 L690 110 C752 106 796 98 826 88 L842 70 L856 69 L864 83 L873 83 L884 65 L899 65 L914 89 C962 97 1042 107 1142 117 C1262 129 1362 140 1440 144';

// The name rises from behind the ridge like a sunrise as the footer scrolls in, and the ridge
// line draws itself from left to right. A slow glint of light keeps running along the ridge.
export function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const word = wordRef.current;
    const line = lineRef.current;
    if (!root || !word || !line) return;

    const apply = (p: number) => {
      word.style.transform = `translateY(${(1 - p) * 55}%)`;
      word.style.opacity = String(0.25 + p * 0.75);
      line.style.strokeDashoffset = String(1000 * (1 - p));
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply(1);
      return;
    }

    const target = () => {
      const r = root.getBoundingClientRect();
      return Math.min(1, Math.max(0, (window.innerHeight - r.top) / r.height));
    };

    let shown = target();
    let frame = 0;
    apply(shown);

    // Eased toward the scroll position, so a snap to the bottom still reads as a rise.
    const tick = () => {
      const goal = target();
      shown += (goal - shown) * 0.12;
      apply(shown);
      frame = Math.abs(goal - shown) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const first = profile.name.split(' ')[0].toLowerCase();

  return (
    <footer ref={rootRef} className="relative mt-16 overflow-hidden">
      <div aria-hidden className="relative h-[clamp(150px,24vw,330px)] select-none">
        <svg
          className="absolute inset-x-0 bottom-0 h-[80%] w-full opacity-80"
          viewBox="0 0 1440 200"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            fill="var(--ridge-far)"
            d="M0 132 L70 104 L130 116 L210 74 L270 90 L340 50 L395 64 L455 30 L500 27 L545 50 L625 40 L705 76 L785 54 L860 84 L940 60 L1020 90 L1100 68 L1185 96 L1265 76 L1350 102 L1440 88 V200 H0 Z"
          />
        </svg>
        <p
          ref={wordRef}
          className="footer-word absolute inset-x-0 bottom-[6%] whitespace-nowrap text-center font-bold leading-[0.8] tracking-tight will-change-transform"
        >
          {first}
        </p>
        <svg
          className="absolute inset-x-0 bottom-0 h-[62%] w-full"
          viewBox="0 0 1440 200"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="ridge-line" x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="var(--cyan)" stopOpacity="0" />
              <stop offset="0.5" stopColor="var(--cyan)" />
              <stop offset="1" stopColor="var(--green)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${RIDGE} V200 H0 Z`} fill="var(--ridge-near)" />
          <path
            ref={lineRef}
            d={RIDGE}
            fill="none"
            stroke="url(#ridge-line)"
            strokeWidth="1.5"
            pathLength={1000}
            strokeDasharray="1000"
            strokeDashoffset="1000"
          />
          <path
            className="ridge-glint"
            d={RIDGE}
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={1000}
          />
        </svg>
      </div>
      <div className="relative bg-[var(--ridge-near)] pb-28 text-center text-sm text-muted md:pb-24">
        <p>
          &copy; <CurrentYear /> {profile.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
