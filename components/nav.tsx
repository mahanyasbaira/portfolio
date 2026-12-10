'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { CommandMenuButton } from '@/components/command-menu';
import { cn } from '@/lib/utils';

const pages = [
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// Links written as self-closing JSX tags: <Experience />
function TagLabel({ label }: { label: string }) {
  return (
    <>
      <span className="text-muted">&lt;</span>
      {label}
      <span className="text-muted"> /&gt;</span>
    </>
  );
}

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
        <Link href="/" className="font-bold text-green" aria-label="Home">
          &lt;MB /&gt;
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              aria-current={isActive(p.href) ? 'page' : undefined}
              className={cn(
                'rounded px-1 text-lg transition-colors duration-150 hover:text-green',
                isActive(p.href) && 'text-green',
              )}
            >
              <TagLabel label={p.label} />
            </Link>
          ))}
          <CommandMenuButton />
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <CommandMenuButton />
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
        <div className="border-t border-line lg:hidden">
          <div className="container-page flex flex-col py-2">
            {pages.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                aria-current={isActive(p.href) ? 'page' : undefined}
                className={cn('py-3 text-lg transition-colors duration-150 hover:text-green', isActive(p.href) && 'text-green')}
              >
                <TagLabel label={p.label} />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
