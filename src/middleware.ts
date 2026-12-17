import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, localeMeta } from '@/i18n/config';

const FILE_EXTENSION = /\.[a-zA-Z0-9]+$/;
const RESERVED_PREFIXES = ['/_next', '/api', '/icons', '/brand', '/images', '/og'];

/**
 * Locale routing.
 *
 * - `/` serves the Chinese page (rewritten to the statically generated /zh route)
 * - `/en` serves the English page
 * - `/zh...` is a redirect to the canonical root, so a locale never appears twice
 * - files, assets and reserved prefixes bypass the rewrite entirely
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (
    FILE_EXTENSION.test(pathname) ||
    RESERVED_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return NextResponse.next();
  }

  const englishPrefix = localeMeta.en.path;
  if (pathname === englishPrefix || pathname.startsWith(`${englishPrefix}/`)) {
    return NextResponse.next();
  }

  if (pathname === '/zh' || pathname.startsWith('/zh/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/zh/, '') || '/';
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next/|api/).*)'],
};
