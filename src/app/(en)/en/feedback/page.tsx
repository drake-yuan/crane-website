import type { Metadata } from 'next';
import { FeedbackPage } from '@/components/pages/FeedbackPage';
import { getBetaPages } from '@/content/beta-pages';
import { buildPageMetadata } from '@/lib/metadata';

const c = getBetaPages('en').feedback;

export const metadata: Metadata = buildPageMetadata(
  'en',
  '/feedback',
  c.metaTitle,
  c.metaDescription,
);

export default function EnglishFeedbackPage() {
  return <FeedbackPage locale="en" />;
}
