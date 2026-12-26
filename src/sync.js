// ===================== Althas sync: the shared folder, live, for the whole party =====================
// Text is a CRDT (Yjs), pictures are stored by content. Everything is encrypted here, the storage never sees a word. Only the shared folder is touched.
const { Y: Yjs, diff: fastDiff } = AlthasLib;
const SYNC_MAX = 25 * 1024 * 1024, SYNC_PART = 1000 * 1024, SYNC_SNAP = 80;
const SYNC_COLORS = ['#cba6f7', '#89b4fa', '#a6e3a1', '#fab387', '#f38ba8', '#94e2d5'];
const syncKeyOf = (p) => p.normalize('NFC').toLowerCase();
const syncB64 = (u) => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const syncUnb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const syncHex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const syncText = (d) => d.getText('t');
const syncState = (d) => Yjs.encodeStateAsUpdate(d);
const syncWait = (ms) => new Promise((r) => setTimeout(r, ms));
const syncPack = (head, body) => { const h = new TextEncoder().encode(JSON.stringify(head)), b = body || new Uint8Array(0), o = new Uint8Array(4 + h.length + b.length); new DataView(o.buffer).setUint32(0, h.length); o.set(h, 4); o.set(b, 4 + h.length); return o; };
const syncUnpack = (buf) => { const u = new Uint8Array(buf), n = new DataView(buf).getUint32(0); return { h: JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))), body: u.slice(4 + n) }; };
// "https://host#key", and "https://host#key~me" for another computer of the same person
function parseInvite(s) {
  const m = /(https?:\/\/[^\s#]+?)\/?#([A-Za-z0-9_-]{43})(?:~([A-Za-z0-9_-]+))?(?![A-Za-z0-9_~-])/.exec(String(s || '')); if (!m) return null; const o = { host: m[1], secret: m[2] };
  if (m[3]) { try { const [k, n, f] = JSON.parse(new TextDecoder().decode(syncUnb64(m[3]))); if (!/^[A-Za-z0-9_-]{43}$/.test(k) || !n) return null; o.dev = { k, n: String(n), f: safeName(f || n) }; } catch (e) { return null; } } return o;
}
// A property and a stored entry (map, board, bets) only make sense as a whole. If two people change the same one in the same moment, letters
// would mix ("2026" and "2026" become "22002266"). So these lines are swapped as a whole; then one of the two lines is left over, see syncTidy.
function syncLines(now, next) {
  const cut = (t) => t.match(/[^\n]*\n|[^\n]+$/g) || [], A = cut(now), B = cut(next), ids = new Map(), code = (l) => { let k = ids.get(l); if (!k) { k = ids.size + 1; if (k >= 0xd800) k += 0x800; ids.set(l, k); } return k; };
  const enc = (L) => { let o = ''; for (const l of L) { const k = code(l); if (k > 0xfffe) return null; o += String.fromCharCode(k); } return o; }, a = enc(A), b = enc(B); if (a === null || b === null) return null;
  const top = (L) => { if (L[0] !== '---\n') return 0; const e = L.findIndex((l, i) => i && /^---\s*$/.test(l)); return e < 0 ? 0 : e; }, ta = top(A), tb = top(B), whole = (l, i, t) => l.endsWith('\n') && ((i > 0 && i < t) || /^\s*\{"/.test(l));
  const out = [], put = (d, i, dw, iw) => { if (d === i) { if (d) out.push([0, d]); } else if (dw || iw) { if (d) out.push([-1, d]); if (i) out.push([1, i]); } else out.push(...fastDiff(d, i)); };
  const D = fastDiff(a, b); let i = 0, j = 0;
  for (let k = 0; k < D.length; k++) {
    const n = D[k][1].length; if (D[k][0] === 0) { out.push([0, A.slice(i, i + n).join('')]); i += n; j += n; continue; }
    let x = 0, y = 0; while (k < D.length && D[k][0] !== 0) { if (D[k][0] === -1) x += D[k][1].length; else y += D[k][1].length; k++; } k--;
    const o = A.slice(i, i + x), w = B.slice(j, j + y), ow = o.map((l, q) => whole(l, i + q, ta)), ww = w.map((l, q) => whole(l, j + q, tb));
    if (x === y && (ow.some(Boolean) || ww.some(Boolean))) o.forEach((l, q) => put(l, w[q], ow[q], ww[q])); else put(o.join(''), w.join(''), ow.some(Boolean), ww.some(Boolean)); i += x; j += y;
  }
  return out;
}
// Takes away what is left over when two people changed the same line at once. It only ever deletes, and everybody's computer picks the same line,
// so it does no harm when several do it together. Lists keep the names of both.
function syncTidy(doc) {
  const t = syncText(doc), text = t.toString(), cut = [], end = text.startsWith('---\n') ? text.indexOf('\n---', 3) : -1;
  if (end > 0) {
    const K = new Map(); let cur = null, at = 4; for (const l of text.slice(4, end + 1).match(/[^\n]*\n/g) || []) { const m = l.match(/^([^\s#'"-][^:]*):(?:\s|$)/), L = { a: at, b: at + l.length, s: l.trim() }; at = L.b; if (m) { cur = { a: L.a, b: L.b, key: L, items: [] }; if (!K.has(m[1])) K.set(m[1], []); K.get(m[1]).push(cur); } else if (cur) { cur.b = L.b; cur.items.push(L); } }
    for (const all of K.values()) {
      const lists = all.filter((x) => x.items.length && x.items.every((l) => l.s.startsWith('- '))), keep = lists[0] || all[all.length - 1], seen = new Set();
      if (all.length > 1) { let e = keep.b; for (const x of all) { if (x === keep) continue; if (lists.includes(x) && x.a === e) { cut.push([x.key.a, x.key.b]); keep.items.push(...x.items); e = x.b; } else cut.push([x.a, x.b]); } }
      if (lists.length) for (const l of keep.items) { if (seen.has(l.s)) cut.push([l.a, l.b]); seen.add(l.s); }
    }
  }
  const re = /^([ \t>]*(?:[-*+]|\d+[.)]) \[)([xX /-]{2,4})\]/gm; let m; while ((m = re.exec(text))) cut.push([m.index + m[1].length + 1, m.index + m[1].length + m[2].length]);
  if (!cut.length) return false; cut.sort((x, y) => y[0] - x[0]); doc.transact(() => { for (const [a, b] of cut) t.delete(a, b - a); }, 'tidy'); return true;
}
// Turns the text into `next` with the smallest possible edits
function syncApplyDiff(doc, next, origin) {
  const t = syncText(doc), now = t.toString(); if (now === next) return false; const D = (origin === 'x' && (now.startsWith('---\n') || next.startsWith('---\n') || now.includes('\n{"')) && syncLines(now, next)) || fastDiff(now, next);
  doc.transact(() => { let i = 0; for (const [op, s] of D) { if (op === 0) i += s.length; else if (op === -1) t.delete(i, s.length); else { t.insert(i, s); i += s.length; } } }, origin); return true;
}

// Repeats on `doc` what was typed between `before` and `after`, even if the text there has moved on
function syncCarry(doc, before, after, origin) {
  const t = syncText(doc), move = fastDiff(before, t.toString()), at = (p) => { let a = 0, b = 0; for (const [op, s] of move) { if (op === 1) { b += s.length; continue; } if (p <= a + s.length) return op === 0 ? b + p - a : b; a += s.length; if (op === 0) b += s.length; } return b; };
  const todo = []; let i = 0; for (const [op, s] of fastDiff(before, after)) { if (op === 1) todo.push([at(i), 0, s]); else { if (op === -1) todo.push([at(i), at(i + s.length) - at(i), '']); i += s.length; } } if (!todo.length) return false;
  doc.transact(() => { for (const [p, del, ins] of todo.reverse()) { if (del > 0) t.delete(p, del); if (ins) t.insert(p, ins); } }, origin); return true;
}

class SyncCrypto {
  static async make(secret) {
    const c = new SyncCrypto(), te = new TextEncoder(), raw = await crypto.subtle.importKey('raw', syncUnb64(secret), 'HKDF', false, ['deriveBits', 'deriveKey']);
    const p = (info) => ({ name: 'HKDF', hash: 'SHA-256', salt: te.encode('althas-sync'), info: te.encode(info) });
    c.token = syncHex(await crypto.subtle.deriveBits(p('auth'), raw, 256)); c.salt = syncHex(await crypto.subtle.deriveBits(p('names'), raw, 256));
    c.key = await crypto.subtle.deriveKey(p('notes'), raw, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); return c;
  }
  async seal(data, tag) { const iv = crypto.getRandomValues(new Uint8Array(12)), e = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(tag) }, this.key, data)), o = new Uint8Array(12 + e.length); o.set(iv); o.set(e, 12); return o; }
  async open(data, tag) { return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.subarray(0, 12), additionalData: new TextEncoder().encode(tag) }, this.key, data.subarray(12))); }
  async name(hash) { return syncHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(this.salt + hash))); }
}

// small memory on this computer, so nothing is lost offline
class SyncStore {
  static open(name) { return new Promise((ok, no) => { const r = indexedDB.open(name, 1); r.onupgradeneeded = () => { r.result.createObjectStore('docs', { keyPath: 'id' }); r.result.createObjectStore('kv'); }; r.onsuccess = () => { const s = new SyncStore(); s.db = r.result; ok(s); }; r.onerror = () => no(r.error); }); }
  all() { return new Promise((ok, no) => { const t = this.db.transaction(['docs', 'kv']), d = t.objectStore('docs').getAll(), k = t.objectStore('kv').get('state'); t.oncomplete = () => ok({ docs: d.result, state: k.result || {} }); t.onerror = () => no(t.error); }); }
  save(docs, state) { return new Promise((ok, no) => { const t = this.db.transaction(['docs', 'kv'], 'readwrite'); for (const d of docs) t.objectStore('docs').put(d); t.objectStore('kv').put(state, 'state'); t.oncomplete = () => ok(); t.onerror = () => no(t.error); }); }
  close() { this.db.close(); }
}

