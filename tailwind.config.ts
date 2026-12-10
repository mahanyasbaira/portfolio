import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['var(--font-mono)', 'Fira Code', 'monospace'],
      },
      colors: {
        bg: 'var(--bg)',
        'bg-alt': 'var(--bg-alt)',
        raised: 'var(--raised)',
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        line: 'var(--border)',
        green: 'var(--green)',
        cyan: 'var(--cyan)',
        purple: 'var(--purple)',
        amber: 'var(--amber)',
        pink: 'var(--pink)',
      },
    },
  },
  plugins: [],
};

export default config;
