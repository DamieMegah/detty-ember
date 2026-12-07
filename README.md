# Ember
1. `npm i` and copy `.env.example` to `.env`.
2. Supabase: enable Anonymous sign-ins, run `supabase/schema.sql`, deploy `supabase/functions/notify` (secrets VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT). Generate keys with `npx web-push generate-vapid-keys`.
3. `npm run dev`, or deploy the build over HTTPS. Install from the browser menu (iOS: Share, then Add to Home Screen, required for push).
