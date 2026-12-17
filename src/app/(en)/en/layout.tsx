import type { ReactNode } from 'react';
import '@/styles/global.css';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { buildMetadata, viewportConfig } from '@/lib/metadata';

export const metadata = buildMetadata('en');
export const viewport = viewportConfig;

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteChrome locale="en">{children}</SiteChrome>
      </body>
    </html>
  );
}
