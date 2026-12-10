import Link from 'next/link';
import { profile } from '@/content/profile';
import { CurrentYear } from '@/components/current-year';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-3 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          &copy; <CurrentYear /> {profile.name}, Fort Collins, CO
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a href={`mailto:${profile.email}`} className="hover:text-fg">
              Email
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              GitHub
            </a>
          </li>
          <li>
            <Link href="/contact" className="hover:text-fg">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