class Sync {
  constructor(plugin, boss, cfg) { this.boss = boss || null; this.own0 = cfg || null; this.guests = new Map(); this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.status = 'off'; this.people = new Map(); this.big = []; this.loaded = new WeakMap(); this.own = new Map(); this.born = new WeakMap(); this.held = new WeakSet(); this.watchers = new Set(); }
  config() { if (this.boss) return this.own0; try { return this.app.loadLocalStorage('althas-sync') || null; } catch (e) { return null; } } // kept outside the vault, so the key never ends up in a backup or on GitHub
  setConfig(v) { if (this.boss) { const c = this.boss.config(); if (c) c.rooms = (c.rooms || []).map((x) => (x.id === v.id ? v : x)); return this.boss.setConfig(c); } this.app.saveLocalStorage('althas-sync', v); return this.remember(v); }
  // Obsidian writes its local storage late, a crash right after joining would forget the invite. So it is also kept here.
  async remember(v) { try { const s = await SyncStore.open('althas-sync-' + (this.app.appId || 'vault')); if (v !== undefined) await s.save([], v || {}); const o = (await s.all()).state; s.close(); return o.secret ? o : null; } catch (e) { return null; } }
  all() { return [this, ...this.guests.values()]; }
  get theirs() { return !!this.boss && !this.own0.mine; } // a player's private folder in the DM's vault
  at(path) { const id = this.boss && this.own0.id; return id ? path + (path.includes('?') ? '&' : '?') + 'room=' + id : path; }
  say(status, detail) { this.status = status; this.detail = detail || ''; (this.boss || this).watchers.forEach((w) => w()); }
  inside(p) { return p.startsWith(this.root + '/') && !/(^|\/)(_to_delete|\.[^/]*)(\/|$)/.test(p.slice(this.root.length + 1)); }
  // A private folder has another name in the DM's vault, so its paths travel as "~/...".
  wire(p) { return this.boss ? '~' + p.slice(this.root.length) : p; }
  pathOf(v) { const p = v.get('p'); return this.boss ? (/^~\/(?!.*(^|\/)\.\.?(\/|$))/.test(p) ? this.root + p.slice(1) : '') : p; }
  file(p) { const f = this.app.vault.getAbstractFileByPath(p); return f instanceof TFile ? f : null; }
  get online() { return this.status === 'live'; }

  // ---------- start and stop ----------
  relayInTheWay(root) {
    const r = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins['system3-relay']; if (!r) return false;
    const list = []; try { const s = r.sharedFolders; if (s) (s.items ? s.items() : Array.from(s._set || s)).forEach((x) => list.push(x.path)); } catch (e) { /* other version */ }
    return this.app.vault.adapter.read(this.app.vault.configDir + '/plugins/system3-relay/data.json').then((t) => { for (const x of JSON.parse(t).sharedFolders || []) list.push(x.path); }).catch(() => {}).then(() => list.some((p) => p && (p === root || root.startsWith(p + '/') || p.startsWith(root + '/'))));
  }
  async start() {
    const cfg = this.config(); if (!cfg || this.on) return; this.on = true; this.root = cfg.folder || this.c.sharedRoot() || 'Shared'; this.gen = (this.gen || 0) + 1;
    try {
      if (await this.relayInTheWay(this.root)) { this.on = false; this.say('stopped', 'Relay is still syncing this folder. Two syncs on one folder would double your text, so switch Relay off first.'); return; }
      if (this.boss && cfg.mine && !this.app.vault.getAbstractFileByPath(this.root)) { this.on = false; this.say('stopped', 'The folder ' + this.root + ' is not there any more. Share your private folder again.'); return; }
      this.crypto = await SyncCrypto.make(cfg.secret); this.host = (this.boss || this).host = this.boss ? this.boss.host : cfg.host;
      const id = (await this.crypto.name('store')).slice(0, 16); this.store = await SyncStore.open('althas-sync-' + (this.app.appId || 'vault') + '-' + id + '-' + syncKeyOf(this.root));
      const { docs, state } = await this.store.all();
      this.seq = state.seq || 0; this.known = state.known || {}; this.hashes = state.hashes || {}; this.recs = new Map(); this.touched = new Set(); this.sentN = 0;
      for (const d of docs) this.rec(d.id, d);
      this.meta = this.rec('meta'); this.files = this.meta.doc.getMap('files'); this.reindex();
      this.files.observeDeep((ev, tr) => { this.reindex(); if (tr.origin === 'remote') this.later('reconcile', 250, () => this.job(() => this.reconcile())); });
      if (!this.boss) { this.desk = this.meta.doc.getMap('desk'); this.desk.observe(() => this.later('desk', 200, () => this.deskWork().catch((e) => console.error('Althas sync', e)))); } else this.eachView((v) => { this.loaded.set(v.editor.cm, v.file); this.born.set(v.editor.cm, v.editor.cm.state.doc.toString()); });
      if (!this.app.vault.getAbstractFileByPath(this.root)) await this.app.vault.createFolder(this.root).catch(() => {});
      this.first = !Object.keys(this.known).length; this.say('connecting');
      await this.job(() => this.scanLocal()); this.connect(); if (!this.boss) for (const x of cfg.rooms || []) this.openRoom(x);
    } catch (e) { console.error('Althas sync', e); this.on = false; this.say('stopped', String(e.message || e)); }
  }
  async stop() {
    for (const g of this.guests.values()) await g.stop(); this.guests.clear();
    if (!this.on) return; this.on = false; this.gen++; for (const k of Object.keys(this.timers || {})) clearTimeout(this.timers[k]); this.timers = {}; clearInterval(this.beat);
    for (const r of this.recs.values()) this.flush(r); await (this.out || Promise.resolve()).catch(() => {}); await this.queue; await this.save(); if (this.ws) { this.ws.onclose = null; this.ws.close(); this.ws = null; } this.store.close(); this.people.clear(); this.say('off');
  }
  later(k, ms, fn) { this.timers = this.timers || {}; clearTimeout(this.timers[k]); this.timers[k] = setTimeout(() => { delete this.timers[k]; if (this.on) fn(); }, ms); }
  job(fn) { const g = this.gen; this.queue = (this.queue || Promise.resolve()).then(() => (this.on && g === this.gen ? fn() : null)).catch((e) => { console.warn('Althas sync, trying again', e); this.later('reconcile', 3000, () => this.job(() => this.reconcile())); }); return this.queue; } // one thing at a time

  // ---------- documents ----------
  rec(id, saved) {
    let r = this.recs.get(id); if (r) return r;
    const doc = new Yjs.Doc(); r = { id, doc, base: null, dirty: false, n: 0, got: false, pend: [], ring: [] }; this.recs.set(id, r);
    if (saved) { Yjs.applyUpdate(doc, saved.state, 'remote'); r.base = saved.base || null; r.dirty = !!saved.dirty; r.n = saved.n || 0; r.got = true; }
    doc.on('update', (u, origin) => {
      r.got = true; this.touch(r); if (origin !== 'remote') { r.dirty = true; r.pend.push(u); this.later('flush' + id, 350, () => this.flush(r)); }
      if (id !== 'meta') this.changed(r, origin);
    });
    return r;
  }
  touch(r) { this.touched.add(r.id); this.later('save', 1000, () => this.save()); }
  async save() {
    if (!this.store || !this.touched) return; const ids = [...this.touched]; this.touched.clear();
    const docs = ids.map((i) => this.recs.get(i)).filter(Boolean).map((r) => ({ id: r.id, state: syncState(r.doc), base: r.base, dirty: r.dirty, n: r.n }));
    try { await this.store.save(docs, { seq: this.seq, known: { ...this.known }, hashes: { ...this.hashes } }); } catch (e) { ids.forEach((i) => this.touched.add(i)); if (this.on) console.error('Althas sync', e); }
  }
  reindex() {
    const map = new Map(), twins = []; this.files.forEach((v, id) => { if (v.get('d')) return; const k = syncKeyOf(this.pathOf(v)), o = map.get(k); if (!o) map.set(k, id); else { twins.push(o < id ? id : o); map.set(k, o < id ? o : id); } }); this.index = map; this.twins = twins;
  }
  idOf(p) { return this.index.get(syncKeyOf(p)); }
  // A rename by someone else may not have reached this disk yet: what lies here goes by the name it has here.
  idAt(p) { for (const id in this.known) if (this.known[id] === p) { const v = this.files.get(id); if (v && !v.get('d')) return id; } const id = this.idOf(p); return id && (!this.known[id] || this.known[id] === p || !this.file(this.known[id])) ? id : undefined; }
  disk(id) { const k = this.known[id]; return k && this.file(k) ? k : this.pathOf(this.files.get(id)); }

  // ---------- connection ----------
  connect() {
    if (!this.on) return; const gen = this.gen, ws = new WebSocket(this.host.replace(/^http/, 'ws') + this.at('/ws'), ['althas', this.crypto.token].concat((this.config() || {}).claim ? ['claim'].concat(this.boss ? [this.boss.crypto.token] : []) : [])); ws.binaryType = 'arraybuffer'; this.ws = ws; this.ready = false; let chain = Promise.resolve();
    const alive = () => this.ws === ws && gen === this.gen;
    ws.onopen = () => { this.heard = Date.now(); ws.send(syncPack({ t: 'hello', since: this.seq })); };
    ws.onmessage = (e) => { this.heard = Date.now(); chain = chain.then(() => (alive() ? this.receive(e.data) : null)).catch((x) => console.error('Althas sync', x)); };
    ws.onclose = (e) => {
      if (!alive()) return; this.ws = null; this.ready = false; this.people.clear(); clearInterval(this.beat); this.showCursors();
      if (e.code === 4401) { this.say('stopped', 'The key does not fit. Ask for a new invite.'); return; }
      this.tries = Math.min((this.tries || 0) + 1, 6); this.say('offline'); this.later('connect', 500 * 2 ** this.tries * (0.7 + Math.random() * 0.6), () => this.connect());
    };
    clearInterval(this.beat); this.beat = setInterval(() => { if (!alive()) return; if (Date.now() - this.heard > 70000) { ws.close(); if (ws.onclose) { const f = ws.onclose; ws.onclose = null; f({ code: 1006 }); } return; } if (Date.now() - this.heard > 25000 && ws.readyState === 1) ws.send(syncPack({ t: 'ping' })); this.prune(); }, 10000);
  }
  async receive(buf) {
    const { h, body } = syncUnpack(buf);
    if (h.t === 'u') {
      const r = this.rec(h.doc), data = await this.crypto.open(body, h.doc); await this.calm(r);
      Yjs.applyUpdate(r.doc, data, 'remote'); r.got = true; r.n++; if (r.id !== 'meta') { r.odd = true; if (this.status === 'live') this.straighten(400); } if (h.seq > this.seq) this.seq = h.seq; this.touch(r);
    } else if (h.t === 'ack') {
      if (h.seq > this.seq) this.seq = h.seq; const s = this.inflight.get(h.n); this.inflight.delete(h.n); if (!s) return; const r = s.r; r.n++;
      if (r.last === h.n && !r.pend.length) { r.dirty = false; this.touch(r); } if (r.n >= SYNC_SNAP) this.snapshot(r);
    } else if (h.t === 'reset') { this.seq = 0; for (const r of this.recs.values()) r.dirty = true; }
    else if (h.t === 'ready') {
      this.ready = true; this.tries = 0; this.inflight = new Map(); const c = this.config(); if (c && c.claim) { delete c.claim; this.setConfig(c); }
      this.say('busy'); await this.job(() => this.reconcile(true)); for (const r of this.recs.values()) if (r.dirty) this.push(r, syncState(r.doc));
      await this.out; if (this.ready) this.say('live'); this.straighten(1500); this.sendHere(true); this.later('backup', 5000, () => this.backup()); this.later('tidy', 90000, () => this.tidyUp().catch((x) => console.warn('Althas sync', x))); if (this.boss) this.boss.announce(this); else this.later('desk', 300, () => this.deskWork().catch((e) => console.error('Althas sync', e)));
    } else if (h.t === 'here') { const p = JSON.parse(new TextDecoder().decode(await this.crypto.open(body, 'here'))), fresh = !this.people.has(p.id); if (p.bye) this.people.delete(p.id); else this.people.set(p.id, { ...p, at: Date.now() }); if (fresh && !p.bye) this.sendHere(true); if (!this.boss && this.isMe(p)) this.later('twin', 1500, () => this.twin()); this.showCursors(); this.watchers.forEach((w) => w()); }
    else if (h.t === 'error') console.error('Althas sync: storage says', h.text);
  }
  // only while connected: in the middle of catching up, the notes are not complete yet
  straighten(ms) { this.later('odd', ms, () => { if (!this.ready || this.status !== 'live') return; for (const r of this.recs.values()) if (r.odd) { r.odd = false; try { syncTidy(r.doc); } catch (e) { console.error('Althas sync', e); } } }); }
  flush(r) { if (!r.pend.length) return; if (!this.ready) return; const u = r.pend.length === 1 ? r.pend[0] : Yjs.mergeUpdates(r.pend); r.pend = []; this.push(r, u); }
  push(r, u) {
    r.pend = r.pend.filter(() => false); const n = ++this.sentN; r.last = n; const ws = this.ws; this.inflight.set(n, { r });
    this.out = (this.out || Promise.resolve()).then(async () => { const d = await this.crypto.seal(u, r.id); if (this.ws === ws && ws && ws.readyState === 1) ws.send(syncPack({ t: 'u', doc: r.id, n }, d)); }).catch((e) => console.error('Althas sync', e)); return this.out;
  }
  snapshot(r) { r.n = 0; const upto = this.seq, u = syncState(r.doc), ws = this.ws; this.out = this.out.then(async () => { const d = await this.crypto.seal(u, r.id); if (this.ws === ws && ws && ws.readyState === 1) ws.send(syncPack({ t: 'snap', doc: r.id, upto }, d)); }).catch(console.error); }
  async web(path, method, body) { const r = await obsidian.requestUrl({ url: this.host + this.at(path), method: method || 'GET', body, contentType: body ? 'application/octet-stream' : undefined, headers: { Authorization: 'Bearer ' + this.crypto.token }, throw: false }); if (r.status !== 200) throw new Error('Storage answered ' + r.status); return r; }

