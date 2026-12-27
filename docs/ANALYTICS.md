# Website Analytics — Beta 0.1

Status: **IMPLEMENTED** (adapter + consent + allowlisted events + E2E verification with an intercepted test key). **NOT CONFIGURED** and **NOT LIVE_VERIFIED**: no real PostHog project key or Baidu site id has been supplied, and the production Pages build currently embeds none.

## 1. Service selection

| Dimension | PostHog EU | Baidu Analytics | Umami (self-hosted) |
| --- | --- | --- | --- |
| International support | Strong; event model, funnels, retention | Weak outside China | Good; self-hosted |
| China access experience | Can be degraded/blocked; needs a China fallback | Strong | Depends on hosting provider |
| Self-hosting | Cloud or self-hosted | No | Yes, but requires a server/database |
| Privacy control | EU region, configurable retention | Chinese vendor, limited control | Full control |
| Event analysis / funnels | Strong | Page views and basic reports | Good |
| Cost | Free tier, paid tiers for higher volume | Free | Server + ops cost |
| Integration effort | Low (`fetch /capture/`, no SDK) | Low (script tag) | Medium (deploy + maintain) |

Decision for Beta 0.1: **PostHog EU as the only primary event provider**, with **optional Baidu Analytics** for page views only when a real site id is configured (China reachability fallback). No Umami server is deployed for Beta 0.1, so no third infrastructure cost is introduced. No duplicate SDKs are loaded: PostHog is called directly over HTTP, and Baidu is a single optional script.

## 2. Consent and privacy model

- Consent is **denied by default**. Before the visitor clicks “允许匿名统计 / Allow anonymous analytics”, no analytics script loads and no request is sent (`localStorage` holds no anonymous id).
- The choice is stored in `localStorage` under `crane_analytics_consent_v1` (`allowed` | `denied`). “拒绝 / Decline” and “拒绝 / 撤回” on `/privacy` clear the anonymous id and attribution immediately.
- Anonymous id: random UUID in `crane_analytics_anon_id_v1`, created only after opt-in, removed on decline/withdrawal.
- Attribution: `utm_source` + `utm_campaign` + external referrer hostname only, stored in `crane_analytics_attribution_v1` with a 90-day expiry, cleared on decline/withdrawal.
- Event properties are built from an allowlist. Free-form text, URLs, prompts, source code, paths, keys and contact details are never accepted by the analytics module.
- Analytics delivery is best-effort (`fetch keepalive`, errors swallowed) and never blocks navigation or core functionality.

## 3. Events and properties

Allowlisted event names:

`page_view`, `hero_download_click`, `download_page_view`, `download_click`, `docs_view`, `github_click`, `feedback_start`, `feedback_submit`, `language_switch`

Allowlisted property keys:

`page` (locale-neutral route such as `/`, `/download`, `/docs`), `locale` (`zh` | `en`), `platform`, `app_version`, `campaign`, `referrer`, `placement`, `feedback_type`, `artifact`, `event_id` (+ PostHog envelope fields `distinct_id`, `$lib`).

Notes:

- `page_view` fires on every route when consent is allowed; `/download` additionally fires `download_page_view`; `/docs` additionally fires `docs_view`.
- `hero_download_click` fires on the homepage Windows/macOS download CTA (links to `/download`, not a binary).
- `download_click` only exists on a real `<a href="https://...">` rendered from a Release Manifest `downloadUrl`. Because Beta 0.1 has no approved public URL yet, the current page has no `download_click` element.
- `feedback_start` fires on the first interaction with the feedback form; `feedback_submit` fires when a validated form opens the prefilled GitHub Issue. Form contents are never read by analytics.

## 4. Build-time configuration

The identifiers are **public project identifiers**, not secrets. Never commit real values; inject them at build time.

| Variable | Default | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_CRANE_POSTHOG_KEY` | empty (disabled) | PostHog project key (`phc_...`) |
| `NEXT_PUBLIC_CRANE_POSTHOG_HOST` | `https://eu.i.posthog.com` | HTTPS ingestion host only |
| `NEXT_PUBLIC_CRANE_BAIDU_SITE_ID` | empty (disabled) | Optional Baidu site id (16–64 hex) |

GitHub Pages workflow (`.github/workflows/pages.yml`) reads repository **Variables**:

- `CRANE_POSTHOG_KEY`
- `CRANE_POSTHOG_HOST` (optional; defaults to `https://eu.i.posthog.com`)
- `CRANE_BAIDU_SITE_ID` (optional)

Set them under **Settings → Secrets and variables → Actions → Variables**, then re-run the Pages workflow. With variables unset the deployed adapter stays inert.

Local configuration:

```bash
cp .env.example .env.local
# fill NEXT_PUBLIC_CRANE_POSTHOG_KEY (and optionally Baidu id)
npm run verify:analytics
npm run build
```

`npm run verify:analytics` validates formats and sends no network request. It distinguishes **configured (format valid)** from **LIVE_VERIFIED** — live verification still requires a deployed build and inspecting real events in the provider dashboard.

## 5. Verification

Automated (no real network, intercepts `https://eu.i.posthog.com/**`):

```bash
NEXT_PUBLIC_BASE_PATH='' NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3200 \
NEXT_PUBLIC_CRANE_POSTHOG_KEY=phc_localwebtestkey \
  npm run build
NEXT_PUBLIC_CRANE_POSTHOG_KEY=phc_localwebtestkey npm run test:e2e -- tests/e2e/product-pages.spec.ts
```

The suite asserts:

1. Before consent: zero requests, banner visible, no anonymous id.
2. After allow: `page_view`, `hero_download_click`, `download_page_view`, `docs_view`, `github_click`, `language_switch`, `feedback_start`, `feedback_submit` are delivered with allowlisted properties only.
3. With decline: zero requests and no anonymous id.
4. After withdrawal: no further events, anonymous id cleared.
5. Analytics delivery abort does not block navigation.
6. Form description/contact/diagnostics/title never appear in analytics payloads.

### Live verification checklist (pending real ids)

1. Configure repository variables and deploy Pages.
2. Visit production `/` and confirm the consent banner appears and the network tab has no PostHog/Baidu traffic before allowing.
3. Click allow → `page_view`; click hero CTA → `hero_download_click`; visit `/download` → `download_page_view`; visit `/docs` → `docs_view`; switch language → `language_switch`; submit a test issue from `/feedback` → `feedback_start` + `feedback_submit`.
4. Inspect events in PostHog (and Baidu if configured) and record event IDs/timestamps/screenshots.
5. Withdraw consent on `/privacy` and confirm no further traffic.