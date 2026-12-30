# Website Analytics — Beta 0.1

Status: **LIVE_VERIFIED (2026-12-30)**. The Netlify production build is configured with the PostHog
EU project variables and website events have been confirmed in PostHog project 420703. The adapter
also sends standard PostHog `$pageview` events with `$session_id` (covered by the E2E suite) so
PostHog's default pageview/session metrics can include website traffic.

Architecture decision for this release:

**One Website + One Deployment + One Analytics Provider + One Consent**
→ Netlify (`https://crane-ai-agent.netlify.app/`) is the single official deployment;
→ **PostHog Cloud EU** is the single enabled website analytics provider.

The Baidu Analytics adapter is **retained in the code base but not enabled** (see §7).

## 1. Configuration

Static export: all values are inlined at build time, so a host cannot change them at runtime —
rebuild/redeploy to change them.

| Variable | Default | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_CRANE_POSTHOG_ENABLED` | empty (off) | `true` switches PostHog on; any other value is off |
| `NEXT_PUBLIC_CRANE_POSTHOG_KEY` | empty | PostHog **project API key** (`phc_...`, public) — never a Personal or Project Secret key |
| `NEXT_PUBLIC_CRANE_POSTHOG_HOST` | `https://eu.i.posthog.com` | HTTPS ingestion host (EU Cloud project keeps the default) |
| `NEXT_PUBLIC_CRANE_BAIDU_ENABLED` | empty (off) | **retained adapter — not enabled**: keep empty |
| `NEXT_PUBLIC_CRANE_BAIDU_SITE_ID` | empty | **retained adapter — not enabled**: keep empty |

Enablement rules (`src/lib/analytics.ts`):

- PostHog is active only when `NEXT_PUBLIC_CRANE_POSTHOG_ENABLED=true` **and** the key matches
  `phc_[A-Za-z0-9]+` **and** the host is a valid `https://` URL.
- With no switch (default), nothing is sent, even after a visitor clicks “Allow anonymous analytics”.
- `NEXT_PUBLIC_CRANE_POSTHOG_ENABLED=true` with a missing/malformed key is a build-config error:
  `npm run verify:analytics` exits 1 so it never reaches a deployment.
- No PostHog SDK is bundled. Events go through a direct `fetch({host}/capture/)`.

### Where to set it

| Host | Where | Notes |
| --- | --- | --- |
| Netlify (official) | Site configuration → Environment variables, **Production** scope | Set the three `NEXT_PUBLIC_CRANE_POSTHOG_*` names, then redeploy. Do not set Baidu vars. Checklist: `docs/release/netlify-deployment.md` |
| GitHub Actions (legacy GitHub Pages target) | Repository **Variables** `CRANE_POSTHOG_ENABLED`, `CRANE_POSTHOG_KEY`, `CRANE_POSTHOG_HOST` | `.github/workflows/pages.yml` maps them to the `NEXT_PUBLIC_*` names and runs `verify:analytics` before publishing; GitHub Pages is no longer the official site |
| Local | `.env.local` (copy `.env.example`) | Never commit real values; `.env*` is ignored except `.env.example` |

`npm run verify:analytics` validates the build environment without sending any network request.
Set **one** provider only — PostHog EU. If `NEXT_PUBLIC_CRANE_BAIDU_ENABLED=true` is set, the check
fails (see §7).

## 2. Consent and privacy model

- Consent is **off by default**. Before the visitor clicks “允许匿名统计 / Allow analytics”, no request
  is sent and `localStorage` holds no anonymous id.
- One consent switch, stored in `localStorage` under `crane_analytics_consent_v1`:
  `unset` (default) → `allowed` (accepted) → `denied` (rejected/withdrawn). The internal values
  `allowed` / `denied` are also the `data-analytics-consent` button hooks; they are the accepted /
  rejected states described in the product spec.
