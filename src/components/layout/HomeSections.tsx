import { getContent } from '@/content';
import type { Locale } from '@/i18n/config';
import { HeroSection } from '@/sections/Hero/HeroSection';
import { ProofStrip } from '@/sections/ProofStrip/ProofStrip';
import { ProductShowcase } from '@/sections/ProductShowcase/ProductShowcase';
import { CoreAdvantages } from '@/sections/CoreAdvantages/CoreAdvantages';
import { HowItWorks } from '@/sections/HowItWorks/HowItWorks';
import { TrustAndControl } from '@/sections/TrustAndControl/TrustAndControl';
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
      <ProductShowcase content={content.product} />
      <CoreAdvantages content={content.advantages} />
      <HowItWorks content={content.workflow} />
      <TrustAndControl content={content.trust} />
      <FaqSection content={content.faq} />
      <ClosingCta content={content.closing} locale={locale} />
    </main>
  );
}
