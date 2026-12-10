import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Pills } from '@/components/section';
import { VideoPlayer } from '@/components/video-player';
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
    <div className="container-page pb-16 pt-28 md:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/projects" className="link">
        All projects
      </Link>
      <p className="comment mt-8 text-sm font-semibold">A project by {profile.name}</p>
      <h1 className="mt-1 text-4xl font-bold text-green md:text-5xl">{p.name}</h1>
      <p className="mt-2 tabular-nums text-muted">{p.dates}</p>
      {p.award ? <p className="mt-1 font-semibold text-green">{p.award}</p> : null}
      {p.event ? <p className="mt-1 text-muted">{p.event}</p> : null}
      {p.video ? (
        <div className="mt-8 max-w-3xl">
          <VideoPlayer youtubeId={p.video.youtubeId} title={p.video.title} poster={p.video.poster} />
        </div>
      ) : p.image ? (
        <Image src={p.image.src} alt={p.image.alt} width={960} height={540} className="card mt-8 h-auto w-full max-w-3xl object-cover" />
      ) : null}
      <div className="mt-8 max-w-3xl space-y-4">
        {p.details.map((d) => (
          <p key={d}>{d}</p>
        ))}
      </div>
      <h2 className="mt-10 text-2xl font-bold text-green">Highlights</h2>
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
            View Code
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
    </div>
  );
}
