import type { Metadata } from 'next';
import { DownloadPage } from '@/components/pages/DownloadPage';
import { getBetaPages } from '@/content/beta-pages';
import { buildPageMetadata } from '@/lib/metadata';

const c = getBetaPages('zh').download;

export const metadata: Metadata = buildPageMetadata(
  'zh',
  '/download',
  c.metaTitle,
  c.metaDescription,
);

export default function ChineseDownloadPage() {
  return <DownloadPage locale="zh" />;
}
