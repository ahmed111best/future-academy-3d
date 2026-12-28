# Warshty — Neon Postgres + Cloudflare (free, no card)

Best no-card setup: **Neon** (durable Postgres, data survives redeploys) +
**Cloudflare Worker** (edge cache/proxy, no sleeping) in front of the Node
origin. Render free can stay as origin, or any Node host.

## 1) Neon (database)
1. Create a free Neon project (no card), copy its connection string.
2. On the host set env `DATABASE_URL` to that string (secret, never commit).
3. Migrate existing data once:
   `DATABASE_URL=... DATA_DIR=./data node scripts/migrate-to-neon.mjs`
   (add `--dry-run` first to preview; `--force` only to overwrite Neon).
4. Restart. Server log shows `storage: postgres`. Without `DATABASE_URL`
   it falls back to the JSON file automatically.

State is one JSONB row (`warshty_state`), saves debounced/serialized.
Admin device binding, recovery codes, sessions and `ADMIN_SETUP_TOKEN`
setup lock all persist in Neon — a host wipe can no longer reopen setup.

## 2) Cloudflare (edge)
1. `npx wrangler login`
2. `npx wrangler secret put ORIGIN_URL` → origin URL, no trailing slash.
3. `npx wrangler deploy` (uses `wrangler.toml` + `cloudflare/worker.js`).
Static assets are cached at the edge; `/api/*` and HTML always go to origin,
so the login lock is never bypassed. Do NOT deploy `dist/` to Cloudflare
Pages alone — that would serve the app without auth.

## Env vars
See `.env.example`: `DATABASE_URL`, `DATA_DIR`, `ADMIN_SETUP_TOKEN`, `PORT`.

## Limits (free tiers, Dec 2026)
Neon free ~1GB/project, scales to zero when idle (first query wakes it).
Cloudflare Workers free ~100k requests/day. Enough for a school workshop;
upgrade path is paid Neon/Workers without code changes.
