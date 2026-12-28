import { getContent } from '@/content';
import type { Locale } from '@/i18n/config';
import { HeroSection } from '@/sections/Hero/HeroSection';
import { ProofStrip } from '@/sections/ProofStrip/ProofStrip';
import { ProblemSection } from '@/sections/Problem/ProblemSection';
import { WorkflowSection } from '@/sections/Workflow/WorkflowSection';
import { ReviewSection } from '@/sections/Review/ReviewSection';
import { AgentsSection } from '@/sections/Agents/AgentsSection';
import { FaqSection } from '@/sections/FAQ/FaqSection';
import { ClosingCta } from '@/sections/ClosingCta/ClosingCta';

/**
 * One page body per locale. Both `/` (Chinese) and `/en` (English) render the
 * same section tree with their own dictionary, so the two locales cannot drift.
 */
export function HomeSections({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <main id="main">
      <HeroSection hero={content.hero} locale={locale} />
      <ProofStrip label={content.proof.label} items={content.proof.items} />
      <ProblemSection content={content.problem} />
      <WorkflowSection
        content={content.workflow}
        stages={content.hero.visual.stages}
        locale={locale}
      />
      <ReviewSection content={content.trust} />
      <AgentsSection content={content.agents} />
      <FaqSection content={content.faq} />
      <ClosingCta content={content.closing} locale={locale} />
    </main>
  );
}