  // ---------- how full the storage is ----------
  async usage() {
    if (!this.ready) throw new Error('Not connected right now.'); const ids = [...this.desk.keys()].filter((k) => /^(room|own):/.test(k)).map((k) => k.split(':')[1]), r = await obsidian.requestUrl({ url: this.host + '/usage?ids=' + ids.join(','), headers: { Authorization: 'Bearer ' + this.crypto.token }, throw: false }); if (r.status === 404) throw new Error('The storage is an older version and cannot tell yet.'); if (r.status !== 200) throw new Error('The storage did not answer.');
    const u = r.json, priv = u.rooms.reduce((a, x) => a + x.size, 0); return { total: u.size + priv, party: u.size, priv, rooms: u.rooms.length, notes: u.notes.b, files: u.files.b, pictures: u.files.n, biggest: Math.max(u.size, ...u.rooms.map((x) => x.size)) };
  }
  // once a day: pictures that were replaced or deleted everywhere
  async tidyUp() {
    if (!this.ready || this.theirs) return; const k = 'althas-tidy-' + (this.boss ? this.own0.id : 'party'), day = new Date().toISOString().slice(0, 10); if (this.app.loadLocalStorage(k) === day) return;
    const use = new Set(); for (const v of this.files.values()) if (!v.get('d') && v.get('h')) use.add(await this.crypto.name(v.get('h'))); let have; try { have = (await this.web('/files')).json; } catch (e) { return; } if (!this.ready || this.status !== 'live') return;
    await this.web('/files', 'POST', new TextEncoder().encode(JSON.stringify(have.filter((n) => !use.has(n)))).buffer); this.app.saveLocalStorage(k, day);
  }

