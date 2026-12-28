import type { ReactNode } from 'react';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@/styles/global.css';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { buildMetadata, viewportConfig } from '@/lib/metadata';

export const metadata = buildMetadata('en');
export const viewport = viewportConfig;

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <SiteChrome locale="en">{children}</SiteChrome>
      </body>
    </html>
  );
}
