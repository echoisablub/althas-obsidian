// Althas Sync: one room = one party. Knows nothing about the notes: everything it stores was encrypted on the players' computers.
// Runs on Cloudflare (worker.js) and on any computer with Node (node.js). `db` offers run(sql, ...args) -> rows.
export const VERSION = 4; // 2: extra rooms for private folders, 3: calendar, 4: how full it is, tidying up
export const roomOf = (url) => { const r = new URL(url, 'http://x').searchParams.get('room'); return r === null ? '' : /^[0-9a-f]{24}$/.test(r) ? r : null; };
const MAX_MSG = 900 * 1024, MAX_PART = 1100 * 1024, MAX_PARTS = 32;
const te = new TextEncoder(), td = new TextDecoder();

// message = [4 bytes header length][JSON header][payload]
export function pack(head, body) {
  const h = te.encode(JSON.stringify(head)), b = body || new Uint8Array(0), out = new Uint8Array(4 + h.length + b.length);
  new DataView(out.buffer).setUint32(0, h.length); out.set(h, 4); out.set(b, 4 + h.length); return out;
}
export function unpack(buf) {
  const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf), n = new DataView(u.buffer, u.byteOffset).getUint32(0);
  return { head: JSON.parse(td.decode(u.subarray(4, 4 + n))), body: u.slice(4 + n) };
}
export async function sha(text) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(text)))].map((x) => x.toString(16).padStart(2, '0')).join(''); }

export class Room {
  constructor(db) {
    this.db = db;
    db.run('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)');
    db.run('CREATE TABLE IF NOT EXISTS log (seq INTEGER PRIMARY KEY AUTOINCREMENT, doc TEXT NOT NULL, data BLOB NOT NULL)');
    db.run('CREATE TABLE IF NOT EXISTS files (name TEXT, part INTEGER, parts INTEGER, data BLOB NOT NULL, PRIMARY KEY (name, part))');
  }
  owner() { const r = this.db.run("SELECT v FROM kv WHERE k = 'auth'"); return r.length ? r[0].v : null; }
  // The first key that arrives with claim = true owns the room, afterwards only that key gets in.
  // Extra rooms can only be opened by somebody of the party, worker.js and node.js check that first.
  async allowed(token, claim) {
    if (!token || token.length < 40) return false;
    const h = await sha(token), have = this.owner();
    if (have) return have === h;
    if (!claim) return false;
    this.db.run("INSERT OR IGNORE INTO kv (k, v) VALUES ('auth', ?)", h); return this.owner() === h;
  }
  last() { const r = this.db.run('SELECT MAX(seq) AS m FROM log'); return Number(r[0].m || 0); }
  // `me` = { send(bytes) }, `others` = the other connections
  message(me, others, buf) {
    if ((buf.byteLength || buf.length) > MAX_MSG + 4096) { me.send(pack({ t: 'error', text: 'too big' })); return; }
    const { head: h, body } = unpack(buf);
    if (h.t === 'hello') {
      const upto = this.last(); let since = Number(h.since) || 0;
      if (since > upto) { me.send(pack({ t: 'reset' })); since = 0; } // this storage is newer than the client's memory of it
      for (;;) {
        const rows = this.db.run('SELECT seq, doc, data FROM log WHERE seq > ? AND seq <= ? ORDER BY seq LIMIT 50', since, upto); if (!rows.length) break;
        for (const r of rows) { me.send(pack({ t: 'u', doc: r.doc, seq: Number(r.seq) }, new Uint8Array(r.data))); since = Number(r.seq); }
      }
      me.send(pack({ t: 'ready', seq: upto, v: VERSION }));
    } else if (h.t === 'u' && typeof h.doc === 'string' && body.length) {
      const r = this.db.run('INSERT INTO log (doc, data) VALUES (?, ?) RETURNING seq', h.doc.slice(0, 64), body), seq = Number(r[0].seq);
      me.send(pack({ t: 'ack', n: h.n, seq })); const m = pack({ t: 'u', doc: h.doc, seq }, body); for (const o of others) o.send(m);
    } else if (h.t === 'snap' && typeof h.doc === 'string' && body.length) { // one tidy state instead of many small steps
      this.db.run('INSERT INTO log (doc, data) VALUES (?, ?)', h.doc.slice(0, 64), body);
      this.db.run('DELETE FROM log WHERE doc = ? AND seq <= ?', h.doc.slice(0, 64), Number(h.upto) || 0);
    } else if (h.t === 'here') { const m = pack({ t: 'here' }, body); for (const o of others) o.send(m); }
    else if (h.t === 'ping') me.send(pack({ t: 'pong' }));
  }
  // The next session as a calendar file. The only thing here that is not encrypted, and only there if the party turned it on.
  setCal(id, text) { if (text.length > 20000 || (text && !text.startsWith('BEGIN:VCALENDAR'))) return false; this.db.run("DELETE FROM kv WHERE k = 'cal'"); if (text) this.db.run("INSERT INTO kv (k, v) VALUES ('cal', ?)", id + text); return true; }
  cal(id) { const r = this.db.run("SELECT v FROM kv WHERE k = 'cal'"); return r.length && r[0].v.startsWith(id + 'BEGIN') ? r[0].v.slice(id.length) : null; }
  // how full it is
  usage() { const one = (t) => { const r = this.db.run(`SELECT COUNT(*) AS n, COALESCE(SUM(LENGTH(data)), 0) AS b FROM ${t}`)[0]; return { n: Number(r.n), b: Number(r.b) }; }; return { size: this.db.size ? Number(this.db.size()) : 0, notes: one('log'), files: { ...one('files'), n: Number(this.db.run('SELECT COUNT(DISTINCT name) AS n FROM files')[0].n) } }; }
  names() { return this.db.run('SELECT DISTINCT name FROM files').map((r) => r.name); }
  // Pictures no note uses any more. A client names them, and only what was already named an hour before is thrown away, so nothing that is just being uploaded gets lost.
  tidy(list) {
    const ok = list.filter((n) => /^[0-9a-f]{64}$/.test(n)).slice(0, 5000), r = this.db.run("SELECT v FROM kv WHERE k = 'junk'"), was = r.length ? JSON.parse(r[0].v) : { at: 0, list: [] }; let gone = 0;
    if (was.at && Date.now() - was.at < 36e5) return 0; const old = new Set(was.list), left = []; for (const n of ok) if (old.has(n)) { this.db.run('DELETE FROM files WHERE name = ?', n); gone++; } else left.push(n);
    this.db.run("INSERT OR REPLACE INTO kv (k, v) VALUES ('junk', ?)", JSON.stringify({ at: Date.now(), list: left })); return gone;
  }
  wipe() { for (const t of ['log', 'files', 'kv']) this.db.run('DELETE FROM ' + t); }
  // pictures and other files, in encrypted parts
  has(name) { const r = this.db.run('SELECT COUNT(*) AS c, MAX(parts) AS p FROM files WHERE name = ?', name)[0]; return Number(r.c) > 0 && Number(r.c) === Number(r.p) ? Number(r.p) : 0; }
  put(name, part, parts, data) {
    if (!/^[0-9a-f]{64}$/.test(name) || !(part >= 0 && part < parts && parts <= MAX_PARTS) || !data.length || data.length > MAX_PART) return false;
    this.db.run('INSERT OR REPLACE INTO files (name, part, parts, data) VALUES (?, ?, ?, ?)', name, part, parts, data); return true;
  }
  get(name, part) { const r = this.db.run('SELECT data FROM files WHERE name = ? AND part = ?', name, part); return r.length ? new Uint8Array(r[0].data) : null; }
}

