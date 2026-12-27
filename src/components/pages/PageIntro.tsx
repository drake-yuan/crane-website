import Link from 'next/link';
import { localePath, type Locale } from '@/i18n/config';
import styles from './Pages.module.css';

export type IntroChip = { label: string; tone?: 'default' | 'ok' | 'pending' };

type Props = {
  locale: Locale;
  homeLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  chips?: IntroChip[];
};

export function PageIntro({ locale, homeLabel, eyebrow, title, lead, chips = [] }: Props) {
  return (
    <header>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href={localePath(locale)}>{homeLabel}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.lead}>{lead}</p>
      {chips.length > 0 ? (
        <div className={styles.chips}>
          {chips.map((chip) => (
            <span
              key={chip.label}
              className={`${styles.chip} ${
                chip.tone === 'ok'
                  ? styles.chipOk
                  : chip.tone === 'pending'
                    ? styles.chipPending
                    : ''
              }`}
            >
              {chip.label}
            </span>
          ))}
        </div>
      ) : null}
    </header>
  );
}
