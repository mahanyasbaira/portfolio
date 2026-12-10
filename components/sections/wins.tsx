import Image from 'next/image';
import { wins } from '@/content/wins';

export function WinsSection() {
  return (
    <section aria-labelledby="wins-heading">
      <h2 id="wins-heading" className="text-2xl font-semibold">
        Hackathons
      </h2>
      <ul className="mt-6 grid gap-8 md:grid-cols-3">
        {wins.map((w) => (
          <li key={w.id}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
              <Image src={w.image.src} alt={w.image.alt} fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover" />
            </div>
            <p className="mt-4 font-semibold">
              <span className="text-green">{w.place}</span>, {w.event}
            </p>
            <p className="label tabular-nums">{w.date}</p>
            <p className="mt-2 text-muted">{w.description}</p>
            {w.link ? (
              <a href={w.link.href} className="link mt-2 inline-block text-sm" target="_blank" rel="noopener noreferrer">
                {w.link.label}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
