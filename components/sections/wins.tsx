import Image from 'next/image';
import { Section } from '@/components/section';
import { wins } from '@/content/wins';

export function WinsSection() {
  return (
    <Section id="wins" title="Wins">
      <div className="grid gap-4 sm:grid-cols-3">
        {wins.map((w) => (
          <article key={w.id} className="card overflow-hidden">
            <div className="relative aspect-[4/3] border-b border-line">
              <Image src={w.image.src} alt={w.image.alt} fill sizes="(max-width: 640px) 100vw, 260px" className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold">
                {w.place}, {w.event}
              </h3>
              <p className="tabular-nums text-muted">{w.date}</p>
              <details className="group mt-2">
                <summary className="link cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">What we built</span>
                  <span className="hidden group-open:inline">Hide</span>
                </summary>
                <p className="mt-2">{w.description}</p>
                {w.link ? (
                  <a href={w.link.href} className="link mt-2 inline-block" target="_blank" rel="noopener noreferrer">
                    {w.link.label}
                  </a>
                ) : null}
              </details>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
