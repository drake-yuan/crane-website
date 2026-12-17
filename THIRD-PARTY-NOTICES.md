# Third-Party Notices

This project uses the following third-party software and assets. The list covers direct
dependencies declared in `package.json`; transitive dependencies are summarised below with their
license families. Full license texts are distributed with each package in `node_modules/`.

All third-party components remain under their own licenses; nothing in this repository (which is
All Rights Reserved, see [README.md](README.md#license--copyright)) overrides them.

## Runtime dependencies

| Package                        | Version | License | Copyright / notes                     |
| ------------------------------ | ------- | ------- | ------------------------------------- |
| [next](https://nextjs.org)     | 15.5.31 | MIT     | © Vercel, Inc.                        |
| [react](https://react.dev)     | 19.1.0  | MIT     | © Meta Platforms, Inc. and affiliates |
| [react-dom](https://react.dev) | 19.1.0  | MIT     | © Meta Platforms, Inc. and affiliates |

## Development dependencies

| Package            | Version  | License    | Notes                                                                                 |
| ------------------ | -------- | ---------- | ------------------------------------------------------------------------------------- |
| @eslint/eslintrc   | ^3.2.0   | MIT        | ESLint flat-config compatibility layer                                                |
| @playwright/test   | ^1.57.0  | Apache-2.0 | © Microsoft Corporation; includes `axe-core` (MPL-2.0) as a transitive dev dependency |
| @types/node        | ^22.10.0 | MIT        | DefinitelyTyped                                                                       |
| @types/react       | ^19.0.0  | MIT        | DefinitelyTyped                                                                       |
| @types/react-dom   | ^19.0.0  | MIT        | DefinitelyTyped                                                                       |
| eslint             | ^9.17.0  | MIT        | OpenJS Foundation                                                                     |
| eslint-config-next | 15.5.31  | MIT        | © Vercel, Inc.                                                                        |
| prettier           | ^3.4.0   | MIT        | © Prettier contributors                                                               |
| typescript         | ^5.7.0   | Apache-2.0 | © Microsoft Corporation                                                               |

## Transitive dependencies (summary)

Counts are taken from the lockfile at the time of release:

| License                  | Packages                                                        |
| ------------------------ | --------------------------------------------------------------- |
| MIT                      | 284                                                             |
| Apache-2.0               | 35                                                              |
| ISC                      | 13                                                              |
| BSD-2-Clause             | 7                                                               |
| BSD-3-Clause             | 2                                                               |
| 0BSD                     | 1                                                               |
| BlueOak-1.0.0            | 2                                                               |
| MPL-2.0                  | 1 (`axe-core`, dev only)                                        |
| Python-2.0               | 1 (`argparse`, dev only)                                        |
| CC0-1.0                  | 1 (`language-subtag-registry`, dev only)                        |
| CC-BY-4.0                | 1 (`caniuse-lite` — browser support data, attribution required) |
| LGPL-3.0-or-later family | 14 optional `@img/sharp-*` binaries                             |

Notes:

- **`caniuse-lite`** ships browser-support data under CC-BY-4.0; attribution is provided here and
  the package retains its own data-source credits.
- **`sharp` / `@img/sharp-libvips-*`** are _optional_ native binaries pulled in by Next.js for its
  image optimiser. This site does not use `next/image`; all product imagery is pre-generated WebP
  with explicit dimensions. The binaries are therefore not required at runtime here.
- No GPL-licensed package is part of the runtime dependency tree.

## Fonts

The site uses a **system font stack only** (`Inter` / `Manrope` when already installed, then
`PingFang SC`, `Noto Sans SC`, `Hiragino Sans GB`, `Microsoft YaHei`, `system-ui`). No web fonts
are downloaded or redistributed, so no font license is triggered by this repository.

## Brand assets and imagery

`public/brand/*`, `public/icons/*`, `public/favicon.ico`, `public/og/*` and
`public/images/product/*` are © 2026 Crane. They are **not** covered by any third-party license and
may not be reused without permission. Product interface imagery is produced from Crane's own
product design and demo data; no third-party UI kit, icon pack or stock imagery is redistributed.

The crane glyph is Crane's own brand mark. No third-party logo is displayed on the site.

## Icons

All interface icons are drawn in-repo as inline SVG (`src/components/common/Icon.tsx`) with a shared
24×24 stroke system. No third-party icon library is bundled.

## Reporting

If you believe a third-party work is used without proper attribution, please open an issue or use the
private channel described in [SECURITY.md](SECURITY.md).
