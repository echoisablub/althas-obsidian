// ===================== Althas tidy: what is new, quick note, slim sidebar =====================
const QUICK = [ // [kind, icon, label, heading in the live note, what to type first, private]
  ['happened', 'scroll-text', 'Happened', 'What happened', ''], ['people', 'user', 'Person', 'People', '@'], ['places', 'map-pin', 'Place', 'Places', '#'], ['leads', 'compass', 'Lead', 'Leads & quests', '!'], ['loot', 'gem', 'Loot', 'Loot / gold', '$'],
  ['quotes', 'quote', 'Quote', 'Quotes', '"'], ['questions', 'circle-help', 'Question', 'Questions for next time', '?'], ['rumors', 'message-circle-question', 'Rumor', 'Rumors & secrets (private)', '~'], ['favours', 'handshake', 'Favour', 'Favours (private)', '='], ['own', 'lock', 'Just for me', 'Just for me', '~'],
];
const quickKinds = (c) => { const t = c.trader(); return QUICK.filter((q) => (t ? q[0] !== 'own' : !/^(rumors|favours)$/.test(q[0]))); };
const addUnder = (text, re, head, line) => { const L = text.split('\n'); let i = L.findIndex((l) => /^#{2,3}\s/.test(l) && re.test(l)); if (i < 0) return text.replace(/\s*$/, '\n\n') + `## ${head}\n- ${line}\n`; let j = L.findIndex((l, k) => k > i && /^#{1,3}\s/.test(l)); if (j < 0) j = L.length; while (j > i + 1 && /^\s*(?:-\s*)?$/.test(L[j - 1])) L.splice(--j, 1); L.splice(j, 0, '- ' + line, ''); return L.join('\n'); };

class Tidy {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; this.typed = {}; this.mineUntil = 0; this.wait = {}; }
  get s() { return this.plugin.settings; }
  mine(sec) { this.mineUntil = Math.max(this.mineUntil, Date.now() + sec * 1000); }

  // ---------- what the others changed: ```althas-news ----------
  // Only the text people write counts: properties, saved data and self-writing pages are left out.
  async print(f) { const t = (await this.app.vault.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/```althas-[\w-]*data[\s\S]*?```/g, '').replace(/\s+/g, ' ').trim(); return hash(t); }
  watched(f) { const r = this.c.sharedRoot(); if (r === null || !f || f.extension !== 'md' || !f.path.startsWith(r + '/') || /99 System\/|_to_delete/.test(f.path)) return false; const fm = this.c.fm(f) || {}; return !fm.chronicle && !this.c.isTemplate(f); }
  async scan() {
    if (this.c.sharedRoot() === null) return; const N = this.s.news || (this.s.news = {}), S = this.s.seen, now = {}; let ch = !S;
    for (const f of this.c.files()) if (this.watched(f)) { const p = (now[f.path] = await this.print(f)); if (S && S[f.path] !== p) { ch = true; if (!N[f.path]) N[f.path] = { at: f.stat.mtime || Date.now(), add: S[f.path] === undefined }; } }
    for (const p in N) if (!now[p]) { delete N[p]; ch = true; } this.s.seen = now; this.ready = true; if (ch) await this.save();
  }
  async save() { await this.plugin.saveSettings(); (this.views || []).forEach((v) => v()); }
  changed(f, add) {
    if (!this.ready || !(f && f.extension === 'md')) return; const at = Date.now(), own = () => at < this.mineUntil || at - (this.typed[f.path] || 0) < 90000; clearTimeout(this.wait[f.path]);
    this.wait[f.path] = setTimeout(async () => { delete this.wait[f.path]; if (!this.app.vault.getAbstractFileByPath(f.path) || !this.watched(f)) return; const p = await this.print(f), had = this.s.seen[f.path]; if (had === p) return; this.s.seen[f.path] = p; const a = this.app.workspace.getActiveFile(); if (!own() && !(a && a.path === f.path)) this.s.news[f.path] = { at, add: add || had === undefined }; await this.save(); }, 4000);
  }
  async read(paths) { const N = this.s.news || {}; let ch = false; for (const p of paths) if (N[p]) { delete N[p]; ch = true; } if (ch) await this.save(); }
  newsBlock(source, el, ctx) {
    const box = h('div', 'all-news', el); let open = false, sig = '';
    const ago = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 60 ? 'just now' : m < 1440 ? Math.round(m / 60) + ' h ago' : m < 2880 ? 'yesterday' : Math.round(m / 1440) + ' days ago'; };
    const draw = () => {
      const N = this.s.news || {}, L = Object.keys(N).map((p) => ({ f: this.app.vault.getAbstractFileByPath(p), at: N[p].at, add: N[p].add })).filter((x) => x.f).sort((a, b) => b.at - a.at), s = JSON.stringify([L.map((x) => [x.f.path, x.at]), open]); if (s === sig) return; sig = s; box.innerHTML = ''; box.style.display = L.length ? '' : 'none'; if (!L.length) return;
      const hd = h('div', 'all-news-h', box); setIco(hd, 'bell'); h('b', '', hd, L.length === 1 ? '1 page is new for you' : `${L.length} pages are new for you`); const ok = h('button', 'alm-quiet', hd, '@check Seen'); ok.onclick = () => this.read(L.map((x) => x.f.path)).catch(console.error);
      const g = h('div', 'all-news-l', box); L.slice(0, open ? 99 : 5).forEach((x) => { const t = (TYPE_INFO[(this.c.fm(x.f) || {}).type] || {}).icon || 'scroll-text'; const b = h('button', 'all-chip', g); setIco(b, t); h('span', '', b, x.f.basename); h('small', '', b, (x.add ? 'new · ' : '') + ago(x.at)); b.onclick = (e) => this.f.go(x.f, e); }); if (L.length > 5) { const m = h('button', 'alm-quiet', g, open ? 'Less' : `+ ${L.length - 5} more`); m.onclick = () => { open = !open; draw(); }; }
    };
    this.views = this.views || new Set(); this.views.add(draw); const ch = new obsidian.MarkdownRenderChild(el); if (ch.register) ch.register(() => this.views.delete(draw)); ctx.addChild(ch); draw();
  }

  // ---------- quick note ----------
  // names of existing notes become links; "Name – what about them" links a new name
  link(text, kind) {
    let t = text.replace(/\s+/g, ' ').trim(); if (/\[\[/.test(t) || kind === 'quotes') return t; const L = ['npc', 'pc', 'location', 'quest', 'nation'].flatMap((k) => this.f.sharedOf(k)).sort((a, b) => b.basename.length - a.basename.length);
    for (const f of L) { const i = t.toLowerCase().indexOf(f.basename.toLowerCase()), e = i + f.basename.length; if (i < 0 || /[\p{L}\d]/u.test(t[i - 1] || ' ') || /[\p{L}\d]/u.test(t[e] || ' ')) continue; t = `${t.slice(0, i)}[[${f.basename}]]${t.slice(e)}`; break; }
    if (!/\[\[/.test(t) && ['people', 'places'].includes(kind)) { const m = t.match(/^(.{2,40}?)(\s+[–—-]\s+|\s*[:,]\s+)(.*)$/), n = m ? m[1] : t.split(' ').length <= 4 ? t : null; if (n) t = `[[${safeName(n)}]]${m ? m[2] + m[3] : ''}`; }
    return t;
  }
  async addQuick(kind, text) {
    const K = QUICK.find((q) => q[0] === kind) || QUICK[0], f = await this.c.liveNote(); if (!f) return null; let t = this.link(text, K[0]); if (K[0] === 'quotes' && !/^["“„]/.test(t)) t = `"${t.replace(/"$/, '')}"`;
    const re = { happened: /happened|passiert/i, people: /people/i, places: /place/i, leads: /lead/i, loot: /loot/i, quotes: /quote/i, questions: /question/i, rumors: /rumou?r/i, favours: /favou?r/i, own: /just for me/i }[K[0]]; await this.app.vault.process(f, (s) => addUnder(s, re, K[3], t)); return f;
  }
  quick() { new QuickModal(this).open(); }

  // ---------- slim sidebar ----------
  ribbon() {
    const on = this.s.tidy !== false && !this.showAll; document.body.classList.toggle('alt-tidy', on);
    const own = this.rib, R = own && own.parentElement; if (!R) return; // our own icon tells us where the bar is
    const all = Array.from(R.children), name = (a) => a.getAttribute('aria-label') || a.getAttribute('data-tooltip') || '';
    const keep = all.filter((a) => /^Althas: (start live|quick note|create|show everything)|homepage/i.test(name(a)));
    for (const a of all) a.classList.toggle('alt-hide', on && keep.length > 0 && !keep.includes(a));
  }
  install() {
    const p = this.plugin; this.views = new Set(); p.registerMarkdownCodeBlockProcessor('althas-news', (s, el, ctx) => this.newsBlock(s, el, ctx));
    p.registerEvent(this.app.workspace.on('editor-change', (e, info) => { const f = info && info.file; if (f) this.typed[f.path] = Date.now(); }));
    p.registerEvent(this.app.workspace.on('file-open', (f) => { if (f) this.read([f.path]).catch(console.error); }));
    p.registerEvent(this.app.vault.on('modify', (f) => this.changed(f, false)));
    p.addCommand({ id: 'quick-note', name: 'Quick note (goes into the live notes)', hotkeys: [{ modifiers: ['Mod', 'Shift'], key: 'l' }], callback: () => this.quick() });
    this.rib = p.addRibbonIcon('pencil-line', 'Althas: quick note', () => this.quick()); p.addRibbonIcon('ellipsis', 'Althas: show everything / tidy up', () => { this.showAll = !this.showAll; this.ribbon(); });
    this.app.workspace.onLayoutReady(() => { p.registerEvent(this.app.vault.on('create', (f) => this.changed(f, true))); const first = () => (this.c.settled() ? this.scan().catch(console.error) : setTimeout(first, 5000)); setTimeout(first, 20000); this.ribbon(); setTimeout(() => this.ribbon(), 2500); });
    p.registerInterval(window.setInterval(() => this.ribbon(), 15000)); p.register(() => { document.body.classList.remove('alt-tidy'); document.querySelectorAll('.alt-hide').forEach((a) => a.classList.remove('alt-hide')); });
  }
}
class QuickModal extends Modal {
  constructor(t) { super(t.app); this.t = t; }
  onOpen() {
    const c = this.contentEl; c.addClass('alf-sell'); c.addClass('all-quick'); let kind = 'happened', hand = false; const inp = h('input', '', c); inp.type = 'text'; inp.placeholder = 'What just happened?'; const g = h('div', 'all-quick-k', c), B = {};
    const pick = (k) => { kind = k; for (const x in B) B[x].classList.toggle('is-active', x === k); };
    const QK = quickKinds(this.t.c);
    for (const [k, ic, l, , ch] of QK) { const b = (B[k] = h('button', '', g, `@${ic} ${l}`)); b.title = ch ? `or start the line with ${ch}` : ''; b.tabIndex = -1; b.onmousedown = (e) => e.preventDefault(); b.onclick = () => { hand = true; pick(k); inp.focus(); }; } pick(kind);
    inp.oninput = () => { if (hand) return; const q = QK.find((x) => x[4] && inp.value.startsWith(x[4])); pick(q ? q[0] : /\?\s*$/.test(inp.value) ? 'questions' : 'happened'); };
    h('div', 'alm-hint', c, 'Enter saves · Shift+Enter saves and keeps writing · Tab changes the kind');
    const save = async (stay) => { let v = inp.value.trim(); const q = QK.find((x) => x[0] === kind); if (q[4] && q[4] !== '"' && v.startsWith(q[4])) v = v.slice(1).trim(); if (!v) return; inp.value = ''; try { const f = await this.t.addQuick(kind, v); if (!f) { inp.value = v; return; } if (stay) { new Notice('Noted.'); hand = false; pick('happened'); } else { this.close(); new Notice(`Noted in ${f.basename}`); } } catch (e) { console.error(e); inp.value = v; new Notice('Could not save the note'); } };
    inp.onkeydown = (e) => { if (e.isComposing) return; if (e.key === 'Enter') { e.preventDefault(); save(e.shiftKey); } else if (e.key === 'Tab') { e.preventDefault(); hand = true; const i = QK.findIndex((x) => x[0] === kind); pick(QK[(i + (e.shiftKey ? QK.length - 1 : 1)) % QK.length][0]); } }; setTimeout(() => inp.focus(), 30);
  }
  onClose() { this.contentEl.empty(); }
}
