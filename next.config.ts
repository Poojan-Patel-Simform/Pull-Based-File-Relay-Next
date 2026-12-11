import bundleAnalyzer from '@next/bundle-analyzer';
import type { NextConfig } from 'next';

const withBundleAnalyzer = bundleAnalyzer({ enabled: process.env.ANALYZE === 'true' });
const isDevelopment = process.env.NODE_ENV === 'development';

/** The Relay origin is called directly from the browser (docs/adr/0002), so CSP must allow it. */
function getRelayOrigins(): { http: string; ws: string } {
  const relayUrl = new URL(process.env.NEXT_PUBLIC_RELAY_URL ?? '');
  const wsProtocol = relayUrl.protocol === 'https:' ? 'wss:' : 'ws:';
  return { http: relayUrl.origin, ws: `${wsProtocol}//${relayUrl.host}` };
}

/** Static CSP, no nonce (docs/adr/0001). */
function buildContentSecurityPolicy(): string {
  const relay = getRelayOrigins();
  const directives: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", "'unsafe-inline'", ...(isDevelopment ? ["'unsafe-eval'"] : [])],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'blob:', relay.http],
    'media-src': ["'self'", 'blob:', relay.http],
    'font-src': ["'self'"],
    'connect-src': ["'self'", relay.http, relay.ws],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
  };
  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(' ')}`)
    .join('; ');
}

function buildSecurityHeaders(): { key: string; value: string }[] {
  return [
    { key: 'Content-Security-Policy', value: buildContentSecurityPolicy() },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  ];
}

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  poweredByHeader: false,
  headers: async () => [{ source: '/:path*', headers: buildSecurityHeaders() }],
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default withBundleAnalyzer(nextConfig);
