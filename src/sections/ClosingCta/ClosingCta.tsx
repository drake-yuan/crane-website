import type { ClosingContent } from '@/content/types';
import { localePath, type Locale } from '@/i18n/config';
import { Button } from '@/components/ui/Button';
import styles from './ClosingCta.module.css';

type Props = {
  content: ClosingContent;
  locale: Locale;
};

export function ClosingCta({ content, locale }: Props) {
  return (
    <section className={styles.section} aria-labelledby="closing-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.kicker}>{content.kicker}</p>
          <h2 id="closing-title" className={styles.title}>
            {content.titleLines.map((line) => (
              <span key={line} className={styles.line}>
                {line}
              </span>
            ))}
          </h2>
          <p className={styles.body}>{content.body}</p>
        </div>
        <div className={styles.actionsWrap}>
          <div className={styles.actions}>
            <Button href={localePath(locale, content.primaryCta.href)} withArrow>
              {content.primaryCta.label}
            </Button>
            <Button
              href={localePath(locale, content.secondaryCta.href)}
              variant="secondary"
              inverse
            >
              {content.secondaryCta.label}
            </Button>
          </div>
          <p className={styles.note}>{content.note}</p>
        </div>
      </div>
    </section>
  );
}
