import { Mail } from 'lucide-react';
import { Section } from '@/components/section';
import { profile } from '@/content/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/brand';
import { ContactForm } from '@/components/contact-form';

const items = [
  { href: profile.links.linkedin, label: 'LinkedIn', text: 'Message me', Icon: LinkedInIcon, external: true },
  { href: `mailto:${profile.email}`, label: 'Email', text: 'Send me an email', Icon: Mail, external: false },
  { href: profile.links.github, label: 'GitHub', text: 'mahanyasbaira', Icon: GitHubIcon, external: true },
];

export function ContactSection() {
  return (
    <Section id="contact" eyebrow="Get in touch" title="Contact Me">
      <p className="mb-8 text-center text-muted">LinkedIn is the fastest way to reach me. Email works too.</p>
      <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
        {items.map(({ href, label, text, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="card flex h-full flex-col items-center gap-2 p-6 text-center transition-colors duration-150 hover:border-fg"
            >
              <Icon className="h-7 w-7" aria-hidden />
              <span className="font-bold">{label}</span>
              <span className="break-all text-sm text-muted">{text}</span>
            </a>
          </li>
        ))}
      </ul>
      <ContactForm />
    </Section>
  );
}
