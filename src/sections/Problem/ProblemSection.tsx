import { SectionHeader } from '@/components/common/SectionHeader';
import type { ProblemContent } from '@/content/types';
import styles from './ProblemSection.module.css';

export function ProblemSection({ content }: { content: ProblemContent }) {
  return (
    <section className="section" aria-labelledby="problem-title">
      <div className="container">
        <SectionHeader
          titleLines={content.titleLines}
          lead={content.lead}
          id="problem-title"
        />
        <div className={styles.compare}>
          <div className={styles.column} data-tone="today">
            <h3 className={styles.columnTitle}>
              <span className={styles.rule} aria-hidden="true" />
              {content.todayLabel}
            </h3>
            <ul className={styles.list}>
              {content.todayItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.column} data-tone="crane">
            <h3 className={styles.columnTitle}>
              <span className={styles.rule} aria-hidden="true" />
              {content.withCraneLabel}
            </h3>
            <ul className={styles.list}>
              {content.withCraneItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
