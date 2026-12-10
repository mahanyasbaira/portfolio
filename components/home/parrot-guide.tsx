'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Volume2, VolumeX, X } from 'lucide-react';
import type { GuideLine } from '@/content/guide';
import { cn } from '@/lib/utils';
import { findPerch, type Perch } from './perch';
import { Breeze } from './breeze';

const SIZE = 96;

function Parrot({ flying, talking }: { flying: boolean; talking: boolean }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={SIZE}
      height={SIZE}
      className={cn('parrot', flying && 'parrot-flying', talking && 'parrot-talking')}
    >
      <defs>
        <radialGradient id="conure-body" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffe266" />
          <stop offset="60%" stopColor="#fcc419" />
          <stop offset="100%" stopColor="#e89a0c" />
        </radialGradient>
        <radialGradient id="conure-head" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffe680" />
          <stop offset="70%" stopColor="#ffc72c" />
          <stop offset="100%" stopColor="#f29a1d" />
        </radialGradient>
        <linearGradient id="conure-wing" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#f6cf2f" />
          <stop offset="35%" stopColor="#a9c43a" />
          <stop offset="75%" stopColor="#5f9a32" />
          <stop offset="100%" stopColor="#2f6b3a" />
        </linearGradient>
        <linearGradient id="conure-tail" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9c23a" />
          <stop offset="55%" stopColor="#6c9d36" />
          <stop offset="100%" stopColor="#2f5f78" />
        </linearGradient>
      </defs>
      <g className="parrot-wing parrot-wing-far">
        <path d="M60 50 C44 40 28 46 22 64 C36 64 52 62 63 56 Z" fill="#4e8a2e" />
      </g>
      <path d="M46 74 L12 112 L22 115 L54 80 Z" fill="url(#conure-tail)" />
      <path d="M50 76 L22 116 L30 117 L57 82 Z" fill="#8fb43a" />
      <ellipse cx="58" cy="62" rx="20" ry="27" transform="rotate(-25 58 62)" fill="url(#conure-body)" />
      <ellipse cx="65" cy="70" rx="11" ry="18" transform="rotate(-25 65 70)" fill="#ffb347" opacity="0.75" />
      <g className="parrot-head">
        <circle cx="74" cy="34" r="15" fill="url(#conure-head)" />
        <ellipse cx="82" cy="40" rx="7" ry="5" fill="#ff8a3d" opacity="0.55" />
        <circle cx="80" cy="33" r="5" fill="#f1ece0" />
        <g className="parrot-pupil">
          <circle cx="80" cy="33" r="2.6" fill="#19191d" />
          <circle cx="80.8" cy="32.2" r="0.8" fill="#fff" />
        </g>
        <path d="M86 31 C99 29 101 41 94 45 C91 41 88 38 84 37 Z" fill="#2f2f34" />
        <path d="M88 31.5 C93 31 96 33 97 36" stroke="#5a5a62" strokeWidth="1" fill="none" strokeLinecap="round" />
        <path className="parrot-jaw" d="M85 39 C90 40 93 43 92 47 C89 47 86 44 84 41 Z" fill="#3d3d44" />
      </g>
      <g className="parrot-wing parrot-wing-near">
        <path d="M60 48 C40 45 26 62 28 86 C44 80 57 69 63 56 Z" fill="url(#conure-wing)" />
        <path d="M54 54 C42 58 35 68 33 79" stroke="#2f6b3a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M58 58 C49 63 43 70 40 78" stroke="#2f6b3a" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M60 50 C52 51 46 55 43 60" stroke="#ffe066" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
      <path d="M62 88 L60 96 M68 86 L68 95" stroke="#7d7f86" strokeWidth="3" strokeLinecap="round" className="parrot-feet" />
    </svg>
  );
}

type Point = { x: number; y: number };

