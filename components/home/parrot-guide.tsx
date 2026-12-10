'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import type { GuideLine } from '@/content/guide';
import { cn } from '@/lib/utils';

const SIZE = 96;
const CAPTION_W = 640;

function Parrot({ flying }: { flying: boolean }) {
  return (
    <svg viewBox="0 0 120 120" width={SIZE} height={SIZE} className={cn('parrot', flying && 'parrot-flying')}>
      <path d="M46 74 L12 112 L22 115 L54 80 Z" fill="#1c4fe0" />
      <path d="M50 76 L22 116 L30 117 L57 82 Z" fill="#f5b83d" />
      <ellipse cx="58" cy="62" rx="20" ry="27" transform="rotate(-25 58 62)" fill="#2f6bff" />
      <ellipse cx="65" cy="70" rx="11" ry="18" transform="rotate(-25 65 70)" fill="#f5b83d" />
      <circle cx="74" cy="34" r="15" fill="#2f6bff" />
      <ellipse cx="80" cy="37" rx="8" ry="7" fill="#f4f6fb" />
      <circle cx="80" cy="33" r="2.6" fill="#19191d" />
      <circle cx="80.8" cy="32.2" r="0.8" fill="#fff" />
      <path d="M86 31 C99 29 101 44 91 49 C89 44 87 41 84 39 Z" fill="#2b2b30" />
      <g className="parrot-wing">
        <path d="M60 48 C40 45 26 62 28 86 C44 80 57 69 63 56 Z" fill="#1c4fe0" />
        <path d="M54 54 C42 58 35 68 33 79" stroke="#5b93ff" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M58 58 C49 63 43 70 40 78" stroke="#5b93ff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
      <path d="M62 88 L60 96 M68 86 L68 95" stroke="#55607a" strokeWidth="3" strokeLinecap="round" className="parrot-feet" />
    </svg>
  );
}

// A parrot that narrates the home page in third person. It flies to a new perch when the panel changes.
export function ParrotGuide({ lines, active }: { lines: GuideLine[]; active: number }) {
  const birdRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const posRef = useRef<[number, number] | null>(null);
  const [flying, setFlying] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [landed, setLanded] = useState(active);
  const [sound, setSound] = useState(false);
  const [hidden, setHidden] = useState(true);
  // On phones the caption would sit on top of the text, so it waits for a tap on the parrot.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setHidden(localStorage.getItem('guide-hidden') === '1');
    setOpen(window.matchMedia('(min-width: 768px)').matches);
  }, []);

  useEffect(() => {
    const bird = birdRef.current;
    if (!bird || hidden) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Perch on the left or right end of the caption bar, switching sides each panel so the bird crosses the screen.
    const W = window.innerWidth;
    const barW = Math.min(CAPTION_W, W - 32);
    const right = W < 768 || active % 2 === 1;
    const x = right ? (W + barW) / 2 - SIZE * 0.55 : (W - barW) / 2 - SIZE * 0.45;
    const to: [number, number] = [
      Math.min(W - SIZE - 4, Math.max(4, x)),
      window.innerHeight - SIZE - 20 - (W < 768 ? 110 : 74),
    ];
    const from = posRef.current ?? [-SIZE * 1.5, to[1] - 120];
    posRef.current = to;

    if (reduce || (from[0] === to[0] && from[1] === to[1])) {
      bird.style.transform = `translate(${to[0]}px, ${to[1]}px)`;
      setLanded(active);
      return;
    }
    setFacingLeft(to[0] < from[0]);
    setFlying(true);
    // An arc: up and over, then down onto the perch.
    const peak = Math.min(from[1], to[1]) - Math.max(80, Math.abs(to[0] - from[0]) * 0.18);
    const anim = bird.animate(
      [
        { transform: `translate(${from[0]}px, ${from[1]}px)` },
        { transform: `translate(${(from[0] + to[0]) / 2}px, ${peak}px)`, offset: 0.5 },
        { transform: `translate(${to[0]}px, ${to[1]}px)` },
      ],
      { duration: 1500, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'forwards' },
    );
    anim.onfinish = () => {
      bird.style.transform = `translate(${to[0]}px, ${to[1]}px)`;
      anim.cancel();
      setFlying(false);
      setFacingLeft(to[0] > window.innerWidth / 2);
      setLanded(active);
    };
    return () => anim.cancel();
  }, [active, hidden]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    const src = lines[landed]?.audio;
    if (!sound || !src || flying) return;
    audio.src = src;
    audio.currentTime = 0;
    audio.play().catch(() => setSound(false));
  }, [landed, sound, flying, lines]);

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

  const hasAudio = lines.some((l) => l.audio);
  const line = lines[landed];

  if (hidden) {
    return (
      <button
        type="button"
        onClick={show}
        className="btn btn-secondary fixed bottom-5 left-5 z-40 h-10 px-3 text-xs"
        aria-label="Show the parrot guide"
      >
        Show guide
      </button>
    );
  }

  return (
    <>
      <audio ref={audioRef} preload="none" />
      <div ref={birdRef} className="fixed left-0 top-0 z-40" style={{ width: SIZE, height: SIZE }}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Hide what the parrot is saying' : 'Show what the parrot is saying'}
          className={cn('block transition-transform duration-200 active:scale-95', facingLeft && '-scale-x-100')}
        >
          <Parrot flying={flying} />
        </button>
      </div>
      {line && open ? (
        <div
          role="status"
          aria-live="polite"
          className="guide-bubble fixed bottom-5 left-1/2 z-30 w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-line px-5 py-3 text-sm shadow-lg backdrop-blur-xl"
          style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 94%, transparent)' }}
        >
          <p key={landed} className="guide-text pr-16 leading-relaxed">{line.text}</p>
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
    </>
  );
}
