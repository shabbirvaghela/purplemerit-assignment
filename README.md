# Creators.app — PurpleMerit Full-stack Assignment UI

A React + TypeScript prototype reconstructed from the supplied 87-page Figma-export PDF. The project is organized by feature and uses reusable UI primitives.

## Included flows

- Public landing page (placeholder copy and layout preserved from the source frame)
- Sign-in modal: email/mobile tabs, validation, Google/Apple presentation states
- Email password login, create password, reset-password confirmation, mobile OTP
- Profile completion with PNG/JPG validation and 5 MB upload limit
- Website preview customization (color/font selection)
- Dashboard shell and bookings overview
- Booking request details, accept, decline reason modal, refund/status toast
- Upcoming calls, next-call panel and booking-link copy action
- Availability editor: weekday enable/disable, add/remove hours, copy hours, booking rules, unavailable days, save confirmation

## Run locally

```bash
npm install
npm run dev
```

## Build and tests

```bash
npm run build
npm test
```

## Notes / limitations

- Authentication, payments, refunds, booking persistence, call lobby, and social sign-in are mocked client-side. No production backend or external OAuth is configured.
- The source PDF contains visual mockups and UX states, not source design tokens, component specs, or original image assets. Layouts are recreated from the PDF; compare against the original Figma file and adjust final pixel values before submission.
- Google Fonts are loaded from Google Fonts; local system fallbacks are included.
- This workspace could not reach the npm registry during preparation, so dependencies could not be installed and build/test commands could not be executed here. Do not describe this package as build-verified until you run the commands locally.
