import type { ReactNode } from 'react';

// Label column on the left at md+, so headings do not cost a row of their own.
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-12">
      <div className="container-page grid gap-4 md:grid-cols-[160px_1fr] md:gap-8">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function StackLine({ items }: { items: readonly string[] }) {
  return <p className="mt-2 text-muted">{items.join(', ')}</p>;
}
