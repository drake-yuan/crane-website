import type { ProofItem } from '@/content/types';
import styles from './ProofStrip.module.css';

type Props = {
  label: string;
  items: ProofItem[];
};

export function ProofStrip({ label, items }: Props) {
  return (
    <section className={styles.strip} aria-label={label}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.label}>{label}</span>
        <ul className={styles.facts}>
          {items.map((item) => (
            <li key={item.title} className={styles.fact}>
              <span className={styles.factTitle}>{item.title}</span>
              <span className={styles.factDetail}>{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
