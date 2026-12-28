import Link from 'next/link';
import { getBetaPages } from '@/content/beta-pages';
import type { DocSection } from '@/content/beta-pages.types';
import { localePath, type Locale } from '@/i18n/config';
import { assetPath } from '@/lib/asset';
import { PageIntro } from './PageIntro';
import styles from './Pages.module.css';

const WARN_SECTIONS = new Set(['installation', 'builder-reviewer']);

const TOC_GROUPS: Record<Locale, string[]> = {
  zh: ['快速上手', '完成一个任务', '参考与排查'],
  en: ['Get started', 'Complete a task', 'Reference & troubleshooting'],
};

function groupRange(index: number): number {
  if (index < 4) return 0;
  if (index < 10) return 1;
  return 2;
}

function SectionContent({
  section,
  index,
  locale,
}: {
  section: DocSection;
  index: number;
  locale: Locale;
}) {
  return (
    <section id={section.id} className={styles.docSection} aria-labelledby={`${section.id}-title`}>
      <p className={styles.codeLabel}>{String(index + 1).padStart(2, '0')}</p>
      <h2 id={`${section.id}-title`}>{section.title}</h2>

      {section.paragraphs && section.paragraphs.length > 0 ? (
        <div className={styles.docParagraphs}>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}

      {section.steps && section.steps.length > 0 ? (
        <ol className={styles.steps}>
          {section.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}

      {section.bullets && section.bullets.length > 0 ? (
        <ul className={styles.bullets}>
          {section.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}

      {section.code && section.code.length > 0 ? (
        <div className={styles.codeList}>
          {section.code.map((block) => (
            <div key={block.label}>
              <span className={styles.codeLabel}>{block.label}</span>
              <pre className={styles.codeBlock}>
                <code>{block.value}</code>
              </pre>
            </div>
          ))}
        </div>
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
                    {row.map((cell, cellIndex) => (
                      <td key={cell}>{cellIndex === 0 ? <strong>{cell}</strong> : cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {section.table.note ? <p className={styles.tableNote}>{section.table.note}</p> : null}
        </>
      ) : null}

      {section.image ? (
        <figure className={styles.docFigure}>
          <img
            src={assetPath(section.image.src)}
            alt={section.image.alt}
            width={1440}
            height={900}
            loading="eager"
            decoding="async"
          />
          <figcaption>{section.image.caption}</figcaption>
        </figure>
      ) : null}

      {section.note ? (
        <p className={`${styles.note} ${WARN_SECTIONS.has(section.id) ? styles.noteWarn : ''}`}>
          {section.note}
        </p>
      ) : null}

      {section.links && section.links.length > 0 ? (
        <div className={styles.inlineLinks}>
          {section.links.map((link) =>
            link.href.startsWith('#') ? (
              <a key={link.href} className={styles.inlineLink} href={link.href}>
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                className={styles.inlineLink}
                href={localePath(locale, link.href)}
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
      ) : null}
    </section>
  );
}

export function DocsPage({ locale }: { locale: Locale }) {
  const pages = getBetaPages(locale);
  const c = pages.docs;
  const groups = TOC_GROUPS[locale];

  return (
    <main id="main" className={styles.page}>
      <div className="container">
        <PageIntro
          eyebrow={c.eyebrow}
          title={c.title}
          lead={c.lead}
          chips={[
            { label: pages.common.versionBadge },
            { label: locale === 'zh' ? 'Windows x64 已验证' : 'Windows x64 verified', tone: 'ok' },
            {
              label: locale === 'zh' ? 'macOS ARM64 待验证' : 'macOS ARM64 pending',
              tone: 'pending',
            },
          ]}
        />

        <p className={styles.docsMeta}>{c.versionNote}</p>

        <div className={styles.docsLayout}>
          <nav className={styles.toc} aria-label={c.tocLabel}>
            <p className={styles.tocTitle}>{c.tocLabel}</p>
            {groups.map((groupName, groupIndex) => (
              <div key={groupName} className={styles.tocGroup}>
                <p className={styles.tocGroupLabel}>{groupName}</p>
                <ul className={styles.tocList}>
                  {c.sections
                    .map((section, index) => ({ section, index }))
                    .filter(({ index }) => groupRange(index) === groupIndex)
                    .map(({ section }) => (
                      <li key={section.id}>
                        <a href={`#${section.id}`}>{section.title}</a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className={styles.docsBody}>
            {c.sections.map((section, index) => (
              <SectionContent key={section.id} section={section} index={index} locale={locale} />
            ))}

            <div className={styles.inlineLinks}>
              <Link className={styles.inlineLink} href={localePath(locale, '/download')}>
                {pages.common.downloadLinkLabel}
              </Link>
              <Link className={styles.inlineLink} href={localePath(locale, '/feedback')}>
                {pages.common.feedbackLinkLabel}
              </Link>
              <Link className={styles.inlineLink} href={localePath(locale, '/privacy')}>
                {pages.common.privacyLinkLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
