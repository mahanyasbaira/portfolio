import Image from 'next/image';
import { Section, StackLine } from '@/components/section';
import { projects } from '@/content/projects';

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} className="card flex flex-col p-4">
            {p.image ? (
              <div className="relative mb-4 aspect-video overflow-hidden rounded border border-line">
                <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 640px) 100vw, 400px" className="object-cover" />
              </div>
            ) : null}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold">{p.name}</h3>
              <span className="tabular-nums text-muted">{p.dates}</span>
            </div>
            <p className="mt-1">{p.summary}</p>
            <ul className="mt-2 list-disc space-y-1 pl-4 marker:text-muted">
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <StackLine items={p.stack} />
            {p.repo ? (
              <a href={p.repo} className="link mt-2 self-start" target="_blank" rel="noopener noreferrer">
                Code on GitHub
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
