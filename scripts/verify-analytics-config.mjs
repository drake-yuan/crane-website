#!/usr/bin/env node
/**
 * Validate build-time website analytics configuration without sending any
 * network request. This checks format and consistency only — it does NOT prove
 * live delivery.
 *
 * Rules (mirrors src/lib/analytics.ts):
 *   - PostHog EU is the single enabled website provider in this release: it is
 *     active only when `NEXT_PUBLIC_CRANE_POSTHOG_ENABLED=true` AND its public
 *     key/host are valid
 *   - the Baidu Analytics adapter is retained but disabled: setting
 *     `NEXT_PUBLIC_CRANE_BAIDU_ENABLED=true` fails the check (and the runtime
 *     ignores it anyway), so it can never be switched on by accident
 *   - an invalid switch value, or an enabled provider without a valid id, fails
 *     the check so a broken configuration never reaches a deployment
 *   - the values themselves are never echoed
 *
 * Usage:
 *   node scripts/verify-analytics-config.mjs
 *
 * Exit codes:
 *   0 — disabled or enabled with valid formats
 *   1 — malformed or inconsistent values
 */
const POSTHOG_EU_HOST = 'https://eu.i.posthog.com';

const rawPosthogEnabled = process.env.NEXT_PUBLIC_CRANE_POSTHOG_ENABLED ?? '';
const posthogKey = process.env.NEXT_PUBLIC_CRANE_POSTHOG_KEY ?? '';
const posthogHost = (process.env.NEXT_PUBLIC_CRANE_POSTHOG_HOST ?? POSTHOG_EU_HOST).replace(
  /\/+$/u,
  '',
);
const rawBaiduEnabled = process.env.NEXT_PUBLIC_CRANE_BAIDU_ENABLED ?? '';
const baiduSiteId = process.env.NEXT_PUBLIC_CRANE_BAIDU_SITE_ID ?? '';

function parseFlag(raw) {
  const value = raw.trim().toLowerCase();
  if (value === '' || value === 'false') return { valid: true, enabled: false };
  if (value === 'true') return { valid: true, enabled: true };
  return { valid: false, enabled: false };
}

const posthogFlag = parseFlag(rawPosthogEnabled);
const baiduFlag = parseFlag(rawBaiduEnabled);

const posthogKeyValid = posthogKey === '' || /^phc_[A-Za-z0-9]+$/u.test(posthogKey);
const posthogHostValid = /^https:\/\/[a-z0-9.-]+(?::\d+)?$/u.test(posthogHost);
const baiduValid = baiduSiteId === '' || /^[a-fA-F0-9]{16,64}$/u.test(baiduSiteId);

const errors = [];
const warnings = [];

if (!posthogFlag.valid)
  errors.push('NEXT_PUBLIC_CRANE_POSTHOG_ENABLED must be "true", "false" or empty');
if (!baiduFlag.valid)
  errors.push('NEXT_PUBLIC_CRANE_BAIDU_ENABLED must be "true", "false" or empty');

const posthogKeyUsable = posthogKey !== '' && posthogKeyValid && posthogHostValid;

if (posthogFlag.enabled && !posthogKeyUsable) {
  errors.push(
    'PostHog is enabled but NEXT_PUBLIC_CRANE_POSTHOG_KEY / POSTHOG_HOST is missing or malformed',
  );
}
if (baiduFlag.enabled) {
  errors.push(
    'Baidu Analytics is retained but disabled in this release — leave NEXT_PUBLIC_CRANE_BAIDU_ENABLED empty (PostHog EU is the single enabled provider)',
  );
}

const posthogActive = posthogFlag.enabled && posthogKeyUsable;

if (posthogActive && posthogHost !== POSTHOG_EU_HOST) {
  warnings.push(`PostHog host is not the EU ingestion host ${POSTHOG_EU_HOST}`);
}
if (baiduSiteId && !baiduValid) {
  warnings.push(
    'NEXT_PUBLIC_CRANE_BAIDU_SITE_ID is set but malformed (the retained adapter is off)',
  );
} else if (baiduSiteId) {
  warnings.push('NEXT_PUBLIC_CRANE_BAIDU_SITE_ID is set but the Baidu adapter is disabled');
}

const posthogStatus = posthogActive
  ? 'enabled_format_valid'
  : posthogFlag.enabled
    ? 'enabled_but_invalid'
    : posthogKey
      ? 'disabled_key_present'
      : 'disabled';
const baiduStatus = baiduFlag.enabled
  ? 'enabled_not_allowed'
  : baiduSiteId
    ? 'disabled_id_present'
    : 'disabled';

const status = {
  posthog: posthogStatus,
  baidu: baiduStatus,
  warnings,
  networkRequestsSent: 0,
  note: 'Format/consistency check only. LIVE_VERIFIED requires a real project id, deployed build, event inspection and privacy checks.',
};

console.log(JSON.stringify(status, null, 2));

if (errors.length > 0) {
  for (const error of errors) console.error(`[verify-analytics-config] ${error}`);
  console.error('[verify-analytics-config] malformed analytics environment values');
  process.exit(1);
}
