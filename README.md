# NatAIVoice

[![CI](https://github.com/NatwarUpadhyay/nataivoice/actions/workflows/ci.yml/badge.svg)](https://github.com/NatwarUpadhyay/nataivoice/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org)

NatAIVoice is a customer service SaaS starter built with Next.js, Prisma,
NextAuth, Tailwind CSS, and Redis. It has a marketing site, industry landing
pages, trial signup, a user dashboard, an admin area, support tickets, and
email OTP verification.

## What works today

| Area | State |
| --- | --- |
| Marketing pages and industry landing pages | Done (see route table) |
| Credentials signup and login (NextAuth + bcrypt) | Works; signup starts a 3-day trial |
| Dashboard and admin pages | Work against Prisma (SQLite locally) |
| Support tickets and contact form | Works; sends email through Resend when `RESEND_API_KEY` is set |
| OTP send/verify | Works: Redis when `REDIS_URL` is set and up, memory fallback when not |
| Twilio and ElevenLabs voice integration | Skeleton code only (`src/lib/integrations/`) |
| Tests | Vitest: OTP store and code generation |

The voice layer is not built yet. The name and the skeletons show where it
goes; the app is a working web SaaS MVP today.

## Tech stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Prisma 6 with SQLite locally (switch the provider to PostgreSQL for production)
- NextAuth 4 (credentials), bcryptjs
- ioredis for OTP codes, memory fallback
- Resend for email
- Vitest for tests

## Architecture

```mermaid
flowchart LR
  Browser --> Next[Next.js app: pages + API routes]
  Next --> Auth[NextAuth: credentials login]
  Next --> Prisma[(Prisma: User, Session,\nPurchase, SupportTicket)]
  Next --> OTP[src/lib/otp-store.ts]
  OTP -->|REDIS_URL and up| Redis[(Redis: otp:email, 10 min)]
  OTP -->|no Redis or error| Mem[Process memory]
  Next -->|RESEND_API_KEY| Resend[Resend email]
```

### OTP storage

`src/lib/otp-store.ts` keeps the OTP logic in one place:

- `generateOtp()` returns a six-digit code.
- With `REDIS_URL` set, codes go to Redis with a 10-minute TTL, so every
  instance sees the same code.
- Without `REDIS_URL`, or when Redis fails, codes go to process memory. Local
  development needs no Redis.
- The old route code opened a Redis connection at import time and could hang
  when Redis was down. The new store connects lazily with a 1-second timeout
  and falls back to memory.

`POST /api/send-otp` returns `devOtp` when `RESEND_API_KEY` is not set, so you
can test login flows locally.

## Routes

| Page routes | Purpose |
| --- | --- |
| `/`, `/about`, `/features`, `/pricing`, `/contact` | Marketing site |
| `/healthcare`, `/real-estate`, `/ecommerce`, `/financial`, `/education`, `/saas` | Industry landing pages |
| `/login`, `/signup`, `/dashboard`, `/admin` | App pages |
| `/privacy`, `/terms`, `/cookies`, `/accessibility`, `/help`, `/sitemap` | Policy and help pages |

| API routes | Purpose |
| --- | --- |
| `/api/auth/[...nextauth]` | NextAuth credentials login |
| `/api/signup` | Create a user and start the trial |
| `/api/contact` | Create a support ticket and send a confirmation email |
| `/api/send-otp` | Create and send an OTP code |
| `/api/verify-otp` | Check and consume an OTP code |
| `/api/admin/stats`, `/api/admin/dashboard-data` | Admin statistics |
| `/api/admin/users/[id]`, `/api/admin/tickets/[id]` | Admin user and ticket actions |

## Run locally

```bash
git clone https://github.com/NatwarUpadhyay/nataivoice.git
cd nataivoice
npm install
cp .env.example .env        # then edit NEXTAUTH_SECRET
npx prisma generate
npx prisma db push          # creates prisma/dev.db (not tracked)
npm run seed                # creates the demo admin user
npm run dev
```

Open <http://localhost:3000>.

`prisma/dev.db` is not in git. Each developer creates it with `db push` and
seeds it. The seed script creates `admin@nataivoice.com`; change the password
in `prisma/seed.ts` before any shared deployment.

### Environment variables

| Variable | Required | Default / notes |
| --- | --- | --- |
| `DATABASE_URL` | yes | `file:./dev.db` locally |
| `NEXTAUTH_URL` | yes | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | yes | Long random string |
| `REDIS_URL` | no | OTP in Redis; memory fallback when empty or down |
| `RESEND_API_KEY` | no | Sends real email; without it, OTP is logged and returned as `devOtp` |

## Test and build

```bash
npm test           # vitest: OTP store and code generation
npm run build      # production build (needs prisma generate first)
```

## Docker

```bash
docker build -t nataivoice .
docker run -p 3000:3000 -e DATABASE_URL="file:/data/dev.db" \
  -e NEXTAUTH_URL="http://localhost:3000" -e NEXTAUTH_SECRET="change-me" \
  -v nataivoice-data:/data nataivoice
```

Run `npx prisma db push` against the same `DATABASE_URL` once to create the
schema in the volume.

## Production notes

- Switch `datasource db` in `prisma/schema.prisma` to PostgreSQL and run
  migrations.
- Set `REDIS_URL` so OTP codes are shared across instances.
- Set `RESEND_API_KEY` and a verified sender domain.
- Rotate the seed admin password. The seed password is for local demos only.

## Roadmap

- [x] OTP store with Redis-first, memory fallback, and tests
- [x] CI (test + build), Dockerfile, `.env.example`
- [ ] Voice agent: Twilio call flow, ElevenLabs voice, conversation logs
- [ ] Postgres migrations
- [ ] Playwright smoke tests and screenshots

## License

MIT. See [LICENSE](LICENSE).
