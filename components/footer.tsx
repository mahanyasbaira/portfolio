'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { profile } from '@/content/profile';
import { CurrentYear } from '@/components/current-year';

const pages = [
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const elsewhere = [
  { href: profile.links.linkedin, label: 'LinkedIn' },
  { href: profile.links.github, label: 'GitHub' },
  { href: profile.links.devpost, label: 'Devpost' },
];

// A painted dusk over Horsetooth and the reservoir. The camera pushes in slowly as the footer
// scrolls into view, the painting leans a little toward the cursor, and snow drifts across it
// while a few stars come out over the ridge.
export function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    if (!root || !scene || !canvas) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');

    let push = 0;
    let pushGoal = 0;
    const lean = { x: 0, y: 0 };
    let leanGoal = { x: 0, y: 0 };
    let visible = false;
    let frame = 0;
    let last = 0;

    const flakes = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.6,
      speed: 0.008 + Math.random() * 0.02,
      sway: Math.random() * Math.PI * 2,
    }));
    const stars = Array.from({ length: 40 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.35,
      r: 0.4 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
    }));

    const size = () => {
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
    };

    const progress = () => {
      const r = root.getBoundingClientRect();
      return Math.min(1, Math.max(0, (window.innerHeight - r.top) / r.height));
    };

    const draw = (now: number) => {
      push += (pushGoal - push) * 0.06;
      lean.x += (leanGoal.x - lean.x) * 0.05;
      lean.y += (leanGoal.y - lean.y) * 0.05;
      scene.style.transform = `translate3d(${lean.x * -14}px, ${lean.y * -8}px, 0) scale(${1.12 - push * 0.08})`;

      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const t = now / 1000;
      const dpr = w / Math.max(1, canvas.clientWidth);
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.3 + s.phase));
        ctx.fillStyle = `rgba(235,242,255,${a})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const f of flakes) {
        f.y += f.speed / 30;
        if (f.y > 1.02) {
          f.y = -0.02;
          f.x = Math.random();
        }
        const x = (f.x + Math.sin(t * 0.6 + f.sway) * 0.01 - lean.x * 0.01 * f.r) * w;
        ctx.fillStyle = `rgba(255,255,255,${0.25 + f.r * 0.15})`;
        ctx.beginPath();
        ctx.arc(x, f.y * h, f.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 33) return;
      last = now;
      draw(now);
    };
    const start = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    size();
    if (reduce) {
      push = pushGoal = 1;
      draw(0);
      return;
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(root);

    const onScroll = () => {
      pushGoal = progress();
    };
    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      leanGoal = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', size);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <footer ref={rootRef} className="relative mt-16 overflow-hidden text-white">
      <div className="relative min-h-[600px] md:aspect-[16/8] md:min-h-0">
        <div aria-hidden className="footer-fade absolute inset-0 overflow-hidden">
          <div
            ref={sceneRef}
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            style={{ backgroundImage: 'url(/images/footer-horsetooth.webp)', transform: 'scale(1.12)' }}
          />
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
          <div className="footer-scrim absolute inset-0" />
        </div>

        <div className="container-page relative grid grid-cols-2 gap-8 pt-32 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10 md:pt-40">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-lg font-bold">
              mahanyas<span className="text-[#9fc2ff]">.dev</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-white/75">
              Computer science student at Colorado State University, in Fort Collins.
            </p>
          </div>
          <FooterColumn title="Pages">
            {pages.map((p) => (
              <FooterLink key={p.href} href={p.href}>
                {p.label}
              </FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn title="Elsewhere">
            {elsewhere.map((p) => (
              <FooterLink key={p.href} href={p.href} external>
                {p.label}
              </FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn title="Reach me">
            <FooterLink href={`mailto:${profile.email}`}>Email</FooterLink>
            <FooterLink href={profile.links.resume}>Resume (PDF)</FooterLink>
          </FooterColumn>
        </div>

        <p className="absolute inset-x-0 bottom-0 pb-24 text-center text-xs text-white/70 md:pb-8">
          &copy; <CurrentYear /> {profile.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold text-white/55">{title}</p>
      <ul className="mt-3 space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, external, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  const className = 'text-white/85 transition-colors hover:text-white focus-visible:text-white';
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>
          {children}
        </Link>
      )}
    </li>
  );
}
