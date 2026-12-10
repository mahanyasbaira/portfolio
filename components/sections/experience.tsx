import Image from 'next/image';
import { Pills, Section, accentRing } from '@/components/section';
import { experiences } from '@/content/experience';
import { cn } from '@/lib/utils';

export function ExperienceSection({ as = 'h2' }: { as?: 'h1' | 'h2' } = {}) {
  return (
    <Section id="experience" eyebrow="Check out my" title="Experience" as={as}>
      <ol className="relative mx-auto max-w-3xl border-l-2 border-line pl-6 md:pl-10">
        {experiences.map((e) => (
          <li key={e.id} className="relative mb-8 last:mb-0">
            <span
              aria-hidden
              className={cn(
                'absolute -left-[35px] top-6 h-5 w-5 rounded-full border-[3px] bg-bg md:-left-[51px]',
                accentRing[e.color],
              )}
            />
            <article id={e.id} className="card scroll-mt-36 p-4 md:p-6">
              <div className="flex items-center gap-4">
                <Image
                  src={e.logo}
                  alt=""
                  width={e.logoWide ? 96 : 48}
                  height={48}
                  className={cn(
                    'h-12 shrink-0 rounded-lg border border-line object-contain',
                    e.logoWide ? 'w-24 bg-white p-1' : 'w-12',
                  )}
                />
                <div>
                  <h3 className="text-lg font-bold md:text-xl">{e.org}</h3>
                  <p className="font-semibold text-muted">{e.role}</p>
                </div>
              </div>
              <p className="mt-3 text-muted">
                <span className="tabular-nums">{e.dates}</span> · {e.location}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-green">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="mt-4">
                <Pills items={e.stack} />
              </div>
              {e.recommendation ? (
                <figure className="mt-5 rounded-xl border border-line bg-bg-alt p-4">
                  <blockquote className="italic">&ldquo;{e.recommendation.quote}&rdquo;</blockquote>
                  <figcaption className="mt-2 text-sm text-muted">
                    {e.recommendation.author}, {e.recommendation.title}, {e.recommendation.date}.{' '}
                    <a href={e.recommendation.href} className="link" target="_blank" rel="noopener noreferrer">
                      View recommendation on LinkedIn
                    </a>
                  </figcaption>
                </figure>
              ) : null}
              {e.press ? (
                <p className="mt-3 text-sm">
                  <a href={e.press.href} className="link" target="_blank" rel="noopener noreferrer">
                    {e.press.label}
                  </a>
                </p>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
