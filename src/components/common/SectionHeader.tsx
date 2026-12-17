import type { ReactNode } from 'react';
import styles from './SectionHeader.module.css';

type SectionHeaderProps = {
  kicker: string;
  titleLines: string[];
  lead?: string;
  children?: ReactNode;
  align?: 'start' | 'center';
  id?: string;
};

export function SectionHeader({
  kicker,
  titleLines,
  lead,
  children,
  align = 'start',
  id,
}: SectionHeaderProps) {
  return (
    <header className={`${styles.head} ${styles[align]}`}>
      <p className={styles.kicker}>{kicker}</p>
      <h2 id={id} className={styles.title}>
        {titleLines.map((line, index) => (
          <span key={line} className={styles.line} data-accent={index === titleLines.length - 1}>
            {line}
          </span>
        ))}
      </h2>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {children}
    </header>
  );
}
