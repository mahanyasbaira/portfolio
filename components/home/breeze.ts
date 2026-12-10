// The air the parrot pushes around: short wind streaks off its wings and green leaves that
// shake loose along its path and drift down. One canvas over the page, idle when nothing moves.

type Streak = { x: number; y: number; dx: number; dy: number; len: number; bend: number; born: number };
type Leaf = { x: number; y: number; vx: number; vy: number; rot: number; spin: number; size: number; color: string; sway: number; born: number };

const LEAF_COLORS = ['#3f9b4b', '#5cb85c', '#2f7d3a', '#7ac36a', '#4caf50'];
const STREAK_LIFE = 520;
const LEAF_LIFE = 3200;

export class Breeze {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private streaks: Streak[] = [];
  private leaves: Leaf[] = [];
  private frame = 0;
  private last = 0;
  private lastLeaf = 0;
  private lastStreak = 0;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:39';
    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', this.resize);
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    window.removeEventListener('resize', this.resize);
    this.canvas.remove();
  }

  private resize = () => {
    const dpr = Math.min(window.devicePixelRatio, 2);
    this.canvas.width = Math.round(window.innerWidth * dpr);
    this.canvas.height = Math.round(window.innerHeight * dpr);
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  // Called every frame of a flight with the bird's centre and its velocity in px per frame.
  trail(x: number, y: number, vx: number, vy: number) {
    const now = performance.now();
    const speed = Math.hypot(vx, vy);
    if (speed < 0.5) return;
    const ux = -vx / speed;
    const uy = -vy / speed;
    if (now - this.lastStreak > 45) {
      this.lastStreak = now;
      for (const side of [-1, 1]) {
        const off = side * (14 + Math.random() * 22);
        this.streaks.push({
          x: x - uy * off + ux * 18,
          y: y + ux * off + uy * 18,
          dx: ux,
          dy: uy,
          len: 26 + Math.random() * 34,
          bend: (Math.random() - 0.5) * 14,
          born: now,
        });
      }
    }
    if (now - this.lastLeaf > 85) {
      this.lastLeaf = now;
      this.leaf(x + ux * 20 + (Math.random() - 0.5) * 30, y + (Math.random() - 0.5) * 24, vx * 0.25, vy * 0.1);
    }
    this.run();
  }

  landing(x: number, y: number) {
    for (let i = 0; i < 6; i++) this.leaf(x + (Math.random() - 0.5) * 40, y - Math.random() * 20, (Math.random() - 0.5) * 2.4, -0.6 - Math.random());
    this.run();
  }

  private leaf(x: number, y: number, vx: number, vy: number) {
    this.leaves.push({
      x,
      y,
      vx: vx + (Math.random() - 0.5),
      vy,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.08,
      size: 6 + Math.random() * 6,
      color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
      sway: Math.random() * Math.PI * 2,
      born: performance.now(),
    });
    if (this.leaves.length > 80) this.leaves.shift();
  }

  private run() {
    if (!this.frame) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  private tick = (now: number) => {
    const ctx = this.ctx;
    const dt = Math.min(48, now - this.last) / 16.7;
    this.last = now;
    this.streaks = this.streaks.filter((s) => now - s.born < STREAK_LIFE);
    this.leaves = this.leaves.filter((l) => now - l.born < LEAF_LIFE && l.y < window.innerHeight + 30);
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const dark = document.documentElement.classList.contains('dark');
    ctx.lineCap = 'round';
    for (const s of this.streaks) {
      const age = (now - s.born) / STREAK_LIFE;
      const drift = age * 30;
      const x0 = s.x + s.dx * drift;
      const y0 = s.y + s.dy * drift;
      const x1 = x0 + s.dx * s.len;
      const y1 = y0 + s.dy * s.len;
      ctx.strokeStyle = dark ? `rgba(220,232,255,${0.55 * (1 - age)})` : `rgba(70,110,190,${0.45 * (1 - age)})`;
      ctx.lineWidth = 1.6 * (1 - age) + 0.4;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo((x0 + x1) / 2 - s.dy * s.bend, (y0 + y1) / 2 + s.dx * s.bend, x1, y1);
      ctx.stroke();
    }

    for (const l of this.leaves) {
      const age = (now - l.born) / LEAF_LIFE;
      // Air drag eases out the push from the wings, gravity pulls, and the breeze swings it side to side.
      l.vx *= 0.97;
      l.vy = Math.min(1.3, l.vy + 0.035 * dt);
      l.x += (l.vx + Math.sin(now / 420 + l.sway) * 0.7) * dt;
      l.y += l.vy * dt;
      l.rot += l.spin * dt + Math.sin(now / 300 + l.sway) * 0.02;
      ctx.save();
      ctx.globalAlpha = age > 0.75 ? (1 - age) / 0.25 : 1;
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.fillStyle = l.color;
      ctx.beginPath();
      ctx.moveTo(0, -l.size);
      ctx.quadraticCurveTo(l.size * 0.75, 0, 0, l.size);
      ctx.quadraticCurveTo(-l.size * 0.75, 0, 0, -l.size);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -l.size * 0.85);
      ctx.lineTo(0, l.size * 0.85);
      ctx.stroke();
      ctx.restore();
    }

    if (this.streaks.length || this.leaves.length) this.frame = requestAnimationFrame(this.tick);
    else {
      this.frame = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  };
}