function bezier(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// A parrot that narrates the home page in third person. When a new panel settles it looks for the
// biggest open patch beside the content, flies there on a curved path, and talks in a bubble.
export function ParrotGuide({ lines, active }: { lines: GuideLine[]; active: number }) {
  const birdRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const breezeRef = useRef<Breeze | null>(null);
  const posRef = useRef<Point | null>(null);
  const [mounted, setMounted] = useState(false);
  const [flying, setFlying] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [perch, setPerch] = useState<Perch | null>(null);
  const [landed, setLanded] = useState(-1);
  const [words, setWords] = useState(0);
  const [sound, setSound] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    setMounted(true);
    setHidden(localStorage.getItem('guide-hidden') === '1');
    const mq = window.matchMedia('(max-width: 767px)');
    setPhone(mq.matches);
    setOpen(!mq.matches);
    const onChange = () => setPhone(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    breezeRef.current = new Breeze();
    return () => breezeRef.current?.destroy();
  }, [mounted]);

  const fly = useCallback((target: Perch, index: number) => {
    const bird = birdRef.current;
    if (!bird) return () => {};
    const to = { x: target.bird.x, y: target.bird.y };
    const from = posRef.current ?? { x: -SIZE * 1.5, y: Math.max(80, to.y - 160) };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const place = (p: Point, tilt = 0) => {
      bird.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${tilt}deg)`;
    };
    const settle = () => {
      posRef.current = to;
      place(to);
      setFlying(false);
      setFacingLeft(target.faceLeft);
      setPerch(target);
      setLanded(index);
      if (!reduce) breezeRef.current?.landing(to.x + SIZE / 2, to.y + SIZE * 0.85);
    };

    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    if (reduce || dist < 4) {
      settle();
      return () => {};
    }

    setPerch(null);
    setFlying(true);
    setFacingLeft(dx < 0);
    // Rise out of the old perch, swing over, and drop gently onto the new one.
    const lift = 60 + dist * 0.22;
    const c1 = { x: from.x + dx * 0.25, y: Math.min(from.y, to.y) - lift };
    const c2 = { x: to.x - dx * 0.2, y: to.y - lift * 0.55 };
    const duration = Math.min(2200, Math.max(1100, dist * 1.4));
    const start = performance.now();
    let raf = 0;
    let prev = from;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const p = bezier(from, c1, c2, to, ease(t));
      const vx = p.x - prev.x;
      const vy = p.y - prev.y;
      const heading = (Math.atan2(vy, Math.abs(vx) + 0.001) * 180) / Math.PI;
      place(p, Math.max(-24, Math.min(24, heading * 0.6)) * (vx < 0 ? -1 : 1));
      breezeRef.current?.trail(p.x + SIZE / 2, p.y + SIZE / 2, vx, vy);
      prev = p;
      if (t < 1) raf = requestAnimationFrame(step);
      else settle();
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Like a character that keeps an eye on you: while perched, the head turns toward the cursor,
  // the eye follows it, and the bird swaps sides when the cursor moves well past it.
  useEffect(() => {
    if (!mounted || hidden || flying) return;
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const bird = birdRef.current;
    const head = bird?.querySelector<SVGGElement>('.parrot-head');
    const pupil = bird?.querySelector<SVGGElement>('.parrot-pupil');
    if (!bird || !head || !pupil) return;
    let raf = 0;
    let target = { x: 0, y: 0 };
    let cur = { x: 0, y: 0 };
    let left = facingLeft;
    const onMove = (e: PointerEvent) => {
      const r = bird.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width * 0.6);
      const dy = e.clientY - (r.top + r.height * 0.3);
      if (!left && dx < -90) setFacingLeft((left = true));
      else if (left && dx > 90) setFacingLeft((left = false));
      const local = left ? -dx : dx;
      const angle = Math.atan2(dy, Math.max(Math.abs(local), 40)) * (180 / Math.PI);
      target = { x: Math.max(-28, Math.min(28, angle)), y: Math.max(-1, Math.min(1, local / 300)) };
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cur = { x: cur.x + (target.x - cur.x) * 0.15, y: cur.y + (target.y - cur.y) * 0.15 };
      head.style.transform = `rotate(${cur.x}deg)`;
      pupil.style.transform = `translate(${cur.y * 1.6}px, ${(cur.x / 28) * 1.6}px)`;
      raf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
      head.style.transform = '';
      pupil.style.transform = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, hidden, flying, perch]);

  // Wait for the snap scroll to settle, then pick a perch for the new panel and fly to it.
  useEffect(() => {
    if (!mounted || hidden) return;
    let cancelFlight = () => {};
    let timer = 0;
    const go = () => {
      cancelFlight();
      const panel = document.querySelector<HTMLElement>(`[data-index="${active}"]`);
      const text = lines[active]?.text ?? '';
      cancelFlight = fly(findPerch(panel, text, SIZE), active);
    };
    const wait = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(go, 180);
    };
    wait();
    window.addEventListener('scroll', wait, { passive: true });
    window.addEventListener('resize', wait);
    return () => {
      window.clearTimeout(timer);
      cancelFlight();
      window.removeEventListener('scroll', wait);
      window.removeEventListener('resize', wait);
    };
  }, [active, hidden, mounted, lines, fly]);

  // Speak: reveal the line word by word, paced to the recording when sound is on.
  useEffect(() => {
    const audio = audioRef.current;
    audio?.pause();
    setWords(0);
    const line = lines[landed];
    if (!line) return;
    const total = line.text.split(/\s+/).length;
    let msPerWord = 230;
    let cancelled = false;
    let timer = 0;
    const tick = (n: number) => {
      if (cancelled) return;
      setWords(n);
      if (n < total) timer = window.setTimeout(() => tick(n + 1), msPerWord);
    };
    if (audio && sound && line.audio) {
      audio.src = line.audio;
      audio.currentTime = 0;
      audio.onloadedmetadata = () => {
        if (audio.duration) msPerWord = (audio.duration * 1000) / total;
      };
      audio
        .play()
        .then(() => tick(1))
        .catch(() => {
          setSound(false);
          tick(1);
        });
    } else tick(1);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [landed, sound, lines]);

  const hide = () => {
    setHidden(true);
    localStorage.setItem('guide-hidden', '1');
    audioRef.current?.pause();
  };
  const show = () => {
    posRef.current = null;
    setHidden(false);
    localStorage.removeItem('guide-hidden');
  };

  if (!mounted) return null;

  if (hidden) {
    return createPortal(
      <button
        type="button"
        onClick={show}
        className="btn btn-secondary fixed bottom-5 left-5 z-40 h-10 px-3 text-xs"
        aria-label="Show the parrot guide"
      >
        Show guide
      </button>,
      document.body,
    );
  }

  const hasAudio = lines.some((l) => l.audio);
  const line = lines[landed];
  const allWords = line ? line.text.split(/\s+/) : [];
  const talking = !flying && words > 0 && words < allWords.length;
  // On phones the bubble would cover the text, so it waits for a tap on the parrot.
  const showBubble = Boolean(line && perch && !flying && (open || !phone));

  return createPortal(
    <>
      <audio ref={audioRef} preload="none" />
      <div
        ref={birdRef}
        className="fixed left-0 top-0 z-40 will-change-transform"
        style={{ width: SIZE, height: SIZE, transform: 'translate(-200px, -200px)' }}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Hide what the parrot is saying' : 'Show what the parrot is saying'}
          className={cn('block transition-transform duration-200 active:scale-95', facingLeft && '-scale-x-100')}
        >
          <Parrot flying={flying} talking={talking} />
        </button>
      </div>
      {showBubble && perch ? (
        <div
          role="status"
          aria-live="polite"
          className={cn('guide-bubble fixed z-40 rounded-2xl border border-line px-4 py-3 text-sm shadow-lg backdrop-blur-xl', `guide-tail-${perch.tail}`)}
          style={{
            left: perch.bubble.x,
            top: perch.bubble.y,
            width: perch.bubble.w,
            backgroundColor: 'color-mix(in srgb, var(--bg) 94%, transparent)',
          }}
        >
          <p className="sr-only">{line?.text}</p>
          <p aria-hidden className="pr-14 leading-relaxed">
            {allWords.map((w, i) => (
              <span key={`${landed}-${i}`} className={cn('guide-word', i < words && 'guide-word-on')}>
                {w}{' '}
              </span>
            ))}
          </p>
          <div className="absolute right-2 top-2 flex gap-1">
            {hasAudio ? (
              <button
                type="button"
                onClick={() => setSound((v) => !v)}
                aria-pressed={sound}
                aria-label={sound ? 'Mute the guide' : 'Play the guide out loud'}
                className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-bg-alt hover:text-fg"
              >
                {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
            ) : null}
            <button
              type="button"
              onClick={hide}
              aria-label="Hide the guide"
              className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-bg-alt hover:text-fg"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </>,
    document.body,
  );
}
