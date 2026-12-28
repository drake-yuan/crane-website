'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site';
import { getBetaPages } from '@/content/beta-pages';
import { localePath, type Locale } from '@/i18n/config';
import { assetPath } from '@/lib/asset';
import { trackEvent } from '@/lib/analytics';
import { detectClientPlatform, type DetectedPlatform } from '@/lib/platform';
import {
  formatBytes,
  getArtifact,
  isArtifactDownloadable,
  releaseManifest,
  type ArtifactStatus,
  type ReleaseArtifact,
} from '@/lib/release';
import styles from './Download.module.css';

type PlatformChoice = 'windows' | 'macos' | 'linux';

function toChoice(platform: string | undefined): PlatformChoice | null {
  if (platform === 'windows' || platform === 'macos' || platform === 'linux') return platform;
  return null;
}

function statusFor(platform: PlatformChoice): ArtifactStatus {
  if (platform === 'linux') return 'UNSUPPORTED';
  const artifact =
    platform === 'windows' ? getArtifact('windows', 'x64') : getArtifact('macos', 'arm64');
  return (artifact?.status as ArtifactStatus | undefined) ?? 'UNSUPPORTED';
}

export function DownloadPage({ locale }: { locale: Locale }) {
  const c = getBetaPages(locale).download;
  const common = getBetaPages(locale).common;
  const [detected, setDetected] = useState<DetectedPlatform | null>(null);
  const [selected, setSelected] = useState<PlatformChoice | null>(null);

  useEffect(() => {
    // Runs after hydration only. `selected` is never overwritten by detection.
    const result = detectClientPlatform();
    setDetected(result);
    const choice = toChoice(result.platform);
    if (choice) {
      trackEvent(
        'platform_recommended',
        {
          platform: choice,
          architecture: result.architecture,
          availability_status: statusFor(choice),
          version: releaseManifest.version,
        },
        siteConfig.basePath,
      );
    }
  }, []);

  const detectedChoice = toChoice(detected?.platform);
  const active: PlatformChoice | null = selected ?? detectedChoice;
  const isMobile = detected?.platform === 'ios' || detected?.platform === 'android';
  const isUnknown = detected?.source === 'none';
  const isRecommended = selected === null && detectedChoice !== null;

  const artifact: ReleaseArtifact | undefined =
    active === 'windows'
      ? getArtifact('windows', 'x64')
      : active === 'macos'
        ? getArtifact('macos', 'arm64')
        : undefined;
  const status: ArtifactStatus = active ? statusFor(active) : 'UNSUPPORTED';
  const downloadable = isArtifactDownloadable(artifact);

  function selectPlatform(platform: PlatformChoice) {
    setSelected(platform);
    trackEvent(
      'platform_selected',
      {
        platform,
        architecture: detected?.architecture ?? 'unknown',
        availability_status: statusFor(platform),
        version: releaseManifest.version,
      },
      siteConfig.basePath,
    );
  }

  const platformTabs: Array<{ id: PlatformChoice; label: string }> = [
    { id: 'windows', label: c.tabs.windows },
    { id: 'macos', label: c.tabs.macos },
    { id: 'linux', label: c.tabs.linux },
  ];

  let statusHeadline = c.status.unknownChoose;
  let statusSub = '';
  if (!detected) {
    statusHeadline = c.detectionPending;
  } else if (selected === null && isMobile) {
    statusHeadline = c.status.mobileDesktopOnly;
  } else if (selected === null && (isUnknown || !active)) {
    statusHeadline = c.status.unknownChoose;
  } else if (active === 'linux') {
    statusHeadline = c.status.linuxUnsupported;
  } else if (downloadable && artifact) {
    statusHeadline = active === 'windows' ? c.status.windowsAvailable : c.status.macosAvailable;
    statusSub = `${artifact.fileName} · ${formatBytes(artifact.fileSize as number)}`;
  } else if (status === 'BLOCKED') {
    statusHeadline = c.status.blocked;
  } else if (status === 'UNSUPPORTED') {
    statusHeadline = c.status.unknownChoose;
  } else if (status === 'COMING_SOON') {
    statusHeadline = active === 'windows' ? c.status.windowsComingSoon : c.status.macosComingSoon;
  } else if (status === 'BUILD_COMPLETE_PENDING_RELEASE') {
    if (active === 'windows') {
      statusHeadline = c.status.windowsPending;
      statusSub = c.status.windowsPendingSub;
    } else {
      statusHeadline = c.status.macosPending;
      statusSub = c.status.macosPendingSub;
    }
  } else {
    statusHeadline = c.status.macosComingSoon;
  }

  const installCopy = active === 'macos' ? c.install.macos : c.install.windows;
  const isSigned =
    artifact?.signatureStatus === 'signed' &&
    (active !== 'macos' || artifact?.notarizationStatus === 'notarized');
  const securityNotice = isSigned ? installCopy.signedNotice : installCopy.unsignedNotice;

  const showArchitectureMismatch =
    active === 'windows' && detected?.architecture === 'arm64' && artifact?.architecture === 'x64';

  return (
    <main id="main" className={styles.page}>
      <div className="container">
        <section className={styles.hero} aria-labelledby="download-brand-title">
          <p className={styles.eyebrow}>{c.eyebrow}</p>
          <h1 id="download-brand-title" className={styles.brandLine}>
            {c.brandLine}
          </h1>
          <p className={styles.lead}>{c.lead}</p>

          <div
            className={styles.panel}
            data-availability-status={status}
            data-active-platform={active ?? 'unknown'}
          >
            <div className={styles.panelTop}>
              <p className={styles.panelKicker}>
                {isRecommended ? c.recommendationLabel : c.chooseLabel}
              </p>
              <p className={styles.panelVersion}>{c.versionLabel}</p>
            </div>

            <div className={styles.tabs} role="group" aria-label={c.chooseLabel}>
              {platformTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`${styles.tab} ${active === tab.id ? styles.tabActive : ''}`}
                  aria-pressed={active === tab.id}
                  aria-label={
                    detectedChoice === tab.id && selected === null
                      ? `${tab.label} · ${c.currentDevice}`
                      : tab.label
                  }
                  data-platform-tab={tab.id}
                  onClick={() => selectPlatform(tab.id)}
                >
                  <span>{tab.label}</span>
                  {detectedChoice === tab.id && selected === null ? (
                    <span
                      className={styles.deviceMark}
                      data-current-device="true"
                      title={c.currentDevice}
                      aria-hidden="true"
                    >
                      {c.currentDevice}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>

            <div className={styles.panelBody}>
              {active && c.requirements[active] ? (
                <p className={styles.requirement}>{c.requirements[active]}</p>
              ) : null}
              <p className={styles.statusHeadline} data-availability-text={status}>
                {statusHeadline}
              </p>
              {statusSub ? <p className={styles.statusSub}>{statusSub}</p> : null}
              {showArchitectureMismatch ? (
                <p className={styles.securityNote}>{c.status.architectureMismatch}</p>
              ) : null}

              {downloadable && artifact ? (
                <div className={styles.actionRow}>
                  <a
                    className={styles.primaryAction}
                    href={artifact.downloadUrl as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-event="download_click"
                    data-platform={active}
                    data-artifact={artifact.fileName ?? undefined}
                  >
                    {active === 'windows' ? c.status.downloadWindows : c.status.downloadMacos}
                  </a>
                  <a className={styles.textLink} href="#release-notes">
                    {c.status.releaseNotesLink}
                  </a>
                  <a className={styles.textLink} href="#verify">
                    {c.status.verifyLink}
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section id="install" className={styles.section} aria-labelledby="install-title">
          <h2 id="install-title" className={styles.sectionTitle}>
            {installCopy.title}
          </h2>
          <p className={styles.sectionIntro}>{installCopy.intro}</p>
          <ol className={styles.steps}>
            {installCopy.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className={styles.securityNote}>{securityNotice}</p>
        </section>

        <section
          id="release-notes"
          className={styles.section}
          aria-labelledby="release-notes-title"
        >
          <div className={styles.sectionHead}>
            <h2 id="release-notes-title" className={styles.sectionTitle}>
              {c.releaseNotes.title}
            </h2>
            <span className={styles.versionTag}>{c.releaseNotes.versionTitle}</span>
          </div>
          <ul className={styles.bullets}>
            {c.releaseNotes.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {downloadable && artifact ? (
          <section id="verify" className={styles.section} aria-labelledby="verify-title">
            <details className={styles.disclosure}>
              <summary id="verify-title" className={styles.summary}>
                {c.verify.title}
              </summary>
              <p className={styles.sectionIntro}>{c.verify.body}</p>
              <dl className={styles.verifyList}>
                <div className={styles.verifyRow}>
                  <dt>{c.verify.sizeLabel}</dt>
                  <dd>{formatBytes(artifact.fileSize as number)}</dd>
                </div>
                <div className={styles.verifyRow}>
                  <dt>{c.verify.shaLabel}</dt>
                  <dd className={styles.mono}>{artifact.sha256}</dd>
                </div>
              </dl>
              <code className={styles.command}>
                {active === 'macos' ? c.verify.macosCommand : c.verify.windowsCommand}
              </code>
            </details>
          </section>
        ) : null}

        <section id="faq" className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title" className={styles.sectionTitle}>
            {c.faq.title}
          </h2>
          <div className={styles.faqList}>
            {c.faq.items.map((item) => (
              <details key={item.question} className={styles.disclosure}>
                <summary className={styles.summary}>{item.question}</summary>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <nav className={styles.footerLinks} aria-label={c.chooseLabel}>
          <a className={styles.textLink} href={assetPath(localePath(locale, '/docs'))}>
            {common.docsLinkLabel}
          </a>
          <a className={styles.textLink} href={assetPath(localePath(locale, '/feedback'))}>
            {common.feedbackLinkLabel}
          </a>
          <a className={styles.textLink} href={assetPath(localePath(locale, '/privacy'))}>
            {common.privacyLinkLabel}
          </a>
        </nav>
      </div>
    </main>
  );
}
