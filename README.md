<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/crane-app-icon.png" />
    <img src="public/brand/crane-app-icon.png" alt="Crane" width="96" height="92" />
  </picture>
</p>

<h1 align="center">Crane Website</h1>

<p align="center">
  Official website for <strong>Crane</strong> — a task execution and agent coordination system.<br />
  Bilingual (Simplified Chinese / English), static-first, accessible.
</p>

<p align="center">
  <em>Put your agents to work as one.</em>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15.5-000000?logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white" />
  <img alt="License: all rights reserved" src="https://img.shields.io/badge/license-all_rights_reserved-lightgrey" />
</p>

---

## What is Crane?

Crane is a **local-first task execution and agent coordination system** for AI-native software
development. It does not replace the coding agents you already use; it organizes them around one
task — goal and constraints, project context, execution, handoffs, recovery, and delivery that can
be inspected.

Crane follows an **Execution-First** approach: make real task execution reliable, traceable,
recoverable and verifiable before widening autonomous decision-making.

> Crane is not a single coding agent, not an agent chat client, not a “multi-agent dashboard”, and
> not a fully autonomous software engineer.

## Screenshots

| Chinese homepage (`/`)                                 | English homepage (`/en`)                               |
| ------------------------------------------------------ | ------------------------------------------------------ |
| ![Chinese homepage](public/repository/homepage-zh.png) | ![English homepage](public/repository/homepage-en.png) |

<p align="center">
  <img src="public/repository/mobile-homepage.png" alt="Mobile homepage" width="320" />
</p>

Screenshots are captured from the built site in this repository. Product screens shown inside the
page are real Electron captures of the Crane desktop app, with separate Chinese and English image
sets so `/en` never shows Chinese UI.

## Features

- **Bilingual by URL** — Simplified Chinese at `/`, English at `/en/`; language is part of the URL,
  so refresh, bookmarks and sharing keep the chosen language.
- **Static-first rendering** — every page is prerendered at build time; client components are
  limited to the header, hero tabs, consent bar, feedback form and Download platform selector.
- **Design tokens** — colors, type, spacing, radius, motion and layout live in CSS variables; no
  UI framework and self-hosted Geist fonts.
- **Accessible by default** — semantic landmarks, a single `H1`, skip link, visible focus states,
  keyboard-operable FAQ and mobile navigation, WCAG AA contrast, `prefers-reduced-motion` support.
- **Responsive** — verified at 320 / 375 / 390 / 768 / 1024 / 1280 / 1440 / 1920 px with zero
  horizontal overflow.
- **SEO and machine-readable** — per-language metadata, canonical URLs, `hreflang`, Open Graph,
  Twitter cards, `sitemap.xml`, `robots.txt` (AI crawlers explicitly allowed) and `llms.txt`.
- **Consent-gated analytics** — off by default; no third-party script loads and no event is sent
  until the visitor allows anonymous analytics, and only when the build configures PostHog EU
  (Baidu Analytics is hard-off; see [docs/ANALYTICS.md](docs/ANALYTICS.md)).

## Tech Stack

| Layer                | Choice                                                         |
| -------------------- | -------------------------------------------------------------- |
| Framework            | Next.js 15.5 (App Router)                                      |
| UI                   | React 19                                                       |
| Language             | TypeScript (strict, `noUncheckedIndexedAccess`)                |
| Styling              | CSS Modules + CSS custom properties                            |
| Linting / formatting | ESLint 9 (`next/core-web-vitals`, `next/typescript`), Prettier |
| Tests                | Node built-in unit tests + Playwright (desktop + mobile)       |

Production dependencies are only `next`, `react` and `react-dom`.

## Getting Started

Requirements: Node.js 22+ and npm 10+.

```bash
npm install
npm run dev      # http://localhost:3000/
```

Deployment-dependent values (base path and canonical origin) come from a deploy target —
`netlify`, `github-pages` or `local` — defined in `src/config/deploy-targets.json`. Netlify is the
official deployment; `github-pages` is kept as a legacy target. `npm run dev` and `npm run build`
use `local` (root-served, `http://localhost:3000`), so local development is never affected by a
deployment sub-path. To override the canonical origin for a custom domain, copy `.env.example` to
`.env.local` and set `NEXT_PUBLIC_SITE_URL`; to preview the Netlify/root layout run
`npm run build:netlify && npm run preview`.

## Development

```bash
npm run dev          # development server
npm run typecheck    # tsc --noEmit
npm run lint         # eslint .
npm run format:check # prettier --check .
```

