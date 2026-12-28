// Warshty storage layer.
// - Default: JSON file under DATA_DIR (atomic writes) — local/dev/Render trial.
// - Production: Neon Postgres when DATABASE_URL is set. Whole app state is
//   one JSONB row (warshty_state id=1); saves are debounced + serialized
//   upserts. State is small (users/bookings/sessions/progress), so this is
//   simple, durable, and survives ephemeral hosts. No secrets in code:
//   DATABASE_URL comes only from the host environment.
import fs from 'node:fs';
import path from 'node:path';

export const emptyDb = () => ({users: [], bookings: [], sessions: {}, progress: {},
  locked: false, setupDone: false, adminDevices: [], recoveryCodes: []});
export const normalizeDb = raw => ({...emptyDb(), ...(raw && typeof raw === 'object' ? raw : {})});

export function createJsonStore(dataDir) {
  fs.mkdirSync(dataDir, {recursive: true});
  const file = path.join(dataDir, 'db.json');
  let db = emptyDb();
  if (fs.existsSync(file)) {
    try { db = normalizeDb(JSON.parse(fs.readFileSync(file, 'utf8'))); }
    catch { throw new Error(`قاعدة البيانات تالفة: ${file}`); }
  }
  const save = () => {
    const tmp = `${file}.tmp-${process.pid}-${Date.now()}`;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
    fs.renameSync(tmp, file);
  };
  return {db, save, file, kind: 'json', flush: async () => {}, close: async () => {}};
}

export const STATE_TABLE_SQL = `CREATE TABLE IF NOT EXISTS warshty_state (
  id INTEGER PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
)`;
export const LOAD_SQL = 'SELECT data FROM warshty_state WHERE id = 1';
export const SAVE_SQL = `INSERT INTO warshty_state (id, data, updated_at)
  VALUES (1, $1::jsonb, now())
  ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;

// queryFn(sql, params) -> {rows:[...]} ; injectable for tests.
export async function createPostgresStore({databaseUrl, queryFn, debounceMs = 250} = {}) {
  let pool = null;
  let query = queryFn;
  if (!query) {
    const {default: pg} = await import('pg');
    pool = new pg.Pool({connectionString: databaseUrl, max: 5,
      ssl: /sslmode=require|neon\.tech/.test(databaseUrl) ? {rejectUnauthorized: true} : undefined});
    query = (sql, params) => pool.query(sql, params);
  }
  await query(STATE_TABLE_SQL);
  const res = await query(LOAD_SQL);
  const db = normalizeDb(res.rows?.[0]?.data);
  let timer = null, chain = Promise.resolve(), lastError = null;
  const persist = () => {
    const snapshot = JSON.stringify(db);
    chain = chain.then(() => query(SAVE_SQL, [snapshot]))
      .catch(e => { lastError = e; console.error('Postgres save failed:', e.message); });
    return chain;
  };
  const save = () => { // sync API used by server.js; write is debounced
    clearTimeout(timer);
    timer = setTimeout(persist, debounceMs);
    timer.unref?.();
  };
  const flush = async () => { clearTimeout(timer); await persist(); if (lastError) throw lastError; };
  return {db, save, kind: 'postgres', flush,
    close: async () => { await flush().catch(() => {}); await pool?.end(); }};
}

export async function createStore({dataDir, databaseUrl = process.env.DATABASE_URL || ''} = {}) {
  if (databaseUrl) return createPostgresStore({databaseUrl});
  return createJsonStore(dataDir);
}
