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
  getArtifacts,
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

function artifactsFor(platform: PlatformChoice): ReleaseArtifact[] {
  if (platform === 'windows') return getArtifacts('windows', 'x64');
  if (platform === 'macos') return getArtifacts('macos', 'arm64');
  return getArtifacts('linux', 'x64');
}

function statusFor(platform: PlatformChoice): ArtifactStatus {
  const list = artifactsFor(platform);
  if (list.length === 0) return 'UNSUPPORTED';
  if (list.some((artifact) => isArtifactDownloadable(artifact))) return 'AVAILABLE';
  return (list[0]?.status as ArtifactStatus | undefined) ?? 'UNSUPPORTED';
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

  const artifacts = active ? artifactsFor(active) : [];
  const downloadable = artifacts.filter(isArtifactDownloadable);
  const primary = downloadable[0];
  const status: ArtifactStatus = active ? statusFor(active) : 'UNSUPPORTED';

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

  function downloadLabel(artifact: ReleaseArtifact): string {
    if (artifact.platform === 'windows') return c.status.downloadWindows;
    if (artifact.platform === 'macos') return c.status.downloadMacos;
    return artifact.packageType === 'deb'
      ? c.status.downloadLinuxDeb
      : c.status.downloadLinuxAppImage;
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
  } else if (downloadable.length > 0 && active) {
    statusHeadline =
      active === 'windows'
        ? c.status.windowsAvailable
        : active === 'macos'
          ? c.status.macosAvailable
          : c.status.linuxAvailable;
    statusSub = downloadable
      .map((artifact) => `${artifact.fileName} · ${formatBytes(artifact.fileSize as number)}`)
      .join('  ·  ');
  } else if (status === 'BLOCKED') {
    statusHeadline = c.status.blocked;
  } else if (status === 'UNSUPPORTED') {
    statusHeadline = active === 'linux' ? c.status.linuxUnsupported : c.status.unknownChoose;
  } else if (status === 'COMING_SOON') {
    if (active === 'windows') statusHeadline = c.status.windowsComingSoon;
    else if (active === 'macos') statusHeadline = c.status.macosComingSoon;
    else statusHeadline = c.status.linuxComingSoon;
  } else if (status === 'BUILD_COMPLETE_PENDING_RELEASE') {
    if (active === 'windows') {
      statusHeadline = c.status.windowsPending;
      statusSub = c.status.windowsPendingSub;
    } else if (active === 'macos') {
      statusHeadline = c.status.macosPending;
      statusSub = c.status.macosPendingSub;
    } else {
      statusHeadline = c.status.linuxPending;
      statusSub = c.status.linuxPendingSub;
    }
  } else {
    statusHeadline = c.status.unknownChoose;
  }

  const installCopy =
    active === 'macos' ? c.install.macos : active === 'linux' ? c.install.linux : c.install.windows;
  const isSigned = artifacts.some(
    (artifact) =>
      artifact.signatureStatus === 'signed' &&
      (artifact.platform !== 'macos' || artifact.notarizationStatus === 'notarized'),
  );
  const securityNotice = isSigned ? installCopy.signedNotice : installCopy.unsignedNotice;

  const showArchitectureMismatch =
    active === 'windows' && detected?.architecture === 'arm64' && primary?.architecture === 'x64';

  const releaseUrl = releaseManifest.artifacts.find((artifact) => artifact.releaseUrl)?.releaseUrl;
  const verifyCommand =
    active === 'macos'
      ? c.verify.macosCommand
      : active === 'linux'
        ? c.verify.linuxCommand
        : c.verify.windowsCommand;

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

              {downloadable.length > 0 ? (
                <div className={styles.actionRow}>
                  {downloadable.map((artifact) => (
                    <a
                      key={artifact.fileName}
                      className={styles.primaryAction}
                      href={artifact.downloadUrl as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-analytics-event="download_click"
                      data-platform={active}
                      data-artifact={artifact.fileName ?? undefined}
                    >
                      {downloadLabel(artifact)}
                    </a>
                  ))}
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
          {installCopy.commands && installCopy.commands.length > 0 ? (
            <div className={styles.commandList}>
              {installCopy.commands.map((command) => (
                <div key={command.label} className={styles.commandBlock}>
                  <p className={styles.commandLabel}>{command.label}</p>
                  <code className={styles.command}>{command.value}</code>
                </div>
              ))}
            </div>
          ) : null}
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
          {releaseUrl ? (
            <p>
              <a
                className={styles.textLink}
                href={releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="github_click"
                data-placement="download-release-notes"
              >
                {c.releaseNotes.releaseLinkLabel} <span aria-hidden="true">↗</span>
              </a>
            </p>
          ) : null}
        </section>

        {downloadable.length > 0 ? (
          <section id="verify" className={styles.section} aria-labelledby="verify-title">
            <details className={styles.disclosure}>
              <summary id="verify-title" className={styles.summary}>
                {c.verify.title}
              </summary>
              <p className={styles.sectionIntro}>{c.verify.body}</p>
              {downloadable.map((artifact) => (
                <dl key={artifact.fileName} className={styles.verifyList}>
                  <div className={styles.verifyRow}>
                    <dt>{c.verify.fileLabel}</dt>
                    <dd className={styles.mono}>{artifact.fileName}</dd>
                  </div>
                  <div className={styles.verifyRow}>
                    <dt>{c.verify.sizeLabel}</dt>
                    <dd>{formatBytes(artifact.fileSize as number)}</dd>
                  </div>
                  <div className={styles.verifyRow}>
                    <dt>{c.verify.shaLabel}</dt>
                    <dd className={styles.mono}>{artifact.sha256}</dd>
                  </div>
                </dl>
              ))}
              <code className={styles.command}>{verifyCommand}</code>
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
