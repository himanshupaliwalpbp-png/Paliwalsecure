import type { NextConfig } from "next";

// Frame-blocking headers are only applied in production builds.
// In dev/preview the app must remain embeddable (iframe preview panels),
// so X-Frame-Options / frame-ancestors are stripped outside production.
const isProd = process.env.NODE_ENV === "production";

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // X-XSS-Protection is deprecated and can introduce bypasses — disable it (browser will rely on CSP).
  { key: 'X-XSS-Protection', value: '0' },
  { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=(), browsing-topics=()' },
  { key: 'Content-Security-Policy', value:
    "default-src 'self'; " +
    // SECURITY: 'unsafe-eval' removed — modern Next.js does not need it.
    // 'unsafe-inline' remains for styled-components / GTM inline scripts;
    // migrate to nonce-based CSP in a follow-up.
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://apis.google.com; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com https://fonts.googleapis.com; " +
    "media-src 'self' blob: https://d8j0ntlcm91z4.cloudfront.net; " +
    "img-src 'self' data: blob: https://paliwalsecure.in https://paliwalsecure.com https://www.google-analytics.com https://www.googletagmanager.com; " +
    "connect-src 'self' https://paliwalsecure.in https://paliwalsecure.com https://wa.me https://api.anthropic.com https://open.bigmodel.cn https://www.google-analytics.com https://www.googletagmanager.com https://*.firebase.com https://*.zai.com blob:; " +
    `frame-src 'none'; ` +
    "object-src 'none'; " +
    "base-uri 'self'; " +
    "form-action 'self'; " +
    (isProd ? "frame-ancestors 'none'; " : "frame-ancestors *; ") +
    "upgrade-insecure-requests; " +
    "report-uri /api/csp-report; " +
    "report-to csp-endpoint",
  },
  // Reporting endpoint for CSP violations (used by report-to directive above)
  { key: 'Reporting-Endpoints', value: 'csp-endpoint="/api/csp-report"' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
  ...(isProd
    ? [{ key: 'X-Frame-Options', value: 'DENY' }]
    : []),
];

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  turbopack: {},
  allowedDevOrigins: ['127.0.0.1'],
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      // ── Cache-Control policy (v7 freshness fix) ─────────────────────────
      // Reusable public media (no content hash) — moderate browser cache.
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=14400, s-maxage=86400' },
        ],
      },
      // HTML documents & everything else (excluding hashed build assets, APIs
      // that manage their own caching, and the media folder above):
      // browsers must ALWAYS revalidate, so a new deployment is visible on
      // the very next visit instead of being masked by a stale copy for an
      // hour (the default `max-age=3600, stale-while-revalidate` caused
      // users to see an old design after a redesign shipped). The edge
      // (s-maxage) keeps serving fast, and ETag revalidation makes fresh
      // checks cheap (304s).
      {
        source: '/((?!_next|api|images|openapi\\.json|feed\\.xml|auth\\.md|llms\\.txt|sitemap).*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate, s-maxage=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
