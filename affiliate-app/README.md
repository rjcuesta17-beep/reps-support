# Project X — Affiliate App

A React Native (Expo) mobile app for **Project X Basketball** affiliates: share your
referral link, track clicks → trials → paid referrals, watch your commission grow,
and cash out. Built in a dark, athletic theme on the brand's violet accent to match
the Project X / Reps look.

## Screens

| Screen | What it does |
| --- | --- |
| **Onboarding** | The "how it works" 3-step flow (mirrors the affiliates site section). Replayable from Account. |
| **Home** | Balance hero, referral link (tap to copy), this-month stats, earnings chart, tier progress. |
| **Earnings** | Cash-out button (gated by payout threshold), referral list, payout history. |
| **Share** | Copy-ready captions, reel hooks, story CTAs — all pre-loaded with your link. |
| **Account** | Profile, program terms, performance tiers, support contact. |

## Run it

```bash
cd affiliate-app
npm install
npm start        # then press i (iOS sim), a (Android), or scan the QR in Expo Go
```

Requires [Node 18+](https://nodejs.org) and the [Expo Go](https://expo.dev/go) app
(or an iOS/Android simulator).

## ⚠️ Placeholder data & program terms

I couldn't reach `projectxbasketball.com/affiliates` (blocked by the network proxy),
so the affiliate **program terms are reasonable placeholders**. Update them in one place:

- **`src/data/program.ts`** — commission rate, cookie window, payout threshold/cadence,
  tiers, and the "how it works" copy. Everything else in the app reads from here.
- **`src/data/mock.ts`** — the sample affiliate, referrals, payouts, stats, and share copy.
- **`src/theme.ts`** — colors/spacing. Swap the accent hex if the real site differs.

## Wiring a real backend

`src/data/mock.ts` is shaped like a typical `affiliates` / `referrals` / `payouts`
schema, so it's a drop-in swap for a live API. A Supabase backend (auth + Postgres +
row-level security) would fit cleanly — replace the `mock` imports with fetch calls
and keep the same types.

## Notes

- No native modules beyond Expo defaults — runs in Expo Go with no custom build.
- The bar chart and progress bars are dependency-free (plain views), keeping the bundle small.
- Onboarding state is in-memory; persist with `@react-native-async-storage/async-storage`
  for production.
