import { getBetaPages } from '@/content/beta-pages';
import { localePath, type Locale } from '@/i18n/config';
import { assetPath } from '@/lib/asset';
import {
  formatBytes,
  formatReleaseDate,
  getArtifact,
  installVerificationLabel,
  isPubliclyDownloadable,
  notarizationLabel,
  releaseManifest,
  signatureLabel,
  type ReleaseArtifact,
} from '@/lib/release';
import { PageIntro, type IntroChip } from './PageIntro';
import styles from './Pages.module.css';

function ArtifactDetails({
  artifact,
  locale,
  labels,
}: {
  artifact: ReleaseArtifact;
  locale: Locale;
  labels: ReturnType<typeof getBetaPages>['download'];
}) {
  const fileSize = artifact.fileSize ?? 0;
  const rows: Array<[string, string, boolean]> = [
    [labels.labelFilename, artifact.fileName ?? labels.publishedNo, true],
    [
      labels.labelSize,
      fileSize > 0
        ? `${formatBytes(fileSize)} (${fileSize.toLocaleString('en-US')} bytes)`
        : labels.publishedNo,
      false,
    ],
    [labels.labelSha, artifact.sha256 ?? labels.publishedNo, true],
    [labels.labelSignature, signatureLabel(artifact.signatureStatus, locale), false],
    [labels.labelNotarization, notarizationLabel(artifact.notarizationStatus, locale), false],
    [
      labels.labelVerification,
      installVerificationLabel(artifact.installVerification, locale),
      false,
    ],
    [labels.labelPublished, artifact.releaseUrl ?? labels.publishedNo, true],
  ];
  return (
    <dl className={styles.metaList}>
      {rows.map(([label, value, mono]) => (
        <div key={label} className={styles.metaRow}>
          <dt>{label}</dt>
          <dd className={mono ? styles.mono : undefined}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function PlatformCard({
  name,
  requirement,
  artifact,
  locale,
  labels,
  downloadLabel,
  pendingLabel,
  comingSoonLabel,
  pendingHint,
  comingSoonHint,
  platform,
}: {
  name: string;
  requirement: string;
  artifact: ReleaseArtifact | undefined;
  locale: Locale;
  labels: ReturnType<typeof getBetaPages>['download'];
  downloadLabel: string;
  pendingLabel: string;
  comingSoonLabel: string;
  pendingHint: string;
  comingSoonHint: string;
  platform: 'windows' | 'macos';
}) {
  const status = artifact?.status ?? 'COMING_SOON';
  const downloadable = isPubliclyDownloadable(artifact);
  const showDetails = Boolean(artifact) && status !== 'COMING_SOON';
  const tone: IntroChip['tone'] = status === 'AVAILABLE' ? 'ok' : 'pending';
  const badgeLabel =
    status === 'AVAILABLE'
      ? labels.verifiedBadge
      : status === 'BLOCKED'
        ? labels.pendingBadge
        : labels.comingSoonBadge;

  return (
    <article className={`${styles.card} ${status === 'COMING_SOON' ? styles.cardMuted : ''}`}>
      <div className={styles.cardHead}>
        <div>
          <h2 className={styles.cardTitle}>{name}</h2>
          <p className={styles.cardSub}>{requirement}</p>
        </div>
        <span className={`${styles.badge} ${tone === 'ok' ? styles.badgeOk : styles.badgePending}`}>
          {badgeLabel}
        </span>
      </div>

      <div className={styles.ctaRow}>
        {downloadable ? (
          <a
            className={styles.button}
            href={artifact.downloadUrl as string}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-event="download_click"
            data-platform={platform}
            data-artifact={artifact.fileName ?? undefined}
          >
            {downloadLabel}
          </a>
        ) : (
          <span className={`${styles.button} ${styles.buttonDisabled}`} aria-disabled="true">
            {status === 'COMING_SOON' ? comingSoonLabel : pendingLabel}
          </span>
        )}
      </div>

      <p className={styles.hint}>
        {downloadable
          ? `${artifact.fileName} · ${formatBytes(artifact.fileSize as number)}`
          : status === 'COMING_SOON'
            ? comingSoonHint
            : pendingHint}
      </p>

      {showDetails && artifact ? (
        <ArtifactDetails artifact={artifact} locale={locale} labels={labels} />
      ) : null}
    </article>
  );
}

export function DownloadPage({ locale }: { locale: Locale }) {
  const pages = getBetaPages(locale);
  const c = pages.download;
  const windows = getArtifact('windows', 'x64');
  const macos = getArtifact('macos', 'arm64');
  const windowsAvailable = windows?.status === 'AVAILABLE' && isPubliclyDownloadable(windows);

  return (
    <main id="main" className={styles.page}>
      <div className="container">
        <PageIntro
          eyebrow={c.eyebrow}
          title={c.title}
          lead={c.lead}
          chips={[
            { label: `${c.versionLabel} ${releaseManifest.version}` },
            {
              label: `${c.channelLabel}: ${c.channelValue}`,
              tone: releaseManifest.channel === 'closed-beta' ? 'pending' : 'default',
            },
            {
              label: windowsAvailable ? c.verifiedBadge : c.pendingBadge,
              tone: windowsAvailable ? 'ok' : 'pending',
            },
          ]}
        />

        <section className={styles.section} aria-label={c.artifactTitle}>
          <div className={styles.gridTwo} style={{ marginTop: 0 }}>
            <PlatformCard
              name={c.windowsName}
              requirement={c.windowsRequirement}
              artifact={windows}
              locale={locale}
              labels={c}
              downloadLabel={c.downloadLabel}
              pendingLabel={c.pendingLabel}
              comingSoonLabel={c.comingSoonLabel}
              pendingHint={c.pendingHint}
              comingSoonHint={c.comingSoonHint}
              platform="windows"
            />
            <PlatformCard
              name={c.macosName}
              requirement={c.macosRequirement}
              artifact={macos}
              locale={locale}
              labels={c}
              downloadLabel={c.downloadLabel}
              pendingLabel={c.pendingLabel}
              comingSoonLabel={c.comingSoonLabel}
              pendingHint={c.macosPendingHint}
              comingSoonHint={c.macosComingSoonHint}
              platform="macos"
            />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="release-facts-title">
          <h2 id="release-facts-title" className={styles.sectionTitle}>
            {c.artifactTitle}
          </h2>
          <div className={`${styles.card} ${styles.cardMuted}`}>
            <dl className={styles.metaList}>
              <div className={styles.metaRow}>
                <dt>{c.versionLabel}</dt>
                <dd>{releaseManifest.version}</dd>
              </div>
              <div className={styles.metaRow}>
                <dt>{c.releaseDateLabel}</dt>
                <dd>{formatReleaseDate(releaseManifest.releaseDate, locale)}</dd>
              </div>
              <div className={styles.metaRow}>
                <dt>{c.channelLabel}</dt>
                <dd>{c.channelValue}</dd>
              </div>
              <div className={styles.metaRow}>
                <dt>{c.commitLabel}</dt>
                <dd className={styles.mono}>{releaseManifest.gitCommit}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="install-title">
          <h2 id="install-title" className={styles.sectionTitle}>
            {c.installTitle}
          </h2>
          <ol className={styles.steps}>
            {c.installSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className={`${styles.note} ${styles.noteWarn}`}>{c.unsignedNote}</p>
          <h3 className={styles.legend} style={{ marginTop: '1.6rem' }}>
            {c.verifyTitle}
          </h3>
          <ol className={styles.steps}>
            {c.verifySteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="requirements-title">
          <h2 id="requirements-title" className={styles.sectionTitle}>
            {c.requirementsTitle}
          </h2>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  {c.requirements.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.requirements.rows.map((row) => (
                  <tr key={row.join('|')}>
                    {row.map((cell, index) => (
                      <td key={cell}>{index === 0 ? <strong>{cell}</strong> : cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {c.requirements.note ? <p className={styles.tableNote}>{c.requirements.note}</p> : null}
        </section>

        <section className={styles.section} aria-labelledby="notes-title">
          <div className={styles.gridTwo} style={{ marginTop: 0 }}>
            <div className={styles.card}>
              <h2 id="notes-title" className={styles.cardTitle}>
                {c.notesTitle}
              </h2>
              <ul className={styles.bullets}>
                {c.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
            <div className={`${styles.card} ${styles.cardMuted}`}>
              <h2 className={styles.cardTitle}>{c.knownIssuesTitle}</h2>
              <ul className={styles.bullets}>
                {c.knownIssues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="history-title">
          <h2 id="history-title" className={styles.sectionTitle}>
            {c.historyTitle}
          </h2>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  {c.historyTable.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.historyTable.rows.map((row) => (
                  <tr key={row.join('|')}>
                    {row.map((cell, index) => (
                      <td key={cell}>{index === 0 ? <strong>{cell}</strong> : cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.tableNote}>{c.historyNote}</p>
        </section>

        <section className={styles.section} aria-labelledby="macos-title">
          <h2 id="macos-title" className={styles.sectionTitle}>
            {c.macosTitle}
          </h2>
          <p className={styles.sectionBody}>{c.macosBody}</p>
          <ul className={styles.bullets}>
            {c.macosGates.map((gate) => (
              <li key={gate}>{gate}</li>
            ))}
          </ul>
          <div className={styles.inlineLinks}>
            <a
              className={styles.inlineLink}
              href={assetPath(localePath(locale, '/docs#installation'))}
            >
              {pages.common.docsLinkLabel}
            </a>
            <a className={styles.inlineLink} href={assetPath(localePath(locale, '/feedback'))}>
              {pages.common.feedbackLinkLabel}
            </a>
            <a className={styles.inlineLink} href={assetPath(localePath(locale, '/privacy'))}>
              {pages.common.privacyLinkLabel}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