- “拒绝 / Decline” and “拒绝 / 撤回” on `/privacy` clear `crane_analytics_anon_id_v1`,
  `crane_analytics_attribution_v1` and the sessionStorage session id
  `crane_analytics_session_id_v1` immediately, and no further event is sent until the visitor allows
  again.
- Anonymous id: random UUID in `crane_analytics_anon_id_v1`, created only after opt-in.
- Session id: UUIDv7 in `crane_analytics_session_id_v1` stored in `sessionStorage` (per tab, cleared
  when the tab closes or consent is withdrawn, rotated after 24 hours), attached to every PostHog
  event as `$session_id` so PostHog can group pageviews and events into a session.
- Attribution: `utm_source` + `utm_campaign` + external referrer **hostname** only, stored in
  `crane_analytics_attribution_v1` with a 90-day expiry.
- Event properties come from an allowlist. Free-form text, full URLs, query strings, form contents,
  prompts, source code, paths, keys and contact details are never accepted by the analytics module.
- Delivery is best-effort (`fetch` with `keepalive`); failures never block navigation.
- No Session Replay, heatmaps, recording, ads or cross-device identity. PostHog events are anonymous
  events (`$process_person_profile: false`), so no person profiles are created for website visitors.
- The desktop app's telemetry is a separate system (off by default, explicit opt-in in Settings) and is
  not changed by website analytics.
- Privacy page (`/privacy`, zh + en) discloses PostHog Cloud EU only: purpose, event types, allowlisted
  properties, retention wording, and how to accept / reject / withdraw.

## 3. Events and properties

Allowlisted event names:

`page_view`, `$pageview`, `hero_download_click`, `download_page_view`, `platform_recommended`,
`platform_selected`, `download_click`, `docs_view`, `github_click`, `feedback_start`,
`feedback_submit`, `language_switch`

Allowlisted property keys:

`page` (locale-neutral route such as `/`, `/download`, `/docs`), `locale` (`zh` | `en`), `platform`,
`architecture`, `availability_status`, `version`, `app_version`, `campaign`, `referrer`,
`placement`, `feedback_type`, `artifact`, `event_id`
(+ PostHog envelope fields `distinct_id`, `$session_id`, `$pathname`, `$host`, `$lib`,
`$process_person_profile`).

Notes:

- `page_view` fires once per route when consent is allowed; the same route also emits one standard
  `$pageview` with `$pathname` and `$host` (no full URL or query string) so PostHog's default
  pageview/session metrics work. `/download` additionally fires `download_page_view`; `/docs`
  additionally fires `docs_view`.
- Every PostHog event carries `$session_id` (UUIDv7 kept in sessionStorage for the tab, rotated
  after 24 hours), so sessions and session duration can be computed across routes and events.
- `hero_download_click` fires on the homepage download CTA (it links to `/download`, not a binary).
- `platform_recommended` fires once after client hydration with the detected `platform`, `architecture`
  (only when reliably detected), `availability_status` and `version`. `platform_selected` fires when
  the visitor picks a platform tab. Neither uploads the full User-Agent, screen size or a device
  fingerprint; detection is client-side only.
- `download_click` only exists on a real `<a href="https://github.com/...">` rendered from a Release
  Manifest artifact whose `status` is `AVAILABLE`. It carries `platform` (e.g. `windows`),
  `artifact` (the installer file name), `app_version` (release version) and `page` (source page).
  When a manifest artifact is not `AVAILABLE` the page renders no download link and no `download_click`
  element; v0.1.0 publishes Windows x64, macOS ARM64 and Linux x64 (AppImage + DEB) links.
- `feedback_start` fires on the first interaction with the form; `feedback_submit` fires only after the
  form validates and the prefilled GitHub Issue is opened. Form contents are never read by analytics.

## 4. Single-page app behaviour (one page view per route)

- `AnalyticsProvider` watches `usePathname()` and fires `trackPageView` once per route change. A ref
  guard keyed by `pathname|consent` keeps React Strict Mode’s double effects (dev) from reporting
  twice, and a browser reload starts a new document that reports its route once.
