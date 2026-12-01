import Image from 'next/image';
import { profile } from '@/content/profile';

export function HeroSection() {
  return (
    <section className="pb-12 pt-32 md:pt-40">
      <div className="container-page">
        <div className="flex items-center gap-4">
          <Image
            src="/images/headshot.webp"
            alt=""
            width={64}
            height={64}
            priority
            className="h-16 w-16 rounded-full border border-line object-cover object-top"
          />
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{profile.name}</h1>
        </div>
        <div className="mt-4 max-w-2xl space-y-2 text-lg text-muted">
          <p className="text-fg">{profile.tagline}. {profile.education}</p>
          <p>{profile.headline}</p>
        </div>
        <p className="mt-6 inline-block rounded border border-line bg-surface px-4 py-2 text-lg">
          {profile.availability}
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-lg">
          <a href={profile.links.resume} className="btn btn-primary">
            Resume (PDF)
          </a>
          <a href={profile.links.linkedin} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
