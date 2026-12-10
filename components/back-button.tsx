'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

// Shown on every page except home. Goes back if the visitor came from another page on this
// site, otherwise up one level (a project goes to all projects, everything else goes home).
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
    <div className="container-page pt-24 md:pt-28">
      <button
        type="button"
        onClick={() => (visits.current > 1 ? router.back() : router.push(parent))}
        className="btn btn-secondary group h-10 gap-2 px-3 text-sm"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
        Back
      </button>
    </div>
  );
}
