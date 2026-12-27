import Link from 'next/link';
import { getBetaPages } from '@/content/beta-pages';
import { localePath, type Locale } from '@/i18n/config';
import { ConsentControls } from '@/components/analytics/ConsentControls';
import { PageIntro } from './PageIntro';
import styles from './Pages.module.css';

export function PrivacyPage({ locale }: { locale: Locale }) {
  const pages = getBetaPages(locale);
  const c = pages.privacy;

  return (
    <main id="main" className={styles.page}>
      <div className="container">
        <div className={styles.narrow}>
          <PageIntro
            locale={locale}
            homeLabel={pages.common.breadcrumbHome}
            eyebrow={c.eyebrow}
            title={c.title}
            lead={c.lead}
            chips={[{ label: `${c.updatedLabel}: ${c.updatedValue}` }]}
          />

          <section className={styles.consentBox} aria-labelledby="website-consent-title">
            <h2 id="website-consent-title" className={styles.consentTitle}>
              {c.consentTitle}
            </h2>
            <p className={styles.consentBody}>{c.consentBody}</p>
            <ConsentControls content={c} />
          </section>

          {c.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className={styles.privacySection}
              aria-labelledby={`${section.id}-title`}
            >
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.paragraphs && section.paragraphs.length > 0 ? (
                <div className={styles.docParagraphs}>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
              {section.bullets && section.bullets.length > 0 ? (
                <ul className={styles.bullets}>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {section.table ? (
                <>
                  <div className={styles.tableWrap}>
                    <table>
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join('|')}>
                            {row.map((cell, index) => (
                              <td key={cell}>{index === 0 ? <strong>{cell}</strong> : cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {section.table.note ? (
                    <p className={styles.tableNote}>{section.table.note}</p>
                  ) : null}
                </>
              ) : null}
            </section>
          ))}

          <p className={styles.note}>
            <Link className={styles.inlineLink} href={localePath(locale, '/feedback')}>
              {c.feedbackLinkLabel}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
