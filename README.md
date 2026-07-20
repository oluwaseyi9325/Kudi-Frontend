# Kudi — frontend

React + Vite + Tailwind + Zustand. Mobile-sized UI centered on screen with a
bottom icon nav, connecting to the Kudi backend.

## Setup

```bash
npm install
cp .env.example .env   # point VITE_API_URL at your running backend
npm run dev
```

Runs at http://localhost:5173. Backend must be running (default expected at
http://localhost:3000 — see kudi-backend/README.md).

## What's here

- **Onboarding** — signup form → PIN setup → account created (Monnify reserved
  account provisioned behind the scenes by the backend)
- **Home** — the main surface. Balance up top, conversation feed, mic button
  (records via MediaRecorder, sends to `/conversation/audio`) with a text
  fallback input. Proactive notifications (e.g. "salary landed") poll in.
- **Goals** — progress bars for active savings goals
- **People** — saved beneficiaries, add new ones (name verified server-side
  via Monnify before saving)
- **History** — transaction list
- **Settings** — profile, language, sign out

## Money-movement safety

Any decision from Kudi with `action: "transfer"` or `"create_goal"` opens the
PIN modal. The typed PIN is sent to `/auth/verify-pin`, which returns a
short-lived action token — only then does the app call `/actions/transfer` or
`/actions/goal`. No path in the UI calls those endpoints without a fresh PIN
confirmation, mirroring the backend's own enforcement.

## Design notes

- Palette: deep indigo base (`ink`/`surface`), warm amber accent (money,
  warmth), soft mint for settled/success states — deliberately not the
  cream+terracotta or near-black+neon defaults.
- Type: Fraunces (display) + Space Grotesk (UI/body).
- Signature element: the mic button's "breathing" pulse ring while listening.
