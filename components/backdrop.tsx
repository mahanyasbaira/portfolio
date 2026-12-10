'use client';

import { useEffect, useRef } from 'react';
import { hexToRgb, skyInk } from './sky-ink';

// The sky climbs as you scroll: blue first light at the top of a page, then the cloud line, cruising
// altitude and the stratosphere at the bottom. Drawn by a small WebGL shader with drifting
// light and film grain. The ridges (Front Range, Horsetooth's notched top, the foothill by
// campus) sit at ground level and sink away as you climb.

// Three stops per altitude, top of the screen to bottom.
const STAGES = [
  ['#eaf2ff', '#d2e2ff', '#b4c9f2'], // first light, blue
  ['#b7e3fb', '#a8c8fd', '#e4c3ea'], // cloud line
  ['#64c5fc', '#5086fd', '#3a86eb'], // cruising
  ['#6c8cf6', '#6280ec', '#485487'], // stratosphere
];

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_alt;
uniform float u_dark;
uniform vec3 u_c[12];
uniform float u_cell;
uniform float u_pan;

vec3 stage(vec3 top, vec3 mid, vec3 bot, float y) {
  return y > 0.5 ? mix(mid, top, (y - 0.5) * 2.0) : mix(bot, mid, y * 2.0);
}

vec3 sky(float y) {
  vec3 s0 = stage(u_c[0], u_c[1], u_c[2], y);
  vec3 s1 = stage(u_c[3], u_c[4], u_c[5], y);
  vec3 s2 = stage(u_c[6], u_c[7], u_c[8], y);
  vec3 s3 = stage(u_c[9], u_c[10], u_c[11], y);
  float a = clamp(u_alt, 0.0, 1.0) * 3.0;
  vec3 c = mix(s0, s1, smoothstep(0.0, 1.0, clamp(a, 0.0, 1.0)));
  c = mix(c, s2, smoothstep(0.0, 1.0, clamp(a - 1.0, 0.0, 1.0)));
  return mix(c, s3, smoothstep(0.0, 1.0, clamp(a - 2.0, 0.0, 1.0)));
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return v;
}

// A slow, folded flow: the noise is pushed around by another noise so it drifts like ink in water.
float flow(vec2 p, float t) {
  vec2 w = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, -t * 0.8)));
  return fbm(p + 1.6 * w + vec2(t * 0.3, 0.0));
}

float orb(vec2 uv, vec2 c, float r) {
  float d = length((uv - c) * vec2(u_res.x / u_res.y, 1.0));
  return exp(-d * d / (r * r));
}

