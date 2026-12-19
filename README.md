# Creators.app — React + TypeScript prototype

## Stack
- React 19 + TypeScript (strict)
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router
- Lucide icons
- Vitest + Testing Library

## Setup
```bash
npm install
npm run dev
```

## Quality checks
```bash
npm run typecheck
npm run build
npm test
```

## Routes implemented
- `/` landing page and auth entry modal
- `/auth/password`, `/auth/create-password`, `/auth/otp`, `/auth/reset`
- `/onboarding/profile`, `/onboarding/website`
- `/dashboard`, `/dashboard/bookings`, `/dashboard/availability`

## Scope / prototype notes
The PDF contains reference screens, alternate validation states and UX notes. The code covers the main public/auth/onboarding/booking/availability journeys with local demo state. OAuth, real email/SMS delivery, payments, video calling, AI calling and persistent server storage require external services and are intentionally represented as demo interactions, not production integrations.

Tailwind v4 is configured and the shared Button uses Tailwind utilities. The current legacy screen styles remain in `src/styles/global.css`; this is a hybrid migration rather than a completed CSS-to-Tailwind conversion. Visual QA against the exported PDF is still required at the exact target viewport. Do not treat this prototype as a verified 1:1 recreation of every one of the 87 PDF pages.