  // ---------- the vault ----------
  async scanLocal() { // what changed on this computer while Obsidian was closed
    for (const id of Object.keys(this.known)) { const v = this.files.get(id); if (!v || v.get('d')) continue; const f = this.file(this.known[id]); if (f && v.get('k') === 't' && this.known[id] === this.pathOf(v)) await this.syncFile(id); }
  }
  createEntry(f, text, hash) {
    const id = syncB64(crypto.getRandomValues(new Uint8Array(12))), v = new Yjs.Map(); this.known[id] = f.path;
    if (text !== null) { const r = this.rec(id); r.doc.transact(() => { r.doc.getMap('m').set('v', 1); if (text) syncText(r.doc).insert(0, text); }, 'local'); this.based(r, syncState(r.doc)); if (this.ready) this.flush(r); }
    this.meta.doc.transact(() => { v.set('p', this.wire(f.path)); v.set('k', text !== null ? 't' : 'b'); if (hash) { v.set('h', hash); v.set('s', f.stat.size); } this.files.set(id, v); }, 'local'); this.touch(this.meta); return id;
  }
  isText(f) { return f.extension === 'md' && f.stat.size < 600 * 1024; }
  async reconcile(starting) {
    if (!this.ready) return; const V = this.app.vault;
    // two people made the same note at the same time: keep both
    for (const id of this.twins.slice()) {
      const v = this.files.get(id), p = this.pathOf(v), w = this.idOf(p), a = this.recs.get(id), b = this.recs.get(w); if (v.get('k') === 't' && !(a && a.got && b && b.got)) { this.later('reconcile', 2000, () => this.job(() => this.reconcile())); continue; }
      const same = v.get('k') === 't' ? !syncText(a.doc).length || syncText(a.doc).toString() === syncText(b.doc).toString() : v.get('h') === this.files.get(w).get('h');
      this.meta.doc.transact(() => { if (same) v.set('d', Date.now()); else v.set('p', this.wire(p.replace(/(\.[^./]*)?$/, ' (' + id.slice(0, 4) + ')$1'))); }, 'local'); if (this.known[id]) delete this.known[id];
    }
    const missing = []; if (starting) for (const id of Object.keys(this.known)) { const v = this.files.get(id); if (v && !v.get('d') && !this.file(this.known[id])) missing.push(id); }
    if (this.theirs) missing.forEach((id) => delete this.known[id]); else if (missing.length && missing.length <= 3) this.meta.doc.transact(() => missing.forEach((id) => { this.files.get(id).set('d', Date.now()); delete this.known[id]; }), 'local');
    else if (missing.length) { new Notice(missing.length + ' shared files were missing on this computer. They are being brought back, nothing was deleted for the others.', 12000); missing.forEach((id) => delete this.known[id]); }
    // gone for everyone: into this vault's own trash
    for (const [id, p] of Object.entries(this.known)) { const v = this.files.get(id); if (!v || !v.get('d')) continue; delete this.known[id]; const f = this.file(p); if (f && !this.idOf(p)) { try { if (v.get('k') === 't') await this.keep(p, await V.read(f), 'deleted'); await V.trash(f, false); } catch (e) { console.error(e); } } }
    const ids = [...this.index.entries()].map((x) => x[1]); let i = 0; const soon = [];
    for (const id of ids) {
      if (!this.on) return; const v = this.files.get(id), p = this.pathOf(v), old = this.known[id]; i++;
      if (!this.inside(p)) continue; // never write anywhere else
      if (this.status !== 'live' && i % 10 === 0) this.say(this.status, i + ' / ' + ids.length);
      if (old && old !== p && this.file(old) && !this.file(p)) { await this.folderFor(p); this.own.set(id, p); await V.rename(this.file(old), p).then(() => { this.known[id] = p; }, (e) => console.warn(e)); this.own.delete(id); this.touch(this.meta); }
      if (v.get('k') === 't') await this.syncFile(id); else soon.push(id);
    }
    // files nobody has yet
    for (const f of V.getFiles()) if (this.inside(f.path)) await this.addFile(f);
    let k = 0; for (const id of soon) { if (!this.on) return; if (++k % 5 === 0 && this.status !== 'live') this.say(this.status, 'pictures ' + k + ' / ' + soon.length); try { await this.syncBinary(id); } catch (e) { console.error('Althas sync', this.pathOf(this.files.get(id)), e); this.later('reconcile', 30000, () => this.job(() => this.reconcile())); } }
  }
  async folderFor(p) { const parts = p.split('/').slice(0, -1); for (let i = 1; i <= parts.length; i++) { const d = parts.slice(0, i).join('/'); if (!this.app.vault.getAbstractFileByPath(d)) await this.app.vault.createFolder(d).catch(() => {}); } }
  async addFile(f) {
    if (this.idAt(f.path) || this.idOf(f.path)) return; if (f.stat.size > SYNC_MAX) { if (!this.big.includes(f.path)) this.big.push(f.path); return; }
    if (this.isText(f)) { const t = await this.app.vault.read(f); if (!this.idAt(f.path) && !this.idOf(f.path) && this.file(f.path)) this.createEntry(f, t); return; }
    const h = await this.upload(f); if (h && !this.idOf(f.path)) { const id = this.createEntry(f, null, h); this.hashes[id] = { h, m: f.stat.mtime }; }
  }
  // Editors showing this note. Obsidian names the next note before its text has arrived, so only editors that finished loading count.
  views(path) { const out = []; this.app.workspace.iterateAllLeaves((l) => { const v = l.view, cm = v && v.editor && v.editor.cm; if (!cm || !v.file || v.file.path !== path || !v.getMode) return; if (v.getMode() !== 'source') { if (this.bound) this.bound.delete(cm); return; } if (this.loaded.get(cm) === v.file) out.push(cm); }); return out; }
  based(r, state, at) { r.base = state; r.baseAt = at || Date.now(); }
  onDisk(r, data) { for (let i = r.ring.length - 1; i >= 0; i--) if (r.ring[i].text === data && Date.now() - r.ring[i].at < 20000) { /* an echo of our own writing, not news */ this.based(r, r.ring[i].state, r.ring[i].at); this.touch(r); return true; } return false; }
  // Taking something back within a few seconds gives a text we have already seen. Written by a button or a checkbox in this app it is
  // still news, only a file that arrives late from outside (or from an editor saving behind) is an echo. So writes in the app are noted.
  watchWrites(p) {
    const V = this.app.vault, W = this.wrote = new Map(), pr = V.process, mo = V.modify, note = (f, t) => { if (f && this.on) W.set(f.path, { t, at: Date.now() }); };
    const editing = (f) => { let e = false; this.app.workspace.iterateAllLeaves((l) => { const v = l.view; if (v && v.file === f && v.getMode && v.getMode() === 'source') e = true; }); return e; };
    const np = function (f, fn, o) { return pr.call(V, f, (t) => { const n = fn(t); if (n !== t && !fn._sync) note(f, n); return n; }, o); }, nm = function (f, t, o) { if (!editing(f)) note(f, t); return mo.call(V, f, t, o); };
    V.process = np; V.modify = nm; p.register(() => { if (V.process === np) V.process = pr; if (V.modify === nm) V.modify = mo; });
  }
  isMine(path, data) { const w = this.wrote && this.wrote.get(path); if (!w || w.t !== data) return false; this.wrote.delete(path); return Date.now() - w.at < 20000; }
  // Brings text from this computer in. `base` is what the note looked like when we last touched it, so other people's newer lines survive.
  ingest(r, data) {
    const now = syncText(r.doc).toString(); if (data === now) { this.based(r, syncState(r.doc)); this.touch(r); return; } const own = this.isMine(this.disk(r.id), data); if (!own && this.onDisk(r, data)) return;
    if (!r.base) return data; this.merge(r, data, 'disk', own); return;
  }
  // `base` is always the state whose text is exactly what lies on the disk. New text from there is compared with it, never with a guess.
  // Only when two writes came faster than we could read, the state in between is looked up: the one `data` keeps the most of.
  nearest(r, data, since) {
    let best = null; const cost = (t) => fastDiff(t, data).reduce((n, d) => n + (d[0] === -1 ? d[1].length * 1e6 : d[0] ? d[1].length : 0), 0);
    if (r.base) { const d = new Yjs.Doc(); Yjs.applyUpdate(d, r.base); best = { state: r.base, c: cost(syncText(d).toString()) }; d.destroy(); }
    for (let i = r.ring.length - 1; i >= 0 && r.ring[i].at >= since && !(best && !best.c); i--) { const c = cost(r.ring[i].text); if (!best || c < best.c) best = { state: r.ring[i].state, c }; } return best && best.state;
  }
  merge(r, data, origin, own) {
    const from = new Yjs.Doc(); Yjs.applyUpdate(from, own ? r.base : this.nearest(r, data, Math.max(r.baseAt || Date.now(), Date.now() - 20000))); const news = syncApplyDiff(from, data, 'x'); if (news) { this.mark(r); this.based(r, syncState(from)); this.recall(r, data, r.base); r.ext = Date.now(); Yjs.applyUpdate(r.doc, r.base, origin); this.mark(r); this.touch(r); } from.destroy(); return news;
  }
  // Looks at the file of an open note. True if somebody else (another plugin, another program) wrote to it.
  fromDisk(r) {
    r.look = (r.look || Promise.resolve()).then(async () => { const f = this.file(this.disk(r.id)); if (!f || !this.on) return false; const d = await this.app.vault.read(f); if (d === syncText(r.doc).toString()) { this.based(r, syncState(r.doc)); this.touch(r); return false; } if (this.onDisk(r, d) || !r.base) return false; return this.merge(r, d, 'disk'); }).catch((e) => { console.warn('Althas sync', e); return false; }); return r.look;
  }
  async syncFile(id) {
    const v = this.files.get(id), r = this.recs.get(id), p = v && !v.get('d') && this.disk(id); if (!r || !r.got || !p || !this.inside(p)) return; const V = this.app.vault; let f = this.file(p);
    if (!f) { if (this.known[id] === p && !this.ready) return; await this.folderFor(p); const t = syncText(r.doc).toString(); f = await V.create(p, t).catch(() => null); if (!f) return; this.based(r, syncState(r.doc)); this.known[id] = p; this.recall(r, t, r.base); this.touch(r); return; }
    this.known[id] = p; const vs = this.views(p);
    if (vs.length) { await this.fromDisk(r); vs.forEach((cm) => { if (!this.held.has(cm)) this.bind(cm, r); }); return; }
    const d = await V.read(f); if (d === syncText(r.doc).toString()) { this.mark(r); const b = syncState(r.doc); if (!r.base || b.length !== r.base.length || b.some((x, i) => x !== r.base[i])) { this.based(r, b); this.touch(r); } else r.baseAt = Date.now(); return; }
    let lost = null, state = null, wrote = ''; const put = (data) => { lost = this.ingest(r, data) || null; state = syncState(r.doc); return (wrote = syncText(r.doc).toString()); }; put._sync = true; await V.process(f, put);
    this.based(r, state); this.recall(r, wrote, state); this.touch(r); if (lost && lost.trim()) await this.keep(p, lost, 'before sync');
  }
  async hash(data) { return syncHex(await crypto.subtle.digest('SHA-256', data)); }
  async upload(f) {
    const data = await this.app.vault.readBinary(f), h = await this.hash(data), name = await this.crypto.name(h), parts = Math.max(1, Math.ceil(data.byteLength / SYNC_PART)); if (Number((await this.web('/f/' + name)).text) === parts) return h;
    for (let i = 0; i < parts; i++) { const e = await this.crypto.seal(new Uint8Array(data.slice(i * SYNC_PART, (i + 1) * SYNC_PART)), name + i); await this.web('/f/' + name + '/' + i + '?of=' + parts, 'PUT', e.buffer); } return h;
  }
  async download(h) {
    const name = await this.crypto.name(h), n = Number((await this.web('/f/' + name)).text); if (!n) throw new Error('Picture has not been uploaded yet'); const ps = [];
    for (let i = 0; i < n; i++) ps.push(await this.crypto.open(new Uint8Array((await this.web('/f/' + name + '/' + i)).arrayBuffer), name + i)); const o = new Uint8Array(ps.reduce((a, x) => a + x.length, 0)); let k = 0; for (const x of ps) { o.set(x, k); k += x.length; }
    if (await this.hash(o) !== h) throw new Error('Damaged download'); return o.buffer;
  }
  async syncBinary(id) {
    const v = this.files.get(id); if (!v || v.get('d')) return; const p = this.disk(id), want = v.get('h'), V = this.app.vault, f = this.file(p), last = this.hashes[id];
    const done = (file) => { this.hashes[id] = { h: want, m: file.stat.mtime }; this.known[id] = p; this.touch(this.meta); };
    if (!f) { const d = await this.download(want); await this.folderFor(p); done(await V.createBinary(p, d)); return; }
    if (last && last.h === want && last.m === f.stat.mtime) return; const data = await V.readBinary(f), h = await this.hash(data); if (h === want) { done(f); return; }
    if (last && last.h === want) { const n = await this.upload(f); this.hashes[id] = { h: n, m: f.stat.mtime }; this.meta.doc.transact(() => { v.set('h', n); v.set('s', f.stat.size); }, 'local'); return; } // changed here
    const d = await this.download(want); if (!last || last.h !== h) await this.keep(p, data, 'before sync'); await V.modifyBinary(f, d); done(this.file(p));
  }

  // ---------- open editors ----------
  bind(cm, r) {
    this.bound = this.bound || new WeakMap(); if (this.bound.get(cm) === r && cm.state.doc.toString() === syncText(r.doc).toString()) return;
    if (this.bound.get(cm) !== r) { // the editor's text comes from the disk, plus what was typed in this moment. The disk itself stays `base`.
      const t = cm.state.doc.toString(), now = syncText(r.doc).toString(), born = this.born.get(cm); this.bound.set(cm, r); this.mark(r);
      if (t !== now && t !== born && !r.ring.some((x) => x.text === t)) {
        const old = r.ring.slice().reverse().find((x) => x.text === born);
        const state = old ? old.state : this.nearest(r, t, Date.now() - 20000);
        if (state) { const from = new Yjs.Doc(); Yjs.applyUpdate(from, state); syncApplyDiff(from, t, 'x'); Yjs.applyUpdate(r.doc, syncState(from), cm); from.destroy(); } else if (t.trim()) { console.warn('Althas sync: kept a copy of', this.disk(r.id)); this.keep(this.disk(r.id), t, 'before sync'); }
      }
    }
    this.paint(cm, r);
  }
  paint(cm, r) { const now = cm.state.doc.toString(), want = syncText(r.doc).toString(); this.mark(r); if (now === want) return; const ch = []; let i = 0; for (const [op, s] of fastDiff(now, want)) { if (op === 0) i += s.length; else if (op === -1) { ch.push({ from: i, to: i + s.length }); i += s.length; } else ch.push({ from: i, insert: s }); } cm.dispatch({ changes: ch, annotations: [this.remoteMark.of(true), this.cmState.Transaction.addToHistory.of(false)] }); }
  mark(r) { const text = syncText(r.doc).toString(), l = r.ring[r.ring.length - 1]; if (l && l.text === text) { l.at = Date.now(); return; } this.recall(r, text, syncState(r.doc)); }
  recall(r, text, state) { r.ring.push({ text, state, at: Date.now() }); if (r.ring.length > 120) r.ring.shift(); }
  viewOf(cm) { let hit = null; this.app.workspace.iterateAllLeaves((l) => { const v = l.view; if (!hit && v && v.editor && v.editor.cm === cm && v.file && v.getMode) hit = v; }); return hit; }
  whose(cm) { const v = this.viewOf(cm); return v && v.getMode() === 'source' && this.loaded.get(cm) === v.file ? v.file.path : null; }
  typed(cm, loaded) { // called for every change in any editor; `loaded` = Obsidian put in what another plugin wrote to the file
    if (!this.on || !this.index) return; const p = this.whose(cm); if (!p || !this.inside(p)) return; const id = this.idAt(p), r = id && this.recs.get(id); if (!r || !r.got) return; if (loaded && !(this.bound && this.bound.get(cm) === r)) this.born.set(cm, cm.state.doc.toString());
    if (this.held.has(cm)) return;
    if (this.bound && this.bound.get(cm) === r && loaded) {
      const put = cm.state.doc.toString(); this.held.add(cm); // wait a moment until we know what is really in the file
      this.fromDisk(r).then((ext) => {
        this.held.delete(cm); if (!this.on || this.bound.get(cm) !== r) return; const text = cm.state.doc.toString(), late = r.ext && Date.now() - r.ext < 2000;
        if (ext || late) { if (text !== put && syncCarry(r.doc, put, text, cm)) this.mark(r); } else if (syncApplyDiff(r.doc, text, cm)) this.mark(r); // properties edited by hand arrive like this
        this.paint(cm, r);
      }); return;
    }
    if (this.bound && this.bound.get(cm) === r) { if (syncApplyDiff(r.doc, cm.state.doc.toString(), cm)) this.mark(r); } else this.later('bind' + id, 50, () => this.job(() => this.syncFile(id)));
  }
  changed(r, origin) { // the text moved: show it in open editors, write it to the file otherwise
    const v = this.files && this.files.get(r.id); if (!v || v.get('d')) return; const p = this.disk(r.id), vs = this.views(p).filter((cm) => this.bound && this.bound.get(cm) === r);
    for (const cm of vs) if (cm !== origin && !this.held.has(cm)) { try { this.paint(cm, r); } catch (e) { console.error('Althas sync', e); this.later('bind' + r.id, 200, () => this.job(() => this.syncFile(r.id))); } }
    if (!vs.length || origin === 'remote') this.later('file' + r.id, vs.length ? 3000 : 250, () => this.job(() => this.syncFile(r.id)));
  }
  async calm(r) { const v = r.id !== 'meta' && this.files && this.files.get(r.id); if (!v) return; for (let i = 0; i < 40 && this.views(this.disk(r.id)).some((cm) => cm.composing); i++) await syncWait(120); } // do not disturb someone in the middle of an accent

