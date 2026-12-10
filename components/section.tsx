import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Top of every inner page: a plain heading with one line of context.
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="max-w-2xl">
      <h1 className="text-4xl font-semibold md:text-5xl">{title}</h1>
      {children ? <p className="mt-3 text-lg text-muted">{children}</p> : null}
    </header>
  );
}

export function PageShell({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('container-page pb-20 pt-28 md:pt-32', className)}>{children}</div>;
}

export function Pills({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech used">
      {items.map((i) => (
        <li key={i} className="pill">
          {i}
        </li>
      ))}
    </ul>
  );
}
