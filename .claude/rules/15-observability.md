# Logging & Monitoring Rules

1. The app has no server code, so there is no server logger and no request ID of its own. The Relay generates request IDs and returns them in its error bodies (`requestId`).
2. No `console.log`. Use `console.error` for unexpected errors (the error boundaries do) and `console.warn` for recoverable ones.
3. Never log secrets, tokens, passwords or personal data, even to the browser console.
4. No third-party error monitor or tracing is configured. `src/instrumentation.ts` is the seam to add one; adding one needs an ADR.
5. Set alerts on error rate and latency in the hosting platform (Vercel).
