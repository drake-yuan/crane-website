/**
 * Deployment defaults for the static export.
 *
 * The site is published as a GitHub Pages *project* site, so it lives under the
 * `/crane-website/` sub-path. Both values are baked in at build time, which means
 * a static host cannot change them later — rebuild when they change.
 *
 * Move the site to a custom domain by setting (in the build environment):
 *   NEXT_PUBLIC_SITE_URL=https://crane.example.com
 *   NEXT_PUBLIC_BASE_PATH=
 * `NEXT_PUBLIC_BASE_PATH` must be an empty string for a root-domain deployment.
 */
export const deployBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/crane-website';

export const deployOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://drake-yuan.github.io/crane-website';
