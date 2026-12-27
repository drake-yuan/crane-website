import type { Metadata } from 'next';
import { PrivacyPage } from '@/components/pages/PrivacyPage';
import { getBetaPages } from '@/content/beta-pages';
import { buildPageMetadata } from '@/lib/metadata';

const c = getBetaPages('zh').privacy;

export const metadata: Metadata = buildPageMetadata(
  'zh',
  '/privacy',
  c.metaTitle,
  c.metaDescription,
);

export default function ChinesePrivacyPage() {
  return <PrivacyPage locale="zh" />;
}
