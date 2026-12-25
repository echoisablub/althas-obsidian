// ===================== Althas forms: change a note without touching its properties. Also: quotes, own achievements, who carries what =====================
const noteNames = (E, ...types) => [...new Set(types.flatMap((t) => E.f.sharedOf(t)).filter((f) => !/^_?Example\b/.test(f.basename)).map((f) => f.basename))].sort((a, b) => a.localeCompare(b));
const pcNames = (E) => noteNames(E, 'pc'), nationNames = (E) => E.f.nations().map((f) => f.basename), sessNames = (E) => E.c.sessions().slice().reverse().map((s) => s.f.basename);
const SECRET = { k: 'secret', t: 'toggle', label: 'Keep it off the website' };
// k = property, s = section of the note, t = kind of field
const FORMS = {
  session: [{ k: 'summary', t: 'line', label: 'In one sentence', ph: 'We found the carriage. Clover was gone.' }, { s: /what happened|passiert/i, head: 'What happened', label: 'What happened', ph: 'One line per thing. Names of people and places become links.' },
    { row: [{ k: 'date', t: 'day', label: 'Played on' }, { k: 'fc-date', t: 'ingame', label: 'Day in Althas' }] }, { k: 'location', t: 'pick', label: 'Where', from: (E) => noteNames(E, 'location') }, { k: 'npcs', t: 'pick', many: true, label: 'Who we met', from: (E) => noteNames(E, 'npc') }, { k: 'quests', t: 'pick', many: true, label: 'Quests', from: (E) => noteNames(E, 'quest') },
    { s: /^loot/i, head: 'Loot / gold', label: 'Loot and gold', rows: 2 }, { s: /hooks|open threads/i, head: 'Hooks & open threads', label: 'Open threads', rows: 2 }],
  item: [{ k: 'holder', t: 'pick', label: 'Who carries it', quick: pcNames, from: (E) => noteNames(E, 'pc', 'npc'), none: 'Nobody' }, { k: 'value', t: 'line', label: 'Worth', ph: '2 handfuls of gold' }, { s: /what we know/i, head: 'What we know about it', label: 'What we know about it', ph: 'One line per thing' }, { k: 'found_at', t: 'pick', label: 'Found at', from: (E) => noteNames(E, 'location') }, { k: 'found_in', t: 'pick', label: 'Found in', from: sessNames }, SECRET],
  npc: [{ k: 'role', t: 'line', label: 'Who is it', ph: 'Inquisitor from Hilltop' }, { row: [{ k: 'attitude', t: 'choice', label: 'Towards us', of: ['friendly', 'neutral', 'wary', 'hostile'] }, { k: 'status', t: 'choice', label: 'Status', of: ['alive', 'missing', 'captured', 'dead', 'unknown'] }] }, { s: /what the party knows/i, head: 'What the party knows', label: 'What we know', ph: 'One line per thing' }, { k: 'faction', t: 'pick', many: true, label: 'Belongs to', quick: nationNames, from: nationNames }, { k: 'location', t: 'pick', label: 'Where', from: (E) => noteNames(E, 'location') }, SECRET],
  location: [{ k: 'kind', t: 'line', label: 'What is it', ph: 'Port town' }, { k: 'nation', t: 'pick', label: 'Nation', quick: nationNames, from: nationNames }, { k: 'visited', t: 'toggle', label: 'We have been there' }, { s: /what it is like/i, head: 'What it is like', label: 'What it is like', ph: 'One line per thing' }, SECRET],
  quest: [{ k: 'status', t: 'choice', label: 'Status', of: ['open', 'done', 'failed'] }, { s: /what we know/i, head: 'What we know', label: 'What we know', ph: 'One line per thing' }, { k: 'giver', t: 'pick', label: 'From whom', from: (E) => noteNames(E, 'npc', 'pc') }, { k: 'reward', t: 'line', label: 'Reward' }, { k: 'faction', t: 'pick', many: true, label: 'Nations', quick: nationNames, from: nationNames }, SECRET],
  event: [{ row: [{ k: 'fc-date', t: 'ingame', label: 'Starts' }, { k: 'fc-end', t: 'ingame', label: 'Ends' }] }, { k: 'importance', t: 'choice', label: 'Importance', of: ['low', 'medium', 'high'] }, { s: /what happened/i, head: 'What happened', label: 'What happened', ph: 'One line per thing' }, SECRET],
  favour: [{ k: 'direction', t: 'choice', label: 'Direction', of: ['they owe me', 'I owe them'] }, { k: 'who', t: 'pick', label: 'Who', from: (E) => noteNames(E, 'npc', 'pc') }, { k: 'size', t: 'choice', label: 'Size', of: ['small', 'big', 'life debt'] }, { s: /what happened/i, head: 'What happened', label: 'What happened' }, { k: 'redeemed', t: 'toggle', label: 'Settled' }],
  rumor: [{ k: 'source', t: 'pick', label: 'From whom', from: (E) => noteNames(E, 'npc', 'pc') }, { k: 'about', t: 'pick', many: true, label: 'About', from: (E) => noteNames(E, 'npc', 'nation', 'location', 'pc') }, { k: 'truth', t: 'choice', label: 'True?', of: ['unknown', 'true', 'partly', 'false'] }, { k: 'value', t: 'line', label: 'Worth (handfuls)' }],
  contact: [{ k: 'relationship', t: 'line', label: 'How we know each other' }, { k: 'attitude', t: 'choice', label: 'Mood', of: ['friendly', 'neutral', 'wary', 'hostile'] }, { k: 'debt', t: 'line', label: 'Debt', ph: 'owes me one' }, { k: 'location', t: 'pick', label: 'Where', from: (E) => noteNames(E, 'location') }, { k: 'faction', t: 'pick', many: true, label: 'Belongs to', quick: nationNames, from: nationNames }],
};
// ---------- sections of a note: "## Heading" and the bullets under it ----------
function secGet(text, re) {
  const L = text.split('\n'), i = L.findIndex((l) => /^##\s/.test(l) && re.test(l.replace(/^##\s+/, ''))); if (i < 0) return { at: -1, items: [], simple: true };
  let j = i + 1; while (j < L.length && !/^#{1,2}\s/.test(L[j])) j++; const body = L.slice(i + 1, j).filter((l) => l.trim());
  return { at: i, end: j, items: body.map((l) => l.replace(/^[-*]\s?/, '').trim()).filter(Boolean), simple: body.every((l) => /^[-*](\s|$)/.test(l) && !/^[-*]\s\[.\]\s/.test(l)) };
}
function secSet(text, re, head, items) {
  const s = secGet(text, re), list = items.length ? items.map((x) => '- ' + x) : ['- ']; if (s.at < 0) return items.length ? text.replace(/\s*$/, '') + `\n\n## ${head}\n${list.join('\n')}\n` : text;
  const L = text.split('\n'); L.splice(s.at + 1, s.end - s.at - 1, ...list, ...(s.end < L.length ? [''] : [])); return L.join('\n');
}
// "text" — Who ([[Session]])
function quoteParse(line) {
  const m = line.match(/^\s*[-*]\s+(.*\S)\s*$/); if (!m) return null; let t = m[1], sess = '', who = ''; const s = t.match(/\s*\(\s*\[\[([^\]|#]+)[^\]]*\]\]\s*\)\s*$/); if (s) { sess = s[1].trim(); t = t.slice(0, s.index); }
  const q = t.match(/^["“„»«](.*)["”“«»]\s*[.,]?\s*(?:[—–-]+\s*(.*))?$/) || t.match(/^(.*\S)\s+[—–]\s+(.{1,60})$/); if (q) { t = q[1]; who = plain(q[2] || ''); } return t.trim() ? { text: plain(t), who, sess, line } : null;
}
const quoteLine = (q) => `- "${q.text.replace(/\s+/g, ' ').trim()}"${q.who ? ' — ' + q.who : ''}${q.sess ? ` ([[${q.sess}]])` : ''}`;
const ACH_ICONS = ['trophy', 'flame', 'beer', 'skull', 'crown', 'heart', 'heart-crack', 'swords', 'shield', 'coins', 'gem', 'key-round', 'moon', 'feather', 'ghost', 'drama', 'dices', 'bomb', 'anchor', 'sailboat', 'cat', 'fish', 'egg', 'cake', 'music', 'megaphone', 'hand-metal', 'bed', 'lightbulb', 'star'];

// ---------- the pieces a form is made of; each returns a function that reads its value ----------
class FormModal extends Modal {
  constructor(app) { super(app); }
  box(p, label) { const w = h('div', 'ale-f', p); if (label) h('div', 'ale-l', w, label); return w; }
  line(p, label, v, ph) { const i = h('input', 'ale-in', this.box(p, label)); i.type = 'text'; i.value = v || ''; if (ph) i.placeholder = ph; return Object.assign(() => i.value.trim(), { el: i }); }
  area(p, label, v, ph, rows) { const i = h('textarea', 'ale-in', this.box(p, label)); i.value = v || ''; i.rows = rows || 3; if (ph) i.placeholder = ph; const grow = () => { i.style.height = 'auto'; i.style.height = Math.min(i.scrollHeight + 2, 320) + 'px'; }; i.addEventListener('input', grow); setTimeout(grow, 30); return Object.assign(() => i.value, { el: i }); }
  toggle(p, label, v) { const w = h('label', 'ale-f ale-check', p), i = h('input', '', w); i.type = 'checkbox'; i.checked = !!v; h('span', '', w, label); return Object.assign(() => i.checked, { el: i }); }
  choice(p, label, of, v) {
    const r = h('div', 'ale-chips', this.box(p, label)), all = v && !of.includes(v) ? [v, ...of] : of; let cur = v || ''; const draw = () => { r.innerHTML = ''; all.forEach((x) => { const b = h('button', 'ale-chip' + (x === cur ? ' is-on' : ''), r, x); b.type = 'button'; b.onclick = () => { cur = x; draw(); }; }); }; draw(); return () => cur;
  }
  day(p, label, v) { const i = h('input', 'ale-in', this.box(p, label)); i.type = 'date'; i.value = String(v || '').slice(0, 10); return Object.assign(() => i.value, { el: i }); }
  ingame(p, label, v) {
    const r = h('div', 'ale-ig', this.box(p, label)), k = dayIdx(v), y0 = k === null ? '' : Math.floor(k / 360), m0 = k === null ? 0 : Math.floor((k - y0 * 360) / 30), d = h('input', 'ale-in', r), m = h('select', 'dropdown', r), y = h('input', 'ale-in', r); d.type = y.type = 'number'; d.min = 1; d.max = 30; d.placeholder = 'Day'; y.placeholder = 'Year'; if (k !== null) d.value = k - y0 * 360 - m0 * 30 + 1; y.value = k === null ? String(this.year || '') : y0;
    MONTHS.forEach((n, i) => { const o = h('option', '', m, n); o.value = i + 1; }); m.value = m0 + 1; return () => { if (d.value === '') return ''; const D = Number(d.value), Y = Number(y.value); if (!(D >= 1 && D <= 30) || !Number.isInteger(D) || y.value === '' || !Number.isInteger(Y)) throw new Error('A day in Althas needs a number from 1 to 30 and a year.'); return `${Y}-${String(m.value).padStart(2, '0')}-${String(D).padStart(2, '0')}`; };
  }
  // names as chips: a few to tap, everything else by typing
  pick(p, label, o) {
    const w = this.box(p, label), r = h('div', 'ale-chips', w), names = o.names || [], quick = o.quick || (names.length <= 6 ? names : []); let cur = (o.value || []).slice(), other = quick.length === 0; const low = (x) => x.toLowerCase();
    const set = (x) => { if (!x) return; if (o.many) { if (!cur.some((c) => low(c) === low(x))) cur.push(x); } else cur = [x]; draw(); }, off = (x) => { cur = cur.filter((c) => c !== x); draw(); };
    const inp = h('input', 'ale-in', w), list = h('div', 'ale-sug', w); inp.type = 'text'; inp.placeholder = o.many ? 'Add a name' : 'Type a name'; let L = [], at = 0;
    const sug = () => { list.innerHTML = ''; const q = low(inp.value.trim()); L = document.activeElement === inp ? names.filter((n) => !cur.includes(n) && low(n).includes(q)).slice(0, 7) : []; at = Math.min(at, Math.max(0, L.length - 1)); L.forEach((n, i) => { const b = h('button', i === at && q ? 'is-at' : '', list, n); b.type = 'button'; b.onmousedown = (e) => { e.preventDefault(); inp.value = ''; at = 0; set(n); sug(); }; }); };
    const take = () => { const v = safeName(inp.value); if (!v) return; const hit = names.find((n) => low(n) === low(v)); inp.value = ''; at = 0; set(hit || v); sug(); };
    inp.oninput = () => { at = 0; sug(); }; inp.onfocus = sug; inp.onblur = () => { list.innerHTML = ''; take(); };
    inp.onkeydown = (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + L.length) % (L.length || 1); sug(); } else if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); e.stopPropagation(); if (L.length) { const n = L[at]; inp.value = ''; at = 0; set(n); sug(); } else take(); } };
    const draw = () => {
      r.innerHTML = ''; const chip = (x, on, fn, cls) => { const b = h('button', 'ale-chip' + (on ? ' is-on' : '') + (cls || ''), r, x); b.type = 'button'; b.onclick = fn; return b; }; if (o.none) chip(o.none, !cur.length, () => { cur = []; draw(); });
      quick.forEach((x) => { const on = cur.includes(x); chip(x, on, () => (on ? off(x) : set(x))); }); cur.filter((x) => !quick.includes(x)).forEach((x) => { const b = chip(x, true, () => off(x), ' is-x'); b.title = 'Remove'; setIco(h('span', '', b), 'x'); });
      if (!other) chip('Other …', false, () => { other = true; draw(); inp.focus(); }, ' is-more'); r.style.display = r.childElementCount ? '' : 'none'; inp.style.display = other && (o.many || quick.length === 0 ? o.many || !cur.length : true) ? '' : 'none';
    };
    draw(); return () => { take(); return cur; };
  }
  foot(save, text, extra) {
    const c = this.contentEl, err = h('div', 'ale-err', c), row = h('div', 'ale-foot', c); (extra || []).forEach(([t, fn, cls]) => { const b = h('button', cls || '', row, t); b.type = 'button'; b.onclick = fn; }); h('span', 'ale-gap', row); const no = h('button', '', row, 'Cancel'), ok = h('button', 'mod-cta', row, text || 'Save'); no.onclick = () => { this.sure = true; this.close(); }; c.addEventListener('input', () => { this.typed = true; });
    const go = async () => { if (ok.disabled) return; ok.disabled = true; err.textContent = ''; try { if ((await save()) !== false) { this.sure = this.saved = true; this.close(); } } catch (e) { if (!(e instanceof Error) || e.name !== 'Error') console.error(e); err.textContent = e.message || 'That did not work.'; } ok.disabled = false; }; ok.onclick = go;
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey || e.target.tagName === 'INPUT')) { e.preventDefault(); go(); } });
  }
  // Esc or a click beside the window must not throw away what somebody has typed
  close() {
    if (!this.typed || this.sure || !this.contentEl.isConnected) { super.close(); return; } if (this.asking) return; this.asking = true;
    confirm(this.app, 'Close without saving?', 'What you typed here would be gone.', 'Close it').then((y) => { this.asking = false; if (y) { this.sure = true; this.close(); } });
  }
  onClose() { this.contentEl.innerHTML = ''; if (this.gone) this.gone(!!this.saved); }
}

