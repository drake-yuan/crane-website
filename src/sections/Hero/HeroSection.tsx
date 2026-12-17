import type { HeroContent } from '@/content/types';
import { localePath, type Locale } from '@/i18n/config';
import { Button } from '@/components/ui/Button';
import { ExecutionFlowVisual } from './ExecutionFlowVisual';
import styles from './HeroSection.module.css';

type Props = {
  hero: HeroContent;
  locale: Locale;
};

export function HeroSection({ hero, locale }: Props) {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1 id="hero-title" className={styles.title}>
            {hero.titleLines.map((line, index) => (
              <span key={line} className={styles.titleLine} data-accent={index === hero.accentLine}>
                {line}
              </span>
            ))}
          </h1>

          <p className={styles.category}>{hero.category}</p>
          <p className={styles.description}>{hero.description}</p>

          <div className={styles.actions}>
            <Button href={localePath(locale, hero.primaryCta.href)} withArrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={localePath(locale, hero.secondaryCta.href)} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <ul className={styles.proofs}>
            {hero.proofPoints.map((point) => (
              <li key={point}>
                <span className={styles.proofDot} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visualWrap}>
          <ExecutionFlowVisual visual={hero.visual} />
        </div>
      </div>
    </section>
  );
}
