import Image from 'next/image';
import Link from 'next/link';
import { Panels, type PanelDef } from '@/components/home/panels';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/brand';
import { experiences } from '@/content/experience';
import { projects } from '@/content/projects';
import { wins } from '@/content/wins';
import { profile } from '@/content/profile';

const current = experiences.find((e) => e.dates.endsWith('Present')) ?? experiences[0];
const earlier = experiences.filter((e) => e.id !== current.id);

const intro = (
  <>
    <div className="grid items-center gap-10 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] lg:gap-16">
      <div>
        <h1 className="text-5xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">{profile.name}</h1>
        <p className="mt-5 max-w-xl text-xl md:text-2xl">{profile.tagline}.</p>
        <p className="mt-3 max-w-xl text-lg text-muted">{profile.headline}</p>
        <p className="mt-6 max-w-xl border-l-2 border-green pl-4 font-medium">{profile.availability}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn border-[#0a66c2] bg-[#0a66c2] text-white hover:bg-[#004182]"
          >
            <LinkedInIcon className="h-4 w-4" />
            Connect on LinkedIn
          </a>
          <a href={profile.links.resume} className="btn btn-primary">
            Resume (PDF)
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
      <Image
        src="/images/mahanyas-cutout.webp"
        alt="Mahanyas Baira"
        width={320}
        height={517}
        priority
        className="order-first mx-auto h-auto w-40 object-contain md:order-none md:w-full"
      />
    </div>
  </>
);

const now = (
  <>
    <h2 className="text-3xl font-semibold md:text-4xl">What I work on now</h2>
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <article>
        <p className="label tabular-nums">{current.dates}</p>
        <h3 className="mt-1 text-xl font-semibold md:text-2xl">{current.role}</h3>
        <p className="text-muted">{current.org}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-green">
          {current.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </article>
      <div>
        <p className="label">Other roles</p>
        <ul className="mt-2 divide-y divide-line border-y border-line">
          {earlier.map((e) => (
            <li key={e.id} className="py-4">
              <p className="font-medium">{e.role}</p>
              <p className="text-sm text-muted">
                {e.org}, <span className="tabular-nums">{e.dates}</span>
              </p>
            </li>
          ))}
        </ul>
        <Link href="/experience" className="link mt-5 inline-block font-medium">
          Full experience, with a recommendation from my manager
        </Link>
      </div>
    </div>
  </>
);

const work = (
  <>
    <div className="flex flex-wrap items-end justify-between gap-4">
      <h2 className="text-3xl font-semibold md:text-4xl">Projects</h2>
      <Link href="/projects" className="link font-medium">
        All project write-ups
      </Link>
    </div>
    <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
      {projects.map((p) => (
        <li key={p.id}>
          <Link
            href={`/projects/${p.id}`}
            className="group block border-t border-line pt-5 transition-colors duration-150 hover:border-green"
          >
            <p className="label tabular-nums">{p.dates}</p>
            <h3 className="mt-1 text-xl font-semibold transition-colors duration-150 group-hover:text-green">{p.name}</h3>
            <p className="mt-2 text-muted">{p.summary}</p>
            {p.award ? <p className="mt-2 text-sm font-medium text-green">{p.award}</p> : null}
          </Link>
        </li>
      ))}
    </ul>
  </>
);

const contact = (
  <>
    <h2 className="max-w-3xl text-3xl font-semibold md:text-5xl">{profile.availability}</h2>
    <p className="mt-4 max-w-2xl text-lg text-muted">
      I&apos;m in Fort Collins, CO, and expect to graduate in May 2028. You can reach me on LinkedIn or by email.
    </p>
    <div className="mt-8 flex flex-wrap gap-3">
      <Link href="/contact" className="btn btn-primary">
        Send me a message
      </Link>
      <a href={`mailto:${profile.email}`} className="btn btn-secondary">
        {profile.email}
      </a>
    </div>
    <div className="mt-14">
      <p className="label">Recent results</p>
      <ul className="mt-3 grid gap-6 sm:grid-cols-3">
        {wins.map((w) => (
          <li key={w.id} className="flex items-center gap-4">
            <Image
              src={w.image.src}
              alt={w.image.alt}
              width={72}
              height={72}
              className="h-16 w-16 shrink-0 rounded-md border border-line object-cover"
            />
            <p className="text-sm">
              <span className="font-semibold text-green">{w.place}</span>
              <br />
              {w.event}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </>
);

const panels: PanelDef[] = [
  { id: 'intro', label: 'Intro', content: intro },
  { id: 'now', label: 'Now', content: now },
  { id: 'projects', label: 'Projects', content: work },
  { id: 'contact', label: 'Contact', content: contact },
];

// Tells Google this page is the profile of the person described in the site-wide Person data.
const profilePageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: profile.siteUrl,
  name: profile.name,
  mainEntity: { '@type': 'Person', '@id': `${profile.siteUrl}/#person`, name: profile.name, url: profile.siteUrl },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }} />
      <Panels panels={panels} />
    </>
  );
}
