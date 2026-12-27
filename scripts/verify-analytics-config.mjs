#!/usr/bin/env node
/**
 * Validate build-time website analytics configuration without sending any
 * network request. This checks format only — it does NOT prove live delivery.
 *
 * Usage:
 *   node scripts/verify-analytics-config.mjs
 *
 * Exit codes:
 *   0 — analytics disabled (no ids) or configured with valid formats
 *   1 — one or more values are present but malformed
 */
const posthogKey = process.env.NEXT_PUBLIC_CRANE_POSTHOG_KEY ?? '';
const posthogHost = (
  process.env.NEXT_PUBLIC_CRANE_POSTHOG_HOST ?? 'https://eu.i.posthog.com'
).replace(/\/+$/u, '');
const baiduSiteId = process.env.NEXT_PUBLIC_CRANE_BAIDU_SITE_ID ?? '';

const posthogKeyValid = posthogKey === '' || /^phc_[A-Za-z0-9]+$/u.test(posthogKey);
const posthogHostValid = /^https:\/\/[a-z0-9.-]+(?::\d+)?$/u.test(posthogHost);
const baiduValid = baiduSiteId === '' || /^[a-fA-F0-9]{16,64}$/u.test(baiduSiteId);

const status = {
  posthog: posthogKey
    ? posthogKeyValid && posthogHostValid
      ? 'configured_format_valid'
      : 'malformed'
    : 'disabled',
  baidu: baiduSiteId ? (baiduValid ? 'configured_format_valid' : 'malformed') : 'disabled',
  networkRequestsSent: 0,
  note: 'Format check only. LIVE_VERIFIED requires a real project id, deployed build, event inspection and privacy checks.',
};

console.log(JSON.stringify(status, null, 2));

if (!posthogKeyValid || !posthogHostValid || !baiduValid) {
  console.error('[verify-analytics-config] malformed analytics environment values');
  process.exit(1);
}
