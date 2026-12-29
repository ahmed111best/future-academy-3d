# Warshty — Cloudflare Workers + Neon (full port, no Render)

Production runs entirely on **Cloudflare Workers**: the Worker serves the
built app (`dist/` via Workers Static Assets, `run_worker_first = true`)
only to authenticated users, and implements the whole API (auth, users,
bookings, progress, Google allowlist + OAuth, admin device binding) from
`lib/api-core.js`. State lives in **Neon Postgres** (`DATABASE_URL`, one
version-guarded JSONB row `warshty_state`). No Render origin, no sleeping.

## Deploy
1. `npm run build`
2. Secrets (once): `npx wrangler secret put DATABASE_URL`,
   `ADMIN_SETUP_TOKEN` (16+ random chars), `GOOGLE_CLIENT_ID`,
   `GOOGLE_CLIENT_SECRET`.
3. `npx wrangler deploy` → `https://warshty.<account>.workers.dev`
4. In Google Cloud OAuth client, add authorized origin
   `https://warshty.<account>.workers.dev` and redirect URI
   `https://warshty.<account>.workers.dev/api/auth/google/callback`
   (or set `GOOGLE_REDIRECT_URI` var). Remove the old Render redirect.
5. First open: create the sole admin with `ADMIN_SETUP_TOKEN`; that device
   becomes the bound admin device and 8 recovery codes are shown once.

## Data migration from Render/JSON
`DATABASE_URL=... DATA_DIR=./data node scripts/migrate-to-neon.mjs`
(`--dry-run` first; `--force` only to overwrite). Existing scrypt password
hashes verify on the Worker and are rehashed to PBKDF2 on login. Admin
device binding, recovery codes, sessions and the setup lock persist in
Neon, so a wiped host can never reopen admin setup. Without
`DATABASE_URL` the Worker fails closed (503) rather than using ephemeral
memory.

## Notes / limits (free tiers)
- Workers free ~100k requests/day; Neon free ~1GB, scales to zero
  (first query wakes it). Static assets: raw Godot/Unity wasm/data are
  excluded via `public/.assetsignore`; the Worker serves the `.gz`
  variants with `Content-Encoding: gzip`.
- Login rate limiting is per-isolate (best-effort at the edge).
- Node adapter (`npm start`) remains for local dev only, sharing the same
  API core; it is not needed in production.
