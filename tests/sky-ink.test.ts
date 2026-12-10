import { describe, expect, it } from 'vitest';
import { hexToRgb, luminance, skyColour, skyInk, type Rgb } from '@/components/sky-ink';

const STAGES = [
  ['#eaf2ff', '#d2e2ff', '#b4c9f2'],
  ['#b7e3fb', '#a8c8fd', '#e4c3ea'],
  ['#64c5fc', '#5086fd', '#3a86eb'],
  ['#6c8cf6', '#6280ec', '#485487'],
];

const contrast = (a: Rgb, b: Rgb) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// What text sits on in light mode: the shader's paper (sky halfway to white) with its darker
// dots (sky at 86%) covering about a third of it, averaged the way the eye reads it.
const lightDot = (alt: number) =>
  skyColour(STAGES, alt).map((v) => (v + 1) / 2 * 0.7 + v * 0.86 * 0.3) as Rgb;
// The brightest dark-mode dot, from the shader's glow formula at full noise.
const darkDot = (alt: number) => {
  const c = skyColour(STAGES, alt);
  const g: Rgb = [0.5, 0.78, 1.0];
  return g.map((v, i) => (v * 0.8 + c[i] * 0.2) * 0.55) as Rgb;
};

describe('skyInk', () => {
  for (const alt of [0, 0.25, 0.5, 0.75, 1]) {
    it(`keeps light-mode text readable at altitude ${alt}`, () => {
      const ink = skyInk(STAGES, alt, false);
      expect(contrast(hexToRgb(ink.fg), lightDot(alt))).toBeGreaterThan(4.5);
      expect(contrast(hexToRgb(ink.muted), lightDot(alt))).toBeGreaterThan(3);
    });

    it(`keeps dark-mode text readable at altitude ${alt}`, () => {
      const ink = skyInk(STAGES, alt, true);
      expect(contrast(hexToRgb(ink.fg), darkDot(alt))).toBeGreaterThan(4.5);
      expect(contrast(hexToRgb(ink.muted), darkDot(alt))).toBeGreaterThan(3);
      expect(contrast(hexToRgb(ink.accent), darkDot(alt))).toBeGreaterThan(3);
    });
  }

  it('darkens the ink as the day sky deepens', () => {
    const top = luminance(hexToRgb(skyInk(STAGES, 0, false).muted));
    const deep = luminance(hexToRgb(skyInk(STAGES, 1, false).muted));
    expect(deep).toBeLessThan(top);
  });
});
