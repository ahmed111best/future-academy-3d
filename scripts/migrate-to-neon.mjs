// Migrate Warshty JSON DB -> Neon Postgres.
// Usage: DATABASE_URL=postgres://... DATA_DIR=./data node scripts/migrate-to-neon.mjs [--dry-run] [--force]
// Refuses to overwrite a non-empty Neon state unless --force. No secrets printed.
import fs from 'node:fs';
import path from 'node:path';
import {createPostgresStore, normalizeDb} from '../storage.js';

const dry = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');
const dataDir = process.env.DATA_DIR || './data';
const file = path.join(dataDir, 'db.json');
if (!fs.existsSync(file)) { console.error(`No JSON DB at ${file}`); process.exit(1); }
const local = normalizeDb(JSON.parse(fs.readFileSync(file, 'utf8')));
const counts = d => ({users: d.users.length, bookings: d.bookings.length,
  adminDevices: d.adminDevices.length, setupDone: d.setupDone});
console.log('Local JSON:', counts(local));
if (dry) { console.log('Dry run only. Nothing written.'); process.exit(0); }
if (!process.env.DATABASE_URL) { console.error('Set DATABASE_URL (Neon connection string).'); process.exit(1); }
const store = await createPostgresStore({databaseUrl: process.env.DATABASE_URL, debounceMs: 0});
console.log('Neon current:', counts(store.db));
if (store.db.users.length && !force) {
  console.error('Neon already has users. Re-run with --force to overwrite.');
  await store.close(); process.exit(2);
}
Object.assign(store.db, local);
await store.flush();
const verify = await createPostgresStore({databaseUrl: process.env.DATABASE_URL});
console.log('Neon after migration:', counts(verify.db));
await verify.close(); await store.close();
console.log('Migration complete. Set DATABASE_URL on the host and restart.');
