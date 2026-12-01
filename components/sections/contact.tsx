import { Section } from '@/components/section';
import { profile } from '@/content/profile';

export function ContactSection() {
  return (
    <Section id="contact" title="Contact">
      <p>LinkedIn is the fastest way to reach me. Email works too.</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a href={profile.links.linkedin} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
          Message me on LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} className="link">
          {profile.email}
        </a>
        <a href={profile.links.github} className="link" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </Section>
  );
}
