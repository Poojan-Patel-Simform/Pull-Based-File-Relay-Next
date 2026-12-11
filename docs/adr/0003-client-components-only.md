# Feature UI is client components only

All feature UI is `'use client'`. `layout.tsx` and `page.tsx` stay server files for metadata, fonts and providers, and only compose client components. Server Components never fetch **Relay** data, because the **Login** cookie is not visible to the Next server (ADR 0002) and the **Sender** side is browser-bound anyway.

## Consequences

- This overrides the "Server Components by default" guidance in `.claude/rules/05-components-and-styling.md`.
- Initial HTML for feature screens is a shell; data appears after hydration. Acceptable because every screen sits behind a **Login**.
