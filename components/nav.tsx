'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { profile } from '@/content/profile';
import { cn } from '@/lib/utils';

const pages = [
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-150',
        scrolled || open ? 'glass border-line' : 'border-transparent',
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" className="font-semibold tracking-tight">
          {profile.name}
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              aria-current={isActive(p.href) ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-2 text-sm transition-colors duration-150',
                isActive(p.href) ? 'text-fg' : 'text-muted hover:text-fg',
              )}
            >
              {p.label}
              <span
                aria-hidden
                className={cn(
                  'mx-auto mt-0.5 block h-px bg-green transition-transform duration-200 ease-out',
                  isActive(p.href) ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            </Link>
          ))}
          <a
            href={profile.links.resume}
            className="ml-2 rounded-md px-3 py-2 text-sm text-muted transition-colors duration-150 hover:text-fg"
          >
            Resume
          </a>
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="btn btn-secondary w-11 px-0"
          >
            {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-line md:hidden">
          <div className="container-page flex flex-col py-2">
            {pages.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                aria-current={isActive(p.href) ? 'page' : undefined}
                className={cn('py-3 text-lg', isActive(p.href) ? 'text-green' : 'text-fg')}
              >
                {p.label}
              </Link>
            ))}
            <a href={profile.links.resume} className="py-3 text-lg">
              Resume
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