### Content and i18n

All visible copy lives in `src/content/zh.ts`, `src/content/en.ts`, `src/content/beta-pages.zh.ts`
and `src/content/beta-pages.en.ts`, typed by `src/content/types.ts` and
`src/content/beta-pages.types.ts`. Headlines are arrays of semantic lines — never HTML strings
with `<br>`. Routes are produced by `src/app/(zh)` and `src/app/(en)/en`: `/` serves the Chinese
page, `/en` serves English, and `/zh` permanently redirects to `/`.

### Project structure

```text
src/
├── app/(zh)/            # Chinese root layout (html lang=zh-CN) + homepage at /
├── app/(en)/en/         # English root layout (html lang=en) + homepage at /en/
├── app/                 # sitemap.ts · robots.ts · llms.txt · 404
├── components/          # layout, navigation, common UI
├── sections/            # Hero · AgentEnv · Problem · Workflow · Review · Agents · FAQ · Closing
├── components/pages/    # DownloadPage + Download.module.css (OS detection & status gating)
├── content/             # zh.ts · en.ts · beta-pages.{zh,en}.ts · types.ts · release-manifest.json
├── config/site.ts       # site config; unconfirmed links stay null
├── i18n/config.ts       # locales, URL prefixes, hreflang mapping
└── styles/              # tokens.css · global.css
```

## Build

```bash
npm run build               # local target (root-served) → out/
npm run build:github-pages  # GitHub Pages target: /crane-website/ sub-path → out/
npm run build:netlify       # Netlify target: domain root → out/
npm run preview             # serve out/ locally (http://localhost:3200)
```

Every build wipes `out/` and `.next/` first, so artifacts of one target can never leak into the next
build (stop a running `npm run dev` first — Next.js shares `.next/` between dev and build). The build
emits a fully static bundle: `/` (Chinese), `/en/` (English), `404.html`, `sitemap.xml`,
`robots.txt` and `llms.txt`.

## Testing

```bash
npm run build
npm run test:e2e
```

The Playwright suite runs against the exported bundle served by `npm run preview` on port 3200
(configurable via `E2E_PORT` / `PLAYWRIGHT_BASE_URL`) and covers metadata, locale switching, keyboard interaction, image loading
and horizontal overflow at eight breakpoints. If Chromium is already installed elsewhere, point to
it with `CHROMIUM_PATH=/path/to/chrome`.

## Analytics

PostHog Cloud EU is the **single enabled** website analytics provider (one website, one deployment,
one analytics provider, one consent). Website analytics is optional, consent-gated and disabled by
default: nothing is sent until a visitor allows anonymous analytics **and** the build sets
`NEXT_PUBLIC_CRANE_POSTHOG_ENABLED=true` with a valid project key. Full model, events, consent and live
verification steps: [docs/ANALYTICS.md](docs/ANALYTICS.md).

| Build variable                      | Default                    | Meaning                                         |
| ----------------------------------- | -------------------------- | ----------------------------------------------- |
| `NEXT_PUBLIC_CRANE_POSTHOG_ENABLED` | off                        | `true` enables PostHog EU events for this build |
| `NEXT_PUBLIC_CRANE_POSTHOG_KEY`     | empty                      | PostHog project API key (`phc_...`, public)     |
| `NEXT_PUBLIC_CRANE_POSTHOG_HOST`    | `https://eu.i.posthog.com` | PostHog EU ingestion host                       |

Session Replay, heatmaps and advertising tracking are not enabled, and no PostHog SDK is bundled
(events go through a direct `fetch(/capture/)`).

The Baidu Analytics adapter is **retained in the code base but not enabled** in this release: its
`NEXT_PUBLIC_CRANE_BAIDU_*` variables stay empty, the runtime ignores them (hard-off switch), and
`npm run verify:analytics` fails if `NEXT_PUBLIC_CRANE_BAIDU_ENABLED=true` is set. No `hm.js`
script, no `_hmt` queue and no request to `hm.baidu.com` ever happens.

## Download page and release manifest

`src/content/release-manifest.json` (schema v2) is the single source of truth for `/download`. The site
only hosts HTML/JS — installers are hosted as **GitHub Release assets**, never copied into `public/`.

- Top level: `releaseRepository` (`"owner/repo"` of the real distribution Release repo, `null` until
  confirmed). AVAILABLE artifacts require it to be pinned, and both URLs must belong to it.