class NoteModal extends FormModal {
  constructor(E, f, isNew) { super(E.app); this.E = E; this.f = f; this.isNew = isNew; }
  async onOpen() {
    const E = this.E, f = this.f, c = this.contentEl, text = await this.app.vault.read(f), fm = E.c.fm(f) || E.head(text), type = fm.type, K = TYPE_INFO[type] || { label: 'Note' }; this.modalEl.addClass('ale-modal'); this.titleEl.setText(K.label); this.year = (String(E.c.todayIngame()).match(/^(-?\d+)-/) || [])[1] || '';
    const sess = type === 'session', name0 = sess ? f.basename.replace(/^Session\s*\d+\s*(?:[–—-]\s*)?/i, '') : f.basename, name = this.line(c, sess ? 'Title of session ' + fm.session : 'Name', name0, sess ? 'The empty carriage' : ''); if (!this.isNew || !name0) setTimeout(() => { if (!name.el.value) name.el.focus(); }, 40);
    const get = [], add = (p, o) => {
      if (o.row) { const r = h('div', 'ale-row', p); o.row.forEach((x) => add(r, x)); return; }
      if (o.s) { const S = secGet(text, o.s); if (!S.simple) return; const g = this.area(p, o.label, S.items.join('\n'), o.ph, o.rows); get.push({ o, old: S.items, g: () => g().split('\n').map((x) => x.replace(/^\s*[-*]\s+/, '').trim()).filter(Boolean) }); return; }
      const v = fm[o.k]; let g; if (o.t === 'line') g = this.line(p, o.label, plain(v), o.ph); else if (o.t === 'toggle') g = this.toggle(p, o.label, v === true); else if (o.t === 'choice') g = this.choice(p, o.label, o.of, String(v === undefined || v === null ? '' : v).trim()); else if (o.t === 'day') g = this.day(p, o.label, v); else if (o.t === 'ingame') g = this.ingame(p, o.label, v);
      else g = this.pick(p, o.label, { many: o.many, none: o.none, names: o.from(E), quick: o.quick && o.quick(E), value: E.f.linkNames(v) });
      get.push({ o, g, old: o.t === 'pick' ? E.f.linkNames(v) : o.t === 'line' ? plain(v) : g() });
    };
    for (const o of FORMS[type]) add(c, o);
    this.foot(async () => {
      const n = safeName(name()); if (!n && !sess) throw new Error('It needs a name.'); const props = {}, secs = [], all = get.map((x) => [x, x.g()]);
      for (const [x, v] of all) { if (JSON.stringify(v) === JSON.stringify(x.old)) continue; if (x.o.s) secs.push([x.o, v.map((l) => (x.old.includes(l) ? l : this.plugin().tidy.link(l, 'notes')))]); else props[x.o.k] = x.o.t === 'pick' ? (x.o.many ? v.map((y) => `[[${y}]]`) : v.length ? (x.o.from(E).includes(v[0]) || this.app.metadataCache.getFirstLinkpathDest(v[0], f.path) ? `[[${v[0]}]]` : v[0]) : null) : v === '' ? null : v; }
      const num = String(fm.session).padStart(2, '0'), base = sess ? `Session ${num}${n ? ' – ' + n : ''}` : n, dir = f.parent && f.parent.path !== '/' ? f.parent.path : '', target = E.c.join(dir, base + '.md'); if (base !== f.basename && target.toLowerCase() !== f.path.toLowerCase() && this.app.vault.getAbstractFileByPath(target)) throw new Error(`There is already a note called "${base}".`);
      if (sess && 'summary' in props) { const R = secGet(text, /^recap/i); if (R.at >= 0 && R.simple && (!R.items.length || (R.items.length === 1 && plain(R.items[0]) === plain(fm.summary)))) secs.push([{ s: /^recap/i, head: 'Recap' }, props.summary ? [props.summary] : []]); }
      if (type === 'event' && base !== f.basename && 'fc-display-name' in fm) props['fc-display-name'] = base;
      if (secs.length || base !== f.basename) await this.app.vault.process(f, (t) => { for (const [o, v] of secs) t = secSet(t, o.s, o.head, v); const y = (t.match(/^---\n[\s\S]*?\n---\n?/) || [''])[0]; return y + t.slice(y.length).replace(/^(\s*# )(.+)$/m, (m, a, b) => (plain(b) === plain(f.basename) ? a + base : m)); });
      if (Object.keys(props).length) await this.app.fileManager.processFrontMatter(f, (x) => { for (const k in props) x[k] = props[k]; });
      const old = f.basename; if (base !== old) await this.app.fileManager.renameFile(f, target);
      if (sess && base !== old) { const A = E.c.files().find((x) => x.basename === 'Achievements'); if (A && (await this.app.vault.cachedRead(A)).includes(`[[${old}]]`)) await this.app.vault.process(A, (t) => t.split(`[[${old}]]`).join(`[[${base}]]`)); } // Obsidian does not follow links inside blocks
    }, this.isNew ? 'Done' : 'Save');
  }
  plugin() { return this.E.plugin; }
}

class QuoteModal extends FormModal {
  constructor(E, file, q) { super(E.app); this.E = E; this.file = file; this.q = q; }
  onOpen() {
    const E = this.E, c = this.contentEl, q = this.q; this.modalEl.addClass('ale-modal'); this.titleEl.setText(q ? 'Quote' : 'New quote'); const S = sessNames(E);
    const text = this.area(c, 'What was said', q ? q.text : '', 'Trust me, I know a guy.', 2); setTimeout(() => text.el.focus(), 40); const pcs = pcNames(E), who = this.pick(c, 'Who said it', { names: noteNames(E, 'pc', 'npc'), quick: pcs, value: q && q.who ? [q.who] : [] }), at = this.pick(c, 'When', { names: S, quick: S.slice(0, 2), value: q ? (q.sess ? [q.sess] : []) : S.slice(0, 1) });
    const write = async () => { const n = { text: text().replace(/^["“„\s]+|["”“\s]+$/g, ''), who: who()[0] || '', sess: at()[0] || '' }; if (!n.text) throw new Error('What was said?'); const line = quoteLine(n); await this.app.vault.process(this.file, (t) => { if (!q) return t.replace(/\n[-*]\s*$/, '').replace(/\s*$/, '\n') + line + '\n'; const L = t.split('\n'), i = L.indexOf(q.line); if (i < 0) throw new Error('Somebody changed this quote in the meantime. Please open it again.'); L[i] = line; return L.join('\n'); }); };
    this.foot(write, 'Save', q ? [['Delete', async () => { if (!(await confirm(this.app, 'Delete this quote?', '"' + q.text + '"', 'Delete'))) return; await this.app.vault.process(this.file, (t) => { const L = t.split('\n'), i = L.indexOf(q.line); if (i >= 0) L.splice(i, 1); return L.join('\n'); }); this.close(); }, 'mod-warning']] : []);
  }
}

class AchModal extends FormModal {
  constructor(E, file, a) { super(E.app); this.E = E; this.file = file; this.a = a; }
  onOpen() {
    const E = this.E, c = this.contentEl, a = this.a; this.modalEl.addClass('ale-modal'); this.titleEl.setText(a ? 'Achievement' : 'New achievement'); const S = sessNames(E);
    const name = this.line(c, 'Name', a && a.name, 'Not my circus'), desc = this.line(c, 'What for', a && a.what, 'Walk away from a fight that Morgo started'); if (!a) setTimeout(() => name.el.focus(), 40);
    let icon = (a && a.icon) || 'trophy'; const g = h('div', 'ale-icons', this.box(c, 'Icon')), draw = () => { g.innerHTML = ''; (ACH_ICONS.includes(icon) ? ACH_ICONS : [icon, ...ACH_ICONS]).forEach((x) => { const b = h('button', x === icon ? 'is-on' : '', g); b.type = 'button'; b.title = x; setIco(b, x); b.onclick = () => { icon = x; draw(); }; }); }; draw();
    const got = this.toggle(c, 'We have earned it', a && !!a.got), w = h('div', '', c), at = this.pick(w, 'When', { names: S, quick: S.slice(0, 2), value: a && a.got ? [plain(a.got)] : S.slice(0, 1) }), show = () => { w.style.display = got() ? '' : 'none'; }; got.el.onchange = show; show();
    const clean = (x) => x.replace(/\|/g, '/').replace(/\s+/g, ' ').trim(), change = (fn) => this.app.vault.process(this.file, (t) => { const L = t.split('\n'), i = L.findIndex((l) => /^```althas-achievements\s*$/.test(l)); if (i < 0) throw new Error('The achievements page has no althas-achievements block.'); let j = i + 1; while (j < L.length && !/^```/.test(L[j])) j++; const k = a ? L.indexOf(a.line, i) : -1; if (a && (k < 0 || k > j)) throw new Error('Somebody changed this one in the meantime. Please open it again.'); fn(L, k, j); return L.join('\n'); });
    this.foot(async () => { const n = clean(name()); if (!n) throw new Error('It needs a name.'); const s = got() ? at()[0] : '', line = `${n} | ${clean(desc())} | ${icon} | ${got() ? (s ? `[[${s}]]` : 'earned') : ''}`.trimEnd(); await change((L, k, j) => { if (a) L[k] = line; else L.splice(j, 0, line); }); }, 'Save', a ? [['Delete', async () => { if (!(await confirm(this.app, 'Delete this achievement?', a.name, 'Delete'))) return; await change((L, k) => L.splice(k, 1)); this.close(); }, 'mod-warning']] : []);
  }
}

class Edit {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  head(text) { const y = (text.match(/^---\n([\s\S]*?)\n---/) || [])[1]; try { return (y && obsidian.parseYaml(y)) || {}; } catch (e) { return {}; } }
  can(type) { return Object.prototype.hasOwnProperty.call(FORMS, type || ''); }
  open(f, isNew, gone) { const m = new NoteModal(this, f, isNew); m.gone = gone; m.open(); }
  // the note is there but Obsidian has not read its properties yet
  async fresh(f, gone) { for (let i = 0; i < 30 && !this.c.fm(f); i++) await new Promise((r) => setTimeout(r, 60)); if (this.can((this.c.fm(f) || {}).type)) this.open(f, true, gone); }
  button(f, type, box) { if (!this.can(type)) return; const b = h('a', 'alt-edit-btn', box, '@pencil Edit'); b.title = 'Change this without the properties'; b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); this.open(f); }; }
  async setHolder(f, v) { await this.app.fileManager.processFrontMatter(f, (x) => { x.holder = v ? `[[${v}]]` : null; }); }
  holderMenu(f, e) {
    e.preventDefault(); e.stopPropagation(); const m = new obsidian.Menu(), cur = plain((this.c.fm(f) || {}).holder); for (const n of pcNames(this)) m.addItem((i) => i.setTitle(n).setIcon('user').setChecked(n === cur).onClick(() => this.setHolder(f, n)));
    m.addItem((i) => i.setTitle('Nobody').setIcon('package').setChecked(!cur).onClick(() => this.setHolder(f, ''))); m.addSeparator(); m.addItem((i) => i.setTitle('Someone else, or change more …').setIcon('pencil').onClick(() => this.open(f))); m.showAtMouseEvent(e);
  }
  // a session without live notes
  async newSession() {
    const S = this.c.sessions(), last = S[S.length - 1], n = last ? last.n + 1 : 1, num = String(n).padStart(2, '0'), shared = this.c.sharedRoot(); if (shared === null) { new Notice('Shared folder not found'); return; } const dir = last && last.f.parent ? last.f.parent.path : this.c.join(shared, '01 Sessions'); await this.c.ensureFolder(dir); const base = `Session ${num}`;
    let t = `---\ntype: session\nsession: ${n}\nfc-calendar: Althas\nfc-date: ${this.c.todayIngame() || ''}\nfc-category: sessions\nfc-display-name: Session ${n}\ndate: ${today()}\nlocation:\nnpcs: []\nquests: []\nsummary:\ntags:\n  - session\n---\n# ${base}\n\n`; if (last) t += `> [!quote]- Previously on… [[${last.f.basename}]]\n` + (last.fm.summary ? `> **${last.fm.summary}**\n>\n` : '') + `> ![[${last.f.basename}#Hooks & open threads]]\n\n`;
    const f = await this.app.vault.create(this.c.uniquePath(dir, base), t + '## Recap\n- \n\n## What happened\n- \n\n## Loot / gold\n- \n\n## Hooks & open threads\n- \n'); const leaf = this.app.workspace.getLeaf(false), was = leaf.view && leaf.view.file; await leaf.openFile(f); const body = (x) => x.replace(/^---\n[\s\S]*?\n---\n/, ''), made = body(await this.app.vault.read(f));
    await this.fresh(f, async (saved) => { if (saved || this.app.vault.getAbstractFileByPath(f.path) !== f || body(await this.app.vault.read(f)) !== made) return; if (was && leaf.view.file === f) await leaf.openFile(was); await this.app.vault.trash(f, false); }); // cancelled: no empty session is left behind
  }
  quotesFile(ctx) { return (ctx && this.app.vault.getAbstractFileByPath(ctx.sourcePath)) || this.c.files().find((f) => f.basename === 'Quotes') || null; }
  addQuote() { const f = this.quotesFile(); if (f) new QuoteModal(this, f).open(); else new Notice('No note called "Quotes" found.'); }
  who(p, name) { const f = [...this.f.sharedOf('pc'), ...this.f.sharedOf('npc')].find((x) => x.basename.toLowerCase() === name.toLowerCase() || String((this.c.fm(x) || {}).character_name || '').toLowerCase() === name.toLowerCase()); if (f) this.f.face(p, f, 'is-xs'); else { const d = h('div', 'alf-face is-initials is-xs', p, this.f.initials(name)); d.style.setProperty('--h', hue(name)); } }
  quotesBlock(source, el, ctx) {
    const box = h('div', 'alz', el); let sig = '', only = '';
    const draw = async () => {
      const f = this.quotesFile(ctx); if (!f) return; const t = (await this.app.vault.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, ''), Q = t.split('\n').map(quoteParse).filter(Boolean).reverse(), s = JSON.stringify([Q, only, [...this.f.sharedOf('pc'), ...this.f.sharedOf('npc')].map((x) => this.f.portraitOf(x))]); if (s === sig) return; sig = s; box.innerHTML = '';
      const count = new Map(); Q.forEach((q) => { if (q.who) count.set(q.who, (count.get(q.who) || 0) + 1); }); if (only && !count.has(only)) only = ''; const bar = h('div', 'alz-bar', box), add = h('button', 'alt-action is-primary', bar); setIco(add, 'plus'); h('span', '', add, 'Add a quote'); add.onclick = () => new QuoteModal(this, f).open();
      if (count.size > 1) [['', 'Everyone', Q.length], ...[...count].sort((a, b) => b[1] - a[1]).map(([n, k]) => [n, n, k])].forEach(([v, l, k]) => { const b = h('button', 'ale-chip' + (v === only ? ' is-on' : ''), bar, `${l} ${k}`); b.onclick = () => { only = v; draw(); }; });
      const g = h('div', 'alz-grid', box); Q.filter((q) => !only || q.who === only).forEach((q) => { const d = h('div', 'alz-card', g); h('div', 'alz-t', d, q.text); const b = h('div', 'alz-by', d); if (q.who) this.who(b, q.who); const n = h('div', '', b); if (q.who) h('b', '', n, q.who); if (q.sess) { const a = h('a', '', n, q.sess.split('/').pop()); a.onclick = (e) => { e.preventDefault(); e.stopPropagation(); this.f.go(q.sess, e); }; } const p = h('button', 'alz-edit', d, '@pencil'); p.title = 'Change'; p.onclick = () => new QuoteModal(this, f, q).open(); });
      if (!Q.length) h('div', 'all-empty', box, 'Nobody has said anything memorable yet.');
    };
    this.f.live(el, ctx, () => { draw().catch(console.error); });
  }
  install() {
    const p = this.plugin; p.registerMarkdownCodeBlockProcessor('althas-quotes', (s, el, ctx) => this.quotesBlock(s, el, ctx)); p.addCommand({ id: 'add-quote', name: 'Add a quote', callback: () => this.addQuote() }); p.addCommand({ id: 'new-session', name: 'Write a session (without live notes)', callback: () => this.newSession().catch(console.error) });
    p.addCommand({ id: 'edit-note', name: 'Change this note with a form', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(), ok = f && !this.c.isTemplate(f) && this.can((this.c.fm(f) || {}).type); if (!chk && ok) this.open(f); return !!ok; } });
  }
}
