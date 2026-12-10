import Image from 'next/image';
import { profile } from '@/content/profile';
import Link from 'next/link';
import { DevpostIcon, GitHubIcon, LinkedInIcon } from '@/components/icons/brand';

export function HeroSection() {
  return (
    <section>
      <div className="grid items-center gap-10 md:grid-cols-[1fr_300px] md:gap-16">
        <Image
          src="/images/mahanyas-cutout.webp"
          alt="Mahanyas Baira"
          width={300}
          height={485}
          priority
          className="mx-auto h-auto w-44 object-contain md:order-last md:w-[300px]"
        />
        <div className="text-center md:text-left">
          <p className="comment text-sm font-semibold">Hello, I&apos;m</p>
          <h1 className="mt-1 text-4xl font-bold text-green md:text-5xl">{profile.name}</h1>
          <p className="mt-2 text-lg font-semibold text-cyan md:text-xl">{profile.tagline}</p>
          <p className="mx-auto mt-4 max-w-xl text-muted md:mx-0">{profile.education}</p>
          <p className="mx-auto mt-2 max-w-xl text-muted md:mx-0">{profile.headline}</p>
          <p className="mx-auto mt-6 w-fit max-w-full rounded-xl md:mx-0 lg:whitespace-nowrap border border-line bg-bg-alt px-4 py-3 font-semibold">
            {profile.availability}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 md:justify-start">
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
            <Link href="/contact" className="btn btn-secondary">
              Contact Info
            </Link>
          </div>
          <div className="mt-6 flex justify-center gap-4 md:justify-start">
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
            <a
              href={profile.links.devpost}
              aria-label="Devpost"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#003e54] transition-opacity duration-150 hover:opacity-70 dark:text-[#3ec7e8]"
            >
              <DevpostIcon className="h-7 w-7" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
