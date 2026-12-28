import test from 'node:test';
import assert from 'node:assert/strict';
import { validateReleaseManifest } from '../../scripts/lib/release-manifest-rules.mjs';
import { isPubliclyDownloadable } from '../../src/lib/release-gate.ts';

const REPO = 'drake-yuan/crane-releases';
const TAG = 'v0.1.0';
const FILE = 'Crane-Setup-0.1.0-win-x64.exe';
const SHA = 'a'.repeat(64);
const DOWNLOAD_URL = `https://github.com/${REPO}/releases/download/${TAG}/${FILE}`;
const RELEASE_URL = `https://github.com/${REPO}/releases/tag/${TAG}`;

function artifact(overrides = {}) {
  return {
    platform: 'windows',
    architecture: 'x64',
    version: '0.1.0',
    status: 'AVAILABLE',
    fileName: FILE,
    fileSize: 181750742,
    sha256: SHA,
    signatureStatus: 'signed',
    notarizationStatus: 'not_applicable',
    installVerification: 'verified',
    downloadUrl: DOWNLOAD_URL,
    releaseUrl: RELEASE_URL,
    workflowUrl: null,
    ...overrides,
  };
}

function manifest(overrides = {}) {
  return {
    schemaVersion: 2,
    product: 'Crane',
    version: '0.1.0',
    tag: TAG,
    channel: 'closed-beta',
    releaseDate: '2026-12-27',
    gitCommit: '214f2f04aa1847b19885972e50851448a02b29f0',
    generatedAt: '2026-12-27T03:07:18.133Z',
    workflowUrl: null,
    releaseRepository: REPO,
    artifacts: [artifact()],
    ...overrides,
  };
}

function hasError(result, needle) {
  return result.errors.some((error) => error.includes(needle));
}

test('AVAILABLE with complete verified fields is valid and downloadable', () => {
  const m = manifest();
  const result = validateReleaseManifest(m);
  assert.equal(result.result, 'valid');
  assert.equal(isPubliclyDownloadable(m.artifacts[0], { tag: TAG, releaseRepository: REPO }), true);
});

test('AVAILABLE without downloadUrl fails and is not downloadable', () => {
  const a = artifact({ downloadUrl: null });
  const result = validateReleaseManifest(manifest({ artifacts: [a] }));
  assert.equal(result.result, 'invalid');
  assert.equal(isPubliclyDownloadable(a, { tag: TAG, releaseRepository: REPO }), false);
});

test('AVAILABLE without releaseUrl fails', () => {
  const result = validateReleaseManifest(manifest({ artifacts: [artifact({ releaseUrl: null })] }));
  assert.equal(result.result, 'invalid');
  assert.ok(hasError(result, 'releaseUrl'));
});

test('AVAILABLE with invalid SHA256 fails', () => {
  const result = validateReleaseManifest(manifest({ artifacts: [artifact({ sha256: 'xyz' })] }));
  assert.equal(result.result, 'invalid');
  assert.ok(hasError(result, 'sha256'));
});

test('AVAILABLE with invalid fileSize fails', () => {
  for (const fileSize of [0, -1, 1.5, null]) {
    const result = validateReleaseManifest(manifest({ artifacts: [artifact({ fileSize })] }));
    assert.equal(result.result, 'invalid');
    assert.ok(hasError(result, 'fileSize'));
  }
});

test('non-AVAILABLE statuses must not carry download or release URLs', () => {
  for (const status of [
    'BUILD_COMPLETE_PENDING_RELEASE',
    'COMING_SOON',
    'UNSUPPORTED',
    'BLOCKED',
  ]) {
    const a = artifact({ status });
    const result = validateReleaseManifest(manifest({ artifacts: [a] }));
    assert.equal(result.result, 'invalid', status);
    assert.ok(hasError(result, 'must keep downloadUrl and releaseUrl null'), status);
    assert.equal(isPubliclyDownloadable(a, { tag: TAG, releaseRepository: REPO }), false);
  }
});

test('BUILD_COMPLETE_PENDING_RELEASE with null URLs is valid and gated', () => {
  const a = artifact({
    status: 'BUILD_COMPLETE_PENDING_RELEASE',
    downloadUrl: null,
    releaseUrl: null,
  });
  const result = validateReleaseManifest(manifest({ artifacts: [a] }));
  assert.equal(result.result, 'valid');
  assert.equal(isPubliclyDownloadable(a, { tag: TAG, releaseRepository: REPO }), false);
});

test('COMING_SOON with null metadata is valid and gated', () => {
  const a = artifact({
    platform: 'macos',
    architecture: 'arm64',
    status: 'COMING_SOON',
    fileName: null,
    fileSize: null,
    sha256: null,
    signatureStatus: 'unknown',
    notarizationStatus: 'unknown',
    installVerification: 'unverified',
    downloadUrl: null,
    releaseUrl: null,
  });
  const result = validateReleaseManifest(manifest({ artifacts: [a] }));
  assert.equal(result.result, 'valid');
  assert.equal(isPubliclyDownloadable(a, { tag: TAG, releaseRepository: REPO }), false);
});

test('BLOCKED with null URLs is valid and gated', () => {
  const a = artifact({ status: 'BLOCKED', downloadUrl: null, releaseUrl: null });
  assert.equal(validateReleaseManifest(manifest({ artifacts: [a] })).result, 'valid');
  assert.equal(isPubliclyDownloadable(a, { tag: TAG, releaseRepository: REPO }), false);
});

