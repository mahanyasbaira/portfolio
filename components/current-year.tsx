'use client';

import { useEffect, useState } from 'react';

// The page is static, so a server-rendered year would freeze at build time.
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
