// Althas Sync on your own computer: node src/node.js   (Node 22.13 or newer, PORT and DATA can be set)
import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { WebSocketServer } from 'ws';
import { existsSync } from 'node:fs';
import { Room, handle, roomOf } from './room.js';

const DATA = process.env.DATA || 'althas.sqlite', rooms = new Map();
function open(id) { // '' = the party, otherwise a private room with its own file
  if (!rooms.has(id)) { const sql = new DatabaseSync(id ? DATA.replace(/(\.[^./]*)?$/, '-' + id + '$1') : DATA), cache = new Map(); sql.exec('PRAGMA journal_mode = WAL'); rooms.set(id, { all: new Set(), room: new Room({ run: (q, ...a) => { if (!cache.has(q)) cache.set(q, sql.prepare(q)); return cache.get(q).all(...a); }, size: () => { const v = (p) => Number(Object.values(sql.prepare('PRAGMA ' + p).get())[0]); return (v('page_count') - v('freelist_count')) * v('page_size'); } }) }); }
  return rooms.get(id);
}
const known = (id) => id === '' || rooms.has(id) || existsSync(DATA.replace(/(\.[^./]*)?$/, '-' + id + '$1'));
const server = http.createServer(async (q, r) => {
  try {
    const parts = []; let n = 0; for await (const c of q) { n += c.length; if (n > 2e6) { r.writeHead(413); r.end(); return; } parts.push(c); }
    const id = roomOf(q.url); if (id === null || !known(id)) { r.writeHead(404); r.end(); return; }
    const res = await handle(open(id).room, new Request('http://x' + q.url, { method: q.method, headers: q.headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(q.method) ? undefined : Buffer.concat(parts) }), (x) => (known(x) ? open(x).room.db.size() : 0)); if (q.method === 'DELETE' && res.status === 200) for (const w of open(id).all) w.close(4401, 'given back');
    r.writeHead(res.status, Object.fromEntries(res.headers)); r.end(Buffer.from(await res.arrayBuffer()));
  } catch (e) { console.error(e); r.writeHead(500); r.end(); }
});
const wss = new WebSocketServer({ server, handleProtocols: () => 'althas', maxPayload: 2e6 }), wrap = (s) => ({ send: (b) => { if (s.readyState === 1) s.send(b); } });
wss.on('connection', async (ws, req) => {
  const [, token, claim, member] = (req.headers['sec-websocket-protocol'] || '').split(',').map((x) => x.trim()), early = [], id = roomOf(req.url); let ok = null, room, all = new Set();
  const take = (m) => { try { room.message(wrap(ws), [...all].filter((x) => x !== ws).map(wrap), m); } catch (e) { console.error(e); ws.close(1011); } };
  ws.on('message', (m, bin) => { if (!bin) return; if (ok) take(m); else if (ok === null) early.push(m); });
  ws.on('close', () => all.delete(ws)); ws.on('error', () => {});
  const may = id === '' ? claim === 'claim' : claim === 'claim' && (await open('').room.allowed(member, false)); if (id === null || (!known(id) && !may)) { ok = false; ws.close(4401, 'wrong key'); return; }
  ({ room, all } = open(id)); ok = await room.allowed(token, may); if (!ok) { ws.close(4401, 'wrong key'); return; }
  all.add(ws); early.forEach(take);
});
server.listen(Number(process.env.PORT) || 8790, () => console.log('Althas Sync on port ' + server.address().port));
