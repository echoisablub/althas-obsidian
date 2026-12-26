// ===================== Althas safety copies: look at an older version of a note and bring it back =====================
// Lines as people read them: cards of a canvas and stored entries of a map or board by their name, everything else as written
function safeLines(text, ext) {
  if (ext === 'canvas') { try { const c = JSON.parse(text || '{}'); return (c.nodes || []).map((n) => plain(n.label || n.text || String(n.file || '').split('/').pop() || 'Card').slice(0, 160)).concat((c.edges || []).length ? [`${c.edges.length} lines between cards`] : []); } catch (e) { return ['This canvas cannot be shown here.']; } }
  return String(text || '').split('\n').map((l) => { if (!/^\s*\{"/.test(l)) return l; try { const o = JSON.parse(l), n = o.label || o.name || o.title || o.text || o.q; return `Entry${typeof n === 'string' && n ? ': ' + plain(n).slice(0, 120) : ''}`; } catch (e) { return 'Entry'; } });
}
// now -> old: what comes back (+), what goes away (-), what stays (=)
function safeDiff(now, old) {
  let a = 0; while (a < now.length && a < old.length && now[a] === old[a]) a++; let z = 0; while (z < now.length - a && z < old.length - a && now[now.length - 1 - z] === old[old.length - 1 - z]) z++;
  const N = now.slice(a, now.length - z), O = old.slice(a, old.length - z), out = now.slice(0, a).map((l) => ['=', l]), n = N.length, m = O.length;
  if (n * m > 6e6) { N.forEach((l) => out.push(['-', l])); O.forEach((l) => out.push(['+', l])); } else {
    const T = new Uint16Array((n + 1) * (m + 1)), w = m + 1; for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i * w + j] = N[i] === O[j] ? T[(i + 1) * w + j + 1] + 1 : Math.max(T[(i + 1) * w + j], T[i * w + j + 1]);
    let i = 0, j = 0; while (i < n || j < m) { if (i < n && j < m && N[i] === O[j]) { out.push(['=', N[i]]); i++; j++; } else if (i < n && (j >= m || T[(i + 1) * w + j] >= T[i * w + j + 1])) out.push(['-', N[i++]]); else out.push(['+', O[j++]]); }
  }
  return out.concat(now.slice(now.length - z).map((l) => ['=', l]));
}
class Safe {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; }
  get dir() { return this.plugin.sync.safe; }
  async list(d) { const A = this.app.vault.adapter; return (await A.exists(d)) ? A.list(d) : { files: [], folders: [] }; }
  // every daily copy: [{ day, files: Map(note path -> where the copy lies) }], newest first
  async days() {
    const R = []; for (const d of (await this.list(this.dir + '/days')).folders.sort().reverse()) { const files = new Map(), walk = async (p) => { const l = await this.list(p); l.files.forEach((f) => files.set(f.slice(d.length + 1), f)); for (const x of l.folders) await walk(x); }; await walk(d); R.push({ day: d.split('/').pop(), files }); } return R;
  }
  when(day) { const d = new Date(day + 'T00:00'), t = new Date(); t.setHours(0, 0, 0, 0); const n = Math.round((t - d) / 864e5); return n === 0 ? 'Start of today' : n === 1 ? 'Yesterday' : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
  async versions(path) {
    const A = this.app.vault.adapter, name = path.split('/').pop(), V = [];
    for (const d of await this.days()) { const same = [...d.files.keys()].filter((p) => p.split('/').pop() === name), hit = d.files.has(path) ? path : same.length === 1 ? same[0] : null; if (hit) V.push({ label: this.when(d.day), at: new Date(d.day + 'T00:00').getTime(), file: d.files.get(hit) }); }
    for (const [why, say] of [['before restore', 'before bringing back'], ['before sync', 'before syncing']]) for (const f of (await this.list(`${this.dir}/${why}`)).files) {
      const m = f.split('/').pop().match(/^(\d{4}-\d\d-\d\d) (\d\d)-(\d\d)-(\d\d) (.+)$/); if (!m || m[5] !== name) continue; const t = new Date(`${m[1]}T${m[2]}:${m[3]}:${m[4]}Z`); V.push({ label: t.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ', ' + say, at: t.getTime(), file: f });
    }
    V.sort((x, y) => y.at - x.at); const out = []; for (const v of V.slice(0, 30)) { v.text = await A.read(v.file); out.push(v); } return out;
  }
  // notes that lie in a copy and nowhere else any more; a renamed or moved note is not gone
  async gone() {
    const have = new Set(this.app.vault.getFiles().map((f) => f.name)), G = new Map(); for (const d of await this.days()) for (const [p, file] of d.files) { if (have.has(p.split('/').pop()) || G.has(p)) continue; G.set(p, { path: p, day: d.day, file }); } return [...G.values()];
  }
  async back(path, text) {
    const V = this.app.vault, f = V.getAbstractFileByPath(path);
    if (f instanceof TFile) { await this.plugin.sync.keep(path, await V.read(f), 'before restore'); await V.process(f, () => text); return f; }
    const dir = path.split('/').slice(0, -1); for (let i = 1; i <= dir.length; i++) { const p = dir.slice(0, i).join('/'); if (!V.getAbstractFileByPath(p)) await V.createFolder(p).catch(() => {}); } return V.create(path, text);
  }
  can(f) { const s = this.plugin.sync, r = this.plugin.companion.privateRoot(); return f instanceof TFile && ['md', 'canvas'].includes(f.extension) && (s.inside(f.path) || (r !== null && f.path.startsWith(r + '/'))); }
  install() {
    const p = this.plugin; p.registerEvent(this.app.workspace.on('file-menu', (menu, f) => { if (this.can(f)) menu.addItem((i) => i.setTitle('Older versions').setIcon('history').setSection('info').onClick(() => new VersionsModal(this, f.path).open())); }));
    p.addCommand({ id: 'older-versions', name: 'Older versions of this note', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(), ok = this.can(f); if (!chk && ok) new VersionsModal(this, f.path).open(); return ok; } });
    p.addCommand({ id: 'deleted-notes', name: 'Bring back a deleted note', callback: () => new GoneModal(this).open() });
    p.registerInterval(window.setInterval(() => { const s = p.sync; if (s && s.on && s.status === 'live') s.backup().catch((e) => console.warn('Althas backup', e)); }, 36e5)); // Obsidian may stay open for days
  }
}
class VersionsModal extends Modal {
  constructor(safe, path, only) { super(safe.app); this.s = safe; this.path = path; this.only = only; }
  onOpen() { this.modalEl.addClass('ale-modal', 'als-modal'); this.titleEl.setText(this.path.split('/').pop().replace(/\.\w+$/, '')); h('p', 'ale-soft', this.contentEl, 'Looking …'); this.load().catch((e) => { console.error(e); this.contentEl.empty(); h('p', 'ale-soft', this.contentEl, 'The copies could not be read.'); }); }
  onClose() { this.contentEl.empty(); }
  async load() {
    const c = this.contentEl, S = this.s, V = this.app.vault, f = V.getAbstractFileByPath(this.path), now = f instanceof TFile ? await V.read(f) : null, L = []; let last = now;
    for (const v of await S.versions(this.path)) if (v.text !== now && v.text !== last) { L.push(v); last = v.text; }
    c.empty(); if (!L.length) { h('p', 'ale-soft', c, 'There is no older version that differs from this one. Copies are made once a day, on every computer that is connected, and kept for seven days.'); return; }
    let cur = L[0]; const chips = h('div', 'ale-chips', c), sum = h('p', 'ale-soft als-sum', c), pane = h('div', 'als-pane', c), ext = this.path.split('.').pop();
    const draw = () => {
      chips.innerHTML = ''; L.forEach((v) => { const b = h('button', 'ale-chip' + (v === cur ? ' is-on' : ''), chips, v.label); b.type = 'button'; b.onclick = () => { cur = v; draw(); }; });
      pane.innerHTML = ''; const old = safeLines(cur.text, ext); if (now === null) { sum.textContent = 'This note is deleted at the moment.'; old.forEach((l) => h('div', 'als-l', pane, l || ' ')); return; }
      const D = safeDiff(safeLines(now, ext), old), n = (k) => D.filter(([x, l]) => x === k && l.trim()).length, li = (k) => `${k} line${k === 1 ? '' : 's'}`, a = n('+'), z = n('-');
      sum.innerHTML = ''; h('span', 'als-in', sum, li(a) + (a === 1 ? ' comes back' : ' come back')); h('span', '', sum, ' · '); h('span', 'als-out', sum, li(z) + (z === 1 ? ' goes away' : ' go away'));
      const near = D.map((_, i) => D.slice(Math.max(0, i - 2), i + 3).some(([k]) => k !== '=')); let skip = 0; const gap = () => { if (skip) h('div', 'als-gap', pane, `${li(skip)} the same`); skip = 0; };
      D.forEach(([k, l], i) => { if (!near[i]) { skip++; return; } gap(); const r = h('div', 'als-l' + (k === '+' ? ' is-in' : k === '-' ? ' is-out' : ''), pane, l || ' '); if (k !== '=') r.setAttribute('aria-label', k === '+' ? 'Comes back' : 'Goes away'); }); gap();
    };
    draw(); const foot = h('div', 'ale-foot', c), cp = h('button', '', foot, 'Copy the text'); cp.onclick = async () => { await (window.activeWindow || window).navigator.clipboard.writeText(cur.text); new Notice('Copied. Paste the part you need.'); }; h('span', 'ale-gap', foot); const no = h('button', '', foot, 'Cancel'), ok = h('button', 'mod-cta', foot, 'Bring it back'); no.onclick = () => this.close();
    ok.onclick = async () => { if (ok.disabled) return; ok.disabled = true; try { const nf = await S.back(this.path, cur.text); this.close(); if (now === null) await this.app.workspace.getLeaf(false).openFile(nf); new Notice(now === null ? 'The note is back.' : 'The older version is back. What was there before is kept under "Older versions".', 8000); } catch (e) { console.error(e); new Notice('That did not work. Nothing was changed.'); ok.disabled = false; } };
  }
}
class GoneModal extends Modal {
  constructor(safe) { super(safe.app); this.s = safe; }
  onOpen() { this.modalEl.addClass('ale-modal', 'als-modal'); this.titleEl.setText('Deleted notes'); const c = this.contentEl; h('p', 'ale-soft', c, 'Looking …'); this.s.gone().then((G) => { c.empty(); if (!G.length) { h('p', 'ale-soft', c, 'Nothing has been deleted in the last seven copies.'); return; } h('p', 'ale-soft', c, 'Click a note to read it and to bring it back.'); const l = h('div', 'als-list', c); G.forEach((g) => { const b = h('button', 'als-row', l), P = g.path.split('/'); b.type = 'button'; h('b', '', b, P.pop().replace(/\.md$/, '')); h('small', '', b, `${P.join(' / ')} · last seen: ${this.s.when(g.day).toLowerCase()}`); b.onclick = () => { this.close(); new VersionsModal(this.s, g.path).open(); }; }); }).catch((e) => { console.error(e); c.empty(); h('p', 'ale-soft', c, 'The copies could not be read.'); }); }
  onClose() { this.contentEl.empty(); }
}
