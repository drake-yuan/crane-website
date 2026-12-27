import Link from 'next/link';
import type { FooterContent } from '@/content/types';
import { siteConfig } from '@/config/site';
import { localePath, type Locale } from '@/i18n/config';
import styles from './SiteFooter.module.css';

type Props = {
  content: FooterContent;
  locale: Locale;
};

export function SiteFooter({ content, locale }: Props) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link href={localePath(locale)} className={styles.brandLink} aria-label="Crane">
            <img src={siteConfig.assets.appIcon} alt="" width={34} height={32} />
            <span>Crane</span>
          </Link>
          <p className={styles.tagline}>{content.tagline}</p>
          <p className={styles.category}>
            {content.categoryLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </div>

        <nav className={styles.columns} aria-label={content.socialLabel}>
          {content.columns.map((column) => (
            <div key={column.title} className={styles.column}>
              <h2 className={styles.columnTitle}>{column.title}</h2>
              <ul>
                {column.links.map((link) =>
                  link.href ? (
                    <li key={link.label}>
                      {/^https?:\/\//u.test(link.href) ? (
                        <a
                          href={link.href}
                          className={styles.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-analytics-event={
                            link.href.includes('github.com') ? 'github_click' : undefined
                          }
                          data-placement="footer"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={localePath(locale, link.href)} className={styles.link}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ) : (
                    <li key={link.label} className={styles.soon}>
                      <span className={styles.soonLabel}>{link.label}</span>
                      <span className={styles.soonChip}>{content.comingSoon}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.boundary}>{content.boundary}</p>
        <p className={styles.copyright}>{content.copyright}</p>
      </div>
    </footer>
  );
}
