import rawManifest from '@/content/release-manifest.json';
import { siteConfig } from '@/config/site';
import type { Locale } from '@/i18n/config';
import {
  ARTIFACT_STATUSES,
  isPubliclyDownloadable,
  type ArtifactStatus,
  type ReleaseArtifact,
  type ReleaseManifest,
} from './release-gate';

export { ARTIFACT_STATUSES, isPubliclyDownloadable };
export type { ArtifactStatus, ReleaseArtifact, ReleaseManifest };

/**
 * Single source of truth for the download page. In the release workflow this
 * file is generated from the real Release Manifest produced by the desktop
 * release process, then validated by `npm run verify:manifest` before the site
 * is built.
 */
export const releaseManifest = rawManifest as ReleaseManifest;

export function getArtifact(
  platform: 'windows' | 'macos' | 'linux',
  architecture?: string,
  packageType?: string,
) {
  return releaseManifest.artifacts.find(
    (artifact) =>
      artifact.platform === platform &&
      (!architecture || artifact.architecture === architecture) &&
      (!packageType || artifact.packageType === packageType),
  );
}

/** All artifacts for a platform/architecture (Linux ships both AppImage and DEB). */
export function getArtifacts(platform: 'windows' | 'macos' | 'linux', architecture?: string) {
  return releaseManifest.artifacts.filter(
    (artifact) =>
      artifact.platform === platform && (!architecture || artifact.architecture === architecture),
  );
}

/** Gate bound to this manifest's tag and configured distribution repository. */
export function isArtifactDownloadable(
  artifact: ReleaseArtifact | undefined,
): artifact is ReleaseArtifact {
  return isPubliclyDownloadable(artifact, {
    tag: releaseManifest.tag,
    releaseRepository: releaseManifest.releaseRepository,
  });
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

export const feedbackConfig = siteConfig.feedback;
