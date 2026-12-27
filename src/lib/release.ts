import rawManifest from '@/content/release-manifest.json';
import { siteConfig } from '@/config/site';
import type { Locale } from '@/i18n/config';

export const ARTIFACT_STATUSES = ['AVAILABLE', 'COMING_SOON', 'BLOCKED'] as const;

export type ArtifactStatus = (typeof ARTIFACT_STATUSES)[number];

export type ReleaseArtifact = {
  platform: string;
  architecture: string;
  version: string;
  /**
   * Publication state, set by the release process — never inferred from a file
   * name or from the mere presence of a URL. Only `AVAILABLE` can render a
   * download button, and only when the verified release fields are complete.
   */
  status: ArtifactStatus;
  fileName: string | null;
  fileSize: number | null;
  sha256: string | null;
  signatureStatus: string;
  notarizationStatus: string;
  installVerification: string;
  downloadUrl: string | null;
  releaseUrl: string | null;
  workflowUrl: string | null;
};

export type ReleaseManifest = {
  schemaVersion: number;
  product: string;
  version: string;
  tag: string;
  channel: string;
  releaseDate: string;
  gitCommit: string;
  generatedAt: string;
  workflowUrl: string | null;
  artifacts: ReleaseArtifact[];
};

/**
 * Single source of truth for the download page. In the release workflow this
 * file is generated from the real Release Manifest (`release-manifest.json`)
 * produced by `scripts/release/finalize-release-manifest.mjs`, then validated
 * by `npm run verify:manifest` before the site is built.
 */
export const releaseManifest = rawManifest as ReleaseManifest;

export function getArtifact(platform: 'windows' | 'macos', architecture?: string) {
  return releaseManifest.artifacts.find(
    (artifact) =>
      artifact.platform === platform && (!architecture || artifact.architecture === architecture),
  );
}

const GITHUB_RELEASE_DOWNLOAD =
  /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/releases\/download\/v[^/]+\/[^/]+$/u;
const SHA256_HEX = /^[a-f0-9]{64}$/u;

/**
 * A download link is rendered only when the manifest marks the artifact as
 * `AVAILABLE` AND every verified field is present: a GitHub Release asset URL
 * whose file name matches `fileName`, a positive `fileSize` and a SHA-256.
 * Configuring a URL alone never makes an artifact downloadable.
 */
export function isPubliclyDownloadable(
  artifact: ReleaseArtifact | undefined,
): artifact is ReleaseArtifact {
  if (!artifact || artifact.status !== 'AVAILABLE') return false;
  const { downloadUrl, fileName, fileSize, sha256 } = artifact;
  if (typeof downloadUrl !== 'string' || !GITHUB_RELEASE_DOWNLOAD.test(downloadUrl)) return false;
  if (!fileName || typeof fileSize !== 'number' || fileSize <= 0) return false;
  if (!sha256 || !SHA256_HEX.test(sha256)) return false;
  return downloadUrl.endsWith(`/${fileName}`);
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(mb >= 100 ? 0 : 1)} MB`;
  }
  return `${Math.round(bytes / 1024)} KB`;
}

export function formatReleaseDate(date: string, locale: Locale): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function signatureLabel(signature: string, locale: Locale): string {
  const labels: Record<string, { zh: string; en: string }> = {
    unsigned: {
      zh: '未签名（受控测试包，非可信发布签名）',
      en: 'Unsigned (controlled-test build — not a trusted release signature)',
    },
    signed: { zh: '已签名', en: 'Signed' },
    unknown: { zh: '未知', en: 'Unknown' },
  };
  const unknown = { zh: '未知', en: 'Unknown' };
  return (labels[signature] ?? unknown)[locale];
}

export function notarizationLabel(notarization: string, locale: Locale): string {
  const labels: Record<string, { zh: string; en: string }> = {
    not_applicable: { zh: '不适用（Windows）', en: 'Not applicable (Windows)' },
    notarized: { zh: '已公证', en: 'Notarized' },
    'not-notarized': { zh: '未公证', en: 'Not notarized' },
  };
  const unknown = { zh: '未知', en: 'Unknown' };
  return (labels[notarization] ?? unknown)[locale];
}

export function installVerificationLabel(status: string, locale: Locale): string {
  const labels: Record<string, { zh: string; en: string }> = {
    verified: { zh: '已完成真实安装与启动验证', en: 'Real install + launch verified' },
    unverified: { zh: '尚未验证', en: 'Not verified yet' },
  };
  const unknown = { zh: '尚未验证', en: 'Not verified yet' };
  return (labels[status] ?? unknown)[locale];
}

export const feedbackConfig = siteConfig.feedback;
