import Image from 'next/image';
import { Pills } from '@/components/section';
import { experiences } from '@/content/experience';
import { cn } from '@/lib/utils';

export function ExperienceList() {
  return (
    <ol className="mt-12 divide-y divide-line border-y border-line">
      {experiences.map((e) => (
        <li key={e.id} className="grid gap-4 py-10 md:grid-cols-[220px_1fr] md:gap-10">
          <div className="flex items-start gap-3 md:flex-col md:gap-4">
            <Image
              src={e.logo}
              alt=""
              width={e.logoWide ? 96 : 48}
              height={48}
              className={cn(
                'h-12 shrink-0 rounded-md border border-line object-contain',
                e.logoWide ? 'w-24 bg-white p-1' : 'w-12',
              )}
            />
            <div>
              <p className="label tabular-nums">{e.dates}</p>
              <p className="label">{e.location}</p>
            </div>
          </div>
          <article className="max-w-2xl">
            <h2 className="text-xl font-semibold md:text-2xl">{e.role}</h2>
            <p className="text-muted">{e.org}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-green">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="mt-5">
              <Pills items={e.stack} />
            </div>
            {e.recommendation ? (
              <figure className="mt-8 border-l-2 border-green pl-5">
                <blockquote className="text-lg">&ldquo;{e.recommendation.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm text-muted">
                  {e.recommendation.author}, {e.recommendation.title}, {e.recommendation.date}.{' '}
                  <a href={e.recommendation.href} className="link" target="_blank" rel="noopener noreferrer">
                    View recommendation on LinkedIn
                  </a>
                </figcaption>
              </figure>
            ) : null}
            {e.press ? (
              <p className="mt-4 text-sm">
                <a href={e.press.href} className="link" target="_blank" rel="noopener noreferrer">
                  {e.press.label}
                </a>
              </p>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
