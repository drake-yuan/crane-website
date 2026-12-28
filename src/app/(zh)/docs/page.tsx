import type { Metadata } from 'next';
import { DocsPage } from '@/components/pages/DocsPage';
import { getBetaPages } from '@/content/beta-pages';
import { buildPageMetadata } from '@/lib/metadata';

const c = getBetaPages('zh').docs;

export const metadata: Metadata = buildPageMetadata('zh', '/docs', c.metaTitle, c.metaDescription);

export default function ChineseDocsPage() {
  return <DocsPage locale="zh" />;
}