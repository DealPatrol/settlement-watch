# Settlement Watch

A free directory of open U.S. class-action settlements, with one SEO page per case, a 60-second eligibility quiz, and optional email deadline alerts. Official claims-administrator sites are the only place users are sent to file.

This is not legal advice and is not affiliated with any court, defendant, class counsel, or claims administrator.

## Stack

- Next.js (App Router) on Vercel
- Neon Postgres (free) for alert subscribers, when `DATABASE_URL` is set
- Optional Resend (`RESEND_API_KEY`) to send confirmation and reminder emails
- Stripe Payment Link for Pro at $3.99/month (`NEXT_PUBLIC_STRIPE_PAYMENT_LINK`)

## Environment

Copy `.env.example` and set:

- `NEXT_PUBLIC_SITE_URL` — canonical site origin, no trailing slash
- `DATABASE_URL` — Neon pooled connection string
- `CRON_SECRET` — protects `/api/cron/reminders` (Vercel Cron sends it as a bearer token)
- `RESEND_API_KEY` and optional `ALERT_FROM_EMAIL`
- `NEXT_PUBLIC_STRIPE_PAYMENT_LINK`

A daily cron runs at 13:00 UTC (7:00 AM America/Chicago during CST) and emails 7-day and 1-day reminders when Resend is configured.

## Scripts

```bash
npm run dev
npm run build
```
