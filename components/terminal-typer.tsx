'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export type TermLine = { cmd: string; out: ReactNode };

// Types each command character by character once the block scrolls into view,
// then reveals its output. Reduced motion shows everything at once.
export function TerminalTyper({ lines, onDone }: { lines: TermLine[]; onDone?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lineIdx, setLineIdx] = useState(-1);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setLineIdx(lines.length);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          setLineIdx(0);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lines.length]);

  useEffect(() => {
    if (lineIdx < 0) return;
    if (lineIdx >= lines.length) {
      onDone?.();
      return;
    }
    const cmd = lines[lineIdx].cmd;
    if (chars < cmd.length) {
      const id = setTimeout(() => setChars((c) => c + 1), 28 + Math.random() * 40);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setLineIdx((i) => i + 1);
      setChars(0);
    }, 380);
    return () => clearTimeout(id);
  }, [lineIdx, chars, lines, onDone]);

  return (
    <div ref={ref} className="space-y-3">
      {lines.map((l, i) => {
        if (i > lineIdx) return null;
        const typing = i === lineIdx;
        return (
          <div key={l.cmd}>
            <p>
              <span className="text-[#4ade80]">mahanyas@csu</span>
              <span className="text-[#94a3b8]">:~$ </span>
              <span className="text-[#e2e8f0]">{typing ? l.cmd.slice(0, chars) : l.cmd}</span>
              {typing ? <span className="cursor-blink text-[#4ade80]">▍</span> : null}
            </p>
            {!typing ? <div className="mt-1 text-[#cbd5e1]">{l.out}</div> : null}
          </div>
        );
      })}
      {lineIdx >= lines.length ? (
        <p>
          <span className="text-[#4ade80]">mahanyas@csu</span>
          <span className="text-[#94a3b8]">:~$ </span>
          <span className="cursor-blink text-[#4ade80]">▍</span>
        </p>
      ) : null}
    </div>
  );
}