- Each route emits `page_view` plus `$pageview` (and `/download` / `/docs` emit their extra route
  event); the browser reload, back/forward and SPA navigation flows are covered for both events.
- Each allowlisted event is one `POST {host}/capture/` request — no SDK, no autocapture, no replay.
  `trackPageView` produces one request for `page_view` and one for `$pageview` per route (plus the
  route-specific extra event).

## 5. Download page gating (no fake download events)

`src/content/release-manifest.json` (schema v2) is the single source of truth. `download_click` is
only rendered on an `<a>` when `isPubliclyDownloadable()` passes: `status === "AVAILABLE"` **and** a
GitHub Release asset URL for this tag that ends with `fileName`, a positive `fileSize`, a 64-hex
`sha256`, a pinned `releaseRepository`, a matching `releaseUrl` in the same repository, a valid
platform installer extension (`exe`/`dmg`/`AppImage`/`deb`), a known `signatureStatus` (`signed` or
`unsigned`), and a known `notarizationStatus` (`notarized`, `not_notarized` or `not_applicable`;
Linux artifacts also need a matching `packageType`). Static
validation (`scripts/lib/release-manifest-rules.mjs`) and the runtime gate
(`src/lib/release-gate.ts`) share the same enum sets. `npm run verify:manifest` enforces these
rules in `ci.yml`, `pages.yml` and `netlify.toml`; `npm run verify:deploy` separately checks the
built bundle for leaked unpublished metadata.

## 6. Verification

Format/consistency checks (no network):

```bash
npm run verify:analytics     # exit 1 on malformed values or Baidu enabled
npm run verify:manifest      # Download manifest rules
```

Automated browser checks (intercept `https://eu.i.posthog.com/**` and `https://hm.baidu.com/**`;
placeholder ids only, no real request leaves the browser):

```bash
# Root-served build with a placeholder PostHog key (never a real key here).
NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3200 \
NEXT_PUBLIC_CRANE_POSTHOG_ENABLED=true \
NEXT_PUBLIC_CRANE_POSTHOG_KEY=phc_localwebtestkey \
  npm run build

NEXT_PUBLIC_CRANE_POSTHOG_ENABLED=true \
NEXT_PUBLIC_CRANE_POSTHOG_KEY=phc_localwebtestkey \
  npm run test:e2e -- tests/e2e/product-pages.spec.ts
```

The suite asserts:

1. Before consent: zero requests to either provider, banner visible, no anonymous id, no `hm.js`.
2. After allow: `page_view`, `$pageview`, `hero_download_click`, `download_page_view`,
   `platform_recommended`, `platform_selected`, `docs_view`, `github_click`, `language_switch`,
   `feedback_start`, `feedback_submit` are delivered with allowlisted properties only,
   `$session_id` on every event, and `$process_person_profile: false`.
3. No duplicates: one `page_view` and one `$pageview` per route on initial load, SPA navigation,
   browser reload and back/forward; the same `$session_id` survives reload in the same tab.
4. With decline: zero requests, no anonymous id; withdrawal clears the id and stops further events.
5. Analytics delivery abort does not block navigation.
6. Form description/contact/diagnostics/title never appear in analytics payloads.
7. Baidu stays disabled: no `hm.js` request, no `#crane-baidu-analytics` script, no `window._hmt`
   queue, across consent, navigation, back/forward and reload.
8. Download page: no installer link and no `download_click` while the manifest artifact is not
   `AVAILABLE` (covered with isolated fixtures for `AVAILABLE` and `BLOCKED`).

`npm run verify:deploy` builds both deploy targets from a clean state with **every analytics variable
emptied** and asserts that no `posthog.com` / `hm.baidu.com` request happens on any route
(`scripts/verify-production.mjs`, `analyticsRequestsSeen: 0`).

