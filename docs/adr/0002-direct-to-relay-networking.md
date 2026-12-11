# The browser talks directly to the Relay

The browser calls the **Relay** at `NEXT_PUBLIC_RELAY_URL` with `credentials: 'include'` for the JSON API, the **Sender** WebSocket and **Receiver** byte streams. The `relay_login` cookie is host-bound to the **Relay**, so the app and the **Relay** must be deployed under one registrable domain for `SameSite=Lax` to send it. The Next app runs on Vercel; the **Relay** runs on a long-lived host. The Next server never calls the **Relay**.

## Considered Options

- **Next `rewrites()` proxy to the Relay**: keeps cookies first-party whatever the domain, but Vercel rewrites cannot carry the **Sender** WebSocket upgrade (ADR 0003 of the **Relay**), and multi-GB **Transfers** would stream through Vercel (bandwidth cost, timeouts). A proxy for JSON only would leave two network paths to maintain.

## Consequences

- The **Relay**'s `CORS_ORIGINS` must list the app origin explicitly; `*` does not work with credentials in production.
- Authenticated data is fetched only in the browser. Server Components cannot see the **Login** cookie and make no auth decisions.
- A deployment domain must be chosen before production. Dev works because `localhost` ports are same-site.
