// Picks text colours for words that sit straight on the sky backdrop. The sky gets bluer and
// deeper as you scroll, so the ink moves the other way: darker on a light sky, brighter on a
// dark one, with a halo in the opposite tone behind each letter.

export type Rgb = [number, number, number];
export type SkyInk = { fg: string; muted: string; accent: string; halo: string };

export function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const toHex = (c: Rgb) =>
  '#' + c.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('');

const mixHex = (a: string, b: string, t: number) => toHex(mixRgb(hexToRgb(a), hexToRgb(b), t));

const smooth = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};

// Relative luminance, WCAG formula.
export function luminance([r, g, b]: Rgb) {
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

// The average sky colour at an altitude, blended the same way the shader blends its stages.
export function skyColour(stages: string[][], alt: number): Rgb {
  const avg = stages.map((s) => {
    const cs = s.map(hexToRgb);
    return [0, 1, 2].map((i) => (cs[0][i] + cs[1][i] + cs[2][i]) / 3) as Rgb;
  });
  const a = Math.min(1, Math.max(0, alt)) * (stages.length - 1);
  let c = avg[0];
  for (let i = 1; i < avg.length; i++) c = mixRgb(c, avg[i], smooth(a - (i - 1)));
  return c;
}

export function skyInk(stages: string[][], alt: number, dark: boolean): SkyInk {
  const sky = skyColour(stages, alt);
  if (dark) {
    // Night sky: the dots glow brighter blue as the sky behind them does.
    const t = smooth((luminance(sky) - 0.1) / 0.5);
    return {
      fg: '#f4f7fc',
      muted: mixHex('#cdd5e6', '#e6ebf5', t),
      accent: mixHex('#a9c4ff', '#d3e0ff', t),
      halo: 'rgba(6, 10, 24, 0.9)',
    };
  }
  // Day sky: the shader lightens the sky toward white for the paper between the dots.
  const paper = luminance(mixRgb(sky, [1, 1, 1], 0.35));
  const t = smooth((0.78 - paper) / 0.4);
  return {
    fg: mixHex('#19191d', '#060912', t),
    muted: mixHex('#3e4860', '#18213a', t),
    accent: mixHex('#2f6bff', '#0c2a8c', t),
    halo: `rgba(255, 255, 255, ${(0.55 + 0.35 * t).toFixed(2)})`,
  };
}
