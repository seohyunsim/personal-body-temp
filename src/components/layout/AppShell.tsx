'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

const baseClassName =
  'w-full max-w-[768px] min-h-screen md:min-h-[1024px] flex flex-col relative overflow-hidden shadow-xl';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname === '/';
  const backgroundClassName = isLanding
    ? 'bg-background-light dark:bg-background-dark'
    : 'bg-white';

  return (
    <div className={`${baseClassName} ${backgroundClassName}`}>{children}</div>
  );
}
