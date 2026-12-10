import Image from 'next/image';
import { profile } from '@/content/profile';
import Link from 'next/link';
import { DevpostIcon, GitHubIcon, LinkedInIcon } from '@/components/icons/brand';

export function HeroSection() {
  return (
    <section>
      <div className="grid items-center gap-10 md:grid-cols-[1fr_300px] md:gap-16">
        <div className="relative mx-auto w-44 md:order-last md:w-[300px]">
          <Image
            src="/images/mahanyas-cutout.webp"
            alt="Mahanyas Baira"
            width={300}
            height={485}
            priority
            className="photo-ridge h-auto w-full object-contain"
          />
          {/* A foothill in front of the photo, so the bottom sinks into the ridges behind it. */}
          <svg
            aria-hidden
            className="photo-hill pointer-events-none absolute -bottom-[6%] left-1/2 h-[36%] w-[190%] -translate-x-1/2"
            viewBox="0 0 570 150"
            preserveAspectRatio="none"
          >
            <path
              fill="var(--ridge-far)"
              d="M0 120 C60 108 120 96 175 90 C215 86 245 82 262 76 L286 66 L294 67 L299 75 L306 75 L313 63 L324 63 L336 78 C356 84 386 88 420 94 C470 102 520 112 570 120 V150 H0 Z"
            />
          </svg>
        </div>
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
