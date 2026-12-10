import { FileText, Mail } from 'lucide-react';
import { Section } from '@/components/section';
import { profile } from '@/content/profile';
import { DevpostIcon, GitHubIcon, LinkedInIcon } from '@/components/icons/brand';
import { ContactForm } from '@/components/contact-form';
import { TerminalTyper, type TermLine } from '@/components/terminal-typer';

const linkClass =
  'inline-flex items-center gap-2 rounded px-1 text-[#e2e8f0] underline decoration-[#334155] underline-offset-4 transition-colors duration-150 hover:text-[#4ade80] hover:decoration-[#4ade80]';

const lines: TermLine[] = [
  { cmd: 'whoami', out: <p>{profile.name}, CS at Colorado State University</p> },
  { cmd: 'cat status.txt', out: <p className="text-[#facc15]">{profile.availability}</p> },
  {
    cmd: 'ls ~/reach-me',
    out: (
      <ul className="grid gap-2">
        <li>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <LinkedInIcon className="h-4 w-4 text-[#70b5f9]" /> linkedin
          </a>{' '}
          <span className="text-[#64748b]"># fastest reply</span>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} className={linkClass}>
            <Mail className="h-4 w-4" aria-hidden /> {profile.email}
          </a>
        </li>
        <li>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GitHubIcon className="h-4 w-4" /> github
          </a>
        </li>
        <li>
          <a href={profile.links.devpost} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <DevpostIcon className="h-4 w-4" /> devpost
          </a>
        </li>
        <li>
          <a href={profile.links.resume} className={linkClass}>
            <FileText className="h-4 w-4" aria-hidden /> resume.pdf
          </a>
        </li>
      </ul>
    ),
  },
];

export function ContactSection({ as = 'h2' }: { as?: 'h1' | 'h2' } = {}) {
  return (
    <Section id="contact" eyebrow="Get in touch" title="Contact Me" as={as}>
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0b1020] text-sm shadow-[0_24px_60px_-20px_rgba(22,163,74,0.35)] md:text-base">
        <div className="flex items-center gap-2 border-b border-[#1e293b] bg-[#111827] px-4 py-3" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="flex-1 text-center text-xs text-[#94a3b8]">mahanyas@csu: ~/contact</span>
          <span className="w-12" />
        </div>
        <div className="grid md:grid-cols-2">
          <div className="border-b border-[#1e293b] p-6 md:border-b-0 md:border-r">
            <TerminalTyper lines={lines} />
          </div>
          <div className="p-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
