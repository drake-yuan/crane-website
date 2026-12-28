import test from 'node:test';
import assert from 'node:assert/strict';
import { detectPlatform } from '../../src/lib/platform.ts';

const WIN_CHROME_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const WIN_EDGE_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0';
const WIN_FIREFOX_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0';
const MAC_SAFARI_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15';
const MAC_CHROME_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const LINUX_UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const IOS_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
const ANDROID_UA =
  'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

test('Windows Chrome via UAData', () => {
  const result = detectPlatform({
    userAgentDataPlatform: 'Windows',
    userAgentDataArchitecture: 'x86',
    platform: 'Win32',
    userAgent: WIN_CHROME_UA,
  });
  assert.deepEqual(result, { platform: 'windows', architecture: 'x64', source: 'userAgentData' });
});

test('Windows Edge via UAData', () => {
  const result = detectPlatform({
    userAgentDataPlatform: 'Windows',
    platform: 'Win64',
    userAgent: WIN_EDGE_UA,
  });
  assert.equal(result.platform, 'windows');
  assert.equal(result.architecture, 'x64');
});

test('Windows Firefox via platform + UA fallback', () => {
  const result = detectPlatform({ platform: 'Win32', userAgent: WIN_FIREFOX_UA });
  assert.deepEqual(result, { platform: 'windows', architecture: 'x64', source: 'platform' });
});

test('Windows ARM64 is detected only with an explicit signal', () => {
  const result = detectPlatform({
    userAgentDataPlatform: 'Windows',
    userAgentDataArchitecture: 'arm',
    platform: 'Win32',
    userAgent: WIN_CHROME_UA,
  });
  assert.equal(result.platform, 'windows');
  assert.equal(result.architecture, 'arm64');
});

test('Windows 32-bit process does not claim x64 without OS evidence', () => {
  const result = detectPlatform({
    userAgentDataPlatform: 'Windows',
    userAgentDataArchitecture: 'x86',
    platform: 'Win32',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win32)',
  });
  assert.equal(result.platform, 'windows');
  assert.equal(result.architecture, 'unknown');
});

test('macOS Safari reports unknown architecture (no Intel/Rosetta guess)', () => {
  const result = detectPlatform({
    userAgentDataPlatform: 'macOS',
    platform: 'MacIntel',
    userAgent: MAC_SAFARI_UA,
  });
  assert.deepEqual(result, { platform: 'macos', architecture: 'unknown', source: 'userAgentData' });
});

test('macOS Chrome with UAData arm reports arm64', () => {
  const result = detectPlatform({
    userAgentDataPlatform: 'macOS',
    userAgentDataArchitecture: 'arm',
    platform: 'MacIntel',
    userAgent: MAC_CHROME_UA,
  });
  assert.equal(result.platform, 'macos');
  assert.equal(result.architecture, 'arm64');
});

test('Linux x64', () => {
  const result = detectPlatform({
    userAgentDataPlatform: 'Linux',
    platform: 'Linux x86_64',
    userAgent: LINUX_UA,
  });
  assert.equal(result.platform, 'linux');
  assert.equal(result.architecture, 'x64');
});

test('iOS', () => {
  const result = detectPlatform({
    userAgentDataPlatform: 'iOS',
    platform: 'iPhone',
    userAgent: IOS_UA,
  });
  assert.equal(result.platform, 'ios');
});

test('Android is not misclassified as Linux', () => {
  const result = detectPlatform({ platform: 'Linux armv8l', userAgent: ANDROID_UA });
  assert.equal(result.platform, 'android');
});

test('Unknown platform and unknown architecture', () => {
  const result = detectPlatform({ userAgent: 'curl/8.0' });
  assert.deepEqual(result, { platform: 'unknown', architecture: 'unknown', source: 'none' });
});

test('UA-only Windows detection', () => {
  const result = detectPlatform({ userAgent: WIN_CHROME_UA });
  assert.deepEqual(result, { platform: 'windows', architecture: 'x64', source: 'userAgent' });
});
