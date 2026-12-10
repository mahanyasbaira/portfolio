'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { SkillGroup } from '@/content/skills';
import { cn } from '@/lib/utils';

// Skills fall in as bubbles from the left, pile up and bump into each other,
// then each bubble flies to its pill in the grouped layout underneath.
// The grouped layout is the real content; the bubbles are only an overlay.

type Phase = 'waiting' | 'falling' | 'grouping' | 'done';

type Body = {
  key: string;
  label: string;
  group: string;
  shaky: boolean;
  r: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  spawnAt: number;
  // grouping targets, filled when the bubbles start flying home
  tx: number;
  ty: number;
  tw: number;
  th: number;
};

// Languages get the accent; every other group stays neutral so the pile reads as one set.
const groupColors: Record<string, string> = {
  languages: 'var(--green)',
  frameworks: 'var(--muted)',
  ai: 'var(--muted)',
  infra: 'var(--muted)',
  data: 'var(--muted)',
  practices: 'var(--muted)',
  security: 'var(--muted)',
};

const GRAVITY = 1800;
const FALL_MS = 3600;
const GROUP_MS = 1100;

export function SkillsPlayground({ groups }: { groups: SkillGroup[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef(new Map<string, HTMLDivElement>());
  const pillRefs = useRef(new Map<string, HTMLLIElement>());
  const [phase, setPhase] = useState<Phase>('waiting');
  const [runId, setRunId] = useState(0);

  const items = groups.flatMap((g) => g.items.map((label) => ({ key: `${g.id}:${label}`, label, group: g.id })));

  const run = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return () => {};
    const W = wrap.clientWidth;
    const small = W < 640;
    const start = performance.now();

    const bodies: Body[] = items.map((it, i) => {
      const r = Math.max(small ? 22 : 28, Math.min(small ? 40 : 52, it.label.length * (small ? 3.4 : 4.2) + 14));
      return {
        ...it,
        shaky: it.group === 'languages',
        r,
        // drop from the left side, a little spread so they tumble across
        x: r + Math.random() * W * (small ? 0.5 : 0.35),
        y: -r - Math.random() * 120,
        vx: 80 + Math.random() * 220,
        vy: 0,
        spawnAt: i * (small ? 45 : 55),
        tx: 0,
        ty: 0,
        tw: 0,
        th: 0,
      };
    });

    // make the drop zone tall enough that the settled pile fits inside it
    const area = bodies.reduce((sum, b) => sum + Math.PI * b.r * b.r, 0);
    const H = Math.max(wrap.clientHeight, Math.ceil(area / 0.6 / W) + 40);
    wrap.style.minHeight = `${H}px`;

    let raf = 0;
    let last = start;
    let grouping = false;
    let groupStart = 0;

    const place = (b: Body, w: number, h: number, radius: number, opacity: number) => {
      const el = bubbleRefs.current.get(b.key);
      if (!el) return;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.borderRadius = `${radius}px`;
      el.style.opacity = String(opacity);
      el.style.transform = `translate(${b.x - w / 2}px, ${b.y - h / 2}px)`;
    };

    const startGrouping = () => {
      grouping = true;
      groupStart = performance.now();
      setPhase('grouping');
      const box = wrap.getBoundingClientRect();
      for (const b of bodies) {
        const pill = pillRefs.current.get(b.key);
        if (!pill) continue;
        const p = pill.getBoundingClientRect();
        b.tx = p.left - box.left + p.width / 2;
        b.ty = p.top - box.top + p.height / 2;
        b.tw = p.width;
        b.th = p.height;
        // remember where the flight starts
        (b as Body & { sx: number; sy: number }).sx = b.x;
        (b as Body & { sx: number; sy: number }).sy = b.y;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const t = now - start;

      if (!grouping) {
        const live = bodies.filter((b) => t >= b.spawnAt);
        const steps = 4;
        const h = dt / steps;
        for (let s = 0; s < steps; s++) {
          for (const b of live) {
            b.vy += GRAVITY * h;
            if (b.shaky && t > 1200) {
              // languages jitter like they cannot sit still
              b.vx += (Math.random() - 0.5) * 900 * h * 10;
              b.vy -= Math.random() * 500 * h * 10;
            }
            b.vx *= 0.995;
            b.x += b.vx * h;
            b.y += b.vy * h;
            // a lid closes once a bubble has had time to fall in, so the pile stays in the box
            if (t > b.spawnAt + 700 && b.y - b.r < 0) {
              b.y = b.r;
              b.vy = Math.abs(b.vy) * 0.3;
            }
            if (b.y + b.r > H) {
              b.y = H - b.r;
              b.vy *= -0.45;
              b.vx *= 0.9;
            }
            if (b.x - b.r < 0) {
              b.x = b.r;
              b.vx *= -0.6;
            }
            if (b.x + b.r > W) {
              b.x = W - b.r;
              b.vx *= -0.6;
            }
          }
          // circle against circle: push apart and trade a bit of velocity
          for (let i = 0; i < live.length; i++) {
            for (let j = i + 1; j < live.length; j++) {
              const a = live[i];
              const c = live[j];
              const dx = c.x - a.x;
              const dy = c.y - a.y;
              const min = a.r + c.r;
              const d2 = dx * dx + dy * dy;
              if (d2 >= min * min || d2 === 0) continue;
              const d = Math.sqrt(d2);
              const nx = dx / d;
              const ny = dy / d;
              const overlap = (min - d) / 2;
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              c.x += nx * overlap;
              c.y += ny * overlap;
              const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
              if (rel < 0) {
                const impulse = -rel * 0.8;
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
                c.vx += impulse * nx;
                c.vy += impulse * ny;
              }
            }
          }
        }
        for (const b of bodies) {
          if (t >= b.spawnAt) place(b, b.r * 2, b.r * 2, b.r, 1);
        }
        if (t > FALL_MS) startGrouping();
      } else {
        const p = Math.min(1, (now - groupStart) / GROUP_MS);
        // ease out back: overshoots a touch so the pills snap into place
        const k = 1.4;
        const e = 1 + (k + 1) * Math.pow(p - 1, 3) + k * Math.pow(p - 1, 2);
        for (const b of bodies) {
          const s = b as Body & { sx: number; sy: number };
          b.x = s.sx + (b.tx - s.sx) * e;
          b.y = s.sy + (b.ty - s.sy) * e;
          const w = b.r * 2 + (b.tw - b.r * 2) * Math.min(1, e);
          const h = b.r * 2 + (b.th - b.r * 2) * Math.min(1, e);
          place(b, w, h, Math.min(w, h) / 2, 1);
        }
        if (p >= 1) {
          wrap.style.minHeight = '';
          setPhase('done');
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    setPhase('falling');
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      wrap.style.minHeight = '';
    };
    // items is derived from props that never change after mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      return;
    }
    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          stop = run();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(wrap);
    return () => {
      io.disconnect();
      stop?.();
    };
  }, [run, runId]);

  const animating = phase === 'falling' || phase === 'grouping';

  return (
    <div className="relative">
      <div ref={wrapRef} className="relative">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <div
              key={g.id}
              className={cn('card p-5 transition-opacity duration-500', phase === 'done' || phase === 'grouping' ? 'opacity-100' : 'opacity-0')}
            >
              <h3 className="mb-3 font-semibold">
                {g.label}
              </h3>
              <ul className="flex flex-wrap gap-2" aria-label={`${g.label} skills`}>
                {g.items.map((item) => (
                  <li
                    key={item}
                    ref={(el) => {
                      if (el) pillRefs.current.set(`${g.id}:${item}`, el);
                    }}
                    className={cn('pill', phase === 'done' ? 'opacity-100' : 'opacity-0')}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {animating ? (
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {items.map((it) => (
              <div
                key={it.key}
                ref={(el) => {
                  if (el) bubbleRefs.current.set(it.key, el);
                }}
                className="absolute left-0 top-0 flex items-center justify-center overflow-hidden whitespace-nowrap border-2 bg-bg px-1 text-center text-xs font-semibold opacity-0 shadow-sm"
                style={{ borderColor: groupColors[it.group], color: 'var(--fg)' }}
              >
                {it.label}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {phase === 'done' ? (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => {
              setPhase('waiting');
              setRunId((n) => n + 1);
            }}
            className="btn btn-secondary"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Drop them again
          </button>
        </div>
      ) : null}
    </div>
  );
}
