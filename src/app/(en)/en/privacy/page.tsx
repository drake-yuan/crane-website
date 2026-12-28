import type { Metadata } from 'next';
import { PrivacyPage } from '@/components/pages/PrivacyPage';
import { getBetaPages } from '@/content/beta-pages';
import { buildPageMetadata } from '@/lib/metadata';

const c = getBetaPages('en').privacy;

export const metadata: Metadata = buildPageMetadata(
  'en',
  '/privacy',
  c.metaTitle,
  c.metaDescription,
);

export default function EnglishPrivacyPage() {
  return <PrivacyPage locale="en" />;
}
