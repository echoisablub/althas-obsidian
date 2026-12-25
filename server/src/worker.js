// Althas Sync on Cloudflare (free plan): one Durable Object with its own small database.
import { DurableObject } from 'cloudflare:workers';
import { Room, handle, roomOf } from './room.js';

export class Party extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.room = new Room({ run: (q, ...a) => ctx.storage.sql.exec(q, ...a).toArray(), size: () => ctx.storage.sql.databaseSize });
  }
  async fetch(req) {
    if ((req.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') { const r = await handle(this.room, req, (id) => this.env.PARTY.get(this.env.PARTY.idFromName('room:' + id)).size()); if (req.method === 'DELETE' && r.status === 200) for (const w of this.ctx.getWebSockets()) try { w.close(4401, 'given back'); } catch (e) { /* gone */ } return r; }
    const [, token, claim] = (req.headers.get('Sec-WebSocket-Protocol') || '').split(',').map((x) => x.trim());
    const ok = await this.room.allowed(token, claim === 'claim'), [client, server] = Object.values(new WebSocketPair());
    const res = () => new Response(null, { status: 101, webSocket: client, headers: { 'Sec-WebSocket-Protocol': 'althas' } });
    if (!ok) { server.accept(); server.close(4401, 'wrong key'); return res(); }
    this.ctx.acceptWebSocket(server); return res(); // sleeps for free while nobody types
  }
  size() { return this.ctx.storage.sql.databaseSize; }
  member(token) { return this.room.allowed(token, false); }
  webSocketMessage(ws, msg) {
    if (typeof msg === 'string') return;
    const wrap = (s) => ({ send: (b) => { try { s.send(b); } catch (e) { /* gone */ } } });
    try { this.room.message(wrap(ws), this.ctx.getWebSockets().filter((x) => x !== ws).map(wrap), msg); } catch (e) { console.error(e); try { ws.close(1011, 'error'); } catch (x) { /* gone */ } }
  }
  webSocketClose(ws, code) { try { ws.close(code === 1005 || code === 1006 ? 1000 : code); } catch (e) { /* gone */ } }
}

export default {
  async fetch(req, env) {
    const room = roomOf(req.url), party = env.PARTY.get(env.PARTY.idFromName('party')); if (room === '') return party.fetch(req); if (room === null) return new Response('Not found', { status: 404 });
    const [, token, claim, member] = (req.headers.get('Sec-WebSocket-Protocol') || '').split(',').map((x) => x.trim());
    if (claim === 'claim' && !(await party.member(member))) { const h = new Headers(req.headers); h.set('Sec-WebSocket-Protocol', 'althas, ' + token); req = new Request(req, { headers: h }); }
    return env.PARTY.get(env.PARTY.idFromName('room:' + room)).fetch(req);
  },
};
