import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AppShell } from './layout.client';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Lofi Platform',
  description: 'cinematic lo-fi creator workflow',
  icons: { icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">✨</text></svg>' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen relative overflow-x-hidden">
          {/* Ambient gradient orbs */}
          <div className="orb-purple" />
          <div className="orb-cyan" />
          <div className="pointer-events-none absolute inset-0 bg-grain opacity-50" />
          <AppShell>{children}</AppShell>
        </div>
      </body>
    </html>
  );
}


