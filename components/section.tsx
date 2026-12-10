import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Centered "// comment" eyebrow over a green title, like a code file header.
export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
  as: Heading = 'h2',
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
  // h1 when the section is the main content of its own page
  as?: 'h1' | 'h2';
}) {
  return (
    <section id={id} className={cn('py-16', className)}>
      <div className="container-page">
        <p className="comment text-center text-sm font-semibold">{eyebrow}</p>
        <Heading className="mb-10 text-center text-4xl font-bold text-green md:text-5xl">{title}</Heading>
        {children}
      </div>
    </section>
  );
}

export function Pills({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech used">
      {items.map((i) => (
        <li key={i} className="pill">
          {i}
        </li>
      ))}
    </ul>
  );
}

export const accentBorder = {
  purple: 'border-t-purple',
  green: 'border-t-green',
  amber: 'border-t-amber',
  pink: 'border-t-pink',
  cyan: 'border-t-cyan',
} as const;

export const accentRing = {
  purple: 'border-purple',
  green: 'border-green',
  amber: 'border-amber',
  pink: 'border-pink',
} as const;
