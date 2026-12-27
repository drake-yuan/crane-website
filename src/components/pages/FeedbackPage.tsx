import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { getBetaPages } from '@/content/beta-pages';
import { localePath, type Locale } from '@/i18n/config';
import { releaseManifest } from '@/lib/release';
import { FeedbackForm } from './FeedbackForm';
import { PageIntro } from './PageIntro';
import styles from './Pages.module.css';

export function FeedbackPage({ locale }: { locale: Locale }) {
  const pages = getBetaPages(locale);
  const c = pages.feedback;

  return (
    <main id="main" className={styles.page}>
      <div className="container">
        <PageIntro
          locale={locale}
          homeLabel={pages.common.breadcrumbHome}
          eyebrow={c.eyebrow}
          title={c.title}
          lead={c.lead}
          chips={[
            { label: `${pages.common.versionBadge} · Crane ${releaseManifest.version}` },
            {
              label: locale === 'zh' ? '通过 GitHub Issues 接收' : 'Received via GitHub Issues',
              tone: 'ok',
            },
          ]}
        />

        <div className={styles.feedbackLayout}>
          <div className={styles.card}>
            <FeedbackForm locale={locale} content={c} />
          </div>

          <aside className={`${styles.card} ${styles.cardMuted}`}>
            <h2 className={styles.cardTitle}>{c.intakeTitle}</h2>
            <p className={styles.hint}>{c.intakeBody}</p>
            <div className={styles.inlineLinks}>
              <a
                className={styles.inlineLink}
                href={siteConfig.feedback.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="github_click"
                data-placement="feedback_intake"
              >
                {c.intakeIssuesLinkLabel}
              </a>
            </div>

            <p className={`${styles.note}`}>{c.privacyNote}</p>
            <div className={styles.inlineLinks}>
              <Link className={styles.inlineLink} href={localePath(locale, '/privacy')}>
                {c.privacyLinkLabel}
              </Link>
              <Link
                className={styles.inlineLink}
                href={localePath(locale, '/docs#troubleshooting')}
              >
                {pages.common.docsLinkLabel}
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
