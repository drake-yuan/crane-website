import type { ReactNode } from 'react';
import '@/styles/global.css';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { buildMetadata, viewportConfig } from '@/lib/metadata';

export const metadata = buildMetadata('zh');
export const viewport = viewportConfig;

export default function ChineseRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteChrome locale="zh">{children}</SiteChrome>
      </body>
    </html>
  );
}
