import type { ReactNode } from 'react';
import { accentBorder } from '@/components/section';
import { cn } from '@/lib/utils';

// Card dressed as a browser window: traffic-light dots and a fake address bar.
export function BrowserCard({
  id,
  url,
  color,
  children,
}: {
  id?: string;
  url: string;
  color: keyof typeof accentBorder;
  children: ReactNode;
}) {
  return (
    <article id={id} className={cn('card scroll-mt-36 flex flex-col overflow-hidden border-t-4', accentBorder[color])}>
      <div className="flex items-center gap-2 bg-bg-alt px-4 py-2" aria-hidden>
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex-1 truncate rounded-full bg-bg px-4 py-1 text-center text-xs text-muted">{url}</span>
      </div>
      {children}
    </article>
  );
}