Manual proof of the Baidu hard-off switch: build with
`NEXT_PUBLIC_CRANE_BAIDU_ENABLED=true` + a fake site id, allow consent in a browser, navigate and
reload — zero `hm.baidu.com` requests, no `_hmt` queue (recorded in the production-readiness report).

### Live verification checklist (pending real key + deployment approval)

1. Owner sets `NEXT_PUBLIC_CRANE_POSTHOG_ENABLED=true`, `NEXT_PUBLIC_CRANE_POSTHOG_KEY=phc_...`
   (rotated project key), `NEXT_PUBLIC_CRANE_POSTHOG_HOST=https://eu.i.posthog.com` in Netlify
   (Production) and redeploys; Edge Access must allow public access.
2. Visit `https://crane-ai-agent.netlify.app/`, allow analytics, confirm in the Network tab that no
   request happens before allowing and that `/capture/` requests go to `https://eu.i.posthog.com`.
3. Browse `/`, `/download`, `/docs`, switch language, trigger the hero CTA, submit a test feedback.
4. In PostHog → Activity / Web Analytics: confirm each event once with the expected `page`, `locale`,
   `event_id`, `$session_id`, timestamp and referrer/UTM (if any), and confirm events are anonymous
   (no person profile). Verify `$pageview` appears alongside `page_view` with `$pathname`/`$host`.
5. Check that reload and back/forward add exactly one `page_view` and one `$pageview` each, and the
   same `$session_id` continues across reloads in the same tab.
6. Withdraw consent on `/privacy` and confirm no further traffic.
7. Confirm no request to `hm.baidu.com` and no `window._hmt` anywhere.

## 7. Baidu Analytics — retained adapter, not enabled

Baidu Analytics was integrated earlier in Beta 0.1 for a possible China-market page-view fallback
(adapter, `_setAutoPageview` fix, privacy disclosure, tests). This release converges the website to a
single analytics provider, so the adapter is **retired from the runtime but kept in the code base**:

- `src/lib/analytics.ts` still contains `ensureBaiduScript()` / `_trackPageview` and the
  `NEXT_PUBLIC_CRANE_BAIDU_*` variables, but `BAIDU_RUNTIME_ENABLED` is a hard-off constant: even if
  the env vars are set, `analyticsProviderStatus().baidu` is `false` — no `hm.js`, no `_hmt`,
  no request.
- `npm run verify:analytics` fails when `NEXT_PUBLIC_CRANE_BAIDU_ENABLED=true` (so a deploy cannot be
  configured to enable it by mistake). CI and both workflows no longer pass Baidu variables.
- The privacy page states that the adapter is retained but not enabled and that no data is sent to
  Baidu.
- Re-enabling it later requires a deliberate code change (`BAIDU_RUNTIME_ENABLED`), a privacy review
  and updating the verify gate — not just an environment variable.

## 8. Troubleshooting

- **No request at all after allowing** — check that `NEXT_PUBLIC_CRANE_POSTHOG_ENABLED=true` **and**
  the key is valid; run `npm run verify:analytics`. A static host must be rebuilt/redeployed after
  changing any `NEXT_PUBLIC_*` variable.
- **PostHog events appear but `page_view` missing** — confirm the key is the project API key
  (`phc_...`) of the EU project and the host is `https://eu.i.posthog.com`; check the request URL is
  `/capture/`.
- **A Baidu request appears** — the build environment has `NEXT_PUBLIC_CRANE_BAIDU_ENABLED=true`
  (and the adapter would still be off). Remove the variable; `verify:analytics` will fail the build.
- **Duplicate events in tests** — `tests/e2e/product-pages.spec.ts` needs the same
  `NEXT_PUBLIC_CRANE_POSTHOG_*` env at test time as at build time; otherwise `ANALYTICS_EXPECTED` is
  false and the analytics tests skip.
- **Baidu stats are empty** — expected: the adapter is not enabled in this release.