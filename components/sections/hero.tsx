import Image from 'next/image';
import { profile } from '@/content/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/brand';

export function HeroSection() {
  return (
    <section className="pb-12 pt-28 md:pt-36">
      <div className="container-page grid items-center gap-10 md:grid-cols-[300px_1fr] md:gap-16">
        <Image
          src="/images/mahanyas.webp"
          alt="Mahanyas Baira"
          width={300}
          height={375}
          priority
          className="mx-auto aspect-[4/5] h-auto w-48 rounded-[28px] border border-line object-cover md:w-[300px]"
        />
        <div className="text-center">
          <p className="comment text-sm font-semibold">Hello, I&apos;m</p>
          <h1 className="mt-1 text-4xl font-bold text-green md:text-5xl">{profile.name}</h1>
          <p className="mt-2 text-lg font-semibold text-cyan md:text-xl">{profile.tagline}</p>
          <p className="mx-auto mt-4 max-w-xl text-muted">{profile.education}</p>
          <p className="mx-auto mt-2 max-w-xl text-muted">{profile.headline}</p>
          <p className="mx-auto mt-6 max-w-xl rounded-xl border border-line bg-bg-alt px-4 py-3 font-semibold">
            {profile.availability}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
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
            <a href="#contact" className="btn btn-secondary">
              Contact Info
            </a>
          </div>
          <div className="mt-6 flex justify-center gap-4">
            <a
              href={profile.links.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#0a66c2] transition-opacity duration-150 hover:opacity-70 dark:text-[#70b5f9]"
            >
              <LinkedInIcon className="h-7 w-7" />
            </a>
            <a
              href={profile.links.github}
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full transition-opacity duration-150 hover:opacity-70"
            >
              <GitHubIcon className="h-7 w-7" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
