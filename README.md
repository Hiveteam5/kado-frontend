# Kado (كادو) — Frontend

Kado is a platform that lets expats send gifts to their families in Gaza. The customer browses gifts from local Gaza shops, writes a message, pays by transfer, and follows the order until it is delivered, with a photo on delivery.

Built by team **HIVE** for the Tamkeen camp.

- Live: https://kado-frontend-delta.vercel.app/
- Backend repo: `kado-backend` (API hosted on Render)

## Tech stack

- Vite, React 19, TypeScript
- Tailwind CSS v4 (design tokens in `src/index.css` under `@theme`)
- shadcn/ui, lucide-react
- react-router-dom 7
- TanStack Query v5
- Supabase (Google sign-in only)

The UI is right-to-left (RTL) and the copy is in Arabic.

## Features

**Customer**
- Browse and filter gifts, favorites
- Cart stored in the browser (`localStorage`, key `kado-cart`). Prices come only from the API (`POST /cart/quote`).
- Recipient details, payment by transfer with proof upload
- My orders and order tracking

**Admin** (`/admin`, role `admin` only)
- Orders: status tabs, search, date range, detail panel, status changes
  (delivered requires a photo, cancelled requires a note)
- Payment proofs: review, approve, or reject with a reason

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Restart `npm run dev` after any change to the env file.

## Environment variables

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Base URL of the Kado API |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (public) key |

Never put a secret key or a `service_role` key in the frontend.
Never commit `.env` or `.env.local`. They are ignored by `.gitignore`; only `.env.example` is tracked.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

Run `npm run lint && npm run build` before every push.

## Project structure

```
src/
  components/   UI components (shared, order, admin, ...)
  hooks/        Data hooks built on TanStack Query
  services/     API calls (one file per area: orders, admin, me, ...)
  lib/          Helpers: http client, formatting, labels
  types/        TypeScript types that mirror the API
  config/       Static config, e.g. admin navigation
  index.css     Tailwind setup and design tokens
```

## Conventions

- **API first.** The API wins over the design. Anything not in the API is not built.
- **Money** arrives as strings (`"50.00"`). Lists arrive in `items`. Errors look like `{ error, code }`.
- **HTTP** goes through `src/lib/http.ts` only (`ApiError`, `apiGet`, `apiPost`, `apiPatch`, `apiDelete`, ...).
- **Auth** goes through `useAuth()`: `{ session, token, me, isLoading, isBlocked, signInWithGoogle, signOut }`.
- **Styling:** use the tokens from `@theme` (for example `bg-cream`, `text-ribbon`), not hard-coded colors. Use logical properties (`ps-`, `pe-`, `start-`, `end-`) for RTL.
- **Components:** a repeated pattern becomes a component. Component files export components only.
- **Commits:** messages in English.

## Deployment

- Frontend: Vercel, deployed automatically on every push to `main`.
- Backend: Render. The free instance sleeps after 15 minutes, so the first request can take about a minute.
- After changing env vars on Vercel, redeploy. In Supabase, add the site URL to the allowed redirect URLs.

## Team

HIVE: Hisham Mousa, Areej Kuhail, Malak Al-Afranji, Dima Haboub, Sawar Hamad. 