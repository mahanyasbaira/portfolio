'use client';

import { Command } from 'cmdk';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Copy, ExternalLink, FileText, FolderGit2, Moon, Search, SquareTerminal } from 'lucide-react';
import { useLenis } from '@/components/smooth-scroll';
import { projects } from '@/content/projects';
import { profile } from '@/content/profile';

const pages = [
  { href: '/', label: 'home.tsx' },
  { href: '/experience', label: 'experience.tsx' },
  { href: '/projects', label: 'projects.tsx' },
  { href: '/about', label: 'about.tsx' },
  { href: '/contact', label: 'contact.tsx' },
];

const links = [
  { href: profile.links.linkedin, label: 'LinkedIn' },
  { href: profile.links.github, label: 'GitHub' },
  { href: profile.links.devpost, label: 'Devpost' },
];

function Item({ onSelect, icon, children, hint }: { onSelect: () => void; icon: ReactNode; children: ReactNode; hint?: string }) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm data-[selected=true]:bg-bg-alt data-[selected=true]:text-green"
    >
      <span className="text-muted" aria-hidden>
        {icon}
      </span>
      <span className="flex-1 truncate">{children}</span>
      {hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </Command.Item>
  );
}

const groupClass =
  'mb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted';

// VS Code style quick open: Ctrl+K or Cmd+K anywhere, or the button in the nav.
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const lenis = useLenis();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-menu', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-menu', onOpen);
    };
  }, []);

  // The page should not scroll under the menu while it is open.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    fn();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <>
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Go to a page or project"
        overlayClassName="fixed inset-0 z-[60] bg-black/40"
        contentClassName="fixed left-1/2 top-[15vh] z-[61] w-[min(640px,calc(100%-2rem))] -translate-x-1/2 overflow-hidden rounded-xl border border-line bg-bg font-mono shadow-2xl"
      >
        <div className="flex items-center gap-2 border-b border-line px-4">
          <Search className="h-4 w-4 text-muted" aria-hidden />
          <Command.Input
            placeholder="Go to a page, project or link..."
            className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-line px-1.5 text-xs text-muted">esc</kbd>
        </div>
        <Command.List className="max-h-[60vh] overflow-y-auto overscroll-contain p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-muted">No match. Try a project name.</Command.Empty>
          <Command.Group heading="Pages" className={groupClass}>
            {pages.map((p) => (
              <Item key={p.href} icon={<FileText className="h-4 w-4" />} onSelect={() => run(() => router.push(p.href))}>
                {p.label}
              </Item>
            ))}
          </Command.Group>
          <Command.Group heading="Projects" className={groupClass}>
            {projects.map((p) => (
              <Item
                key={p.id}
                icon={<FolderGit2 className="h-4 w-4" />}
                hint={p.dates}
                onSelect={() => run(() => router.push(`/projects/${p.id}`))}
              >
                {p.name}
              </Item>
            ))}
          </Command.Group>
          <Command.Group heading="Actions" className={groupClass}>
            <Item icon={<Copy className="h-4 w-4" />} hint={copied ? 'Copied' : undefined} onSelect={copyEmail}>
              Copy email address
            </Item>
            <Item icon={<FileText className="h-4 w-4" />} onSelect={() => run(() => window.open(profile.links.resume, '_blank'))}>
              Open resume (PDF)
            </Item>
            <Item
              icon={<Moon className="h-4 w-4" />}
              onSelect={() => run(() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'))}
            >
              Switch to {resolvedTheme === 'dark' ? 'light' : 'dark'} theme
            </Item>
            {links.map((l) => (
              <Item
                key={l.href}
                icon={<ExternalLink className="h-4 w-4" />}
                onSelect={() => run(() => window.open(l.href, '_blank', 'noopener'))}
              >
                {l.label}
              </Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}

// Visible trigger, because most visitors will not guess the shortcut.
export function CommandMenuButton() {
  const [mac, setMac] = useState(true);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('open-command-menu'))}
      aria-label="Open quick search"
      className="btn btn-secondary h-10 gap-2 px-3 text-sm"
    >
      <SquareTerminal className="h-4 w-4" aria-hidden />
      <kbd className="text-xs text-muted">{mac ? '⌘K' : 'Ctrl K'}</kbd>
    </button>
  );
}