  // ---------- who is here ----------
  sendHere(now) {
    this.later('here', now ? 30 : 500, async () => {
      if (!this.ready) return; const m = { id: this.me, name: this.plugin.settings.userName || 'Someone', color: SYNC_COLORS[[...(this.plugin.settings.userName || this.me)].reduce((a, c) => a + c.charCodeAt(0), 0) % SYNC_COLORS.length] };
      if (!this.boss) Object.assign(m, await this.badge()); const f = this.app.workspace.getActiveFile(); if (f && this.inside(f.path)) { const id = this.idAt(f.path), r = this.recs.get(id), cm = this.views(f.path)[0]; m.doc = id; if (cm && r && this.bound && this.bound.get(cm) === r) { const t = syncText(r.doc), s = cm.state.selection.main, rel = (i) => syncB64(Yjs.encodeRelativePosition(Yjs.createRelativePositionFromTypeIndex(t, Math.min(i, t.length)))); m.a = rel(s.anchor); m.h = rel(s.head); } }
      try { const ws = this.ws, d = await this.crypto.seal(new TextEncoder().encode(JSON.stringify(m)), 'here'); if (ws && ws.readyState === 1) ws.send(syncPack({ t: 'here' }, d)); } catch (e) { /* offline */ }
    });
  }
  prune() { let gone = false; for (const [k, p] of this.people) if (Date.now() - p.at > 100000) { this.people.delete(k); gone = true; } if (gone) { this.showCursors(); this.watchers.forEach((w) => w()); } if (Date.now() - (this.saidHere || 0) > 45000) { this.saidHere = Date.now(); this.sendHere(true); } }
  showCursors() {
    if (!this.setCursors || !this.on) return; this.app.workspace.iterateAllLeaves((l) => {
      const cm = l.view && l.view.editor && l.view.editor.cm, r = cm && this.bound && this.bound.get(cm); if (!r || !l.view.file) return;
      const list = []; for (const p of this.people.values()) if (p.doc === r.id && p.h && this.idAt(l.view.file.path) === r.id) { const at = (x) => { const a = Yjs.createAbsolutePositionFromRelativePosition(Yjs.decodeRelativePosition(syncUnb64(x)), r.doc); return a ? Math.min(a.index, cm.state.doc.length) : null; }; const h = at(p.h), a = at(p.a); if (h !== null && a !== null) list.push({ h, a, name: p.name, color: p.color }); }
      try { cm.dispatch({ effects: this.setCursors.of(list) }); } catch (e) { /* closing */ }
    });
  }
  editorParts() {
    let S, W; try { S = require('@codemirror/state'); W = require('@codemirror/view'); } catch (e) { return null; } const me = this; this.cmState = S; this.remoteMark = S.Annotation.define(); this.setCursors = S.StateEffect.define();
    class Flag extends W.WidgetType { constructor(n, c) { super(); this.n = n; this.c = c; } eq(o) { return o.n === this.n && o.c === this.c; } toDOM() { const s = document.createElement('span'); s.className = 'alx-cursor'; s.style.setProperty('--who', this.c); const l = document.createElement('span'); l.className = 'alx-name'; l.textContent = this.n; s.append(l); return s; } ignoreEvent() { return true; } }
    const field = S.StateField.define({
      create: () => W.Decoration.none,
      update(d, tr) {
        d = d.map(tr.changes);
        for (const e of tr.effects) if (e.is(me.setCursors)) {
          const rs = []; for (const p of e.value) { const a = Math.min(p.a, p.h), b = Math.max(p.a, p.h); if (b > a) rs.push(W.Decoration.mark({ class: 'alx-select', attributes: { style: '--who:' + p.color } }).range(a, b)); rs.push(W.Decoration.widget({ widget: new Flag(p.name, p.color), side: 1 }).range(p.h)); }
          d = W.Decoration.set(rs, true);
        }
        return d;
      },
      provide: (f) => W.EditorView.decorations.from(f),
    });
    const fresh = W.ViewPlugin.fromClass(class { constructor(view) { me.all().forEach((x) => x.fresh(view)); setTimeout(() => me.all().forEach((x) => x.opened(view)), 0); } update(u) { if (u.docChanged && !u.transactions.some((t) => t.annotation(me.remoteMark))) { const set = u.transactions.some((t) => t.isUserEvent('set')); me.all().forEach((x) => x.typed(u.view, set)); } if (u.selectionSet || u.docChanged) { for (const x of me.all()) if (x.on && x.ready && x.bound && x.bound.get(u.view)) x.sendHere(); } } });
    return [field, fresh];
  }
  giveBack() { this.later('back', 600, () => { new Notice('That note belongs to ' + this.root.split('/').pop() + '. It was put back.'); this.job(() => this.reconcile()); }); }
  eachView(fn) { this.app.workspace.iterateAllLeaves((l) => { const v = l.view; if (v && v.file && v.editor && v.editor.cm && v.getMode) fn(v); }); }
  fresh(cm) { const v = this.viewOf(cm); if (this.bound) this.bound.delete(cm); this.born.set(cm, cm.state.doc.toString()); if (v) this.loaded.set(cm, v.file); else this.loaded.delete(cm); } // runs at the moment the text is put in
  opened(cm) { if (!this.loaded.get(cm)) this.fresh(cm); if (!this.on || !this.index) return; const p = this.whose(cm); if (!p || !this.inside(p)) return; const id = this.idAt(p); if (id) this.job(() => this.syncFile(id)).then(() => this.showCursors()); }

  // ---------- safety copies, only on this computer ----------
  get safe() { return this.app.vault.configDir + '/althas-backup'; }
  async mk(dir) { const A = this.app.vault.adapter; let d = ''; for (const s of dir.split('/')) { d += (d ? '/' : '') + s; if (!(await A.exists(d))) await A.mkdir(d).catch(() => {}); } }
  async keep(path, data, why) { const d = new Date(), stamp = d.toISOString().slice(0, 19).replace('T', ' ').replace(/:/g, '-'), to = `${this.safe}/${why}/${stamp} ${path.split('/').pop()}`; await this.mk(this.safe + '/' + why); const A = this.app.vault.adapter; if (typeof data === 'string') await A.write(to, data); else await A.writeBinary(to, data); }
  async backup() {
    const A = this.app.vault.adapter, d0 = new Date(), day = new Date(d0 - d0.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), dir = this.safe + '/days/' + day, own = this.c.privateRoot(); if (await A.exists(dir + '/' + this.root)) return;
    for (const f of this.app.vault.getFiles()) if ((this.inside(f.path) || (!this.boss && own !== null && f.path.startsWith(own + '/'))) && ['md', 'canvas', 'base'].includes(f.extension)) { const to = dir + '/' + f.path; await this.mk(to.split('/').slice(0, -1).join('/')); await A.write(to, await this.app.vault.read(f)); }
    const days = (await A.list(this.safe + '/days')).folders.sort(); for (const old of days.slice(0, -7)) await A.rmdir(old, true).catch(() => {});
  }