- Per artifact: `platform`, `architecture`, `version`, `status` (`AVAILABLE` |
  `BUILD_COMPLETE_PENDING_RELEASE` | `COMING_SOON` | `UNSUPPORTED` | `BLOCKED`), `packageType`
  (`exe` | `dmg` | `appimage` | `deb`; required for Linux so AppImage and DEB can coexist),
  `fileName`, `fileSize`, `sha256`, `signatureStatus`, `notarizationStatus`, `installVerification`,
  `downloadUrl`, `releaseUrl`, `workflowUrl` (the last three plus `gitCommit`, `generatedAt` and
  `channel` are internal build metadata).
- A download button (and the `download_click` event) is rendered only when `status === "AVAILABLE"`
  **and** `downloadUrl` is a GitHub Release asset URL for the pinned `releaseRepository` and tag
  ending in `fileName`, with a positive `fileSize`, a 64-hex `sha256`, a matching `releaseUrl`,
  known `signatureStatus`/`notarizationStatus` (macOS must declare `notarized`, or declare
  `unsigned` + `not_notarized` — the Download page then shows the Gatekeeper notice). Configuring
  a URL alone never makes an artifact downloadable; a file name never implies a status.
- `next.config.ts` compiles a public projection of the manifest: non-`AVAILABLE` artifacts and all
  internal build metadata are stripped before the client bundle is emitted, so unpublished hashes,
  exact byte counts and build commits never leak into `out/_next/static/*.js`.
- `v0.1.0` is published as a GitHub Release in `drake-yuan/crane-website`: Windows x64 EXE,
  macOS Apple Silicon (ARM64) DMG, Linux x64 AppImage and DEB are `AVAILABLE` with real asset URLs,
  file sizes and SHA-256 values. All builds are unsigned; the macOS DMG is `not_notarized` and the
  page discloses the Gatekeeper notice. Any future unpublished artifact stays gated (no link, no
  SHA-256 disclosure) until its manifest entry is verified.
- `npm run verify:manifest` validates these rules in CI (`ci.yml` and `pages.yml`) and in the
  Netlify build command (`netlify.toml`). `npm run verify:deploy` separately scans the JS bundle
  for leaked unpublished metadata. `CRANE_TEST_MANIFEST`
  is restricted to `tests/fixtures/*.json` and the `local` build target; production builds reject it.
  Isolated fixtures cover `AVAILABLE` and `BLOCKED` without modifying the production manifest.

## Deployment

**Netlify is the single official website deployment**: <https://crane-ai-agent.netlify.app/> at the
domain root. `netlify.toml` runs `npm run verify:manifest && npm run build:netlify` and publishes
`out/`; settings in that file
take precedence over the Netlify UI, so a stale UI build command or variable cannot reintroduce the
`/crane-website/` prefix. Production analytics variables (`NEXT_PUBLIC_CRANE_POSTHOG_*`) are inlined
at **build** time — change them in Netlify and redeploy. Owner checklist:
`docs/release/netlify-deployment.md`.

A **deploy target** still decides the base path and the canonical origin;
`src/config/deploy-targets.json` is the single source of truth, and no component decides the platform
on its own:

| Target         | Build command                   | Base path         | Canonical origin                             |
| -------------- | ------------------------------- | ----------------- | -------------------------------------------- |
| `netlify`      | `npm run build:netlify`         | `/`               | `https://crane-ai-agent.netlify.app`         |
| `github-pages` | `npm run build:github-pages`    | `/crane-website/` | `https://drake-yuan.github.io/crane-website` |
| `local`        | `npm run build` / `npm run dev` | `/`               | `http://localhost:3000`                      |

- **Netlify** — official site. Root-served; `NEXT_PUBLIC_DEPLOY_TARGET=netlify` is set in
  `netlify.toml`.
- **GitHub Pages** — **legacy, not the official website**: no longer promoted as the public entry or
  download link. Its target, workflow and build script are kept for compatibility and are not
  deleted here (a cleanup is an Owner decision). `.github/workflows/pages.yml` would still build
  `npm run build:github-pages` (project site under `/crane-website/`) on push to `main`.
- The target is passed as `NEXT_PUBLIC_DEPLOY_TARGET` (`NEXT_PUBLIC_`-prefixed because client
  components read the resolved values and Next.js only inlines `NEXT_PUBLIC_*` variables into the
  browser bundle). An unknown target fails the build instead of falling back silently.
- `NEXT_PUBLIC_SITE_URL` is an optional origin override (custom domain); an empty value means "use
  the target's origin".
