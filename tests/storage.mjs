import assert from 'node:assert';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import {createJsonStore, createPostgresStore, createStore, normalizeDb} from '../storage.js';
let n = 0; const ok = (c, m) => { assert(c, m); console.log('ok', ++n, m); };

// JSON fallback round-trip
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'warshty-store-'));
const j1 = createJsonStore(dir); j1.db.users.push({id: '1', username: 'a'}); j1.save();
ok(createJsonStore(dir).db.users.length === 1, 'json store persists');
ok((await createStore({dataDir: dir, databaseUrl: ''})).kind === 'json', 'no DATABASE_URL -> json fallback');

// Postgres store with fake queryFn (no network/secrets)
let row = null; const calls = [];
const queryFn = async (sql, params) => {
  calls.push(sql.split(' ')[0]);
  if (sql.startsWith('SELECT')) return {rows: row ? [{data: row}] : []};
  if (sql.startsWith('INSERT')) { row = JSON.parse(params[0]); return {rows: []}; }
  return {rows: []};
};
const p1 = await createPostgresStore({queryFn, debounceMs: 0});
ok(p1.kind === 'postgres' && p1.db.users.length === 0, 'postgres empty state loads');
p1.db.users.push({id: '2', username: 'admin', role: 'admin'}); p1.db.setupDone = true;
await p1.flush();
ok(row.users[0].username === 'admin' && row.setupDone, 'postgres save upserts state');
const p2 = await createPostgresStore({queryFn, debounceMs: 0});
ok(p2.db.users.length === 1 && p2.db.setupDone, 'postgres reload restores state');
p2.db.bookings.push({id: 'b1'}); p2.save(); await p2.flush();
ok(row.bookings.length === 1, 'debounced save flushes');
ok(normalizeDb(null).users.length === 0 && normalizeDb({users: [1]}).bookings.length === 0,
  'normalize fills defaults');
console.log(`storage tests: ${n}/${n} passed`);
