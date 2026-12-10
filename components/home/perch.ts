// Picks where the parrot sits and where its speech bubble goes: the most open patch of the
// screen that fits both without covering any text, cards, buttons, images or the nav.

export type Perch = {
  bird: { x: number; y: number };
  bubble: { x: number; y: number; w: number };
  faceLeft: boolean;
  tail: 'left' | 'right' | 'none';
};

type Rect = { x: number; y: number; w: number; h: number };

const CHAR_W = 8.4; // JetBrains Mono at 14px
const LINE_H = 22.75; // 14px with leading-relaxed
const GAP = 10;
const PAD = 20; // breathing room kept around content
const EDGE = 16;

const CONTENT = 'h1,h2,h3,h4,p,a,button,img,li,input,textarea,label,.card,[class*="rounded-xl"]';

function bubbleHeight(text: string, w: number) {
  const perLine = Math.max(10, Math.floor((w - 32 - 56) / CHAR_W));
  const lines = Math.ceil((text.length * 1.08) / perLine);
  return Math.ceil(lines * LINE_H + 28);
}

function gap(a: Rect, b: Rect) {
  const dx = Math.max(0, b.x - (a.x + a.w), a.x - (b.x + b.w));
  const dy = Math.max(0, b.y - (a.y + a.h), a.y - (b.y + b.h));
  return Math.hypot(dx, dy);
}

function obstacles(panel: HTMLElement | null): Rect[] {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const out: Rect[] = [];
  const add = (el: Element) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    if (r.bottom < 0 || r.top > H || r.right < 0 || r.left > W) return;
    if (r.width * r.height > W * H * 0.5) return; // a wrapper, not content
    out.push({ x: r.left, y: r.top, w: r.width, h: r.height });
  };
  document.querySelectorAll('header, nav, footer a, footer p').forEach(add);
  panel?.querySelectorAll(CONTENT).forEach(add);
  return out;
}

// Phones and cramped panels: the parrot sits in the bottom corner and its bubble opens above it.
function bottomPerch(text: string, size: number): Perch {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const w = Math.min(520, W - 2 * EDGE);
  const h = bubbleHeight(text, w);
  const birdY = H - size - 8;
  return {
    bird: { x: W - size - 4, y: birdY },
    bubble: { x: W - w - EDGE, y: Math.max(EDGE, birdY - h + 4), w },
    faceLeft: true,
    tail: 'none',
  };
}

export function findPerch(panel: HTMLElement | null, text: string, size: number): Perch {
  const W = window.innerWidth;
  const H = window.innerHeight;
  if (W < 768) return bottomPerch(text, size);

  const blocks = obstacles(panel);
  const content = blocks.filter((b) => b.y > 80);
  const cx = content.length
    ? content.reduce((s, b) => s + b.x + b.w / 2, 0) / content.length
    : W / 2;

  let best: { perch: Perch; score: number } | null = null;
  for (const bw of [300, 360, 440]) {
    const bh = bubbleHeight(text, bw);
    const blockW = size + GAP + bw;
    const blockH = Math.max(bh, size);
    for (let y = EDGE; y + blockH <= H - EDGE; y += 16) {
      for (let x = EDGE; x + blockW <= W - EDGE; x += 16) {
        const block = { x, y, w: blockW, h: blockH };
        let clearance = Infinity;
        for (const b of blocks) {
          const d = gap(block, b);
          if (d < PAD) {
            clearance = -1;
            break;
          }
          clearance = Math.min(clearance, d);
        }
        if (clearance < 0) continue;
        const centre = x + blockW / 2;
        const score = Math.min(clearance, 120) - Math.abs(centre - cx) * 0.04 - bw * 0.02;
        if (best && score <= best.score) continue;
        // The parrot sits on the side nearer the content and looks across at its bubble.
        const birdLeft = centre > cx;
        const birdY = y + blockH - size;
        const bubbleY = y + Math.max(0, (blockH - bh) / 2);
        best = {
          score,
          perch: birdLeft
            ? {
                bird: { x, y: birdY },
                bubble: { x: x + size + GAP, y: bubbleY, w: bw },
                faceLeft: false,
                tail: 'left',
              }
            : {
                bird: { x: x + bw + GAP, y: birdY },
                bubble: { x, y: bubbleY, w: bw },
                faceLeft: true,
                tail: 'right',
              },
        };
      }
    }
  }
  return best?.perch ?? bottomPerch(text, size);
}