- `ci.yml` runs type check, lint, format check, `verify:analytics`, `verify:manifest`, the root build
  and the Playwright e2e suite, then `npm run verify:deploy`, which builds both production targets
  from a clean state and checks each artifact (base path, origin, asset existence) and serves it in
  Chromium at its real host layout.

**Local checks of the two production layouts**

```bash
npm run build:github-pages                                  # /crane-website/ variant
PORT=3210 BASE_PATH=/crane-website npm run preview          # serve it exactly like Pages does
VERIFY_BASE_PATH=/crane-website npm run verify:production   # browser check at that layout

npm run build:netlify                                       # root variant
PORT=3210 npm run preview                                   # serve it at the domain root
VERIFY_BASE_PATH= npm run verify:production                 # browser check at the root

npm run verify:deploy   # build + verify both targets end to end
```

In Git Bash on Windows, prefix the commands that pass a `/crane-website` environment value with
`MSYS_NO_PATHCONV=1` (MSYS otherwise rewrites `/crane-website` into a Windows path).

**Custom domain:** set `NEXT_PUBLIC_SITE_URL=https://your.domain` and build the root-served target
(`npm run build:netlify`), or add your own entry to `src/config/deploy-targets.json`. Nothing else
in the code changes.

Known limitation: this static export configures no custom response headers (such as
Content-Security-Policy or HSTS) on either GitHub Pages or Netlify. The site ships self-hosted fonts
and no third-party scripts unless a visitor allows anonymous analytics (see `docs/ANALYTICS.md`),
and all content is prerendered, which keeps the practical exposure small.

## Security

- All pages are static HTML generated from typed content; there is no server input, database or
  upload path, and no user-generated HTML (`dangerouslySetInnerHTML` is used only for a JSON-LD
  payload built from local constants).
- No secrets are required or stored in this repository. `.env*` files are ignored except
  `.env.example`, which contains placeholders only.
- Please report vulnerabilities privately — see [SECURITY.md](SECURITY.md). Do not open a public
  issue with exploit details.

## License & Copyright

Copyright © 2026 Crane. All rights reserved.

This repository is publicly accessible for viewing and reference.
No license is granted to use, reproduce, modify, distribute, or
create derivative works from the source code or associated assets,
except as permitted by applicable law or with prior written
permission from the copyright holder.

Crane, its logo, product identity, and associated brand assets
are protected intellectual property.

Third-party licenses for dependencies are listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## Links

- Repository: <https://github.com/drake-yuan/crane-website>
- Product site: <https://crane-ai-agent.netlify.app/>; documentation, feedback and download status
  are linked from the site (`/docs`, `/feedback`, `/download`).

---

## 中文说明

Crane 是面向 AI Native 软件研发的**任务执行与 Agent 协作系统**：不替代你已经在用的 Coding Agent，
而是在它们之上围绕同一个任务组织目标、项目上下文、执行、交接、恢复与可检查的交付。

本仓库是 **Crane 官网**的公开镜像工程：默认中文（`/`）、英文（`/en`），静态优先、双语、可访问。
产品能力包含已验证、部分实现与开发中的部分，页面对此有明确标注。

### 本地运行

```bash
npm install
npm run dev
```

### 常用命令

```bash
npm run build               # 生产构建（local 目标，根路径）
npm run build:github-pages  # GitHub Pages 构建（/crane-website/ 子路径）
npm run build:netlify       # Netlify 构建（域名根路径）
npm run start        # 运行生产构建
npm run typecheck    # 类型检查
npm run lint         # 代码检查
npm run test:e2e     # Playwright 端到端回归
```

### 说明

- 文案集中在 `src/content/zh.ts`、`src/content/en.ts` 与 `src/content/beta-pages.{zh,en}.ts`，下载版本与链接数据源为 `src/content/release-manifest.json`；标题使用语义行数组，不使用 `<br>` 字符串。
- 官网正式部署为 Netlify（`https://crane-ai-agent.netlify.app/`）；GitHub Pages 仅作为遗留部署目标保留，不再是正式官网入口。
- 网站统计只启用 PostHog Cloud EU 一个平台，默认关闭：仅在访客明确允许且构建环境配置并启用了 PostHog 时才发送白名单事件；百度统计适配器保留在代码中但当前版本不启用（不加载 `hm.js`、不创建 `_hmt`、不发送数据，详见 `docs/ANALYTICS.md`）。
- 本项目仅公开官网实现，不包含 Crane 桌面端产品源码、内部设计资产与研发文档。
- 本仓库公开供查阅与参考，不授予使用、复制、修改、再分发或衍生创作的许可；版权策略为 All Rights Reserved。
