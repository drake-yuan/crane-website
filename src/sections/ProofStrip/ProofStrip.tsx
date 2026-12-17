import { Icon, type IconName } from '@/components/common/Icon';
import type { ProofItem } from '@/content/types';
import styles from './ProofStrip.module.css';

type Props = {
  label: string;
  items: ProofItem[];
};

const icons: Record<ProofItem['icon'], IconName> = {
  task: 'task',
  handoff: 'handoff',
  trace: 'trace',
  evidence: 'evidence',
};

export function ProofStrip({ label, items }: Props) {
  return (
    <section className={styles.strip} aria-label={label}>
      <div className="container">
        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={item.title} className={styles.item}>
              <span className={styles.mark} aria-hidden="true">
                <Icon name={icons[item.icon]} size={16} />
              </span>
              <div>
                <strong className={styles.title}>{item.title}</strong>
                <p className={styles.detail}>{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
