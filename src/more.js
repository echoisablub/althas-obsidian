// ===================== Althas more: clocks, investigation wall, bets, bonds, journal, tarot, DM cockpit =====================
// Small shared stores: one JSON object per line in a code block of a note (merges well when several people sync).
class LineStore {
  constructor(app, file, lang) { this.app = app; this.file = file; this.lang = lang; this.re = new RegExp('```' + lang + '[^\\n]*\\n([\\s\\S]*?)\\n?```'); }
  parse(text) { const M = new Map(), m = String(text || '').match(this.re); if (m) for (const l of m[1].split('\n')) { try { const o = JSON.parse(l); if (o && o.id) M.set(o.id, o); } catch (e) { /* skip broken line */ } } return M; }
  async load() { return this.parse(await this.app.vault.read(this.file)); }
  async mutate(fn) { await this.app.vault.process(this.file, (t) => { const M = this.parse(t); fn(M); const b = '```' + this.lang + '\n' + [...M.values()].map((o) => JSON.stringify(o)).join('\n') + '\n```'; return this.re.test(t) ? t.replace(this.re, () => b) : t.replace(/\s*$/, '\n\n') + b + '\n'; }); }
}
const hide1 = (s) => btoa(unescape(encodeURIComponent(s))).split('').reverse().join('');
const show1 = (s) => { try { return decodeURIComponent(escape(atob(String(s).split('').reverse().join('')))); } catch (e) { return '?'; } };
const hash = (s) => { let x = 5381; for (const c of String(s)) x = ((x * 33) ^ c.charCodeAt(0)) >>> 0; return x.toString(36); };
const roman = (n) => { let r = ''; for (const [v, s] of [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { r += s; n -= v; } return r; };

class More {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  me() { return this.plugin.settings.userName || 'someone'; }
  // a block that keeps its data in its own note and redraws when that note changes
  stored(el, ctx, lang, render) {
    const file = this.app.vault.getAbstractFileByPath(ctx.sourcePath); if (!file) { el.textContent = 'Open this in its own note.'; return null; }
    const st = new LineStore(this.app, file, lang), child = new obsidian.MarkdownRenderChild(el); let t, busy = 0;
    const go = async () => { const my = ++busy; const M = await st.load(); if (my === busy) await render(M, st, go); };
    child.registerEvent(this.app.vault.on('modify', (f) => { if (f.path !== file.path) return; clearTimeout(t); t = setTimeout(() => { if (!el.querySelector('.is-dragging') && !el.contains(document.activeElement && document.activeElement.matches('input,textarea') ? document.activeElement : null)) go().catch(console.error); }, 150); }));
    ctx.addChild(child); go().catch(console.error); return go;
  }
  ask(title, value, placeholder) { return ask(this.app, title, value || '', placeholder || ''); }

  // ---------- 3. clocks: ```althas-clocks ----------
  clockData() {
    const now = dayIdx(this.c.todayIngame()), ev = [], seg = [];
    if (now !== null) for (const f of this.f.sharedOf('event')) { const fm = this.c.fm(f), a = dayIdx(fm['fc-date']), b = dayIdx(fm['fc-end']); if (a === null || (b === null ? a : b) < now) continue; ev.push({ f, name: String(fm['fc-display-name'] || f.basename), days: a - now, date: fmtDay(fm['fc-date']) }); }
    for (const f of this.f.sharedOf('clock')) { const fm = this.c.fm(f); if (fm.done === true) continue; const size = Math.max(2, Math.min(12, num(fm.size) || 6)); seg.push({ f, name: f.basename, size, p: Math.min(size, num(fm.progress)) }); }
    return { now, ev: ev.sort((a, b) => a.days - b.days), seg };
  }
  clocksBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-clocks', el), max = num(cfg.max) || 6; let sig = '';
    this.f.live(el, ctx, () => {
      const D = this.clockData(), s = JSON.stringify([D.now, D.ev.map((e) => [e.name, e.days]), D.seg.map((e) => [e.name, e.p, e.size])]); if (s === sig) return; sig = s; box.innerHTML = '';
      const polar = (a, r) => [50 + Math.sin(a) * r, 50 - Math.cos(a) * r].map((x) => x.toFixed(2)).join(' ');
      const arc = (a, b, r) => `M50 50L${polar(a, r)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${polar(b, r)}Z`;
      for (const e of D.ev.slice(0, max)) {
        const d = h('div', 'alm-clock' + (e.days <= 3 ? ' is-hot' : ''), box), svg = el_('svg', { viewBox: '0 0 100 100' }, d), left = Math.max(0, Math.min(1, e.days / 30));
        el_('circle', { cx: 50, cy: 50, r: 46, class: 'alm-dial' }, svg); if (left < 1) el_('path', { d: left <= 0 ? '' : arc(0, left * 2 * Math.PI - 0.001, 40), class: 'alm-left' }, svg); else el_('circle', { cx: 50, cy: 50, r: 40, class: 'alm-left' }, svg);
        for (let i = 0; i < 12; i++) el_('line', { x1: 50, y1: 6, x2: 50, y2: i % 3 ? 9 : 12, transform: `rotate(${i * 30} 50 50)`, class: 'alm-tick' }, svg); el_('circle', { cx: 50, cy: 50, r: 25, class: 'alm-core' }, svg);
        el_('text', { x: 50, y: e.days <= 0 ? 55 : 54, class: 'alm-num' + (e.days <= 0 ? ' is-word' : '') }, svg).textContent = e.days <= 0 ? 'NOW' : e.days; if (e.days > 0) el_('text', { x: 50, y: 65, class: 'alm-unit' }, svg).textContent = e.days === 1 ? 'day' : 'days';
        const n = h('div', 'alm-clock-n', d, e.name); n.onclick = svg.onclick = (x) => this.f.go(e.f, x); h('div', 'alm-clock-s', d, e.date);
      }
      for (const e of D.seg) {
        const full = e.p >= e.size, d = h('div', 'alm-clock is-seg' + (full ? ' is-full' : ''), box), svg = el_('svg', { viewBox: '0 0 100 100' }, d); el_('circle', { cx: 50, cy: 50, r: 46, class: 'alm-dial' }, svg);
        const set = (v) => this.app.fileManager.processFrontMatter(e.f, (x) => { x.progress = Math.max(0, Math.min(e.size, v)); }).catch(console.error);
        for (let i = 0; i < e.size; i++) { const p = el_('path', { d: arc((i / e.size) * 2 * Math.PI, ((i + 1) / e.size) * 2 * Math.PI, 42), class: 'alm-seg' + (i < e.p ? ' is-on' : '') }, svg); p.addEventListener('click', () => set(i + 1 === e.p ? i : i + 1)); }
        const n = h('div', 'alm-clock-n', d, e.name); n.onclick = (x) => this.f.go(e.f, x); h('div', 'alm-clock-s', d, full ? 'It happens!' : `${e.p} of ${e.size}`);
      }
      if (D.now === null) h('div', 'alm-hint', box, 'Set the in-game date above and the countdowns to your events start running.');
      const b = h('button', 'alm-addclock', box, '@plus Clock'); b.title = 'A clock you fill by hand, e.g. "The guards find us"'; b.onclick = () => this.c.quickNew('clock');
    });
  }

  // ---------- 4. investigation wall: ```althas-board  (quest: Name) ----------
  async boardItems(quest) {
    const out = [], shared = this.c.sharedRoot(), RL = this.app.metadataCache.resolvedLinks || {}, seen = new Set(), kinds = new Set(['npc', 'location', 'event', 'item', 'nation']);
    const add = (f) => { if (!f || seen.has(f.path) || f.path === quest.path || !f.path.startsWith(shared + '/') || !kinds.has((this.c.fm(f) || {}).type)) return; seen.add(f.path); out.push({ id: 'n:' + f.basename, kind: 'photo', f, type: this.c.fm(f).type }); };
    const get = (p) => this.app.vault.getAbstractFileByPath(p); Object.keys(RL[quest.path] || {}).forEach((p) => add(get(p))); for (const p in RL) if (RL[p][quest.path] && ['npc', 'location', 'event', 'item'].includes((this.c.fm(get(p)) || {}).type)) add(get(p));
    out.sort((a, b) => (a.type === 'nation') - (b.type === 'nation')); const names = new Set(out.filter((o) => o.type !== 'nation').map((o) => o.f.basename).concat(quest.basename)), texts = new Set();
    const clue = (raw, kind) => { const t = plain(raw.replace(/\s*\(\[\[Session[^\]]*\]\]\)\s*$/, '')); const k = t.toLowerCase(); if (!t || texts.has(k)) return; texts.add(k); out.push({ id: 'c:' + hash(k), kind, text: t, to: [...new Set([...linksIn(raw).map((x) => x.split('/').pop()), ...out.filter((o) => o.f && o.type !== 'nation' && t.includes(o.f.basename)).map((o) => o.f.basename)])] }); };
    const raws = (text) => String(text).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => l.match(/^\s*[-*]\s+(\[.\]\s+)?(.*\S)\s*$/)).filter(Boolean);
    raws(await this.app.vault.cachedRead(quest)).forEach((m) => clue(m[2], 'clue'));
    for (const s of this.c.sessions()) if (s.f.path.startsWith(shared + '/')) raws(await this.app.vault.cachedRead(s.f)).forEach((m) => { const L = linksIn(m[2]).map((x) => x.split('/').pop()); if (L.some((x) => names.has(x)) && plain(m[2]) !== L[0]) clue(m[2], 'clue'); });
    const qf = this.c.files().find((x) => x.basename === 'Open Questions'); if (qf) raws(await this.app.vault.cachedRead(qf)).forEach((m) => { if (/\[ \]/.test(m[1] || '') && linksIn(m[2]).some((x) => names.has(x.split('/').pop()))) clue(m[2].replace(/\s*\(\[\[[^\]]*\]\]\)\s*$/, '') + ' ' + '', 'question'); });
    return out.slice(0, 40);
  }
  boardBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-wall-box', el); let mode = null, first = null;
    this.stored(el, ctx, 'althas-board-data', async (M, st, redraw) => {
      const quest = cfg.quest && this.c.resolve(cfg.quest, ctx.sourcePath); if (!quest) { box.textContent = `No quest "${cfg.quest || ''}" found.`; return; }
      const auto = (await this.boardItems(quest)).filter((o) => !(M.get('p:' + o.id) || {}).hidden), own = [...M.values()].filter((o) => o.t === 'note').map((o) => ({ id: o.id, kind: 'sticky', text: o.text, by: o.by, to: [], own: true })), all = [...auto, ...own];
      box.innerHTML = ''; const bar = h('div', 'alm-wall-bar', box), scroll = h('div', 'alm-wall-scroll', box), wall = h('div', 'alm-wall', scroll), svg = el_('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', class: 'alm-strings' }, wall);
      const hint = h('span', 'alm-hint', null, ''), say = () => { hint.textContent = mode === 'string' ? (first ? 'Now click the second pin card.' : 'Click two cards to tie them together. Click a string to cut it.') : 'Drag cards around · double-click opens the note'; wall.classList.toggle('is-tying', mode === 'string'); sb.classList.toggle('is-active', mode === 'string'); };
      const nb = h('button', '', bar, '@sticky-note Add a note'); nb.onclick = async () => { const t = await this.ask('What did you find out?', '', 'The seal was forged'); if (!t) return; await st.mutate((D) => { const id = uid('s'); D.set(id, { id, t: 'note', text: t.trim(), by: this.me() }); D.set('p:' + id, { id: 'p:' + id, x: 42 + Math.random() * 16, y: 38 + Math.random() * 14 }); }); redraw(); };
      const sb = h('button', '', bar, '@spline Red string'); sb.onclick = () => { mode = mode ? null : 'string'; first = null; say(); }; bar.appendChild(hint);
      const hid = [...M.values()].filter((o) => o.hidden).length; if (hid) { const u = h('button', 'alm-quiet', bar, `@rotate-ccw ${hid} taken down`); u.title = 'Put them back on the wall'; u.onclick = async () => { await st.mutate((D) => { for (const o of D.values()) delete o.hidden; }); redraw(); }; }
      const pos = {}, nodes = {}, ph = all.filter((o) => o.kind === 'photo'), tx = all.filter((o) => o.kind !== 'photo');
      ph.forEach((o, i) => { const per = 7, r = Math.floor(i / per), n = Math.min(per, ph.length - r * per); pos[o.id] = { x: 50 + ((i % per) - (n - 1) / 2) * (n > 5 ? 13.4 : 17), y: 5 + r * 30 + ((i % 2) * 3) }; }); const y0 = ph.length > 7 ? 70 : 52;
      tx.forEach((o, i) => { const per = 5, r = Math.floor(i / per), n = Math.min(per, tx.length - r * per); pos[o.id] = { x: 50 + ((i % per) - (n - 1) / 2) * 18.5 + (r % 2 ? 3 : 0), y: y0 + r * 21 + (i % 2) * 3 }; });
      for (const o of all) { const p = M.get('p:' + o.id); if (p && p.x !== undefined) pos[o.id] = { x: p.x, y: p.y }; }
      const low = Math.max(0, ...all.map((o) => pos[o.id].y)); wall.style.setProperty('--rows', String(Math.max(1, (low + 26) / 88))); 
      const strings = []; const byName = {}; ph.forEach((o) => { byName[o.f.basename] = o.id; }); all.forEach((o) => (o.to || []).forEach((n) => { if (byName[n]) strings.push({ a: o.id, b: byName[n], auto: true }); })); for (const o of M.values()) if (o.t === 'string') strings.push(o);
      const cut = new Set([...M.values()].filter((o) => o.t === 'cut').map((o) => o.id)), lines = strings.filter((s) => pos[s.a] && pos[s.b] && !cut.has('x:' + s.a + '|' + s.b));
      const path = (s) => { const a = pos[s.a], b = pos[s.b]; return `M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + 3} ${b.x} ${b.y}`; };
      for (const s of lines) { s.hit = el_('path', { d: path(s), class: 'alm-hit' }, svg); s.el = el_('path', { d: path(s), class: 'alm-string' + (s.auto ? '' : ' is-own') }, svg); s.hit.addEventListener('click', async () => { if (mode !== 'string') return; await st.mutate((D) => { if (s.auto) { const id = 'x:' + s.a + '|' + s.b; D.set(id, { id, t: 'cut' }); } else D.delete(s.id); }); redraw(); }); }
      for (const o of all) {
        const p = pos[o.id], rnd = seeded(o.id), c = h('div', 'alm-pin is-' + o.kind, wall); nodes[o.id] = c; c.style.left = p.x + '%'; c.style.top = p.y + '%'; c.style.setProperty('--rot', ((rnd() - 0.5) * 7).toFixed(1) + 'deg'); h('i', 'alm-tack', c);
        const inner = h('div', 'alm-paper', c); if (o.kind === 'photo') { const im = h('div', 'alm-photo', inner), src = this.f.portraitOf(o.f) || (o.type === 'npc' ? null : this.c.bannerFor(o.f, this.c.fm(o.f), o.type)); if (src) im.style.backgroundImage = `url("${src}")`; else { im.classList.add('is-blank'); setIco(im, 'user-round'); } h('b', '', inner, o.f.basename); const st2 = String(this.c.fm(o.f).status || ''); if (/missing|dead|captured/i.test(st2)) h('em', '', inner, st2); }
        else { h('span', '', inner, o.text); if (o.by) h('small', '', inner, '– ' + o.by); }
        const x = h('button', 'alm-x', c, '@x'); x.title = o.own ? 'Throw away' : 'Take down (the note stays)'; x.onpointerdown = (e) => e.stopPropagation(); x.onclick = async (e) => { e.stopPropagation(); await st.mutate((D) => { if (o.own) { D.delete(o.id); D.delete('p:' + o.id); } else D.set('p:' + o.id, Object.assign({ id: 'p:' + o.id }, D.get('p:' + o.id), { hidden: true })); }); redraw(); };
        if (o.f) c.ondblclick = (e) => this.f.go(o.f, e);
        c.onpointerdown = (e) => {
          if (e.button) return; e.preventDefault();
          if (mode === 'string') { if (!first) { first = o.id; c.classList.add('is-first'); say(); } else if (first !== o.id) { const a = first; first = null; st.mutate((D) => { const id = uid('t'); D.set(id, { id, t: 'string', a, b: o.id, by: this.me() }); }).then(redraw); } return; }
          const r = wall.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ox = p.x, oy = p.y; let moved = false; c.setPointerCapture && c.setPointerCapture(e.pointerId); c.classList.add('is-dragging');
          c.onpointermove = (q) => { if (Math.hypot(q.clientX - sx, q.clientY - sy) > 3) moved = true; if (!moved) return; p.x = Math.max(4, Math.min(96, ox + ((q.clientX - sx) / r.width) * 100)); p.y = Math.max(2, Math.min(92, oy + ((q.clientY - sy) / r.height) * 100)); c.style.left = p.x + '%'; c.style.top = p.y + '%'; lines.forEach((s) => { if (s.a === o.id || s.b === o.id) { s.el.setAttribute('d', path(s)); s.hit.setAttribute('d', path(s)); } }); };
          c.onpointerup = c.onpointercancel = () => { c.onpointermove = c.onpointerup = c.onpointercancel = null; c.classList.remove('is-dragging'); if (moved) st.mutate((D) => { D.set('p:' + o.id, Object.assign({}, D.get('p:' + o.id), { id: 'p:' + o.id, x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 })); }).catch(console.error); };
        };
      }
      say(); if (!all.length) h('div', 'alm-hint alm-center', wall, 'Nothing on the wall yet.');
    });
  }

  // ---------- 6. bets: ```althas-bets ----------
  betsBlock(source, el, ctx) {
    const box = h('div', 'alm-bets', el);
    this.stored(el, ctx, 'althas-bets-data', async (M, st, redraw) => {
      box.innerHTML = ''; const bets = [...M.values()].filter((o) => o.t === 'bet').reverse(), tips = [...M.values()].filter((o) => o.t === 'tip'), me = this.me(), score = {};
      bets.filter((b) => b.done).forEach((b) => tips.filter((t) => t.bet === b.id).forEach((t) => { score[t.who] = (score[t.who] || 0) + (t.ok ? 1 : 0); }));
      const top = h('div', 'alm-bets-top', box); const S = Object.entries(score).sort((a, b) => b[1] - a[1]); if (S.length) S.forEach(([w, n], i) => { const s = h('span', 'alm-score' + (i ? '' : ' is-first'), top); if (!i && n) setIco(s, 'crown'); h('b', '', s, w); h('span', '', s, String(n)); }); else h('span', 'alm-hint', top, 'Nobody has been right yet.');
      const nb = h('button', 'mod-cta', top, '@plus New bet'); nb.onclick = async () => { const q = await this.ask('What are we betting on?', '', 'Who kidnapped Clover?'); if (!q) return; await st.mutate((D) => { const id = uid('b'); D.set(id, { id, t: 'bet', q: q.trim(), by: me, on: today() }); }); redraw(); };
      if (!bets.length) h('div', 'alf-empty', box, 'Start a bet. Everybody writes a guess, and nobody sees the others until you open the envelopes.');
      const g = h('div', 'alm-bet-grid', box);
      for (const b of bets) {
        const T = tips.filter((t) => t.bet === b.id), mine = T.find((t) => t.who === me), d = h('div', 'alm-bet' + (b.open ? ' is-open' : ''), g); h('div', 'alm-bet-q', d, b.q); h('div', 'alm-bet-s', d, `${b.by} · ${b.on}${b.done ? ' · settled' : ''}`);
        const L = h('div', 'alm-tips', d); for (const t of T) { const r = h('div', 'alm-tip' + (b.done ? (t.ok ? ' is-ok' : ' is-no') : ''), L); setIco(r, b.open ? (b.done ? (t.ok ? 'check' : 'x') : 'mail-open') : 'mail'); h('b', '', r, t.who); h('span', '', r, b.open ? show1(t.x) : t.who === me ? show1(t.x) + ' (only you see this)' : 'sealed'); if (b.open && !b.done) { const k = h('button', 'alm-ok' + (t.ok ? ' is-on' : ''), r, '@check'); k.title = 'Was right'; k.onclick = async () => { await st.mutate((D) => { const q = D.get(t.id); if (q) q.ok = !q.ok; }); redraw(); }; } }
        if (!T.length) h('small', '', L, 'No guesses yet.'); const row = h('div', 'alm-bet-b', d);
        if (!b.open) {
          const m = h('button', mine ? '' : 'mod-cta', row, mine ? '@pencil Change my guess' : '@feather My guess'); m.onclick = async () => { const x = await this.ask(b.q, mine ? show1(mine.x) : '', 'Your guess'); if (!x) return; await st.mutate((D) => { const id = 'g:' + b.id + ':' + slug(me); D.set(id, { id, t: 'tip', bet: b.id, who: me, x: hide1(x.trim()) }); }); redraw(); };
          if (T.length) { const o = h('button', '', row, '@mail-open Open the envelopes'); o.onclick = async () => { if (!(await confirm(this.app, 'Open the envelopes?', 'Everybody sees all guesses, and nobody can change theirs any more.', 'Open'))) return; await st.mutate((D) => { const q = D.get(b.id); if (q) q.open = true; }); redraw(); }; }
        } else if (!b.done) { const k = h('button', 'mod-cta', row, '@gavel Settle'); k.title = 'Tick everyone who was right first'; k.onclick = async () => { await st.mutate((D) => { const q = D.get(b.id); if (q) q.done = true; }); redraw(); }; }
      }
    });
  }

  // ---------- 7. bonds between the characters: ```althas-bonds ----------
  bondsBlock(source, el, ctx) {
    const cfg = this.f.conf(source), priv = /^(yes|true)$/i.test(cfg.private || ''), box = h('div', 'alm-bonds', el), TONES = [['warm', '#a6e3a1', 'heart'], ['owes', '#f9e2af', 'hand-coins'], ['doubt', '#fab387', 'eye'], ['tense', '#f38ba8', 'zap'], ['plain', '#89b4fa', 'link']];
    this.stored(el, ctx, 'althas-bonds-data', async (M, st, redraw) => {
      box.innerHTML = ''; const P = this.f.sharedOf('pc').sort((a, b) => a.basename.localeCompare(b.basename)), me = P.find((p) => slug(p.basename) === slug(priv ? String(this.c.rootFor(ctx.sourcePath) || '').split('/').pop() : this.me())) || P.find((p) => slug(p.basename) === slug(this.me())); if (P.length < 2) { box.textContent = 'Needs at least two character notes.'; return; }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const A = P[i], B = P[j]; if (priv && me && A !== me && B !== me) continue; const d = h('div', 'alm-bond', box), hd = h('div', 'alm-bond-h', d); this.f.face(hd, A, 'is-s'); setIco(h('span', 'alm-bond-l', hd), priv ? 'lock' : 'link'); this.f.face(hd, B, 'is-s'); h('div', 'alm-bond-n', d, `${A.basename} & ${B.basename}`);
        for (const [x, y] of [[A, B], [B, A]]) {
          const id = `d:${slug(x.basename)}>${slug(y.basename)}`, o = M.get(id) || {}, t = TONES.find((q) => q[0] === o.tone) || TONES[4], r = h('div', 'alm-dir' + (o.text ? '' : ' is-empty'), d); r.style.setProperty('--tone', t[1]); const ic = h('button', 'alm-tone', r); setIco(ic, t[2]); ic.title = 'Change the mood'; const b = h('div', '', r); h('small', '', b, `${x.basename} → ${y.basename}`); h('div', '', b, o.text || (priv ? 'What nobody else knows …' : `How does ${x.basename} feel about ${y.basename}?`));
          b.onclick = async () => { const v = await this.ask(`${x.basename} → ${y.basename}`, o.text, priv ? 'Only in your vault' : 'Trusts him with the ships, not with the money'); if (v === null || v === undefined) return; await st.mutate((D) => { if (!v.trim()) D.delete(id); else D.set(id, Object.assign({ id, tone: 'plain' }, D.get(id), { text: v.trim() })); }); redraw(); };
          ic.onclick = async () => { const n = TONES[(TONES.indexOf(t) + 1) % TONES.length][0]; await st.mutate((D) => D.set(id, Object.assign({ id, text: '' }, D.get(id), { tone: n }))); redraw(); };
        }
      }
    });
  }

  // ---------- 8. travel journal: ```althas-journal ----------
  async journalPages(cfg) {
    const c = this.c, F = this.f, pages = [], pg = (cls) => { const d = document.createElement('div'); d.className = 'alm-page ' + (cls || ''); pages.push(d); return d; }, sess = c.sessions(), quotes = [];
    const qf = c.files().find((x) => x.basename === 'Quotes'); if (qf) (await this.app.vault.cachedRead(qf)).split('\n').forEach((l) => { const m = l.match(/^\s*[-*]\s+(.*?)\s*\(\[\[([^\]|]+)/); if (m) quotes.push([plain(m[1]), m[2]]); });
    const cv = pg('is-cover'); setIco(h('div', 'alm-cover-i', cv), 'compass'); h('div', 'alm-cover-t', cv, cfg.title || 'Travel Journal'); h('div', 'alm-cover-s', cv, F.sharedOf('pc').map((f) => f.basename).join(', ')); 
    const who = pg(); h('div', 'alm-h3', who, 'Who we are'); for (const f of F.sharedOf('pc')) { const r = h('div', 'alm-j-pc', who), fm = c.fm(f); F.face(r, f, 'is-s'); const t = h('div', '', r); h('b', '', t, f.basename); h('span', '', t, [fm.class, fm.ancestry, fm.community].filter(Boolean).map(plain).join(' · ')); }
    for (const s of sess) {
      const fm = s.fm, text = await this.app.vault.cachedRead(s.f), a = pg('is-pic'), im = c.bannerFor(s.f, fm, 'session'); const p = h('div', 'alm-j-photo', a); if (im) p.style.backgroundImage = `url("${im}")`; h('div', 'alm-j-date', a, fmtDay(fm['fc-date']) || String(fm.date || '')); h('div', 'alm-h3', a, s.f.basename.replace(/^Session \d+\s*[–-]\s*/, '')); if (fm.summary) h('p', 'alm-j-lead', a, plain(fm.summary)); if (fm.location) h('div', 'alm-j-place', a, plain(fm.location));
      const b = pg(), news = F.bullets(text, /what happened|passiert|recap/i).filter((x) => x !== plain(fm.summary)); h('div', 'alm-h4', b, news.length ? 'What happened' : 'Nothing written down'); news.slice(0, 9).forEach((x) => h('p', 'alm-j-b', b, x)); if (!news.length) h('p', 'alm-j-b', b, 'The ink must have dried up that evening.');
      const met = asList(fm.npcs).map((n) => c.resolve(n, s.f.path)).filter(Boolean).slice(0, 5); if (met.length) { h('div', 'alm-h4', b, 'We met'); const r = h('div', 'alm-j-met', b); met.forEach((f) => { const w = h('div', '', r); F.face(w, f, 'is-s'); h('small', '', w, f.basename); }); }
      const q = quotes.find((x) => x[1] === s.f.basename); if (q) h('div', 'alm-j-q', b, q[0]);
    }
    const note = c.files().find((f) => f.basename === 'Althas Map'); if (note) {
      const d = parseData(await this.app.vault.cachedRead(note)), img = this.app.metadataCache.getFirstLinkpathDest('Althas Map.png', note.path); if (img) {
        const m = pg('is-map'); h('div', 'alm-h3', m, 'Where we have been'); const src = this.app.vault.getResourcePath(img), size = await new Promise((r) => { const i = new Image(); i.onload = () => r([i.naturalWidth, i.naturalHeight]); i.onerror = () => r(null); i.src = src; });
        if (size) { const svg = el_('svg', { viewBox: `60 50 ${size[0] - 120} ${size[1] - 100}` }, m); el_('image', { href: src, width: size[0], height: size[1] }, svg); for (const it of d.items.values()) { if (it.kind !== 'marker' || !TOKENS[(it.style || {}).shape]) continue; const col = (it.style || {}).color || '#a33', P = [...(it.trail || []).filter((q) => q.date).map((q) => q.pt), it.pts[0]]; if (P.length > 1) el_('polyline', { points: P.map((q) => q.join(',')).join(' '), fill: 'none', stroke: col, 'stroke-width': 11, 'stroke-dasharray': '26 18', 'stroke-linejoin': 'round' }, svg); P.forEach((q, i) => el_('circle', { cx: q[0], cy: q[1], r: i === P.length - 1 ? 24 : 12, fill: col, stroke: '#3a2713', 'stroke-width': 6 }, svg)); } }
      } }
    const end = pg('is-end'); h('div', 'alm-j-q', end, 'To be continued …'); if (pages.length % 2) pages.splice(pages.length - 1, 0, (() => { const d = document.createElement('div'); d.className = 'alm-page'; return d; })());
    return pages;
  }
  journalBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-journal', el); let at = 0, sig = '', turning = false;
    this.f.live(el, ctx, () => { (async () => {
      const s = JSON.stringify([this.c.sessions().map((x) => [x.f.path, x.f.stat.mtime]), this.f.sharedOf('pc').map((f) => this.c.fm(f))]); if (s === sig) return; sig = s; const P = await this.journalPages(cfg); box.innerHTML = '';
      const book = h('div', 'alm-book', box), L = h('div', 'alm-side is-l', book), R = h('div', 'alm-side is-r', book), nav = h('div', 'alm-j-nav', box), back = h('button', '', nav, '@chevron-left'), lab = h('span', '', nav), next = h('button', '', nav, '@chevron-right'), pr = h('button', 'alm-print', nav, '@printer Print / PDF');
      const put = (w, i) => { w.innerHTML = ''; if (P[i]) w.appendChild(P[i]); }, narrow = () => box.clientWidth < 620, max = () => (narrow() ? P.length - 1 : P.length - 2);
      const show = () => { book.classList.toggle('is-one', narrow()); at = Math.max(0, Math.min(max(), narrow() ? at : at - (at % 2))); if (narrow()) { L.innerHTML = ''; put(R, at); } else { put(L, at); put(R, at + 1); } lab.textContent = narrow() ? `${at + 1} / ${P.length}` : `${at + 1}–${at + 2} / ${P.length}`; back.disabled = at <= 0; next.disabled = at >= max(); };
      const turn = (d) => { const n = narrow() ? 1 : 2, to = at + d * n; if (turning || to < 0 || to > max()) return; if (narrow()) { at = to; show(); return; } turning = true;
        const leaf = h('div', 'alm-leaf' + (d < 0 ? ' is-back' : ''), book), f = h('div', 'alm-lf', leaf), b = h('div', 'alm-lb', leaf); if (d > 0) { f.appendChild(P[at + 1].cloneNode(true)); b.appendChild(P[to].cloneNode(true)); put(R, to + 1); } else { f.appendChild(P[to + 1].cloneNode(true)); b.appendChild(P[at].cloneNode(true)); put(L, to); }
        requestAnimationFrame(() => requestAnimationFrame(() => leaf.classList.add('is-turned'))); setTimeout(() => { at = to; show(); leaf.remove(); turning = false; }, 820); };
      back.onclick = () => turn(-1); next.onclick = () => turn(1); L.onclick = () => turn(-1); R.onclick = () => turn(1); pr.onclick = () => this.printPages(P); show(); if (box._ro) box._ro.disconnect(); let w0 = narrow(); box._ro = new ResizeObserver(() => { if (narrow() !== w0) { w0 = narrow(); show(); } }); box._ro.observe(box);
    })().catch(console.error); });
  }
  printPages(P) {
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;left:-9999px'; document.body.appendChild(f); const d = f.contentDocument, css = [...document.styleSheets].map((s) => { try { return [...s.cssRules].map((r) => r.cssText).filter((x) => /alm-|alf-face/.test(x)).join('\n'); } catch (e) { return ''; } }).join('\n');
    d.open(); d.write('<!doctype html><html><head><title>Travel Journal</title></head><body></body></html>'); d.close(); const st = d.createElement('style'); st.textContent = css + '\n@page{size:A5;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0}.alm-page{width:148mm!important;height:209mm!important;break-after:page;box-sizing:border-box}'; d.head.appendChild(st); P.forEach((p) => d.body.appendChild(d.importNode(p, true)));
    setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); }, 1200);
  }

  // ---------- 9. tarot: ```althas-tarot ----------
  tarotDeck() { const C = this.c, D = []; const add = (type, ok) => this.f.sharedOf(type).sort((a, b) => a.basename.localeCompare(b.basename)).forEach((f) => D.push({ f, type, fm: C.fm(f), up: ok(C.fm(f)) })); add('pc', () => true); add('nation', () => true); add('npc', () => true); add('location', (m) => m.visited === true); return D.map((x, i) => Object.assign(x, { n: i })); }
  tarotCard(parent, x, o) {
    const nat = this.f.nationOf(x.f, x.fm), ns = nationStyle(nat), w = h('div', 'alm-tarot' + (x.up ? '' : ' is-down'), parent); w.style.setProperty('--nat', ns.color); const inn = h('div', 'alm-t-in', w), a = h('div', 'alm-t-front', inn), b = h('div', 'alm-t-back', inn);
    if (x.up) {
      h('div', 'alm-t-no', a, x.n === 0 ? '0' : roman(x.n)); const art = h('div', 'alm-t-art', a), src = this.f.portraitOf(x.f) || (x.type === 'npc' || x.type === 'pc' ? null : this.c.bannerFor(x.f, x.fm, x.type)); if (src) art.style.backgroundImage = `url("${src}")`; else { art.classList.add('is-blank'); setIco(art, x.type === 'pc' ? 'drama' : 'user-round'); } for (const k of ['tl', 'tr', 'bl', 'br']) setIco(h('i', 'alm-t-c is-' + k, a), ns.icon); h('div', 'alm-t-name', a, x.f.basename);
      const rows = { npc: [x.fm.role, x.fm.attitude, x.fm.status], pc: [x.fm.class, x.fm.ancestry, x.fm.community], nation: [x.fm.government, tensionWord(this.f.tension(x.f).t)], location: [x.fm.kind, x.fm.region] }[x.type].map(plain).filter(Boolean); h('div', 'alm-t-bn', b, x.f.basename); rows.forEach((r) => h('div', 'alm-t-r', b, r)); if (nat && x.type !== 'nation') h('div', 'alm-t-r', b, nat); const op = h('button', '', b, '@arrow-up-right Open'); op.onclick = (e) => { e.stopPropagation(); this.f.go(x.f, e); };
    } else { a.classList.add('is-cover'); setIco(h('div', 'alm-t-q', a), 'moon-star'); h('div', 'alm-t-name', a, o && o.label ? o.label : 'not visited yet'); }
    w.onclick = () => { if (x.up) w.classList.toggle('is-flipped'); }; return w;
  }
  tarotBlock(source, el, ctx) {
    const box = h('div', 'alm-deck', el); let show = 'all', spread = null, sig = '';
    const draw = (force) => {
      const D = this.tarotDeck(), s = JSON.stringify(D.map((x) => [x.f.path, x.fm])); if (s === sig && !force) return; sig = s; box.innerHTML = ''; const bar = h('div', 'alm-deck-bar', box), up = D.filter((x) => x.up);
      for (const [k, l] of [['all', 'All'], ['pc', 'Party'], ['npc', 'People'], ['nation', 'Nations'], ['location', 'Places']]) { const b = h('button', show === k ? 'is-active' : '', bar, l); b.onclick = () => { show = k; draw(true); }; } h('span', 'alm-hint', bar, `${up.length} of ${D.length} collected`); const r = h('button', 'mod-cta', bar, '@sparkles Draw three'); r.title = 'What do the cards say about tonight?';
      r.onclick = () => { const p = up.slice(); spread = []; while (spread.length < 3 && p.length) spread.push(p.splice(Math.floor(Math.random() * p.length), 1)[0]); draw(true); };
      if (spread && spread.length) { const S = h('div', 'alm-spread', box); spread.forEach((x, i) => { const w = h('div', '', S); h('small', '', w, ['What was', 'What is', 'What comes'][i]); const c = this.tarotCard(w, x); c.classList.add('is-dealt'); c.style.animationDelay = i * 0.35 + 's'; }); const x = h('button', 'alm-quiet', S, '@x'); x.title = 'Put them back'; x.onclick = () => { spread = null; draw(true); }; }
      const g = h('div', 'alm-deck-grid', box); D.filter((x) => show === 'all' || x.type === show).forEach((x) => this.tarotCard(g, x));
    };
    this.f.live(el, ctx, () => draw(false));
  }

  // ---------- 10. DM cockpit: ```althas-dm ----------
  dmBlock(source, el, ctx) {
    const box = h('div', 'alm-dm', el), F = this.f, C = this.c; let run = 0, sig = '';
    const render = async () => {
      const my = ++run, sess = C.sessions(), last = sess[sess.length - 1], hooks = last ? F.bullets(await this.app.vault.cachedRead(last.f), /hooks|open threads/i) : [], questions = await F.openQuestions(), know = []; for (const f of F.sharedOf('npc')) know.push([f, F.bullets(await this.app.vault.cachedRead(f), /party knows/i)]); if (my !== run) return;
      const ql = F.sharedOf('quest').filter((f) => /^open/i.test(String(C.fm(f).status || 'open'))), letters = [...F.privateOf('letter'), ...F.sharedOf('letter')].filter((f) => !/^Example\b/.test(f.basename)), pcs = F.sharedOf('pc'), Y = this.plugin.sync, own = (Y ? Y.players : []).map((g) => { const fs = this.app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(g.root + '/') && !/^_Example/.test(f.basename)); return { name: g.root.split('/').pop(), home: fs.find((f) => (C.fm(f) || {}).type === 'home') || fs[0], news: fs.filter((f) => (C.fm(f) || {}).type !== 'home').sort((x, y) => y.stat.mtime - x.stat.mtime).slice(0, 3) }; }), s = JSON.stringify([own.map((o) => [o.name, o.home && o.home.path, o.news.map((f) => [f.path, f.stat.mtime])]), hooks, questions, know.map(([f, k]) => [f.path, C.fm(f), k]), ql.map((f) => f.path), letters.map((f) => C.fm(f)), pcs.map((f) => C.fm(f)), last && last.fm]); if (s === sig) return; sig = s; box.innerHTML = '';
      const act = h('div', 'alt-actions', box), btn = (ic, l, fn, cta) => { const b = h('button', 'alt-action' + (cta ? ' is-primary' : ''), act); setIco(b, ic); h('span', '', b, l); b.onclick = fn; }; btn('mail', 'Write a letter', () => this.privateLetter().catch(console.error), true); btn('clapperboard', 'Previously on …', () => F.playIntro());
      const g = h('div', 'alm-dm-grid', box), card = (ic, t, wide) => { const d = h('div', 'alm-dm-card' + (wide ? ' is-wide' : ''), g), x = h('div', 'alm-dm-h', d); setIco(x, ic); h('span', '', x, t); return h('div', 'alm-dm-b', d); }, li = (p, t, f, sub) => { const r = h('div', 'alm-dm-l' + (f ? ' is-link' : ''), p); h('span', '', r, t); if (sub) h('small', '', r, sub); if (f) r.onclick = (e) => F.go(f, e); }, none = (p, t) => h('div', 'alm-hint', p, t), cut = (p) => { const k = [...p.children]; if (k.length < 10) return; k.slice(8).forEach((x) => { x.style.display = 'none'; }); const m = h('button', 'alm-quiet', p, `Show all ${k.length}`); m.onclick = () => { k.forEach((x) => { x.style.display = ''; }); m.remove(); }; };
      const mine = (p, o) => { const a = h('a', 'alm-dm-own', p, '@lock-open ' + (o.news[0] ? 'Private folder, changed ' + new Date(o.news[0].stat.mtime).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'Private folder')); a.onclick = (e) => { e.preventDefault(); e.stopPropagation(); if (o.home) F.go(o.home, e); }; }; let b = card('drama', 'The characters', true); const row = h('div', 'alm-dm-pcs', b); for (const f of pcs) { const m = C.fm(f), w = h('div', 'alm-dm-pc', row); F.face(w, f, 'is-s'); const t = h('div', '', w); h('b', '', t, f.basename); h('small', '', t, [m.class && `${plain(m.class)}${m.subclass ? ' (' + plain(m.subclass) + ')' : ''}`, m.level && 'level ' + m.level, m.player].filter(Boolean).join(' · ')); const low = (x) => String(x || '').trim().toLowerCase(), o = own.find((x) => [f.basename, m.character_name].map(low).includes(low(x.name))); if (o) { o.used = true; mine(t, o); } w.onclick = (e) => F.go(f, e); }
      own.filter((o) => !o.used).forEach((o) => { const w = h('div', 'alm-dm-pc', row), t = h('div', '', w); h('b', '', t, o.name); mine(t, o); });
      b = card('compass', 'Open threads'); ql.forEach((f) => li(b, f.basename, f, 'quest')); hooks.filter((x) => !ql.some((f) => f.basename === x)).forEach((x) => li(b, x)); if (!ql.length && !hooks.length) none(b, 'No open threads.'); cut(b);
      b = card('circle-help', 'What they wonder about'); questions.forEach((x) => li(b, x)); cut(b); if (!questions.length) none(b, 'No open questions.');
      b = card('eye', 'What the party knows'); for (const [f, k] of know.sort((x, y) => y[0].stat.mtime - x[0].stat.mtime)) li(b, f.basename, f, k.join(' · ') || 'nothing yet'); cut(b);
      b = card('mail', 'Letters'); letters.forEach((f) => { const m = C.fm(f), st = F.letterState(m); li(b, f.basename, f, st === 'open' ? 'opened by ' + plain(m.opened_by) : st === 'sealed' ? 'sealed, waiting' : f.path.startsWith((C.privateRoot() || '\0') + '/') ? 'your draft – nobody else sees it' : 'draft in the shared folder – the others can read it'); }); if (!letters.length) none(b, 'None sent yet.');
      this.plugin.table.bar(box);
    };
    F.live(el, ctx, () => { render().catch(console.error); });
  }
  // the DM writes in the private folder; sealing hands the letter over
  async privateLetter() {
    const n = await this.ask('What is the letter called?', '', 'A note under the door'); if (!n) return; const dir = await this.c.privDir('Letters'); if (!dir) { new Notice('No private folder yet'); return; } await this.c.ensureFolder(dir);
    const f = await this.app.vault.create(this.c.uniquePath(dir, safeName(n)), `---\n${yamlOf(KINDS_NEW.letter.fm(n))}\ntags:\n  - letter\n---\n# ${n}\n\n`); await this.app.workspace.getLeaf(false).openFile(f);
  }
  async makeCockpit() {
    const root = this.c.privateRoot(); if (root === null) { new Notice('No private folder yet'); return; } const home = this.c.files().find((f) => f.path.startsWith(root + '/') && (this.c.fm(f) || {}).type === 'home'); if (home && /^```althas-dm/m.test(await this.app.vault.cachedRead(home))) { this.c.open(home.path); return; } const p = this.c.join(root, 'DM Cockpit.md');
    if (!this.app.vault.getAbstractFileByPath(p)) await this.app.vault.create(p, DM_NOTE); this.c.open(p);
  }

  install() {
    const p = this.plugin, B = (n, fn) => p.registerMarkdownCodeBlockProcessor('althas-' + n, (s, el, ctx) => fn.call(this, s, el, ctx));
    B('clocks', this.clocksBlock); B('board', this.boardBlock); B('bets', this.betsBlock); B('bonds', this.bondsBlock); B('journal', this.journalBlock); B('tarot', this.tarotBlock); B('dm', this.dmBlock);
    for (const k of ['board', 'bets', 'bonds']) p.registerMarkdownCodeBlockProcessor(`althas-${k}-data`, (s, el) => { h('div', 'am-databox', el, 'Saved automatically – change things above, not here.'); });
    p.addCommand({ id: 'dm-cockpit', name: 'DM: my cockpit', checkCallback: (chk) => { const ok = this.plugin.sync.isDm(); if (!chk && ok) this.makeCockpit().catch(console.error); return ok; } });
  }
}
const DM_NOTE = `---
type: home-dm
tags:
  - private
  - dm
cssclasses:
  - dashboard
---
\`\`\`althas-hero
image: Campaign Start Banner.jpg
kicker: Behind the screen
title: DM Cockpit
\`\`\`

\`\`\`althas-stats
show: next, today, sessions, quests, questions, npcs
\`\`\`

\`\`\`althas-banners
\`\`\`

\`\`\`althas-dm
\`\`\`

\`\`\`althas-clocks
\`\`\`

## My notes for the next session
- 
`;
