# VAERS-style reporting capability demo

Public capability demonstration by **CODEAMANI LABS LLC** of a modernized VAERS-style adverse-event reporting experience.

This is **not** a CDC product, **not** official VAERS, and **not** past performance. It exists so evaluators of solicitation **75D301-26-Q-00146** (Tab 2-2 accessible electronic prototype) can walk the UX on Labs’ commercial stack.

The real contract deploys inside **CDC Microsoft Azure**. This repository does **not** claim Azure ATO, FISMA, HIPAA certification, or that this is the production VAERS system.

Do not merge to `main` or promote to production until the owner has a deploy preview URL.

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

## Demo stack versus delivery stack

| Concern | This demonstration | Contract delivery |
| --- | --- | --- |
| Application hosting | Next.js on Vercel | CDC Microsoft Azure |
| Structured demo data | Neon Postgres | CDC-approved data services |
| Error monitoring | Sentry via `SENTRY_DSN` (optional) | Azure Monitor / CDC tooling |
| Transactional email | Resend via `RESEND_API_KEY` (optional) | CDC-approved messaging |
| Edge helper | One Cloudflare Worker (FAQ + submit rate-limit check) | Azure Front Door / WAF as directed |
| Source | Public GitHub `codeAmani-Labs/vaers-reporting-capability` | CDC-controlled repositories |

This site does **not** represent 8(a), WOSB, SDVOSB, or HUBZone status. It does not invent customers.

## Local run

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Leave secret values empty unless the owner supplies real ones. **Never invent or commit a DSN, API key, or `.env.local`.**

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
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

| Variable | Required to build? | Behavior when empty |
| --- | --- | --- |
| `DATABASE_URL` | No | Submit still validates and returns a `DEMO-` confirmation that was **not** persisted |
| `SENTRY_DSN` | No | Errors log to the server. Add `@sentry/nextjs` on the claimed Vercel project when a real DSN exists |
| `RESEND_API_KEY` | No | No email is sent |
| `NEXT_PUBLIC_APP_URL` | No | Receipt text falls back to `http://localhost:3000` |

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

## Connect hosting (required before merge)

Do not invent a production domain. Do not merge to `main` until a live Preview URL exists and the owner approves. Anonymous CLI deploys (`vercel deploy --temporary --yes --prebuilt`) create a claimable `*.vercel.app` URL — claim it into the CODEAMANI LABS Vercel team, then `vercel login` and `vercel link --yes --repo`. Do **not** run `vercel --prod` for this first cut.

### If the GitHub repo is not yet connected to Vercel

1. Sign in at [https://vercel.com](https://vercel.com) with an account that can deploy `codeAmani-Labs/vaers-reporting-capability`.
2. **Add New… → Project** and import `codeAmani-Labs/vaers-reporting-capability`.
3. Framework preset: **Next.js**. Root directory: repository root. Do **not** enable a production promotion for this first cut.
4. Add Preview environment variables (names only; paste owner-supplied values, never invented keys):
   - `DATABASE_URL` — Neon pooled connection string
   - `SENTRY_DSN` — only if a real Sentry project exists
   - `RESEND_API_KEY` — only if a real Resend key exists
   - `NEXT_PUBLIC_APP_URL` — the preview URL Vercel assigns (set after the first preview exists)
5. Apply `sql/schema.sql` on the Neon database used by Preview.
6. Push or reopen this feature branch so Vercel builds a **Preview**.
7. Paste that preview URL into the pull request. **Do not merge to `main` until that URL is present and the owner approves.**

### If Vercel is already connected

Open the PR checks for the Vercel Preview comment, copy the `*.vercel.app` URL into the PR body, and keep the deployment on Preview.

### Netlify

This demo is specified for Vercel. Do not add a Netlify site unless the owner explicitly redirects hosting. If a Netlify preview comment appears anyway, treat that URL the same way: record it, do not invent a custom domain, do not merge without owner review.

## Claims boundary

- Capability demonstration of UX/workflow only
- Synthetic data only
- No affiliation with CDC/FDA VAERS
- No production promotion from this first cut
