# Pull-Based File Relay (web app)

The browser app for the Pull-Based File Relay: two people in a **Room** share files live, straight from the **Sender**'s device, and the **Relay** never stores them. Domain terms are defined in [`GLOSSARY.md`](./GLOSSARY.md); the Relay's own repo is the source of truth for them.

## Setup

Requires Node 22.12+ (see `.nvmrc`) and npm.

```bash
nvm use
npm ci
cp .env.example .env.local   # then adjust the values
npm run dev                  # http://localhost:3001
```

Run the Relay alongside it (default `http://localhost:3000`) with `CORS_ORIGINS=http://localhost:3001`, so the browser's credentialed requests are accepted.

## Scripts

| Script                 | What it does                                |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Dev server on port 3001                     |
| `npm run build`        | Production build (fails on bad env, types)  |
| `npm run start`        | Serve the production build on port 3001     |
| `npm run typecheck`    | `tsc --noEmit`                              |
| `npm run lint`         | ESLint (architecture rules included)        |
| `npm run format:check` | Prettier check (`npm run format` to fix)    |
| `npm run e2e`          | Playwright tests (needs a build; see below) |
| `npm run analyze`      | Production build with the bundle analyzer   |

First time running e2e: `npx playwright install chromium`, then `npm run build`.

## Environment variables

Validated in `src/lib/env.ts`; the build fails if one is missing or invalid.

| Variable                | Purpose                                                          |
| ----------------------- | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`   | This app's public URL (metadata, same-origin checks)             |
| `NEXT_PUBLIC_RELAY_URL` | The Relay's public URL. The browser calls it directly (ADR 0002) |

## Architecture overview

- **Next.js App Router**, TypeScript strict. All feature UI is client components (ADR 0003).
- **Direct to the Relay.** The browser calls the Relay with `credentials: 'include'`; the `relay_login` cookie is `HttpOnly` and never touched by this app. The app and the Relay must share a registrable domain in production (ADR 0002).
- **Server state:** TanStack Query. A 401 from the Relay is handled once, in `src/lib/query-client.ts`.
- **Forms:** React Hook Form + Zod schemas. **Client-only state:** Zustand.
- **UI:** shadcn/ui on Tailwind v4 (`src/components/ui`).
- **No server code of its own.** The browser only calls the Relay: no API routes, no `proxy.ts`, no server logger.
- **Security:** static CSP and headers in `next.config.ts` (ADR 0001).

Code layout, naming and style rules live in [`.claude/rules/`](./.claude/rules) and are indexed in [`CLAUDE.md`](./CLAUDE.md). Decisions are recorded in [`docs/adr/`](./docs/adr).

Features go in `src/features/<feature>/` (`components/`, `services/`, `schemas/`, `hooks/`, `query-keys.ts`, `types.ts`, `index.ts`). None exist yet.

## Deployment

The app deploys to Vercel through the Git integration; the Relay runs on a long-lived host. Set `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_RELAY_URL` per environment, and list the app's origin in the Relay's `CORS_ORIGINS`. Roll back with Vercel's Instant Rollback.
