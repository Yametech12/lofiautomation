'use client';

import { Sidebar } from '@/components/Sidebar';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <Sidebar />
      <div className="md:pl-72">{children}</div>
    </div>
  );
}

