```text
██╗   ██╗ █████╗ ███████╗██████╗ ███████╗
██║   ██║██╔══██╗██╔════╝██╔══██╗██╔════╝
██║   ██║███████║█████╗  ██████╔╝███████╗
╚██╗ ██╔╝██╔══██║██╔══╝  ██╔══██╗╚════██║
 ╚████╔╝ ██║  ██║███████╗██║  ██║███████║
  ╚═══╝  ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝

 ██████╗ █████╗ ██████╗  █████╗ ██████╗ ██╗██╗     ██╗████████╗██╗   ██╗
██╔════╝██╔══██╗██╔══██╗██╔══██╗██╔══██╗██║██║     ██║╚══██╔══╝╚██╗ ██╔╝
██║     ███████║██████╔╝███████║██████╔╝██║██║     ██║   ██║    ╚████╔╝
██║     ██╔══██║██╔═══╝ ██╔══██║██╔══██╗██║██║     ██║   ██║     ╚██╔╝
╚██████╗██║  ██║██║     ██║  ██║██████╔╝██║███████╗██║   ██║      ██║
 ╚═════╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝╚═════╝ ╚═╝╚══════╝╚═╝   ╚═╝      ╚═╝
```

# VAERS-style reporting capability demo

[![capability demo](https://img.shields.io/badge/status-capability_demo-0f766e)](https://github.com/codeAmani-Labs/vaers-reporting-capability)
[![not CDC](https://img.shields.io/badge/affiliation-not_CDC%2FFDA_VAERS-b45309)](./src/app/about/page.tsx)
[![not past performance](https://img.shields.io/badge/SAM.gov-not_past_performance-7c2d12)](./README.md)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![Neon](https://img.shields.io/badge/DB-Neon_Postgres-00E599)](https://neon.tech)
[![Sentry](https://img.shields.io/badge/errors-Sentry_optional-362D59)](https://sentry.io)
[![Vercel](https://img.shields.io/badge/host-Vercel_preview-000000?logo=vercel)](https://vercel.com)
[![license](https://img.shields.io/badge/license-MIT-informational)](./LICENSE)

Public capability demonstration by **CODEAMANI LABS LLC** of a modernized VAERS-style
adverse-event reporting experience.

This is **not** a CDC product, **not** official VAERS, and **not** past performance.
It exists so evaluators of solicitation **75D301-26-Q-00146** (Tab 2-2 accessible
electronic prototype) can walk the UX on Labs’ commercial stack.

The real contract deploys inside **CDC Microsoft Azure**. This repository does **not**
claim Azure ATO, FISMA, HIPAA certification, or that this is the production VAERS system.

Local Linux checkout: `~/projects/grok-projects/sandbox/VAERS` (branch `capability-demo`).
Fleet build rules from `~/projects/full-dev-template` (`BUILD.md`, Hazina, ports).

**Preview (not production):**
[https://vaers-reporting-capability-q1olmfabd-codeamani-labs-projects.vercel.app](https://vaers-reporting-capability-q1olmfabd-codeamani-labs-projects.vercel.app)

Do not merge to `main` or promote to production until the owner approves this preview.

![Guided reporting capability demo](docs/readme-assets/hero.jpg)

## What reviewers can try

1. Redesigned landing page and reactive site navigation (current-page state, mobile menu, skip link).
2. Guided reporting with branching:
   - Public / consumer adverse-event report
   - Healthcare-provider adverse-event report
   - Healthcare-provider **vaccine error with no adverse event** (PWS branch)
3. Intelligent validation on synthetic fields: inline errors, required-field coaching, date sanity.
4. Customer-centric tooltips and informational popups.
5. Modern / reactive FAQ dialog (keyboard: `Escape` closes, focus returns).
6. Responsive layout for mobile and desktop.
7. Public [`/ai-use`](./src/app/ai-use/page.tsx) AI Use Compliance disclosure.

Every page shows the banner: **Capability demonstration. Synthetic data. Not affiliated with CDC/FDA VAERS.**

## Synthetic data only

Use fictional people and products. Do not enter real patient names, real VAERS rows, PHI, or Social Security numbers. The form coaches toward invented names and `example.com` addresses. Sample loaders insert **Jordan Sample**, **Riley Demo**, **Morgan Clinician**, and **Casey Placeholder**.

## Architecture

![Commercial-stack preview architecture](docs/readme-assets/architecture.jpg)

```mermaid
flowchart LR
  reviewer[Reviewer browser]
  nextApp[Next.js App Router]
  vercel[Vercel preview]
  neon[(Neon Postgres submissions)]
  sentry[Sentry optional]
  worker[Optional CF Worker]

  reviewer --> vercel
  vercel --> nextApp
  nextApp -->|"DATABASE_URL via Hazina"| neon
  nextApp -->|"SENTRY_DSN if present"| sentry
  nextApp -.-> worker
```

Public vs clinician is a **form branch**, not login. There is no Clerk or Supabase Auth on this demo.

## Demo stack versus delivery stack

| Concern | This demonstration | Contract delivery |
| --- | --- | --- |
| Application hosting | Next.js on **Vercel preview** | CDC Microsoft Azure |
| Structured demo data | Neon Postgres | CDC-approved data services |
| Error monitoring | Sentry via `SENTRY_DSN` (optional until org admin creates the project) | Azure Monitor / CDC tooling |
| Transactional email | Resend via `RESEND_API_KEY` (optional) | CDC-approved messaging |
| Edge helper | One Cloudflare Worker (FAQ + submit rate-limit check) | Azure Front Door / WAF as directed |
| Source | Public GitHub `codeAmani-Labs/vaers-reporting-capability` | CDC-controlled repositories |
| Secrets | Hazina vault refs — never values in git | CDC-approved secret store |

This site does **not** represent 8(a), WOSB, SDVOSB, or HUBZone status. It does not invent customers.

## Local run

Fleet port **3251**. Secrets via Hazina, not a hand-written `.env.local`.

```bash
cd ~/projects/grok-projects/sandbox/VAERS
npm install
npm run hazina:check   # names only; requires bind
npm run hazina:inject  # writes gitignored .env.local
npm run dev            # http://0.0.0.0:3251
```

If Hazina is not bound yet, copy `.env.example` locally **on your machine** and fill values yourself. **Never invent or commit a DSN, API key, or `.env.local`.**

Useful routes:

- `/` landing
- `/report` guided workflow
- `/ai-use` AI Use Compliance
- `/about` stack comparison
- `/api/health` liveness + configuration flags
- `/api/faq` FAQ JSON used by the app
- `/api/submit` validates and optionally persists a synthetic report

## Environment

`.env.example` lists only:

```
DATABASE_URL=
SENTRY_DSN=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3251
```

| Variable | Required to build? | Behavior when empty |
| --- | --- | --- |
| `DATABASE_URL` | No | Submit still validates and returns a `DEMO-` confirmation that was **not** persisted |
| `SENTRY_DSN` | No | Errors log to the server; Sentry is not initialized |
| `RESEND_API_KEY` | No | No email is sent |
| `NEXT_PUBLIC_APP_URL` | No | Receipt text falls back to `http://localhost:3000` unless the literal is injected |

Hazina project: `vaers-reporting-capability`. Vault refs (names only):

| Env name | Vault ref |
| --- | --- |
| `DATABASE_URL` | `vaers-reporting-capability/DATABASE_URL` |
| `SENTRY_DSN` | `vaers-reporting-capability/SENTRY_DSN` (add after org admin creates the Sentry project) |

Neon project id (control plane, not a secret): `shiny-silence-82751507` · region `aws-us-east-1` · database `vaers`.

## Neon schema

Apply [`sql/schema.sql`](./sql/schema.sql) on a Neon branch (direct connection is best for DDL):

```sql
-- submissions.status is received-only in this first cut
```

Columns: `id`, `confirmation_code`, `reporter_type`, `report_kind`, `payload` (JSONB), `status` (`received`), `created_at`.

## Cloudflare Worker

[`worker/`](./worker) is the single edge helper:

- `GET /faq` — compact FAQ JSON
- `POST /limit-check` — Cloudflare Rate Limiting binding (`10` calls / `60s` / location)

```bash
cd worker
npx wrangler@4 deploy
```

Do not put secrets in `wrangler.jsonc`. This worker is optional for the Next.js preview; the app already serves `/api/faq` and validates on the server.

## Connect hosting (preview only)

Vercel **preview** is the demonstration host. Do not run `vercel --prod` and do not invent a production domain.

1. Sign in at [https://vercel.com](https://vercel.com) with an account that can deploy `codeAmani-Labs/vaers-reporting-capability`.
2. Import the GitHub repo. Framework: **Next.js**. Root: repository root.
3. Add **Preview** environment variables from Hazina (`hazina push --provider vercel --target preview`) — names only in chat.
4. Keep `sql/schema.sql` applied on the Neon database used by Preview.
5. Deploy the Cursor feature branch (`cursor/vaers-capability-demo-a86a` / local `capability-demo`).
6. Paste that `*.vercel.app` preview URL into the pull request. **Do not merge to `main` until that URL is present and the owner approves.**

## Claims boundary

- Capability demonstration of UX/workflow only
- Synthetic data only
- No affiliation with CDC/FDA VAERS
- No production promotion from this first cut
- Not past performance for SAM.gov evaluations
