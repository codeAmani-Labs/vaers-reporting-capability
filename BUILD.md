# BUILD.md — VAERS-style capability demo

This is the **Grok Build checkout** of the VAERS-style capability demo under
`~/projects/grok-projects/sandbox/VAERS` (local branch `capability-demo`).

Fleet guidelines from **full-dev-template** apply for secrets, ports, Neon, Sentry,
and a **Vercel preview** — not a kitchen-sink template rewrite, and **not production**.

Fleet playbook: `~/projects/full-dev-template/BUILD.md` · `docs/FORK.md` · `docs/HAZINA.md`  
Fleet SoT: `~/projects/grok-projects/agents-dashboard/data/PROJECT_BUILD.md`

## What this is

Capability demonstration for SAM.gov solicitation **75D301-26-Q-00146** (Tab 2-2
accessible electronic prototype). Synthetic data only. Not a CDC product. Not past
performance. Real contract delivery is **CDC Microsoft Azure**.

## Build order used (fleet)

```
1. Local branch capability-demo under sandbox/VAERS
2. Ports allocate — fleet 3251 (ports-agent)
3. Neon project + sql/schema.sql (neon-agent)
4. Hazina bind + inject (hazina-agent; names only; fleet-gate)
5. Sentry SDK is in-app; DSN via Hazina when org admin can create the project
6. Vercel preview only (vercel-agent) — never vercel --prod from this first cut
7. README gate before any git push
```

Do **not** merge to `main` or promote production until the owner has a preview URL
and approves.

Current preview: https://vaers-reporting-capability-q1olmfabd-codeamani-labs-projects.vercel.app

## Local

```bash
# After Hazina inject (never hand-write .env.local)
npm install
npm run hazina:check
npm run dev          # http://0.0.0.0:3251
```

Secrets: `.env.example` names only. Vault refs:

| Env name | Vault ref |
| --- | --- |
| `DATABASE_URL` | `vaers-reporting-capability/DATABASE_URL` |
| `SENTRY_DSN` | create with org admin, then `hazina add vaers-reporting-capability/SENTRY_DSN` |
| `RESEND_API_KEY` | optional; leave unbound unless a real key exists |

## Auth / DB

This demo is **not** a Clerk or Supabase Auth product. Public vs clinician is a
**form branch**, not identity. Postgres is Neon (`submissions` table).