test('wrong distribution repository is rejected', () => {
  const a = artifact({
    downloadUrl: 'https://github.com/someone/else/releases/download/v0.1.0/' + FILE,
    releaseUrl: 'https://github.com/someone/else/releases/tag/v0.1.0',
  });
  const result = validateReleaseManifest(manifest({ artifacts: [a] }));
  assert.equal(result.result, 'invalid');
  assert.ok(hasError(result, 'configured distribution repository'));
  assert.equal(isPubliclyDownloadable(a, { tag: TAG, releaseRepository: REPO }), false);
});

test('malformed asset URL and Release page URL are rejected', () => {
  const badAsset = artifact({
    downloadUrl: `https://github.com/${REPO}/releases/tag/${TAG}/${FILE}`,
  });
  assert.equal(validateReleaseManifest(manifest({ artifacts: [badAsset] })).result, 'invalid');
  assert.equal(isPubliclyDownloadable(badAsset, { tag: TAG, releaseRepository: REPO }), false);

  const badRelease = artifact({ releaseUrl: DOWNLOAD_URL });
  assert.equal(validateReleaseManifest(manifest({ artifacts: [badRelease] })).result, 'invalid');
  assert.equal(isPubliclyDownloadable(badRelease, { tag: TAG, releaseRepository: REPO }), false);
});

test('mismatched repositories between asset URL and release URL are rejected', () => {
  const a = artifact({ releaseUrl: 'https://github.com/other/repo/releases/tag/v0.1.0' });
  assert.equal(isPubliclyDownloadable(a, { tag: TAG }), false);
});

test('AVAILABLE requires a configured releaseRepository', () => {
  const m = manifest({ releaseRepository: null });
  assert.ok(hasError(validateReleaseManifest(m), 'releaseRepository'));
});

test('unsigned, not-notarized macOS DMG is AVAILABLE only with an explicit declaration', () => {
  const dmg = 'Crane-0.1.0-macos-arm64.dmg';
  const a = artifact({
    platform: 'macos',
    architecture: 'arm64',
    fileName: dmg,
    downloadUrl: `https://github.com/${REPO}/releases/download/${TAG}/${dmg}`,
    signatureStatus: 'unsigned',
    notarizationStatus: 'not_notarized',
  });
  assert.equal(validateReleaseManifest(manifest({ artifacts: [a] })).result, 'valid');
  assert.equal(isPubliclyDownloadable(a, { tag: TAG, releaseRepository: REPO }), true);

  const inconsistent = artifact({
    ...a,
    signatureStatus: 'signed',
  });
  assert.ok(
    hasError(
      validateReleaseManifest(manifest({ artifacts: [inconsistent] })),
      'notarizationStatus',
    ),
  );
  assert.equal(isPubliclyDownloadable(inconsistent, { tag: TAG, releaseRepository: REPO }), false);
});

test('linux AppImage and DEB artifacts are AVAILABLE with matching packageType', () => {
  const appImage = artifact({
    platform: 'linux',
    architecture: 'x64',
    packageType: 'appimage',
    fileName: 'Crane-0.1.0-linux-x64.AppImage',
    downloadUrl: `https://github.com/${REPO}/releases/download/${TAG}/Crane-0.1.0-linux-x64.AppImage`,
    signatureStatus: 'unsigned',
    notarizationStatus: 'not_applicable',
  });
  const deb = artifact({
    ...appImage,
    packageType: 'deb',
    fileName: 'Crane-0.1.0-linux-x64.deb',
    downloadUrl: `https://github.com/${REPO}/releases/download/${TAG}/Crane-0.1.0-linux-x64.deb`,
  });
  const result = validateReleaseManifest(manifest({ artifacts: [appImage, deb] }));
  assert.equal(result.result, 'valid');
  assert.equal(isPubliclyDownloadable(appImage, { tag: TAG, releaseRepository: REPO }), true);
  assert.equal(isPubliclyDownloadable(deb, { tag: TAG, releaseRepository: REPO }), true);

  const missingType = artifact({ ...appImage, packageType: null });
  assert.ok(
    hasError(validateReleaseManifest(manifest({ artifacts: [missingType] })), 'packageType'),
  );
  assert.equal(isPubliclyDownloadable(missingType, { tag: TAG, releaseRepository: REPO }), false);

  const wrongType = artifact({ ...appImage, packageType: 'deb' });
  assert.ok(hasError(validateReleaseManifest(manifest({ artifacts: [wrongType] })), 'packageType'));
  assert.equal(isPubliclyDownloadable(wrongType, { tag: TAG, releaseRepository: REPO }), false);
});

test('runtime gate rejects unknown signature or notarization status', () => {
  const unknownSignature = artifact({ signatureStatus: 'unknown' });
  const unknownNotarization = artifact({ notarizationStatus: 'unknown' });
  const partialSignature = artifact({ signatureStatus: 'partial', notarizationStatus: 'pending' });
  assert.ok(
    hasError(
      validateReleaseManifest(manifest({ artifacts: [unknownSignature] })),
      'signatureStatus',
    ),
  );
  assert.ok(
    hasError(
      validateReleaseManifest(manifest({ artifacts: [partialSignature] })),
      'signatureStatus',
    ),
  );
  assert.ok(
    hasError(
      validateReleaseManifest(manifest({ artifacts: [partialSignature] })),
      'notarizationStatus',
    ),
  );
  for (const candidate of [unknownSignature, unknownNotarization, partialSignature]) {
    assert.equal(isPubliclyDownloadable(candidate, { tag: TAG, releaseRepository: REPO }), false);
  }
});

test('runtime gate rejects invalid installer extensions', () => {
  const badWindows = artifact({ fileName: 'Crane-Setup-0.1.0-win-x64.zip' });
  assert.equal(isPubliclyDownloadable(badWindows, { tag: TAG, releaseRepository: REPO }), false);
});
