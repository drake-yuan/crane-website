# Contributing

Thanks for your interest in the Crane website. This repository is the public website implementation.
The Crane desktop product, internal design assets and research documents are not part of it.

## Before you start

- For **content or brand changes** (headlines, positioning, product claims), open an issue first.
  The copy is reviewed against the product's real, verified capabilities; we do not add unverified
  claims, invented links, download counts or customer stories.
- For **bugs** in layout, accessibility, i18n or metadata, a pull request is welcome directly.
- For **security issues**, do not open a public issue — follow [SECURITY.md](SECURITY.md).

## Development environment

Requirements: Node.js 22+, npm 10+.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Code quality

Every pull request must pass:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run test:e2e   # runs a production server on port 3200
```

If Chromium is installed outside Playwright's cache, set `CHROMIUM_PATH`.

## Conventions

- **TypeScript strict**; no `any` unless unavoidable and explained.
- **Styling** uses CSS Modules and the tokens in `src/styles/tokens.css`. Do not hard-code colors,
  spacing or radii — add or use a token.
- **Copy** lives in `src/content/zh.ts` and `src/content/en.ts`, typed by `src/content/types.ts`.
  Both locales must stay in sync; the test suite asserts structural parity.
- **Headlines** are arrays of semantic lines. Never put `<br>` or HTML into content strings.
- **Links** must point at real destinations. If a destination is not confirmed, keep it `null` so the
  UI shows a “coming soon” label instead of a dead link.
- **Images** must have meaningful `alt` text (or `alt=""` when purely decorative), explicit
  dimensions, and a modern format (WebP/AVIF) sized for their display width.
- **Accessibility** is part of the definition of done: keyboard operation, visible focus, contrast,
  and `prefers-reduced-motion` support.

## Commit messages

Conventional Commits, short and scoped:

```text
fix(header): keep language label visible on small phones
feat(faq): add keyboard focus ring to summaries
docs(readme): clarify deployment requirements
chore(deps): pin postcss override
```

## Pull requests

- Keep changes focused; avoid mixing refactors with content edits.
- Describe what changed, why, and which breakpoints/browsers you checked.
- Include before/after screenshots for visual changes.
- Do not include internal documents, design source files, prototypes or product source code.

## Reporting issues

Use the issue templates when available. Include the URL or route, viewport width, browser and a
screenshot if it helps. Please do not paste personal data or non-public information.

## License

By contributing, you agree that your contribution becomes part of this repository and that the
project owner may use, modify and distribute it without restriction, under the terms described in
[README.md](README.md#license--copyright). No license is granted to third parties to reuse the
code, brand assets or copy.
