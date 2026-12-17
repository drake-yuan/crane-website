import { SectionHeader } from '@/components/common/SectionHeader';
import type { FaqContent } from '@/content/types';
import styles from './FaqSection.module.css';

type Props = {
  content: FaqContent;
};

export function FaqSection({ content }: Props) {
  return (
    <section id="faq" className={`section ${styles.section}`} aria-labelledby="faq-title">
      <div className={`container ${styles.inner}`}>
        <SectionHeader
          id="faq-title"
          kicker={content.kicker}
          titleLines={content.titleLines}
          lead={content.lead}
        />

        <div className={styles.list}>
          {content.items.map((item, index) => (
            <details key={item.question} className={styles.item}>
              <summary className={styles.summary}>
                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.question}>{item.question}</span>
                <span className={styles.toggle} aria-hidden="true" />
              </summary>
              <div className={styles.answer}>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
