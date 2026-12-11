# Project guide

Next.js (App Router, TypeScript strict) frontend for the Pull-Based File Relay. Follow the rules and use the skills below.

## Rules (`.claude/rules/`)

Rules with a `paths:` header load automatically when you touch matching files. The rest apply everywhere. Read the relevant rule before working in its area.

| Task                                                   | Rule                              |
| ------------------------------------------------------ | --------------------------------- |
| Tooling, TS config, imports, env files                 | `01-project-setup.md`             |
| Where code goes, feature layout, layer imports         | `02-folder-structure.md`          |
| Naming files, components, hooks, constants             | `03-naming-conventions.md`        |
| Function size, nesting, general code style             | `04-coding-standards.md`          |
| Components, Server vs Client, styling (`src/**/*.tsx`) | `05-components-and-styling.md`    |
| Fetching, caching, query keys                          | `06-data-fetching-caching.md`     |
| Route handlers (`src/app/api/**`)                      | `07-api-conventions.md`           |
| Backend calls, `apiClient`, `*.service.ts`             | `08-api-integration.md`           |
| Env vars, auth, security                               | `09-env-auth-security.md`         |
| Errors, `error.tsx`, `AppError`                        | `10-error-handling.md`            |
| Forms, validation schemas, state                       | `11-forms-state.md`               |
| Performance, SEO, accessibility, i18n                  | `13-performance-seo-a11y-i18n.md` |
| Tests (Playwright only)                                | `14-testing.md`                   |
| Logging, request IDs                                   | `15-observability.md`             |
| Branches, commits, PRs, CI/CD, docs                    | `16-git-cicd-docs.md`             |

## Skills (`.claude/skills/`)

| Task                                         | Skill                                                     |
| -------------------------------------------- | --------------------------------------------------------- |
| Stress-test a plan or idea                   | `grilling`                                                |
| Same, and record glossary terms and ADRs     | `grill-with-docs`                                         |
| Maintain `GLOSSARY.md` and ADRs              | `domain-modeling`                                         |
| Turn a conversation into a spec              | `to-spec`                                                 |
| Split a spec or plan into tickets            | `to-tickets`                                              |
| Build a spec or tickets                      | `implement` (never commits; the user reviews and commits) |
| Test-first development                       | `tdd`                                                     |
| Review changes against standards and spec    | `code-review`                                             |
| React/Next.js performance patterns           | `vercel-react-best-practices`                             |
| Page transitions and animations              | `vercel-react-view-transitions`                           |
| UI/accessibility/UX review                   | `web-design-guidelines`                                   |
| Docs and prose review                        | `writing-guidelines`                                      |
| Deploy to Vercel                             | `deploy-to-vercel`                                        |
| Vercel cost/performance tuning               | `vercel-optimize`                                         |
| Re-run repo setup for the engineering skills | `setup-matt-pocock-skills`                                |

## Working agreements

- Do not commit, stage or push unless the user asks. The user reviews and commits their own work.
- When you commit at the user's request, follow `16-git-cicd-docs.md` (Conventional Commits).

## Agent skills

### Issue tracker

Issues and specs are local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
