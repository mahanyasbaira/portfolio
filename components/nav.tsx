'use client';

import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { cn } from '@/lib/utils';
import { profile } from '@/content/profile';

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'wins', label: 'Wins' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-150',
        scrolled ? 'glass border-line' : 'border-transparent',
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="font-semibold">
          {profile.name}
        </a>
        <div className="hidden items-center gap-4 lg:flex">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded px-1 text-muted transition-colors duration-150 hover:text-fg">
              {s.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="btn btn-secondary w-11 justify-center px-0"
          >
            <Menu className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-line bg-bg lg:hidden">
          <div className="container-page flex flex-col py-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="py-2 text-muted transition-colors duration-150 hover:text-fg"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
