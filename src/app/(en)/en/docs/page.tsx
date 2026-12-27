import type { Metadata } from 'next';
import { DocsPage } from '@/components/pages/DocsPage';
import { getBetaPages } from '@/content/beta-pages';
import { buildPageMetadata } from '@/lib/metadata';

const c = getBetaPages('en').docs;

export const metadata: Metadata = buildPageMetadata('en', '/docs', c.metaTitle, c.metaDescription);

export default function EnglishDocsPage() {
  return <DocsPage locale="en" />;
}