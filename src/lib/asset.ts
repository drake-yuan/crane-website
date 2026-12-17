import { siteConfig } from '@/config/site';

/**
 * Content files store root-relative asset paths (`/images/product/...`).
 * A GitHub Pages project site is served from a sub-path, so every `<img src>`
 * and `srcSet` has to be prefixed at render time.
 */
export function assetPath(path: string): string {
  if (!siteConfig.basePath) return path;
  return path.startsWith('/') ? `${siteConfig.basePath}${path}` : `${siteConfig.basePath}/${path}`;
}

/** Rewrite each candidate of a `srcSet` string, e.g. "/a.png 800w, /b.png 1600w". */
export function assetSrcSet(srcSet: string): string {
  if (!siteConfig.basePath) return srcSet;
  return srcSet
    .split(',')
    .map((entry) => {
      const [url, ...descriptor] = entry.trim().split(/\s+/);
      return [url ? assetPath(url) : '', ...descriptor].join(' ').trim();
    })
    .filter(Boolean)
    .join(', ');
}
