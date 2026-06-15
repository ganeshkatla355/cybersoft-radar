# Radar — Cybersoft Internal Operations Portal

> Phase 1: React 19 SPA with **mock data**, built to match the `radar-portal.html`
> prototype. One authenticated portal, one identity model (Entra ID), five role
> experiences. See `radar-portal-plan.md` for the full plan.

Radar aggregates operational data behind a role-gated UI so every team —
Development, DevOps, Expert Care, Product, Sales — sees exactly the slice that
matters to them and exactly the actions they're allowed to take.

## Quick start

```bash
npm install
npx msw init public --save   # generates public/mockServiceWorker.js (first run only)
npm run dev                  # http://localhost:5173
```

No Entra credentials are needed in Phase 1 — the login screen offers a **role
picker** that mints the same role-claim shape a real JWT would. Jump straight to
a role with the escape hatch (stripped from prod builds):

```
http://localhost:5173/?demoRole=devops
```

## Deploy to Vercel

The app is Vercel-ready (`vercel.json` included):

```bash
npm i -g vercel
vercel            # preview deploy
vercel --prod     # production deploy
```

Or import the repo in the Vercel dashboard — the **Vite** preset is auto-detected
(build `npm run build`, output `dist`). Config notes:

- **SPA rewrites** send all non-asset routes to `index.html`, so deep links like
  `/sales/renewals` and page refreshes work.
- **MSW runs in production.** Phase 1 has no backend, so the mock service worker
  (`public/mockServiceWorker.js`, committed) serves `/api/*` on the live site
  too. It's served from root with `Service-Worker-Allowed: /` and `no-cache`.
- Set `VITE_ENABLE_MOCKS=false` as a Vercel env var in Phase 2 to disable mocks
  and point the same fetch calls at the real BFF.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with MSW mocks |
| `npm run build` | Type-check + production build |
| `npm test` | Vitest unit tests |
| `npm run test:e2e` | Playwright E2E (run `npx playwright install` once) |

## Architecture

```
Browser (React 19 + Vite + Tailwind v4 + Zustand)
  ├─ role picker / MSAL bridge  →  role claim drives routing + identity
  ├─ Zustand resource slices    →  cache + invalidation per domain
  └─ MSW intercepts /api/*       →  the BFF stand-in (realistic latency)
```

When the **.NET 10 BFF** lands in Phase 2, MSW is disabled via
`VITE_ENABLE_MOCKS=false` and the same fetch calls hit the real backend.

- **Navy sidebar** (`#04004D`) with a per-role accent color (`--ac` CSS var):
  Dev purple · DevOps peach · Care navy · Product mint · Sales grey.
- **Topbar** with breadcrumb, live clock, and a role-specific status pill.
- Shared visual kit (`src/ui/kit.tsx`): Stat, Card, Badge, Bar, Sparkline,
  failure-cause chips (`ERR_WORKER_OUT_OF_MEMORY`…), Alert, Table, SearchBox.
- Interactions (`src/ui/feedback.tsx`): toasts + an imperative modal used for
  Create-Jira-bug, Escalate-to-Jira, pod detail, and build-log views.

### Roles & pages (mirrors the prototype IA)

| Role | Claim | Pages |
|---|---|---|
| Development | `Portal.Dev` | My services · Error investigation · Performance & slow APIs · My bug fixes |
| DevOps | `Portal.DevOps` | Production servers · Monitoring & alerts · Build & deploy · Live service windows · Infra & cost |
| Expert Care | `Portal.Care` | Active issues · Support tickets · UX signals · My escalations |
| Product | `Portal.Product` | Roadmap & sprints · Adoption & friction · Ticket trends · Release calendar |
| Sales | `Portal.Sales` | Pipeline · Implementation tracker · Customer footprint · Geographic coverage · Renewals · Wins & losses · Proof points |

### Layout

| Path | Purpose |
|---|---|
| `src/auth/` | Roles + nav/icons/accent, auth store (`demoRole`), route guard |
| `src/mocks/` | `data.ts` (core domains) + MSW handlers + worker |
| `src/stores/` | Zustand resource slices (one per core domain) |
| `src/ui/` | `kit.tsx` visual components, `feedback.tsx` toast + modal |
| `src/components/AppShell.tsx` | Navy sidebar + topbar shell |
| `src/pages/` | One module per role + `index.ts` page registry |
| `src/app/` | App, dynamic `/:role/:page` router |

Core cross-role domains (MFEs, pipelines, monitors, issues, tickets, epics,
incidents) flow through MSW → Zustand. Page-specific presentational fixtures
(sales pipeline, renewals, geo, latency tables, funnels) are colocated with
their pages — as in the prototype.
