import type { ReactNode } from 'react';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@/styles/global.css';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { buildMetadata, viewportConfig } from '@/lib/metadata';

export const metadata = buildMetadata('zh');
export const viewport = viewportConfig;

export default function ChineseRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <SiteChrome locale="zh">{children}</SiteChrome>
      </body>
    </html>
  );
}
