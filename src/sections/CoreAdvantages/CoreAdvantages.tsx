import { SectionHeader } from '@/components/common/SectionHeader';
import type { AdvantagesContent } from '@/content/types';
import { AdvantageVisual } from './AdvantageVisual';
import styles from './CoreAdvantages.module.css';

type Props = {
  content: AdvantagesContent;
};

export function CoreAdvantages({ content }: Props) {
  return (
    <section
      id="advantages"
      className={`section ${styles.section}`}
      aria-labelledby="advantages-title"
    >
      <div className="container">
        <SectionHeader
          id="advantages-title"
          kicker={content.kicker}
          titleLines={content.titleLines}
          lead={content.lead}
        />

        <div className={styles.grid}>
          {content.items.map((item) => (
            <article key={item.index} className={styles.card}>
              <header className={styles.cardHead}>
                <span className={styles.index}>{item.index}</span>
                <span className={styles.tag}>{item.tag}</span>
              </header>

              <h3 className={styles.title}>{item.title}</h3>

              <AdvantageVisual variant={item.visual} labels={content.visualLabels} />

              <div className={styles.blocks}>
                <div className={styles.block} data-tone="pain">
                  <span className={styles.blockLabel}>{item.pain.label}</span>
                  <p className={styles.blockText}>{item.pain.text}</p>
                </div>
                <div className={styles.block} data-tone="approach">
                  <span className={styles.blockLabel}>{item.approach.label}</span>
                  <p className={styles.blockText}>{item.approach.text}</p>
                </div>
                <div className={styles.block} data-tone="mechanism">
                  <span className={styles.blockLabel}>{item.mechanism.label}</span>
                  <ul className={styles.bullets}>
                    {item.mechanism.items.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className={styles.outcome}>
                <span className={styles.outcomeLabel}>{item.outcome.label}</span>
                {item.outcome.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
