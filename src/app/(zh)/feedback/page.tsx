import type { Metadata } from 'next';
import { FeedbackPage } from '@/components/pages/FeedbackPage';
import { getBetaPages } from '@/content/beta-pages';
import { buildPageMetadata } from '@/lib/metadata';

const c = getBetaPages('zh').feedback;

export const metadata: Metadata = buildPageMetadata(
  'zh',
  '/feedback',
  c.metaTitle,
  c.metaDescription,
);

export default function ChineseFeedbackPage() {
  return <FeedbackPage locale="zh" />;
}
