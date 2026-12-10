import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Panels, type PanelDef } from "@/components/home/panels";
import { HeroSection } from "@/components/sections/hero";
import { accentBorder } from "@/components/section";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { wins } from "@/content/wins";
import { profile } from "@/content/profile";
import { guide } from "@/content/guide";
import { cn } from "@/lib/utils";

const colors = ["purple", "green", "amber", "pink"] as const;

// Same centered "// comment" header the full pages use, sized for a single screen.
function PanelHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="mb-8 text-center">
      <p className="comment text-sm font-semibold">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-green md:text-4xl">{title}</h2>
    </header>
  );
}

function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <p className="mt-8 text-center">
      <Link href={href} className="btn btn-secondary">
        {children}
      </Link>
    </p>
  );
}

const experience = (
  <>
    <PanelHeader eyebrow="Check out my" title="Experience" />
    <ul className="grid gap-4 md:grid-cols-3">
      {experiences.map((e) => (
        <li key={e.id}>
          <Link
            href={`/experience#${e.id}`}
            className={cn(
              "card group flex h-full flex-col border-t-4 p-5 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]",
              accentBorder[e.color],
            )}
          >
            <Image
              src={e.logo}
              alt=""
              width={e.logoWide ? 96 : 48}
              height={48}
              className={cn(
                "h-12 rounded-lg object-contain",
                e.logoWide ? "w-24 bg-white p-1" : "w-12",
              )}
            />
            <h3 className="mt-4 font-bold transition-colors duration-150 group-hover:text-green">
              {e.role}
            </h3>
            <p className="text-sm text-muted">{e.org}</p>
            <p className="mt-auto pt-3 text-sm tabular-nums text-muted">
              {e.dates}
            </p>
          </Link>
        </li>
      ))}
    </ul>
    <MoreLink href="/experience">See all experience</MoreLink>
  </>
);

const work = (
  <>
    <PanelHeader eyebrow="Browse my recent" title="Projects" />
    <ul className="grid gap-4 md:grid-cols-2">
      {projects.slice(0, 4).map((p, i) => (
        <li key={p.id}>
          <Link
            href={`/projects/${p.id}`}
            className={cn(
              "card group flex h-full flex-col border-t-4 p-5 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]",
              accentBorder[colors[i % colors.length]],
            )}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-bold transition-colors duration-150 group-hover:text-green">
                {p.name}
              </h3>
              <span className="text-sm tabular-nums text-muted">{p.dates}</span>
            </div>
            {p.award ? (
              <p className="mt-1 text-sm font-semibold text-green">{p.award}</p>
            ) : null}
            {p.event ? (
              <p className="mt-1 text-sm text-muted">{p.event}</p>
            ) : null}
            <p className="mt-2 text-sm text-muted">{p.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
    <MoreLink href="/projects">See all projects</MoreLink>
  </>
);

const contact = (
  <>
    <PanelHeader eyebrow="Get in touch" title="Contact Me" />
    <div className="mx-auto max-w-2xl text-center">
      <p className="mx-auto w-fit max-w-full rounded-xl border border-line bg-bg-alt px-4 py-3 font-semibold">
        {profile.availability}
      </p>
      <p className="mt-4 text-muted">
        I&apos;m in Fort Collins, CO, and expect to graduate in May 2028. You
        can reach me on LinkedIn or by email.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link href="/contact" className="btn btn-primary">
          Send me a message
        </Link>
        <a href={`mailto:${profile.email}`} className="btn btn-secondary">
          Email me
        </a>
      </div>
    </div>
    <ul
      className="mt-10 grid gap-4 sm:grid-cols-3"
      aria-label="Hackathon results"
    >
      {wins.map((w) => (
        <li key={w.id}>
          <Link
            href={`/about#${w.id}`}
            className="card group flex h-full items-center gap-3 p-3 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <Image
              src={w.image.src}
              alt={w.image.alt}
              width={64}
              height={64}
              className="h-14 w-14 shrink-0 rounded-lg object-cover"
            />
            <p className="text-sm">
              <span className="font-semibold text-green">{w.place}</span>
              <br />
              <span className="transition-colors duration-150 group-hover:text-green">
                {w.event}
              </span>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  </>
);

const panels: PanelDef[] = [
  { id: "intro", label: "Intro", content: <HeroSection /> },
  { id: "experience", label: "Experience", content: experience },
  { id: "projects", label: "Projects", content: work },
  { id: "contact", label: "Contact", content: contact },
];

// Tells Google this page is the profile of the person described in the site-wide Person data.
const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: profile.siteUrl,
  name: profile.name,
  mainEntity: {
    "@type": "Person",
    "@id": `${profile.siteUrl}/#person`,
    name: profile.name,
    url: profile.siteUrl,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />
      <Panels panels={panels} guide={guide} />
    </>
  );
}
