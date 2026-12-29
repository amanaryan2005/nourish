# Nourish Mobile

Standalone Expo Router app for Android and iOS. The existing Vite web app remains in the project root; mobile code lives under `mobile/` and imports the same nutrient catalog and nutrition math from `src/lib`.

## Included

- Native bottom tabs for Today, Nutrients, Search, and Profile.
- Supabase email/password sign-in with the session stored using Expo SecureStore.
- Camera barcode scanning through Expo Camera and the authenticated Supabase barcode proxy.
- SQLite cache for searched foods and diary entries, plus a local pending-write queue for diary adds made while offline.
- Shared per-100 g nutrient scaling and personalized target calculations from the web app’s TypeScript modules.

## Expo setup

The Expo app configuration, camera permission text, Android/iOS identifiers, route layout, and Metro shared-source watch path are set up in this folder. Use the `start`, `android`, and `ios` scripts in this package with the Expo development workflow. A physical device must grant camera permission before scanning. The Supabase project must have the same authentication settings and Edge Functions as the web app.

## Local data

SQLite stores cached food results, the visible day’s diary entries, and queued diary additions. Server data remains in Supabase and continues to be protected by the existing row-level security rules.