  // ---------- private folders for the DM ----------
  // Every shared private folder is a room of its own with its own key. The key lies in the party's room, locked so that only the DM's computer can open it.
  isDm() { return /^(dm|gm)$/i.test((this.plugin.settings.userName || '').trim()); }
  dm() { return (this.desk && this.desk.get('dm')) || null; }
  meDm() { const c = this.config(), d = this.dm(); return !!(c && c.dm && d && d.pub === c.dm.pub); }
  async number(pub) { const h = await crypto.subtle.digest('SHA-256', syncUnb64(pub)), n = String(new DataView(h).getUint32(0) % 1e8).padStart(8, '0'); return n.slice(0, 4) + ' ' + n.slice(4); } // both see the same one
  myRoom() { return ((this.config() || {}).rooms || []).find((x) => x.mine); }
  tell(k, v) { this.meta.doc.transact(() => { if (v) this.desk.set(k, v); else this.desk.delete(k); }, 'local'); this.touch(this.meta); }
  async pairKey() { const k = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']); return { pub: syncB64(new Uint8Array(await crypto.subtle.exportKey('raw', k.publicKey))), key: await crypto.subtle.exportKey('jwk', k.privateKey) }; }
  async beDm() {
    const c = this.config(); c.dm = await this.pairKey(); await this.setConfig(c); this.tell('dm', { pub: c.dm.pub, at: Date.now() });
  }
  async lock(bits, a, b) { const x = new Uint8Array([...new Uint8Array(bits), ...a, ...b]); return crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', x), 'AES-GCM', false, ['encrypt', 'decrypt']); }
  async sealFor(pub, text) {
    const to = syncUnb64(pub), eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']), e = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey)), their = await crypto.subtle.importKey('raw', to, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const key = await this.lock(await crypto.subtle.deriveBits({ name: 'ECDH', public: their }, eph.privateKey, 256), e, to), iv = crypto.getRandomValues(new Uint8Array(12)); return [syncB64(e), syncB64(iv), syncB64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text))))].join('.');
  }
  async openSealed(t, mine) {
    const [e, iv, d] = t.split('.').map(syncUnb64), me = mine || this.config().dm, k = await crypto.subtle.importKey('jwk', me.key, { name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']), eph = await crypto.subtle.importKey('raw', e, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await this.lock(await crypto.subtle.deriveBits({ name: 'ECDH', public: eph }, k, 256), e, syncUnb64(me.pub)), d));
  }
  openRoom(x) { if (this.guests.has(x.id) || !this.on) return; const g = new Sync(this.plugin, this, x); g.me = this.me; g.cmState = this.cmState; g.remoteMark = this.remoteMark; g.setCursors = this.setCursors; this.guests.set(x.id, g); g.events(); g.start(); return g; }
  async shareMine() { // a player lets the DM in
    const d = this.dm(), folder = this.c.privateRoot(); if (!d) throw new Error('The DM has not joined yet.'); if (!folder) throw new Error('You have no private folder yet.');
    if ((await this.check(this.host)).althas < 2) throw new Error('The storage is still the old version. Update it first (Cloudflare does that by itself after a few minutes).');
    const old = this.myRoom(); if (old && !old.to) { const c = this.config(), g = this.guests.get(old.id); c.asked = true; c.rooms.find((y) => y.id === old.id).to = d.pub; await this.setConfig(c); if (g) { g.own0.to = d.pub; await this.announce(g); } else this.openRoom({ ...old, to: d.pub }); return; } // my computers already use it, now the DM gets the key too
    if (old) await this.closeMine(); const c = this.config(); c.asked = true; await this.setConfig(c); await this.newRoom(folder, d.pub);
  }
  async newRoom(folder, to) { const c = this.config(), x = { id: syncHex(crypto.getRandomValues(new Uint8Array(12))), secret: syncB64(crypto.getRandomValues(new Uint8Array(32))), folder, mine: true, claim: true, to: to || '' }; c.rooms = (c.rooms || []).concat(x); await this.setConfig(c); return this.openRoom(x); }
  async announce(g) {
    const x = g.own0; if (!x.mine || !this.desk || !this.ready || !g.ready) return; await this.pullMe(); if (this.guests.get(x.id) !== g) return;
    if (!x.to && !this.desk.has('own:' + x.id)) this.tell('own:' + x.id, 1); if (x.to && this.desk.has('own:' + x.id)) this.tell('own:' + x.id, null);
    if (x.to && !this.desk.has('room:' + x.id)) this.tell('room:' + x.id, { n: x.folder.split('/').pop(), to: x.to, k: await this.sealFor(x.to, x.secret) }); await this.tellMe(); this.watchers.forEach((w) => w());
  }
  async closeMine() { const x = this.myRoom(); if (!x) return; const g = this.guests.get(x.id); this.guests.delete(x.id); if (g) { await g.stop(); await g.web('/room', 'DELETE').catch(() => {}); } const c = this.config(); c.rooms = c.rooms.filter((y) => y.id !== x.id); await this.setConfig(c); this.tell('room:' + x.id, null); this.tell('own:' + x.id, null); }
  async unshare() { const x = this.myRoom(); if (!x) return; await this.closeMine(); if ((this.config() || {}).dev) await this.newRoom(x.folder, ''); this.watchers.forEach((w) => w()); } // the DM knows the old key, so my own computers move to a new one

  // ---------- the same person on several computers ----------
  // Only my computers know the key `dev.k`. With it they read one entry in the party's room that says where my private folder is right now.
  async devKey() { const k = this.config().dev.k; if (!this._dev || this._dev.k !== k) this._dev = { k, c: await SyncCrypto.make(k) }; return this._dev.c; }
  async devName() { const n = (await (await this.devKey()).name('me')).slice(0, 24); this._mark = n.slice(0, 12); return 'me:' + n; }
  plainMe() { const c = this.config(), x = this.myRoom(); return JSON.stringify({ r: x ? { id: x.id, secret: x.secret, to: x.to || '' } : null, dm: c.dm || null }); }
  async tellMe() {
    const c = this.config(); if (!c || !c.dev || !this.ready || !this.desk || !this.myRoom()) return; const t = this.plainMe(); if (t === c.dev.last) return; const k = await this.devName(), v = syncB64(await (await this.devKey()).seal(new TextEncoder().encode(t), 'me'));
    const d = this.config(); d.dev.last = t; d.dev.seen = v; await this.setConfig(d); this.tell(k, v);
  }
  async pullMe() { this.pulling = (this.pulling || Promise.resolve()).then(() => this.pullNow()).catch((e) => console.warn('Althas sync', e)); return this.pulling; }
  async pullNow() {
    let c = this.config(); if (!c || !c.dev || !this.desk) return; const v = this.desk.get(await this.devName()); if (!v || v === c.dev.seen) return; const t = new TextDecoder().decode(await (await this.devKey()).open(syncUnb64(v), 'me')), o = JSON.parse(t), cur = this.myRoom();
    if (o.r && cur && cur.id !== o.r.id) await this.closeMine(); c = this.config(); if (o.dm) c.dm = o.dm; c.dev.seen = v; c.dev.last = t; let x = null; c.rooms = c.rooms || [];
    if (o.r && cur && cur.id === o.r.id) { c.rooms.find((y) => y.id === o.r.id).to = o.r.to; const g = this.guests.get(o.r.id); if (g) g.own0.to = o.r.to; } else if (o.r) { x = { ...o.r, folder: this.c.privateRoot() || (cur && cur.folder) || c.dev.f, mine: true }; c.rooms.push(x); }
    await this.setConfig(c); if (x) { if (!this.app.vault.getAbstractFileByPath(x.folder)) await this.app.vault.createFolder(x.folder).catch(() => {}); this.openRoom(x); }
  }
  async deviceCode() {
    const folder = this.c.privateRoot(); if (folder === null) throw new Error('Your private folder is not there yet.'); if (!this.ready) throw new Error('For this you have to be connected.'); if ((await this.check(this.host)).althas < 2) throw new Error('The storage is still the old version. Update it first.');
    let c = this.config(); if (!c.dev) { c.dev = { k: syncB64(crypto.getRandomValues(new Uint8Array(32))) }; await this.setConfig(c); } if (!this.myRoom()) await this.newRoom(folder, '');
    for (let i = 0; ; i++) { const x = this.myRoom(), g = x && this.guests.get(x.id); if (g && g.status === 'live') { await this.announce(g); break; } if (i > 240) throw new Error('Your private folder is still being uploaded. Try again in a moment.'); await syncWait(250); }
    return this.invite() + '~' + syncB64(new TextEncoder().encode(JSON.stringify([this.config().dev.k, this.plugin.settings.userName || folder.split('/').pop(), folder.split('/').pop()])));
  }
  // this computer becomes another one of mine
  async adopt(dev, folder) {
    const s = this.plugin.settings, root = (folder || this.c.sharedRoot() || 'Shared').split('/').slice(0, -1).join('/'), now = this.c.privateRoot(), mine = now !== null && now.split('/').pop().toLowerCase() === dev.f.toLowerCase() ? now : this.c.join(root, dev.f); if (!this.app.vault.getAbstractFileByPath(mine)) await this.app.vault.createFolder(mine).catch(() => {}); s.userName = dev.n; s.privateFolder = mine; await this.plugin.saveSettings();
  }
  // Two computers with the same name find each other: each one says whether it is linked already, or gives a key under which it can be sent the device code.
  isMe(p) { return !!p.name && p.name.trim().toLowerCase() === String(this.plugin.settings.userName || '').trim().toLowerCase(); }
  async badge() { const c = this.config(); if (!c) return {}; if (c.dev) return { d: (await this.devName()).slice(3, 15) }; if (!this._pair) this._pair = await this.pairKey(); return { pub: this._pair.pub }; }
  async myOthers() { const mine = (await this.badge()).d, out = { linked: [], open: [], old: [], other: [] }; for (const p of this.people.values()) if (this.isMe(p)) (p.d ? (p.d === mine ? out.linked : out.other) : p.pub ? out.open : out.old).push(p); return out; }
  async twin() {
    if (!this.on || !this.ready || this.c.privateRoot() === null || !this.c.settled() || this.linking) { if (this.on && !this.linking && this.people.size) this.later('twin', 8000, () => this.twin()); return; } const t = await this.myOthers(); this.no = this.no || new Set(); this.watchers.forEach((w) => w());
    if (t.old.length && !this._toldOld) { this._toldOld = true; new Notice('You are on a second computer with an older Althas. Restart Obsidian there, then both can share your private folder.', 12000); }
    const p = t.open.find((x) => !this.no.has(x.pub)); if (p) { this.linking = new LinkModal(this, p); this.linking.open(); }
  }
  linkSlot(pub) { return crypto.subtle.digest('SHA-256', syncUnb64(pub)).then((h) => 'link:' + syncHex(h).slice(0, 24)); }
  async linkTo(p) { const code = await this.deviceCode(); this.tell(await this.linkSlot(p.pub), await this.sealFor(p.pub, code)); this.no.add(p.pub); this.sendHere(true); }
  async linkIn() { // my other computer sent me its device code
    if (!this._pair || (this.config() || {}).dev) return; const k = await this.linkSlot(this._pair.pub), v = this.desk.get(k); if (!v || this.asked === v) return; this.asked = v; let code; try { code = await this.openSealed(v, this._pair); } catch (e) { this.tell(k, null); return; }
    if (this.linking) this.linking.close(); this.linking = new LinkModal(this, { pub: this._pair.pub }, code, () => this.tell(k, null)); this.linking.open();
  }
  names() { const out = new Set(); for (const p of this.people.values()) out.add(this.isMe(p) ? (p.d && (this.config() || {}).dev && this._mark === p.d ? 'your other computer' : p.name + ' on another computer, not linked') : p.name); return [...out]; }
  get players() { return [...this.guests.values()].filter((g) => g.theirs && g.root); }
  hides(path) { return this.players.some((g) => path.startsWith(g.root + '/')); } // a player's notes never count as the DM's own
  deskWork() { this.desking = (this.desking || Promise.resolve()).then(() => this.deskNow()).catch((e) => console.error('Althas sync', e)); return this.desking; }
  async deskNow() {
    if (!this.on || !this.ready) return; await this.pullMe(); await this.linkIn(); if (this.isDm() && !this.dm()) await this.beDm();
    if (this.meDm()) {
      const have = (this.config().rooms || []).slice(), pub = this.config().dm.pub; let base = this.c.campaignRoot ? this.c.campaignRoot() || '' : '';
      for (const [k, v] of this.desk.entries()) {
        if (!k.startsWith('room:') || v.to !== pub || have.some((x) => x.id === k.slice(5))) continue;
        try { const id = k.slice(5), secret = await this.openSealed(v.k); let folder = this.c.join(base, 'Players/' + safeName(v.n)); if (have.some((x) => x.folder === folder) || this.app.vault.getAbstractFileByPath(folder)) folder += ' ' + id.slice(0, 4); if (!this.app.vault.getAbstractFileByPath(this.c.join(base, 'Players'))) await this.app.vault.createFolder(this.c.join(base, 'Players')).catch(() => {}); have.push({ id, secret, folder }); new Notice(v.n + ' shares the private folder with you. It is under Players.', 8000); } catch (e) { console.warn('Althas sync: a private folder could not be opened', e); }
      }
      for (const x of have.filter((y) => !y.mine && !this.desk.has('room:' + y.id))) { // taken back: our copy goes too
        const g = this.guests.get(x.id); this.guests.delete(x.id); if (g) await g.stop(); have.splice(have.indexOf(x), 1); const f = this.app.vault.getAbstractFileByPath(x.folder); if (f) await this.app.vault.trash(f, false).catch(console.error);
      }
      const c = this.config(); if (!c) return; c.rooms = have.map((x) => (c.rooms || []).find((y) => y.id === x.id) || x); await this.setConfig(c); for (const x of c.rooms) this.openRoom(x);
    }
    for (const g of [...this.guests.values()]) if (g.own0.mine && g.ready) await this.announce(g); await this.tellMe();
    this.watchers.forEach((w) => w()); this.offer();
  }
  offer() { // asked once, when there is a DM and a private folder
    const c = this.config(), d = this.dm(); if (!c || c.asked || !d || this.isDm() || this.meDm() || this.asking || (this.myRoom() || {}).to || this.c.privateRoot() === null || !this.c.settled()) return;
    const wish = this.plugin.settings.shareDm; // answered when the private area was made
    if (wish === false) { c.asked = true; this.setConfig(c); return; }
    if (wish === true) { this.asking = true; this.shareMine().then(() => new Notice('The DM can see your private area now, the other players cannot. To change it, click the cloud at the bottom right.', 10000)).catch((e) => { console.warn('Althas sync', e); this.later('desk', 60000, () => this.deskWork()); }).then(() => { this.asking = false; }); return; }
    this.asking = true; this.number(d.pub).then((n) => new ShareModal(this, n).open());
  }

  // ---------- events ----------
  events() {
    const p = this.plugin, V = this.app.vault, act = (f) => this.on && this.index && f instanceof TFile && this.inside(f.path);
    p.registerEvent(V.on('create', (f) => { if (act(f)) this.later('new' + f.path, 300, () => this.job(async () => { const g = this.file(f.path); if (!g || !this.ready) return; const id = this.idAt(g.path); if (!id) await this.addFile(g); else if (this.files.get(id).get('k') === 't') await this.syncFile(id); else await this.syncBinary(id); })); }));
    this.watchWrites(p);
    p.registerEvent(V.on('modify', (f) => { if (!act(f)) return; const id = this.idAt(f.path); if (!id) { if (this.ready) this.later('new' + f.path, 300, () => this.job(() => (this.file(f.path) ? this.addFile(f) : null))); return; } if (this.files.get(id).get('k') === 't') { const x = this.recs.get(id); if (x && this.views(f.path).some((cm) => this.bound && this.bound.get(cm) === x)) this.fromDisk(x); else this.later('mod' + id, 60, () => this.job(() => this.syncFile(id))); } else if (this.ready) this.later('mod' + id, 800, () => this.job(() => this.syncBinary(id))); }));
    p.registerEvent(V.on('rename', (f, old) => {
      if (!this.on || !this.index) return; const pre = old + '/', list = f instanceof TFile ? [[Object.keys(this.known).find((id) => this.known[id] === old) || this.idOf(old), f.path]] : Object.keys(this.known).filter((id) => this.known[id].startsWith(pre)).map((id) => [id, f.path + '/' + this.known[id].slice(pre.length)]);
      this.meta.doc.transact(() => { for (const [id, to] of list) { const v = id && this.files.get(id); if (!v || v.get('d')) continue; if (this.pathOf(v) === to || this.own.get(id) === to) { this.known[id] = to; continue; } if (this.inside(to)) { this.files.get(id).set('p', this.wire(to)); this.known[id] = to; } else { delete this.known[id]; if (this.theirs) this.giveBack(); else this.files.get(id).set('d', Date.now()); } } }, 'local');
      if (act(f) && !this.idAt(f.path)) this.later('new' + f.path, 300, () => this.job(() => (this.ready && this.file(f.path) ? this.addFile(this.file(f.path)) : null)));
    }));
    p.registerEvent(V.on('delete', (f) => { if (!act(f)) return; const id = this.idAt(f.path); if (id && this.known[id] && this.ready) this.later('del' + id, 400, () => { if (this.file(f.path)) return; delete this.known[id]; if (this.theirs) { this.giveBack(); return; } this.meta.doc.transact(() => this.files.get(id).set('d', Date.now()), 'local'); }); }));
    p.registerEvent(this.app.workspace.on('file-open', () => { if (this.online) this.sendHere(); }));
    p.registerEvent(this.app.workspace.on('layout-change', () => { if (this.on && this.index) this.later('layout', 400, () => { const f = this.app.workspace.getActiveFile(), id = f && this.inside(f.path) && this.idAt(f.path); if (id && this.files.get(id).get('k') === 't') this.job(() => this.syncFile(id)); }); }));
    p.registerDomEvent(window, 'online', () => { if (this.on && !this.ws) this.later('connect', 200, () => this.connect()); });
  }
  install() {
    const p = this.plugin; this.me = syncB64(crypto.getRandomValues(new Uint8Array(9)));
    const ext = this.editorParts(); if (ext) p.registerEditorExtension(ext); else return; this.events();
    p.registerEvent(this.app.workspace.on('quit', (t) => { if (this.on && t && t.addPromise) t.addPromise(this.stop()); }));
    p.register(() => { this.stop(); });
    if (p.registerObsidianProtocolHandler) p.registerObsidianProtocolHandler('althas-join', (q) => new SyncModal(this, q.i || '').open());
    p.addCommand({ id: 'sync', name: 'Sync with the party …', callback: () => new SyncModal(this).open() });
    const bar = p.addStatusBarItem(); bar.addClass('alx-bar', 'mod-clickable'); bar.onclick = () => new SyncModal(this).open();
    const LOOK = { live: ['cloud', 'Synced'], busy: ['refresh-cw', 'Syncing'], connecting: ['refresh-cw', 'Connecting'], offline: ['cloud-off', 'Offline, your notes are kept'], stopped: ['cloud-alert', 'Sync stopped'] };
    const draw = () => { const l = LOOK[this.status] || (this.c.sharedRoot() === null ? ['users', 'Join the party'] : null); bar.toggle(!!l); if (!l) return; bar.empty(); setIco(bar.createSpan({ cls: 'alx-ico' }), l[0]); const who = this.names(); bar.createSpan({ text: this.status === 'live' ? (who.length ? 'Synced with ' + who.join(', ') : l[1]) : l[1] + (this.status === 'busy' && this.detail ? ' ' + this.detail : '') }); bar.setAttribute('aria-label', this.detail || l[1]); };
    if (obsidian.Platform && obsidian.Platform.isMobile) this.mobile(LOOK);
    this.watchers.add(draw); this.app.workspace.onLayoutReady(() => { draw(); });
    this.app.workspace.onLayoutReady(() => setTimeout(async () => { if (!this.config()) { const c = await this.remember(); if (c) this.app.saveLocalStorage('althas-sync', c); } this.start(); }, 300));
  }
  // Phones and tablets have no status bar: a button to join, afterwards an icon in the menu
  mobile(LOOK) {
    const p = this.plugin; p.addRibbonIcon('cloud', 'Althas: sync with the party', () => new SyncModal(this).open()); let chip = null;
    const draw = () => { const l = this.config() ? ({ stopped: LOOK.stopped, offline: LOOK.offline })[this.status] : ['users', 'Join the party']; if (!l) { if (chip) chip.remove(); chip = null; return; } if (!chip) { chip = document.body.createDiv({ cls: 'alx-chip' }); chip.onclick = () => new SyncModal(this).open(); } chip.empty(); setIco(chip.createSpan({ cls: 'alx-ico' }), l[0]); chip.createSpan({ text: l[1] }); chip.toggleClass('is-cta', !this.config()); };
    this.watchers.add(draw); this.app.workspace.onLayoutReady(() => setTimeout(draw, 1200)); p.register(() => { if (chip) chip.remove(); });
  }
  invite() { const c = this.config(); return c ? c.host + '#' + c.secret : ''; }
  async check(host) { const r = await obsidian.requestUrl({ url: host + '/status', throw: false }); let j = null; try { j = r.json; } catch (e) { /* not ours */ } if (!j || !j.althas) throw new Error('No Althas storage answers at this address.'); return j; }
  async create(address, folder) { const host = address.trim().replace(/^(?!https?:)/, 'https://').replace(/[/#].*$/, (m) => (m.startsWith('//') ? m : '')).replace(/\/+$/, ''); const s = await this.check(host); if (s.taken) throw new Error('This storage already belongs to a party. Paste the invite instead.'); await this.stop(); await this.setConfig({ host, secret: syncB64(crypto.getRandomValues(new Uint8Array(32))), claim: true, folder: folder || undefined }); await this.start(); }
  async join(text, folder) { const i = parseInvite(text); if (!i) throw new Error('This is not a complete invite. Copy the whole line.'); await this.check(i.host); await this.stop(); if (i.dev) await this.adopt(i.dev, folder); await this.setConfig({ host: i.host, secret: i.secret, folder: folder || undefined, ...(i.dev ? { asked: true, dev: { k: i.dev.k, f: i.dev.f } } : {}) }); await this.start(); }
  // a computer that joined on its own before
  async merge2(text) { const i = parseInvite(text); if (!i || !i.dev) throw new Error('This is not a complete device code. Copy the whole line on your other computer.'); const c = this.config(); if (i.secret !== c.secret) throw new Error('This code belongs to another party.'); if (c.dev && c.dev.k === i.dev.k) throw new Error('This computer already belongs to you.'); await this.dropStarter(); await this.adopt(i.dev, c.folder); const c2 = this.config(); c2.asked = true; c2.dev = { k: i.dev.k, f: i.dev.f }; await this.setConfig(c2); this._dev = null; await this.deskWork(); this.sendHere(true); }
  // example notes that were made here by themselves and never touched must not come back on the other computer
  async dropStarter() {
    const C = this.c, sh = C.sharedRoot(), root = C.privateRoot(), V = this.app.vault; if (sh === null || root === null) return; const raw = new Set(); for (const f of V.getMarkdownFiles()) if (/\/Setup\/(Private|DM) Starter\//.test(f.path)) raw.add((await V.read(f)).trim());
    const list = []; for (const f of V.getMarkdownFiles()) if (f.path.startsWith(root + '/')) { const t = (await V.read(f)).trim(); if (t && raw.has(t)) list.push(f); } if (this.myRoom()) await this.closeMine(); for (const f of list) await V.trash(f, false).catch(() => {});
  }
  async leave() { await this.stop(); await this.setConfig(null); }
}

class SyncModal extends Modal {
  constructor(sync, invite) { super(sync.app); this.s = sync; this.given = invite || ''; }
  onOpen() { this.modalEl.addClass('alx-modal'); this.w = () => this.draw(); this.s.watchers.add(this.w); this.draw(); }
  onClose() { this.s.watchers.delete(this.w); }
  draw() {
    const s = this.s, on = !!s.config(), c = this.contentEl, sig = on ? s.status + s.detail + [...s.people.values()].map((p) => p.name).join() + (s.dm() ? s.dm().pub : '') + JSON.stringify(s.all().slice(1).map((g) => [g.root, g.status, g.detail])) + s.c.privateRoot() + [...s.people.values()].map((p) => p.d || '').join() + !!s.config().dev : 'new'; if (sig === this.sig) return; this.sig = sig; c.empty(); this.titleEl.setText('Sync with the party');
    if (!on) {
      c.createEl('p', { text: 'Only the shared folder is synced, live and encrypted. Your private folder stays on this computer, unless you share it with the DM.' }); let v = this.given;
      const err = createDiv({ cls: 'alx-err' }), run = (b, f) => async () => { err.setText(''); b.setDisabled(true); try { await f(); } catch (e) { err.setText(e.message || String(e)); } b.setDisabled(false); };
      new Setting(c).setName('Join').setDesc('Paste the invite you got, or the device code from your other computer.').addText((t) => { t.setPlaceholder('https://…#…').setValue(v).onChange((x) => { v = x; }); }).addButton((b) => b.setButtonText('Join').setCta().onClick(run(b, () => s.join(v))));
      let a = ''; const d = c.createEl('details'); d.createEl('summary', { text: 'I am setting it up for the party' }); new Setting(d).setName('Address of the storage').setDesc('For example althas-sync.name.workers.dev').addText((t) => t.onChange((x) => { a = x; })).addButton((b) => b.setButtonText('Start').onClick(run(b, () => s.create(a)))); c.append(err); return;
    }
    const names = s.names(); const T = { live: 'Everything is synced', busy: 'Syncing', connecting: 'Connecting', offline: 'Offline. Your notes are kept and sent later', stopped: 'Sync stopped', off: 'Off' };
    c.createEl('p', { cls: 'alx-state is-' + s.status, text: T[s.status] + (s.status === 'busy' && s.detail ? ': ' + s.detail : '') }); if (s.status === 'stopped') c.createEl('p', { cls: 'alx-err', text: s.detail }); c.createEl('p', { cls: 'alx-soft', text: names.length ? 'Here right now: ' + names.join(', ') : 'Nobody else is here right now.' });
    if (s.big.length) c.createEl('p', { cls: 'alx-soft', text: 'Too big to sync (over 25 MB): ' + s.big.map((x) => x.split('/').pop()).join(', ') });
    new Setting(c).setName('Invite').setDesc('Send it only to your party. Whoever has it can read and change the shared folder.').addButton((b) => b.setButtonText('Copy invite').setCta().onClick(async () => { await (window.activeWindow || window).navigator.clipboard.writeText(s.invite()); new Notice('Invite copied.'); }));
    if (s.status === 'stopped') new Setting(c).setName('Try again').addButton((b) => b.setButtonText('Connect').onClick(async () => { await s.stop(); await s.start(); }));
    this.privatePart(c); this.devicePart(c);
    new Setting(c).setName('Safety copies').setDesc('The last 7 days and everything that was replaced or deleted, only on this computer: ' + s.safe);
    new Setting(c).setName('Stop syncing here').setDesc('Your files stay where they are.').addButton((b) => b.setButtonText('Stop').onClick(async () => { await s.leave(); this.sig = ''; this.draw(); }));
  }
  devicePart(c) {
    const s = this.s; if (s.c.privateRoot() === null) return; const have = !!s.config().dev, set = new Setting(c).setName('My other computer').setDesc('To be yourself on a laptop and a PC, with the same private folder. Paste this code there instead of the invite. It opens your private folder, so keep it to yourself.'); const err = createDiv({ cls: 'alx-err' });
    const g = have && s.myRoom() && s.guests.get(s.myRoom().id), say = set.descEl.createDiv({ cls: 'alx-link' }); if (have) { const n = [...s.people.values()].filter((p) => s.isMe(p) && p.d === s._mark).length; say.setText('Linked' + (n ? ', and open there right now' : '') + '. Private folder: ' + (g ? T2[g.status] || g.status : 'coming') + (g && g.detail ? ' (' + g.detail + ')' : '')); } else if ([...s.people.values()].some((p) => s.isMe(p))) { say.addClass('is-off'); say.setText('Not linked yet: your private folders are two different ones.'); set.addButton((b) => b.setButtonText('Link now').setCta().onClick(() => { s.no = new Set(); this.close(); s.twin(); })); }
    set.addButton((b) => b.setButtonText('Copy device code').onClick(async () => { err.setText(''); b.setDisabled(true); b.setButtonText('One moment …'); try { const t = await s.deviceCode(); await (window.activeWindow || window).navigator.clipboard.writeText(t); new Notice('Device code copied. Only for your own computers.', 8000); } catch (e) { err.setText(e.message || String(e)); if (!err.isConnected) new Notice(e.message || String(e), 8000); } b.setDisabled(false); b.setButtonText('Copy device code'); }));
    if (!have) { let v = ''; const d = c.createEl('details'); d.createEl('summary', { text: 'I have a device code from my other computer' }); new Setting(d).setName('Device code').setDesc('The notes of the other computer win. What is only here is added, replaced notes are kept in the safety copies.').addText((t) => t.onChange((x) => { v = x; })).addButton((b) => b.setButtonText('Connect').onClick(async () => { err.setText(''); try { await s.merge2(v); new Notice('This computer is yours now, too.'); this.sig = ''; this.draw(); } catch (e) { err.setText(e.message || String(e)); } })); }
    c.append(err);
  }
  privatePart(c) {
    const s = this.s, d = s.dm(), mine = s.myRoom(), again = () => { this.sig = ''; this.draw(); }, go = (b, f) => async () => { b.setDisabled(true); try { await f(); } catch (e) { new Notice(e.message || String(e), 8000); } again(); };
    const num = (box) => { if (d) s.number(d.pub).then((n) => { box.createDiv({ cls: 'setting-item-description', text: (s.meDm() ? 'Your DM number: ' : 'Number of the DM: ') + n + '. Both of you must see the same one.' }); }); };
    if (s.meDm()) { const set = new Setting(c).setName('Private folders of the players').setDesc(s.players.length ? s.players.map((g) => g.root.split('/').pop() + (g.status === 'live' ? '' : ' (' + (g.detail || g.status) + ')')).join(', ') : 'Nobody shares one yet. Every player is asked once.'); num(set.infoEl); return; }
    if (s.isDm()) { new Setting(c).setName('You are not the DM on this computer').setDesc('Another computer is. If you changed computers, take over. The players then have to share again.').addButton((b) => b.setButtonText('Take over').onClick(go(b, async () => { await s.beDm(); await s.deskWork(); }))); return; }
    const root = s.c.privateRoot(); if (root === null) return; const set = new Setting(c).setName('Your private folder').infoEl.parentElement, info = set.querySelector('.setting-item-info'), desc = info.querySelector('.setting-item-description'), ctl = set.querySelector('.setting-item-control');
    const btn = (t, cta, f) => { const b = ctl.createEl('button', { text: t, cls: cta ? 'mod-cta' : '' }); b.onclick = go({ setDisabled: (x) => { b.disabled = x; } }, f); };
    if (!d) desc.setText(root + (s.config().dev ? ' is only on your own computers. ' : ' stays on this computer. ') + 'You can share it with the DM as soon as the DM has joined.');
    else if (mine && mine.to === d.pub) { const g = s.guests.get(mine.id); desc.setText(mine.folder + ' is shared with the DM, nobody else sees it.' + (g && g.status === 'stopped' ? ' ' + g.detail : '')); num(info); btn('Take back', false, () => s.unshare()); }
    else { desc.setText(mine && mine.to ? 'There is a new DM. Share ' + root + ' again?' : root + (s.config().dev ? ' is only on your own computers. ' : ' stays on this computer. ') + 'The DM can read and write there if you share it.'); num(info); btn('Share with the DM', true, () => s.shareMine()); }
  }
}

const T2 = { live: 'synced', busy: 'syncing', connecting: 'connecting', offline: 'offline', stopped: 'stopped', off: 'off' };
class LinkModal extends Modal {
  constructor(sync, p, code, done) { super(sync.app); this.s = sync; this.p = p; this.code = code; this.done = done; }
  async onOpen() {
    const s = this.s, c = this.contentEl, name = s.plugin.settings.userName, n = await s.number(this.p.pub), root = s.c.privateRoot(); this.modalEl.addClass('alx-modal'); this.titleEl.setText(this.code ? 'Use your private folder here?' : 'Is that you?');
    c.createEl('p', { text: this.code ? `Your other computer is sending its private folder. After that both are the same, whatever you write on one shows up on the other.` : `${name} is open on a second computer, too. If that is you, both can have the same private folder.` });
    c.createEl('p', { cls: 'alx-soft', text: this.code ? 'Where both have the same note, the one from the other computer stays. The one from here goes to the safety copies. Notes that are only here are added.' : (s.config().dev ? '' : `Press Yes on the computer that has your real notes. Is that the other one? Then press it there. `) + `The other computer gets everything in ${root}, so only say yes if it is yours.` });
    c.createEl('p', { cls: 'alx-soft', text: `Number: ${n}. It must be the same on both.` }); const err = c.createDiv({ cls: 'alx-err' });
    new Setting(c).addButton((b) => b.setButtonText(this.code ? 'No' : 'Not me, or later').onClick(() => this.close())).addButton((b) => b.setButtonText(this.code ? 'Yes, use it here' : 'Yes, send my folder there').setCta().onClick(async () => {
      b.setDisabled(true); b.setButtonText('One moment …'); try { if (this.code) { await s.merge2(this.code); new Notice('Linked. Your private folder is loading.', 8000); } else { await s.linkTo(this.p); new Notice('Sent. Now say yes on the other computer.', 10000); } this.close(); } catch (e) { console.error('Althas sync', e); err.setText(e.message || String(e)); b.setDisabled(false); b.setButtonText('Try again'); }
    }));
  }
  onClose() { this.contentEl.empty(); if (this.s.linking === this) this.s.linking = null; if (this.done) this.done(); else (this.s.no = this.s.no || new Set()).add(this.p.pub); this.s.watchers.forEach((w) => w()); }
}

class ShareModal extends Modal {
  constructor(sync, number) { super(sync.app); this.s = sync; this.n = number; }
  onOpen() {
    const s = this.s, c = this.contentEl; this.modalEl.addClass('alx-modal'); this.titleEl.setText('Share your private folder with the DM?');
    c.createEl('p', { text: 'The DM can then read ' + s.c.privateRoot() + ' live, and write there, for example to slip you a note. The other players see nothing of it.' });
    c.createEl('p', { cls: 'alx-soft', text: 'Number of the DM: ' + this.n + '. Ask the DM to read out the number in the Sync window, it must be the same.' });
    const no = async () => { const k = s.config(); k.asked = true; await s.setConfig(k); this.close(); };
    new Setting(c).addButton((b) => b.setButtonText('Keep it private').onClick(no)).addButton((b) => b.setButtonText('Share with the DM').setCta().then((x) => setTimeout(() => x.buttonEl.focus(), 30)).onClick(async () => { b.setDisabled(true); try { await s.shareMine(); new Notice('The DM can see your private folder now. You can take it back in the Sync window.', 8000); this.close(); } catch (e) { new Notice(e.message || String(e), 8000); b.setDisabled(false); } }));
  }
  onClose() { this.s.asking = false; }
}
