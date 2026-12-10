import Link from 'next/link';
import Image from 'next/image';
import { Pills } from '@/components/section';
import { projects } from '@/content/projects';
import { profile } from '@/content/profile';

const githubUser = profile.links.github.split('/').pop();

export function ProjectList() {
  return (
    <ol className="mt-12 divide-y divide-line border-y border-line">
      {projects.map((p) => (
        <li key={p.id} className="grid gap-4 py-10 md:grid-cols-[220px_1fr] md:gap-10">
          <div>
            <p className="label tabular-nums">{p.dates}</p>
            {p.award ? <p className="mt-1 text-sm font-medium text-green">{p.award}</p> : null}
            {p.image ? (
              <Image
                src={p.image.src}
                alt={p.image.alt}
                width={440}
                height={300}
                className="mt-4 hidden aspect-[3/2] w-full rounded-md border border-line object-cover md:block"
              />
            ) : null}
          </div>
          <article className="max-w-2xl">
            <h2 className="text-xl font-semibold md:text-2xl">
              <Link href={`/projects/${p.id}`} className="transition-colors duration-150 hover:text-green">
                {p.name}
              </Link>
            </h2>
            <p className="mt-2 text-muted">{p.summary}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-green">
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="mt-5">
              <Pills items={p.stack} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/projects/${p.id}`} className="btn btn-primary">
                Read the write-up
              </Link>
              {p.repo ? (
                <a href={p.repo} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                  View code
                </a>
              ) : null}
              {p.link ? (
                <a href={p.link.href} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                  {p.link.label}
                </a>
              ) : null}
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}

export function GitHubGraph() {
  return (
    <section className="mt-16" aria-labelledby="github-heading">
      <h2 id="github-heading" className="text-xl font-semibold">
        GitHub activity
      </h2>
      <p className="mt-1 text-muted">
        Commits over the past year on{' '}
        <a href={profile.links.github} className="link" target="_blank" rel="noopener noreferrer">
          github.com/{githubUser}
        </a>
        .
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://ghchart.rshah.org/16a34a/${githubUser}`}
        alt="My GitHub contribution graph for the past year"
        className="mt-6 w-full dark:opacity-90"
        loading="lazy"
      />
    </section>
  );
}
