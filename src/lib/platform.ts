/**
 * Client-side OS / architecture detection for the Download page.
 *
 * Pure, deterministic and privacy-preserving: no network request, no device
 * fingerprinting, no screen-size heuristics, and never reads `navigator`
 * during SSR. Detection is only used to recommend a local platform choice.
 */

export type PlatformId = 'windows' | 'macos' | 'linux' | 'ios' | 'android' | 'unknown';
export type ArchitectureId = 'x64' | 'arm64' | 'unknown';

export type PlatformDetectionSource = 'userAgentData' | 'platform' | 'userAgent' | 'none';

export type DetectedPlatform = {
  platform: PlatformId;
  architecture: ArchitectureId;
  source: PlatformDetectionSource;
};

/** All inputs are optional strings so the function is trivially unit-testable. */
export type PlatformSignals = {
  userAgentDataPlatform?: string;
  userAgentDataArchitecture?: string;
  platform?: string;
  userAgent?: string;
};

type NavigatorWithUserAgentData = Navigator & {
  userAgentData?: { platform?: string; architecture?: string };
};

function lower(value: string | undefined): string {
  return typeof value === 'string' ? value.toLowerCase().trim() : '';
}

function mapPlatform(value: string | undefined): PlatformId {
  const v = lower(value);
  if (!v) return 'unknown';
  if (v.includes('windows') || v === 'win32' || v === 'win64' || v.startsWith('win')) {
    return 'windows';
  }
  if (v.includes('macos') || v === 'macintel' || v.startsWith('mac')) return 'macos';
  if (v.includes('android')) return 'android';
  if (v.includes('iphone') || v.includes('ipad') || v.includes('ipod') || v.includes('ios')) {
    return 'ios';
  }
  if (v.includes('linux') || v.includes('x11')) return 'linux';
  return 'unknown';
}

function mapArchitecture(value: string | undefined): ArchitectureId {
  const v = lower(value);
  if (!v) return 'unknown';
  if (v === 'arm' || v === 'arm64' || v === 'aarch64' || v.includes('arm64')) return 'arm64';
  if (v === 'x64' || v === 'x86_64' || v === 'amd64' || v.includes('win64')) return 'x64';
  // Chromium's User-Agent Client Hints report `x86` for both 32-bit and
  // 64-bit x86 systems, so `x86` alone is never treated as a reliable x64.
  return 'unknown';
}

function firstKnown(...values: ArchitectureId[]): ArchitectureId {
  return values.find((value) => value !== 'unknown') ?? 'unknown';
}

function architectureFromUserAgent(
  platform: PlatformId,
  userAgent: string | undefined,
): ArchitectureId {
  const ua = lower(userAgent);
  if (!ua) return 'unknown';
  if (platform === 'windows') {
    // Win32 on 64-bit Windows is still 64-bit OS; only report x64 when the OS
    // itself advertises 64-bit, never infer it from a 32-bit browser process.
    if (/win64|wow64|x86_64|amd64/u.test(ua)) return 'x64';
    if (/arm64/u.test(ua)) return 'arm64';
    return 'unknown';
  }
  if (platform === 'linux') {
    if (/x86_64|amd64/u.test(ua)) return 'x64';
    if (/aarch64|arm64/u.test(ua)) return 'arm64';
    return 'unknown';
  }
  // macOS Safari on Apple Silicon often reports "Intel Mac OS X" for
  // compatibility, so the UA alone is never enough to claim arm64.
  return 'unknown';
}

function architectureFromPlatformString(platform: string | undefined): ArchitectureId {
  const v = lower(platform);
  if (!v) return 'unknown';
  if (v.includes('arm64') || v.includes('aarch64')) return 'arm64';
  if (v.includes('win64') || v.includes('x86_64') || v.includes('x64') || v.includes('amd64')) {
    return 'x64';
  }
  return 'unknown';
}

/**
 * Resolve a platform from supplied signals in priority order:
 * `userAgentData.platform` → `navigator.platform` → `navigator.userAgent`.
 * Architecture is only reported when a reliable signal is available.
 */
export function detectPlatform(signals: PlatformSignals): DetectedPlatform {
  const uaDataPlatform = mapPlatform(signals.userAgentDataPlatform);
  if (uaDataPlatform !== 'unknown') {
    const architecture = firstKnown(
      mapArchitecture(signals.userAgentDataArchitecture),
      architectureFromPlatformString(signals.platform),
      architectureFromUserAgent(uaDataPlatform, signals.userAgent),
    );
    return { platform: uaDataPlatform, architecture, source: 'userAgentData' };
  }

  const ua = lower(signals.userAgent);
  let uaPlatform: PlatformId = 'unknown';
  if (/windows nt/u.test(ua)) uaPlatform = 'windows';
  else if (/android/u.test(ua)) uaPlatform = 'android';
  else if (/iphone|ipad|ipod/u.test(ua)) uaPlatform = 'ios';
  else if (/mac os x|macintosh/u.test(ua)) uaPlatform = 'macos';
  else if (/linux|x11/u.test(ua)) uaPlatform = 'linux';

  // Android Chrome often reports `navigator.platform = "Linux armv8l"`,
  // so mobile UA signals take precedence over a generic Linux platform string.
  const legacyPlatform = mapPlatform(signals.platform);
  if (
    (uaPlatform === 'android' || uaPlatform === 'ios') &&
    (legacyPlatform === 'linux' || legacyPlatform === 'unknown')
  ) {
    return {
      platform: uaPlatform,
      architecture: architectureFromUserAgent(uaPlatform, signals.userAgent),
      source: 'userAgent',
    };
  }

  if (legacyPlatform !== 'unknown') {
    const architecture = firstKnown(
      architectureFromPlatformString(signals.platform),
      architectureFromUserAgent(legacyPlatform, signals.userAgent),
    );
    return { platform: legacyPlatform, architecture, source: 'platform' };
  }

  if (uaPlatform !== 'unknown') {
    return {
      platform: uaPlatform,
      architecture: architectureFromUserAgent(uaPlatform, signals.userAgent),
      source: 'userAgent',
    };
  }

  return { platform: 'unknown', architecture: 'unknown', source: 'none' };
}

/** Read browser signals on the client only; safe to call inside `useEffect`. */
export function detectClientPlatform(): DetectedPlatform {
  if (typeof navigator === 'undefined') {
    return { platform: 'unknown', architecture: 'unknown', source: 'none' };
  }
  const nav = navigator as NavigatorWithUserAgentData;
  return detectPlatform({
    userAgentDataPlatform: nav.userAgentData?.platform,
    userAgentDataArchitecture: nav.userAgentData?.architecture,
    platform: nav.platform,
    userAgent: nav.userAgent,
  });
}
