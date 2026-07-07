# NatAIVoice

NatAIVoice is an AI-powered customer service SaaS built with Next.js, Prisma, NextAuth, and Tailwind CSS. It is structured as a real product application with customer onboarding, trial provisioning, support ticketing, admin operations, OTP flows, and backend service integrations, not just a marketing frontend.

## What This Project Includes

- A marketing homepage with hero, industry showcase, about, features, pricing, and contact sections.
- Industry landing pages for healthcare, real estate, e-commerce, financial services, education, and SaaS.
- Credentials-based authentication with NextAuth.
- User signup flow that starts a 3-day trial automatically.
- Dashboard and admin areas backed by Prisma models.
- Support ticket submission with email confirmation through Resend when configured.
- OTP send and verification routes with Redis support and a dev fallback.

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma ORM with SQLite by default
- NextAuth for authentication
- bcryptjs for password hashing
- Resend for outbound email
- ioredis for OTP storage

## Product Integrations

Implemented in this repo:

- NextAuth for credentials-based login
- Prisma for users, sessions, purchases, and support tickets
- Redis / ioredis for OTP storage and verification
- Resend for support and OTP email delivery

Scaffolded in the codebase:

- Twilio integration skeletons in [src/lib/integrations/twilio.ts](src/lib/integrations/twilio.ts)
- ElevenLabs integration skeletons in [src/lib/integrations/elevenlabs.ts](src/lib/integrations/elevenlabs.ts)

Planned or typical voice-channel integrations for a product like this:

- Twilio for telephony, call routing, and SMS workflows
- ElevenLabs for AI voice generation and speech output
- OpenAI for orchestration, conversation logic, or agent reasoning
- Deepgram for transcription or speech-to-text pipelines

These vendors are the kinds of services NatAIVoice is designed to connect to when the voice automation layer is wired in.

## Key Routes

| Route | Purpose |
| --- | --- |
| `/` | Main landing page |
| `/about` | Company and founder story |
| `/features` | Product capability overview |
| `/pricing` | Starter, Professional, and Enterprise plans |
| `/contact` | Support and sales form |
| `/login` | Sign-in page |
| `/signup` | Trial signup page |
| `/dashboard` | Authenticated user dashboard |
| `/admin` | Admin area |
| `/healthcare` | Industry landing page |
| `/real-estate` | Industry landing page |
| `/ecommerce` | Industry landing page |
| `/financial` | Industry landing page |
| `/education` | Industry landing page |
| `/saas` | Industry landing page |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/cookies` | Cookie policy |
| `/accessibility` | Accessibility statement |
| `/help` | Help page |
| `/sitemap` | Site map page |

## API Routes

| Route | Purpose |
| --- | --- |
| `/api/auth/[...nextauth]` | NextAuth credentials login |
| `/api/signup` | Creates a new user and starts the trial |
| `/api/contact` | Saves support tickets and sends confirmation email |
| `/api/send-otp` | Generates and sends an OTP code |
| `/api/verify-otp` | Validates an OTP code |
| `/api/admin/stats` | Admin statistics endpoint |
| `/api/admin/dashboard-data` | Admin dashboard data endpoint |
| `/api/admin/users/[id]` | Admin user management endpoint |
| `/api/admin/tickets/[id]` | Admin support ticket endpoint |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root and add the variables below.

```bash
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-production-secret"
REDIS_URL="redis://localhost:6379"
RESEND_API_KEY="your-resend-api-key"
```

`DATABASE_URL` is required. The project uses SQLite locally by default, but the Prisma schema is ready to be switched to PostgreSQL for production.

`REDIS_URL` and `RESEND_API_KEY` are optional for local development, but they enable OTP delivery and support email sending in a real environment.

For the voice integration skeletons, you will also want these environment variables when you start wiring the SDKs:

```bash
TWILIO_ACCOUNT_SID=""
TWILIO_AUTH_TOKEN=""
TWILIO_PHONE_NUMBER=""
ELEVENLABS_API_KEY=""
ELEVENLABS_VOICE_ID=""
```

### 3. Prepare the database

```bash
npx prisma generate
npx prisma db push
```

If you want sample users or demo data, run the seed script after the database is ready:

```bash
npm run seed
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the app for production |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run seed` | Seed the Prisma database |

## Project Structure

```text
src/
	app/                App Router pages and API routes
	components/         Reusable UI sections
	styles/             Legacy global styles and Bootstrap assets
public/images/        Brand and marketing assets
prisma/               Prisma schema, seed script, and local SQLite database
```

## Core Behaviors

- The homepage highlights NatAIVoice as a customer engagement and voice AI product.
- The signup flow creates a user with a 3-day trial window.
- The dashboard reads the authenticated session and shows trial status.
- The contact form creates support tickets and sends confirmation emails when Resend is configured.
- OTP endpoints store codes in Redis when available and fall back to an in-memory dev store.
- The admin dashboard manages users, purchases, and support tickets from the database.
- Twilio and ElevenLabs are represented as integration skeletons so the voice stack can be wired in without changing the product structure.

## Notes For Production

- Set `NEXTAUTH_SECRET` and `NEXTAUTH_URL` before deploying.
- Replace the SQLite datasource with PostgreSQL in `prisma/schema.prisma` when moving to production.
- Configure `REDIS_URL` for reliable OTP storage.
- Configure `RESEND_API_KEY` and a verified sender domain for outgoing emails.

## License

MIT License. See [LICENSE](LICENSE).
