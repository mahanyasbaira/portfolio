import { BrowserCard } from '@/components/browser-card';
import { Pills, Section } from '@/components/section';
import { projects } from '@/content/projects';
import { profile } from '@/content/profile';

const colors = ['purple', 'green', 'amber', 'pink'] as const;
const githubUser = profile.links.github.split('/').pop();

export function ProjectsSection({ as = 'h2' }: { as?: 'h1' | 'h2' } = {}) {
  return (
    <Section id="projects" eyebrow="Browse my recent" title="Projects" as={as}>
      <div className="card mb-6 p-6">
        <h3 className="mb-4 text-center text-xl font-bold">GitHub</h3>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ghchart.rshah.org/2f6bff/${githubUser}`}
          alt="My GitHub contribution graph for the past year"
          className="w-full dark:opacity-90"
          loading="lazy"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <BrowserCard key={p.id} color={colors[i % colors.length]} url={p.repo ? p.repo.replace('https://', '').replace(/\/[^/]+$/, `/${p.id}`) : `projects/${p.id}`}>
            <div className="flex flex-1 flex-col p-4 md:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <span className="text-sm tabular-nums text-muted">{p.dates}</span>
              </div>
              {p.award ? <p className="mt-1 text-sm font-semibold text-green">{p.award}</p> : null}
              {p.event ? <p className="mt-1 text-sm text-muted">{p.event}</p> : null}
              <p className="mt-2 text-muted">{p.summary}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-green">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="mt-4">
                <Pills items={p.stack} />
              </div>
              {(
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <a href={`/projects/${p.id}`} className="btn btn-primary">
                    Read more
                  </a>
                  {p.repo ? (
                    <a href={p.repo} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                      View Code
                    </a>
                  ) : null}
                  {p.link ? (
                    <a href={p.link.href} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                      {p.link.label}
                    </a>
                  ) : null}
                </div>
              )}
            </div>
          </BrowserCard>
        ))}
      </div>
    </Section>
  );
}
