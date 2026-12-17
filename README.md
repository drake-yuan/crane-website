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
page are clearly labelled: four screens are high-fidelity design previews (sample data), and two
are real host captures of a demo task executed with a mock executor.

## Features

- **Bilingual by URL** — Simplified Chinese at `/`, English at `/en/`; language is part of the URL,
  so refresh, bookmarks and sharing keep the chosen language.
- **Static-first rendering** — every page is prerendered at build time; only the header is a
  client component.
- **Design tokens** — colors, type, spacing, radius, motion and layout live in CSS variables; no
  UI framework and no web font requests.
- **Accessible by default** — semantic landmarks, a single `H1`, skip link, visible focus states,
  keyboard-operable FAQ and mobile navigation, WCAG AA contrast, `prefers-reduced-motion` support.
- **Responsive** — verified at 320 / 375 / 390 / 768 / 1024 / 1280 / 1440 / 1920 px with zero
  horizontal overflow.
- **SEO and machine-readable** — per-language metadata, canonical URLs, `hreflang`, Open Graph,
  Twitter cards, `sitemap.xml`, `robots.txt` (AI crawlers explicitly allowed) and `llms.txt`.
- **No third-party scripts** — no analytics, no cookies, no external SDKs.

## Tech Stack

| Layer                | Choice                                                         |
| -------------------- | -------------------------------------------------------------- |
| Framework            | Next.js 15.5 (App Router)                                      |
| UI                   | React 19                                                       |
| Language             | TypeScript (strict, `noUncheckedIndexedAccess`)                |
| Styling              | CSS Modules + CSS custom properties                            |
| Linting / formatting | ESLint 9 (`next/core-web-vitals`, `next/typescript`), Prettier |
| Tests                | Playwright (desktop + mobile projects)                         |

Production dependencies are only `next`, `react` and `react-dom`.

## Getting Started

Requirements: Node.js 22+ and npm 10+.

```bash
npm install
npm run dev      # http://localhost:3000/crane-website/
```

Build variables default to the production GitHub Pages deployment (`/crane-website/` sub-path). To work
on a root-domain setup instead, copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_BASE_PATH=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Development

```bash
npm run dev          # development server
npm run typecheck    # tsc --noEmit
npm run lint         # eslint .
npm run format:check # prettier --check .
```

### Content and i18n

All visible copy lives in `src/content/zh.ts` and `src/content/en.ts`, typed by
`src/content/types.ts`. Headlines are arrays of semantic lines — never HTML strings with `<br>`.
Routes are produced by `src/app/[locale]` plus a small middleware rewrite: `/` serves the Chinese
page, `/en` serves English, and `/zh` permanently redirects to `/`.

### Project structure

```text
src/
├── app/(zh)/            # Chinese root layout (html lang=zh-CN) + homepage at /
├── app/(en)/en/         # English root layout (html lang=en) + homepage at /en/
├── app/                 # sitemap.ts · robots.ts · llms.txt · 404
├── components/          # layout, navigation, common UI
├── sections/            # Hero · ProductShowcase · CoreAdvantages · HowItWorks
│                        # TrustAndControl · FAQ · ClosingCta · ProofStrip
├── content/             # zh.ts · en.ts · types.ts
├── config/site.ts       # site config; unconfirmed links stay null
├── i18n/config.ts       # locales, URL prefixes, hreflang mapping
└── styles/              # tokens.css · global.css
```

## Build

```bash
npm run build    # static export → out/
npm run preview  # serve out/ locally (http://localhost:3200)
```

The build emits a fully static bundle: `/` (Chinese), `/en/` (English), `404.html`,
`sitemap.xml`, `robots.txt` and `llms.txt`.

## Testing

```bash
npm run build
npm run test:e2e
```

The Playwright suite runs against the exported bundle served by `npm run preview` on port 3200
(configurable via `E2E_PORT` / `PLAYWRIGHT_BASE_URL`) and covers metadata, locale switching, keyboard interaction, image loading
and horizontal overflow at eight breakpoints. If Chromium is already installed elsewhere, point to
it with `CHROMIUM_PATH=/path/to/chrome`.

## Deployment

The build output is a fully static bundle (`out/`) published to **GitHub Pages** at
<https://drake-yuan.github.io/crane-website/>. `.github/workflows/pages.yml` builds and deploys on every
push to `main`; `ci.yml` runs the type check, lint, format check, build and end-to-end tests.

Because this is a GitHub Pages _project_ site, the bundle is served from `/crane-website/`. Two build
variables describe that, and both are baked into the HTML at build time:

| Variable                | Default                                      | Meaning                                                                                 |
| ----------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_BASE_PATH` | `/crane-website`                             | Sub-path Next.js prefixes onto `_next/*` and public assets. Empty for a root domain.    |
| `NEXT_PUBLIC_SITE_URL`  | `https://drake-yuan.github.io/crane-website` | Absolute origin used for canonical, hreflang, Open Graph, sitemap, robots and llms.txt. |

**Repository setup (one time):** Settings → Pages → _Build and deployment_ → Source = **GitHub Actions**.

**Local checks of the sub-path build**

```bash
npm run build                                   # builds the /crane-website/ variant
PORT=3210 BASE_PATH=/crane-website npm run preview   # serves it exactly like Pages does
```

**Moving to a custom domain:** set `NEXT_PUBLIC_SITE_URL=https://your.domain` and
`NEXT_PUBLIC_BASE_PATH=` (empty), rebuild and redeploy. Nothing else in the code changes.

Known limitation of the static host: GitHub Pages cannot set custom response headers, so the
Content-Security-Policy and related headers used on a Node/Workers deployment are not sent here. The
site ships no third-party scripts and no remote fonts, and all content is prerendered, which keeps the
practical exposure small.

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
- Product site, documentation, downloads and community links are not published yet. They will be
  added here and on the website once confirmed.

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
npm run build        # 生产构建
npm run start        # 运行生产构建
npm run typecheck    # 类型检查
npm run lint         # 代码检查
npm run test:e2e     # Playwright 端到端回归
```

### 说明

- 文案集中在 `src/content/zh.ts` 与 `src/content/en.ts`，标题使用语义行数组，不使用 `<br>` 字符串。
- 本站不接入任何第三方脚本与统计；安全响应头配置在 `next.config.ts`。
- 本项目仅公开官网实现，不包含 Crane 桌面端产品源码、内部设计资产与研发文档。
- 本仓库公开供查阅与参考，不授予使用、复制、修改、再分发或衍生创作的许可；版权策略为 All Rights Reserved。