// the same small web interface everywhere
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, HEAD, PUT, POST, DELETE, OPTIONS' };
const text = (s, status, type) => new Response(s, { status: status || 200, headers: { ...CORS, 'Content-Type': type || 'text/plain; charset=utf-8' } });
// `sizeOf(id)` tells how big another room of the party is
export async function handle(room, req, sizeOf) {
  const url = new URL(req.url); if (req.method === 'OPTIONS') return text('');
  if (url.pathname === '/' ) return text('Althas Sync is running. ' + (room.owner() ? 'It already belongs to a party.' : 'It is free: open Obsidian, Settings, Althas, and paste this address.'));
  if (url.pathname === '/status') return text(JSON.stringify({ althas: VERSION, taken: !!room.owner() }), 200, 'application/json');
  const c = /^\/cal\/([0-9a-f]{40})\.ics$/.exec(url.pathname);
  if (c && req.method === 'PUT') { if (!(await room.allowed((req.headers.get('Authorization') || '').replace(/^Bearer /, ''), false))) return text('Wrong key', 401); return room.setCal(c[1], await req.text()) ? text('ok') : text('Refused', 400); }
  if (c) { const t = room.cal(c[1]); return t ? text(t, 200, 'text/calendar; charset=utf-8') : text('Not found', 404); }
  if (url.pathname === '/usage' || url.pathname === '/files' || url.pathname === '/room') {
    if (!(await room.allowed((req.headers.get('Authorization') || '').replace(/^Bearer /, ''), false))) return text('Wrong key', 401); const json = (o) => text(JSON.stringify(o), 200, 'application/json');
    if (url.pathname === '/usage') { const ids = (url.searchParams.get('ids') || '').split(',').filter((x) => /^[0-9a-f]{24}$/.test(x)).slice(0, 24), rooms = []; if (sizeOf && roomOf(req.url) === '') for (const id of ids) rooms.push({ id, size: Number(await sizeOf(id)) || 0 }); return json({ ...room.usage(), rooms }); }
    if (url.pathname === '/files') { if (req.method === 'POST') { let l = null; try { l = JSON.parse(await req.text()); } catch (e) { /* no list */ } return Array.isArray(l) ? json({ gone: room.tidy(l.map(String)) }) : text('Refused', 400); } return json(room.names()); }
    if (req.method === 'DELETE' && roomOf(req.url)) { room.wipe(); return text('ok'); } return text('Refused', 400); // only private rooms can be given back
  }
  const m = /^\/f\/([0-9a-f]{64})(?:\/(\d+))?$/.exec(url.pathname); if (!m) return text('Not found', 404);
  if (!(await room.allowed((req.headers.get('Authorization') || '').replace(/^Bearer /, ''), false))) return text('Wrong key', 401);
  if (req.method === 'PUT') return room.put(m[1], Number(m[2]), Number(url.searchParams.get('of')), new Uint8Array(await req.arrayBuffer())) ? text('ok') : text('Refused', 400);
  if (m[2] === undefined) return text(String(room.has(m[1])));
  const d = room.get(m[1], Number(m[2])); return d ? new Response(d, { headers: { ...CORS, 'Content-Type': 'application/octet-stream' } }) : text('Not found', 404);
}
