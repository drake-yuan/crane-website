import type { Metadata } from 'next';
import { DownloadPage } from '@/components/pages/DownloadPage';
import { getBetaPages } from '@/content/beta-pages';
import { buildPageMetadata } from '@/lib/metadata';

const c = getBetaPages('en').download;

export const metadata: Metadata = buildPageMetadata(
  'en',
  '/download',
  c.metaTitle,
  c.metaDescription,
);

export default function EnglishDownloadPage() {
  return <DownloadPage locale="en" />;
}
