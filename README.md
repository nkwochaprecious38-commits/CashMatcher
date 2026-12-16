# CashMatcher

Cash application and receivables automation. Next.js 14 (App Router) + TypeScript + Tailwind + Supabase.

## What works today
- Public site: home (15 sections), 17 product pages, solutions (company size + 6 ERP pages), pricing, about, resources, contact (saved to Supabase).
- Auth: sign-up, login, logout, password reset, protected `/app/*` routes (middleware + server checks).
- App: dashboard (KPIs, chart, notifications), **Matching** (CSV import -> deterministic engine -> approve/reject), invoices, payments, billing (usage + plans), settings.
- Matching engine (`lib/matching.ts`): invoice-number-in-reference, amount + payer similarity, multi-invoice bundles, short/over-pay flags. Integer-cent arithmetic.
- AI (`app/api/match`): Gemini suggestions for *unmatched* payments on Growth/Scale plans; structured JSON, schema-validated, hallucinated invoice numbers rejected. Needs `GEMINI_API_KEY`.
- Plans/usage limits enforced server-side. Stripe plans ($47 / $57 / $97) activate **only** via the signed webhook.

## Not built / limitations (be aware)
- Only **Cash Application** is a live workflow. Other product modules (collections, credit, AP, close, treasury...) are marketing pages marked "roadmap".
- No direct bank/ERP connectors: CSV import/export only.
- Pages mirror the reference's *structure and scope* with original copy, colours and illustrations; no third-party artwork or text is reused.
- Stripe webhook is untested end-to-end until you add the endpoint + `STRIPE_WEBHOOK_SECRET`.

## Setup
1. `cp .env.example .env.local` and fill in values.
2. Supabase Dashboard -> SQL Editor -> run `supabase/schema.sql` (tables, RLS, triggers).
3. Supabase -> Authentication -> URL config: add your site URL and `<site>/auth/callback` as redirect URLs.
4. `npm install && npm run dev`.

## Stripe
In Stripe -> Developers -> Webhooks add `https://<your-domain>/api/stripe/webhook`, event `checkout.session.completed`; copy the signing secret to `STRIPE_WEBHOOK_SECRET`. Also set `SUPABASE_SERVICE_ROLE_KEY`. The app appends `client_reference_id=<user id>` to the Payment Link so the webhook knows who paid. Plan is derived from the paid amount (4700/5700/9700 cents), so keep link prices in sync with `lib/plans.ts`.

## Deployment
**Hostinger (Node.js hosting / VPS):** Node 18.18+; `npm ci && npm run build`; start command `npm start` (reads `PORT`); set every variable from `.env.example` in the hPanel environment settings. Static-only Hostinger plans cannot run this app (it needs a Node server for auth, API routes and middleware).
**Vercel:** import the repo, add the same env vars, deploy.

## Environment variables
See `.env.example`. Server-only: `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `STRIPE_WEBHOOK_SECRET`. Never commit `.env*`.
