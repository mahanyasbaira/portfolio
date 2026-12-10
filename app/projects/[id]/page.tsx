import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageShell, Pills } from '@/components/section';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.summary} A project by ${profile.name}.`,
    alternates: { canonical: `/projects/${p.id}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.name,
    description: p.summary,
    url: `${profile.siteUrl}/projects/${p.id}`,
    author: { '@id': `${profile.siteUrl}/#person`, name: profile.name },
    keywords: p.stack.join(', '),
    ...(p.repo ? { codeRepository: p.repo } : {}),
  };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/projects" className="link text-sm">
        All projects
      </Link>
      <h1 className="mt-6 max-w-3xl text-4xl font-semibold md:text-5xl">{p.name}</h1>
      <p className="label mt-3 tabular-nums">
        {p.dates}, by {profile.name}
      </p>
      {p.award ? <p className="mt-1 font-medium text-green">{p.award}</p> : null}
      {p.image ? (
        <Image src={p.image.src} alt={p.image.alt} width={960} height={540} className="mt-8 h-auto w-full max-w-3xl rounded-lg border border-line object-cover" />
      ) : null}
      <div className="mt-8 max-w-3xl space-y-4">
        {p.details.map((d) => (
          <p key={d}>{d}</p>
        ))}
      </div>
      <h2 className="mt-12 text-2xl font-semibold">Highlights</h2>
      <ul className="mt-3 max-w-3xl list-disc space-y-1 pl-5 marker:text-green">
        {p.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="mt-6">
        <Pills items={p.stack} />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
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
        <Link href="/contact" className="btn btn-primary">
          Contact {profile.name.split(' ')[0]}
        </Link>
      </div>
    </PageShell>
  );
}
