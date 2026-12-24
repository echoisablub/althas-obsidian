// Althas Sync on your own computer: node src/node.js   (Node 22.13 or newer, PORT and DATA can be set)
import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { WebSocketServer } from 'ws';
import { Room, handle } from './room.js';

const sql = new DatabaseSync(process.env.DATA || 'althas.sqlite'); sql.exec('PRAGMA journal_mode = WAL');
const cache = new Map(), room = new Room({ run: (q, ...a) => { if (!cache.has(q)) cache.set(q, sql.prepare(q)); return cache.get(q).all(...a); } });
const server = http.createServer(async (q, r) => {
  try {
    const parts = []; let n = 0; for await (const c of q) { n += c.length; if (n > 2e6) { r.writeHead(413); r.end(); return; } parts.push(c); }
    const res = await handle(room, new Request('http://x' + q.url, { method: q.method, headers: q.headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(q.method) ? undefined : Buffer.concat(parts) }));
    r.writeHead(res.status, Object.fromEntries(res.headers)); r.end(Buffer.from(await res.arrayBuffer()));
  } catch (e) { console.error(e); r.writeHead(500); r.end(); }
});
const wss = new WebSocketServer({ server, handleProtocols: () => 'althas', maxPayload: 2e6 }), all = new Set(), wrap = (s) => ({ send: (b) => { if (s.readyState === 1) s.send(b); } });
wss.on('connection', async (ws, req) => {
  const [, token, claim] = (req.headers['sec-websocket-protocol'] || '').split(',').map((x) => x.trim()), early = []; let ok = null;
  const take = (m) => { try { room.message(wrap(ws), [...all].filter((x) => x !== ws).map(wrap), m); } catch (e) { console.error(e); ws.close(1011); } };
  ws.on('message', (m, bin) => { if (!bin) return; if (ok) take(m); else if (ok === null) early.push(m); });
  ws.on('close', () => all.delete(ws)); ws.on('error', () => {});
  ok = await room.allowed(token, claim === 'claim'); if (!ok) { ws.close(4401, 'wrong key'); return; }
  all.add(ws); early.forEach(take);
});
server.listen(Number(process.env.PORT) || 8790, () => console.log('Althas Sync on port ' + server.address().port));