vec2 transpose_rot(vec2 v, float a) {
  return vec2(cos(a) * v.x - sin(a) * v.y, sin(a) * v.x + cos(a) * v.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float t = u_time * 0.05;
  vec3 col = sky(uv.y);

  // Slow light: a low sun that fades as you climb, and two pale glows that drift.
  float sun = orb(uv, vec2(0.72 + 0.03 * sin(t), 0.22 + 0.04 * cos(t * 0.7)), 0.28) * (1.0 - smoothstep(0.0, 0.45, u_alt));
  col += vec3(0.93, 0.97, 1.0) * sun * 0.3;
  col += vec3(1.0) * orb(uv, vec2(0.2 + 0.08 * sin(t * 0.8), 0.7 + 0.05 * cos(t)), 0.35) * 0.16;
  col += vec3(0.85, 0.9, 1.0) * orb(uv, vec2(0.8 + 0.06 * cos(t * 0.6), 0.85), 0.3) * 0.12;

  // Halftone screen at 30 degrees, like print. Each dot's size follows the flow at its cell center.
  float ang = 0.5236;
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 g = rot * gl_FragCoord.xy / u_cell;
  vec2 id = floor(g) + 0.5;
  vec2 center = (transpose_rot(id, ang) * u_cell) / u_res.y;
  float n = smoothstep(0.28, 0.72, flow(center * 2.4 + vec2(0.0, u_pan), t * 2.4));
  float r = mix(0.03, 0.56, n);
  float edge = 1.2 / u_cell;
  float dotMask = 1.0 - smoothstep(r - edge, r + edge, length(fract(g) - 0.5));

  // Light mode: deeper-tinted ink dots on pale sky paper. Dark mode: the dots glow on a night sky.
  vec3 paper = mix(col, vec3(1.0), 0.5);
  vec3 ink = col * 0.86;
  vec3 lightCol = mix(paper, ink, dotMask * 0.6);
  vec3 night = vec3(0.02, 0.03, 0.08);
  vec3 glow = mix(vec3(0.1, 0.25, 0.75), vec3(0.5, 0.78, 1.0), n);
  glow = mix(glow, col, 0.2) * mix(0.3, 0.55, n);
  vec3 darkCol = mix(night, glow, dotMask);
  col = mix(lightCol, darkCol, u_dark);

  col += (hash(gl_FragCoord.xy + floor(u_time * 24.0)) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}`;


function progress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

export function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ridgesRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ridges = ridgesRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) return; // the CSS gradient underneath stays as the fallback

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform3fv(gl.getUniformLocation(prog, 'u_c'), new Float32Array(STAGES.flat().flatMap(hexToRgb)));
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uAlt = gl.getUniformLocation(prog, 'u_alt');
    const uDark = gl.getUniformLocation(prog, 'u_dark');
    const uCell = gl.getUniformLocation(prog, 'u_cell');
    const uPan = gl.getUniformLocation(prog, 'u_pan');

    // Half resolution is plenty for soft gradients and keeps the GPU cost tiny.
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 2) * 0.5;
      canvas.width = Math.round(window.innerWidth * scale);
      canvas.height = Math.round(window.innerHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uCell, 9 * scale); // dot pitch of 9 CSS pixels
    };
    resize();

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alt = progress();
    let shown = alt;
    let frame = 0;
    let last = 0;
    // Scrolling stirs the flow: the clock runs faster while the page moves, and the field pans with it.
    let flowTime = 0;
    let lastY = window.scrollY;
    let stir = 0;

    // Only touch the page styles when the ink actually changes, not on every frame.
    let inkKey = '';
    const setInk = (a: number, isDark: boolean) => {
      const key = `${isDark}${Math.round(a * 40)}`;
      if (key === inkKey) return;
      inkKey = key;
      const ink = skyInk(STAGES, a, isDark);
      const root = document.documentElement.style;
      root.setProperty('--sky-fg', ink.fg);
      root.setProperty('--sky-muted', ink.muted);
      root.setProperty('--sky-accent', ink.accent);
      root.setProperty('--sky-halo', ink.halo);
    };

    const draw = (now: number) => {
      shown += (alt - shown) * 0.08;
      const dark = document.documentElement.classList.contains('dark') ? 1 : 0;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      const y = window.scrollY;
      stir = Math.min(6, stir * 0.9 + Math.abs(y - lastY) / 120);
      lastY = y;
      flowTime += dt * (1 + stir);
      gl.uniform1f(uTime, reduce ? 0 : flowTime);
      gl.uniform1f(uPan, y / window.innerHeight * 0.35);
      gl.uniform1f(uAlt, shown);
      gl.uniform1f(uDark, dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      setInk(shown, dark === 1);
      if (ridges) {
        ridges.style.transform = `translateY(${shown * 45}%)`;
        ridges.style.opacity = String(1 - shown * 0.9);
      }
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 33) return; // about 30 fps
      draw(now);
      last = now;
    };

    const onScroll = () => {
      alt = progress();
      if (reduce) {
        shown = alt;
        draw(performance.now());
      }
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduce) frame = requestAnimationFrame(loop);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    const themeWatch = new MutationObserver(() => draw(performance.now()));
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    canvas.style.opacity = '1';
    if (reduce) draw(performance.now());
    else frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      themeWatch.disconnect();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, var(--sky-top) 0%, var(--sky-mid) 45%, var(--sky-low) 100%)' }}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700"
      />
      <svg
        ref={ridgesRef}
        className="absolute inset-x-0 bottom-0 h-[38vh] w-full will-change-transform"
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <filter id="ridge-soft" x="-5%" y="-20%" width="110%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <linearGradient id="ridge-fade" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="white" stopOpacity="1" />
            <stop offset="1" stopColor="white" stopOpacity="0.25" />
          </linearGradient>
          <mask id="ridge-mask">
            <rect width="1440" height="320" fill="url(#ridge-fade)" />
          </mask>
        </defs>
        <g mask="url(#ridge-mask)">
          <path
            filter="url(#ridge-soft)"
            fill="var(--ridge-far)"
            d="M0 232 L70 198 L130 214 L210 160 L270 180 L340 128 L395 146 L455 102 L500 98 L545 126 L625 112 L705 160 L785 132 L860 170 L940 140 L1020 178 L1100 150 L1185 186 L1265 160 L1350 194 L1440 176 V320 H0 Z"
          />
          <path
            fill="var(--ridge-mid)"
            d="M0 262 C120 252 230 242 330 238 L690 228 C752 224 796 216 826 206 L842 188 L856 187 L864 201 L873 201 L884 183 L899 183 L914 207 C962 215 1042 223 1142 231 C1262 241 1362 250 1440 253 V320 H0 Z"
          />
          <path
            fill="var(--ridge-near)"
            d="M0 302 C200 292 330 274 420 264 C472 258 522 259 562 267 C702 287 902 297 1102 293 C1252 290 1362 297 1440 301 V320 H0 Z"
          />
        </g>
      </svg>
    </div>
  );
}
