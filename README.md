# Nourish

A mobile-first nutrition and micronutrient tracker built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, and Supabase.

Nourish organizes foods by meal, tracks nutrient totals against personalized daily targets, and stores each user’s profile and diary privately. Open Food Facts lookups are proxied by authenticated Supabase Edge Functions rather than called directly from the browser.

## Features

- Today dashboard with date navigation, calorie ring, macro progress, and meal-by-meal entries.
- Nutrient breakdown grouped into six categories, with target progress and food-source inspection.
- Food search and barcode lookup through the `searchFoods` and `lookupBarcode` Edge Functions.
- Food detail with editable gram amount, live scaled nutrient preview, and meal selection.
- Custom food entry with per-100 g nutrient values.
- Profile-based energy and macro targets using Mifflin–St Jeor, plus nutrient target overrides.
- Supabase email/password authentication and row-level security for profiles, logs, and custom foods.
- Responsive warm-paper and botanical-green interface with a native-shell presentation when `window.base44App` exists or `base44_native=1` is present in the URL.

## App structure

```text
src/
  integrations/supabase/client.ts  Supabase client
  lib/nutrients.ts                 Nutrient catalog and micronutrient coverage
  lib/nutrition.ts                 Target, scaling, totals, and date calculations
  pages/Index.tsx                  Main Nourish experience
  App.tsx                          Router and shared providers
  App.css                          Nourish interface styling
  globals.css                      Theme tokens and base styles
supabase/functions/
  searchFoods/index.ts             Authenticated Open Food Facts search proxy
  lookupBarcode/index.ts           Authenticated barcode lookup proxy
```

## Supabase setup

The app expects the Supabase project client configuration in `src/integrations/supabase/client.ts`. The database uses these public tables:

- `foods` — shared Open Food Facts cache and owner-only custom foods.
- `diary_logs` — user-owned food and nutrient snapshots.
- `user_profiles` — user-owned profile and custom target values.

Row-level security is enabled. Diary logs and profiles are restricted to their user; custom foods are restricted to their creator; shared food records are readable to signed-in and anonymous clients. Open Food Facts cache writes are performed by the Edge Functions with the server-side service role key.

The Edge Functions use Supabase’s `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` secrets. Never expose the service role key in browser code.

## Run locally

Install dependencies with the project’s package manager, then use the Vite scripts:

```sh
npm install
npm run dev
```

For a production build and local preview:

```sh
npm run build
npm run preview
```

## Nutrition calculations

Nutrient reference values and categories are centralized in `src/lib/nutrients.ts`. `src/lib/nutrition.ts` owns the frontend math, including profile-based targets, scaling from per-100 g values, summing logged snapshots, reversing a log to per-100 g values for edits, percentages, and local calendar-date keys.

The current target reference bucket intentionally does not adjust for age brackets, pregnancy, or lactation.

## Privacy

User profile and diary requests are scoped by Supabase RLS. Custom foods are private to their creator. Shared Open Food Facts cache records are not personal account data and are not deleted with an account.

## Native Android and iOS app

A separate Expo Router app lives in `mobile/`, while the existing web app remains at the project root. It includes native Today, Nutrients, Search, and Profile tabs, Supabase email/password sign-in with SecureStore-backed sessions, Expo Camera barcode scanning, and a SQLite food/diary cache with queued offline diary inserts. The mobile app reuses `src/lib/nutrients.ts` and `src/lib/nutrition.ts` so nutrient keys and calculations stay consistent across web and native.

See [`mobile/README.md`](mobile/README.md) for mobile-specific setup and behavior. This repository contains the Expo application source and configuration; store submissions and generated Android/iOS binaries are not included.

## Current scope notes

The web and native apps include the core logging, target, and search experiences. Native per-tab history stacks and transitions, recent/frequent food shortcuts, search pagination, account deletion, and custom-food editing are not currently included.
