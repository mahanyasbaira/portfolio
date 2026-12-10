'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

// Shown on every page except home. Goes back if the visitor came from another page on this
// site, otherwise up one level (a project goes to all projects, everything else goes home).
// It sticks under the nav, so it is still there after scrolling down a long page.
export function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const visits = useRef(0);

  useEffect(() => {
    visits.current += 1;
  }, [pathname]);

  if (pathname === '/') return null;
  const parent = pathname.startsWith('/projects/') ? '/projects' : '/';

  return (
    <div className="container-page pointer-events-none sticky top-20 z-30 mt-24 md:mt-28">
      <button
        type="button"
        onClick={() => (visits.current > 1 ? router.back() : router.push(parent))}
        className="btn btn-secondary back-button group pointer-events-auto h-10 gap-2 px-3 text-sm"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
        Back
      </button>
    </div>
  );
}
