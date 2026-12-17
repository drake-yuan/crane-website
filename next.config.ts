import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The site is a single marketing page per locale; every route is
  // statically rendered at build time except the locale rewrite in middleware.
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    // Next injects small inline bootstrap scripts, so `unsafe-inline` is kept for
    // scripts; everything else is locked to the site's own origin. No external
    // scripts, fonts or analytics are used, so this CSP costs nothing to maintain.
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      "object-src 'none'",
      "img-src 'self' data:",
      "font-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "script-src 'self' 'unsafe-inline'",
      "connect-src 'self'",
      "manifest-src 'self'",
    ].join('; ');

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // HSTS is intentionally not set here: enable it only after HTTPS is
          // confirmed on the deployment domain (see docs/deployment).
        ],
      },
    ];
  },
};

export default nextConfig;
