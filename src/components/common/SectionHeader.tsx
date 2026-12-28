import type { ReactNode } from 'react';
import styles from './SectionHeader.module.css';

type SectionHeaderProps = {
  kicker?: string;
  /** Eyebrow budget: at most 3 per page (Hero + 2 sections). */
  showKicker?: boolean;
  titleLines: string[];
  lead?: string;
  children?: ReactNode;
  align?: 'start' | 'center';
  id?: string;
};

export function SectionHeader({
  kicker,
  showKicker = false,
  titleLines,
  lead,
  children,
  align = 'start',
  id,
}: SectionHeaderProps) {
  return (
    <header className={`${styles.head} ${styles[align]}`}>
      {showKicker && kicker ? <p className={styles.kicker}>{kicker}</p> : null}
      <h2 id={id} className={styles.title}>
        {titleLines.map((line) => (
          <span key={line} className={styles.line}>
            {line}
          </span>
        ))}
      </h2>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {children}
    </header>
  );
}
