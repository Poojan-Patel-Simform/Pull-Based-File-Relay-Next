# Use a static CSP, not a nonce-based one

Security headers and the Content Security Policy are set statically in `next.config.ts`. A nonce-based CSP forces every page to render dynamically and defeats static optimisation and CDN caching. Because all feature UI is client-rendered (ADR 0003), the nonce buys little. `connect-src` allows the **Relay** origin and its `ws:`/`wss:` form (ADR 0002).

## Considered Options

- **Nonce-based CSP via `proxy.ts`**: stricter for inline scripts, but every route becomes dynamic and `proxy.ts` is not meant to be a security boundary.

## Consequences

- Adding a nonce-based CSP later means revisiting this ADR.
- Changing the **Relay** origin means updating `connect-src`.
