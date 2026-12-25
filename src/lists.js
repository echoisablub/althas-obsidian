// ===================== Althas lists: calm lists instead of raw tables =====================
class Lists {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  row(p, o) {
    const r = h('div', 'all-row' + (o.f || o.go ? ' is-link' : ''), p); if (o.face) this.f.face(r, o.face, 'is-xs'); else setIco(h('span', 'all-ico', r), o.icon || 'dot'); const t = h('div', 'all-t', r); h('div', 'all-n', t, o.name); if (o.sub) h('div', 'all-s', t, o.sub);
    if (o.edit) { const b = h('button', 'all-edit', r, '@pencil'); b.title = 'Change'; b.onclick = (e) => { e.stopPropagation(); this.plugin.edit.open(o.f); }; }
    for (const [x, tone] of o.tags || []) if (x) { const b = this.c.badge(r, x, tone); if (o.tap) { b.classList.add('is-tap'); b.title = 'Give it to someone else'; b.onclick = o.tap; } } if (o.f || o.go) r.onclick = (e) => (o.go ? o.go(e) : this.f.go(o.f, e)); return r;
  }
  data(kind, from) {
    const C = this.c, F = this.f, fm = (f) => C.fm(f) || {}, S = (t) => F.sharedOf(t), P = (t) => F.privateOf(t, from), byName = (a, b) => a.basename.localeCompare(b.basename), join = (...a) => a.map((x) => plain(x)).filter(Boolean).join(' · '), sess = C.sessions();
    const sRow = (s) => ({ f: s.f, edit: true, icon: 'dices', name: s.f.basename, sub: join(s.fm.summary), tags: [[fmtDay(s.fm['fc-date']) || String(s.fm.date || ''), 'mute']] });
    switch (kind) {
      case 'last-session': return { rows: sess.slice(-1).map(sRow), empty: 'The first session is still to come.' };
      case 'sessions': return { rows: sess.slice().reverse().map(sRow), empty: 'No sessions yet.', add: 'session' };
      case 'leads': return { rows: S('quest').filter((f) => /^open/i.test(String(fm(f).status || 'open').trim())).sort(byName).map((f) => ({ f, edit: true, icon: 'compass', name: f.basename, sub: join(plain(fm(f).giver) && 'from ' + plain(fm(f).giver), plain(fm(f).reward) && 'reward: ' + plain(fm(f).reward)) })), empty: 'No open leads.', add: 'quest' };
      case 'loot': return { rows: S('item').sort(byName).map((f) => ({ f, edit: true, tap: (e) => this.plugin.edit.holderMenu(f, e), icon: 'gem', name: f.basename, sub: join(fm(f).value), tags: [[plain(fm(f).holder) || 'nobody carries it', plain(fm(f).holder) ? 'good' : 'warn']] })), empty: 'Your pockets are empty.', add: 'item' };
      case 'letters': return { rows: S('letter').sort(byName).map((f) => ({ f, icon: fm(f).sealed === true ? 'mail' : 'mail-open', name: f.basename, sub: join(plain(fm(f).from) && 'from ' + plain(fm(f).from)), tags: [[fm(f).sealed === true ? 'sealed' : '', 'warn']] })), empty: 'No letters.', add: 'letter' };
      case 'owed-to-me': case 'i-owe': { const mine = kind === 'owed-to-me'; return { rows: P('favour').filter((f) => fm(f).redeemed !== true && /they owe/i.test(fm(f).direction || '') === mine).map((f) => ({ f, icon: mine ? 'handshake' : 'hand-coins', name: plain(fm(f).who) || f.basename, sub: join(plain(fm(f).who) ? f.basename : ''), tags: [[fm(f).size, fm(f).size === 'life debt' ? 'bad' : 'info']] })), empty: mine ? 'Nobody owes you anything.' : 'You owe nobody. Suspicious.', add: 'favour' }; }
      case 'rumors': return { rows: P('rumor').filter((f) => !asList(fm(f).sold_to).length).map((f) => ({ f, icon: 'message-circle-question', name: f.basename, sub: join(plain(fm(f).source) && 'from ' + plain(fm(f).source)), tags: [[fm(f).value ? (/^\d+$/.test(String(fm(f).value)) ? fm(f).value + ' handfuls' : fm(f).value) : '', 'warn']] })), empty: 'Nothing to sell right now.', add: 'rumor' };
      case 'countdowns': return { rows: P('countdown').filter((f) => fm(f).done !== true).map((f) => ({ f, icon: 'hourglass', name: f.basename, sub: join(fm(f).nation), tags: [[`${num(fm(f).progress)} / ${num(fm(f).size) || 6}`, 'warn']] })), empty: 'No countdowns running.', add: 'countdown' };
      case 'contacts': return { rows: P('contact').sort(byName).map((f) => { const n = C.resolve(fm(f).npc, f.path); return { f, face: n || f, name: n ? n.basename : f.basename, sub: join(fm(f).relationship, fm(f).location), tags: [[plain(fm(f).debt), 'info']] }; }), empty: 'No contacts yet.', add: 'contact' };
      case 'my-npcs': return { rows: P('npc-private').filter((f) => !/^_/.test(f.basename)).sort(byName).map((f) => { const n = C.resolve(fm(f).about, f.path); return { f, face: n || f, name: f.basename, sub: n ? join(fm(n).role) : '' }; }), empty: 'No notes yet. The plus makes one.', add: 'mynpc' };
      case 'private': return { rows: ['party-note', 'secret', 'npc-private', 'pc-private', 'pc-story'].flatMap((t) => P(t)).filter((f) => !/^_/.test(f.basename)).sort((a, b) => b.stat.mtime - a.stat.mtime).map((f) => ({ f, icon: (TYPE_INFO[fm(f).type] || {}).icon, name: f.basename, sub: join(fm(f).about) })), empty: 'No private notes yet.' };
      case 'party': case 'people': return { faces: S(kind === 'party' ? 'pc' : 'npc').sort(byName).map((f) => ({ f, sub: kind === 'party' ? join(fm(f).class, fm(f).player) : join(fm(f).role), tag: /missing|dead|captured/i.test(fm(f).status || '') ? fm(f).status : '' })), empty: 'Nobody yet.', add: kind === 'people' ? 'npc' : null };
    }
    return null;
  }
  listBlock(source, el, ctx) {
    const cfg = this.f.conf(source), kind = String(cfg.show || source.trim()).toLowerCase().trim(), max = num(cfg.max) || 8, box = h('div', 'all-list', el); let sig = '', all = false;
    if (kind === 'questions') { this.f.live(el, ctx, () => { this.f.openQuestions().then((Q) => { const s = JSON.stringify(Q); if (s === sig) return; sig = s; box.innerHTML = ''; Q.slice(0, max).forEach((q) => this.row(box, { icon: 'circle-help', name: q, go: (e) => this.f.go('Open Questions', e) })); if (!Q.length) h('div', 'all-empty', box, 'No open questions.'); }).catch(console.error); }); return; }
    const draw = () => {
      const D = this.data(kind, ctx.sourcePath); if (!D) { box.textContent = `Unknown list "${kind}".`; return; } const s = JSON.stringify([(D.rows || []).map((r) => [r.f && r.f.path, r.name, r.sub, r.tags]), (D.faces || []).map((x) => [x.f.path, x.sub, x.tag, this.f.portraitOf(x.f)]), all]); if (s === sig) return; sig = s; box.innerHTML = '';
      if (D.faces) { const g = h('div', 'all-faces', box); D.faces.forEach((x) => { const w = h('div', 'all-face', g); this.f.face(w, x.f); h('div', 'all-n', w, x.f.basename); if (x.sub) h('div', 'all-s', w, x.sub); if (x.tag) this.c.badge(w, x.tag); w.onclick = (e) => this.f.go(x.f, e); }); }
      else { D.rows.slice(0, all ? 999 : max).forEach((r) => this.row(box, r)); if (D.rows.length > max) { const m = h('button', 'alm-quiet', box, all ? 'Show less' : `Show all ${D.rows.length}`); m.onclick = () => { all = !all; draw(); }; } }
      if (!(D.rows || D.faces).length) h('div', 'all-empty', box, D.empty); if (D.add) { const a = h('button', 'all-add', box, '@plus'); const S = D.add === 'session'; a.title = S ? 'Write a session' : KINDS_NEW[D.add].label.replace(' (private)', ''); a.onclick = () => (S ? this.plugin.edit.newSession().catch(console.error) : this.c.quickNew(D.add)); }
    };
    this.f.live(el, ctx, draw);
  }
  // the character sheet of the DaggerForge plugin: open it, then put it into this note
  sheetBlock(source, el, ctx) {
    const box = h('div', 'all-sheet', el), run = (id) => { if (!this.app.commands.executeCommandById('daggerforge:' + id)) new Notice('The DaggerForge plugin is not running.'); }, btn = (ic, l, fn, cta) => { const b = h('button', 'alt-action' + (cta ? ' is-primary' : ''), row); setIco(b, ic); h('span', '', b, l); b.onclick = fn; };
    h('p', '', box, 'Fill in your sheet first, then put it into this note. After that it shows up right here.'); const row = h('div', 'alt-actions', box);
    btn('scroll-text', '1. Fill in my sheet', () => run('open-character-sheet'), true);
    btn('file-input', '2. Put it into this note', async () => {
      const f = this.app.vault.getAbstractFileByPath(ctx.sourcePath); if (!f) return; const leaf = this.app.workspace.getLeaf(false); await leaf.openFile(f, { state: { mode: 'source' } }); const ed = leaf.view.editor; if (!ed) return;
      const L = ed.getValue().split('\n'), i = L.findIndex((l) => /^```althas-sheet/.test(l)); if (i >= 0) { let j = i + 1; while (j < L.length && !/^```/.test(L[j])) j++; ed.setCursor({ line: Math.min(j, L.length - 1), ch: (L[j] || '').length }); ed.replaceSelection('\n\n'); } ed.focus(); run('insert-character-sheet');
    });
  }
  // how the nations see me: five crests with a scale from -3 to +3
  standingBlock(source, el, ctx) {
    const box = h('div', 'all-stand', el); let sig = ''; const W = { '-3': 'nemesis', '-2': 'enemy', '-1': 'unfriendly', 0: 'neutral', 1: 'friendly', 2: 'ally', 3: 'close ally' };
    this.f.live(el, ctx, () => {
      const f = this.f.privateOf('reputation', ctx.sourcePath)[0]; if (!f) { box.textContent = 'No reputation note found.'; return; } const fm = this.c.fm(f), s = JSON.stringify(fm); if (s === sig) return; sig = s; box.innerHTML = '';
      for (const n of this.f.nations()) { const k = 'standing_' + n.basename.toLowerCase(), v = Math.max(-3, Math.min(3, Number(fm[k]) || 0)), st = nationStyle(n.basename), d = h('div', 'all-st', box); d.style.setProperty('--nat', st.color); setIco(h('div', 'all-crest', d), st.icon); h('b', '', d, n.basename); h('small', '', d, W[v]); const p = h('div', 'all-pips', d); for (let i = -3; i <= 3; i++) { const b = h('button', (i < 0 ? 'is-neg' : i > 0 ? 'is-pos' : 'is-zero') + ((v < 0 && i < 0 && i >= v) || (v > 0 && i > 0 && i <= v) || (i === 0 && v === 0) ? ' is-on' : ''), p); b.title = `${i > 0 ? '+' : ''}${i} ${W[i]}`; b.onclick = () => { this.app.fileManager.processFrontMatter(f, (x) => { x[k] = i; }).catch(console.error); }; } }
    });
  }
  // cards of Obsidian's own tables that have no picture get initials instead of a black box
  covers() {
    document.querySelectorAll('.bases-cards-cover').forEach((c) => { const empty = !c.style.backgroundImage && !c.querySelector('img'); if (!empty) { if (c.classList.contains('all-cover')) { c.classList.remove('all-cover'); c.textContent = ''; } return; } const it = c.closest('.bases-cards-item'), ln = it && it.querySelector('.bases-cards-line, .bases-cards-property'), n = ln && ((ln.querySelector('.bases-rendered-value') || ln).textContent || '').trim().replace(/^file\s*(base)?name\s*/i, ''); if (!n || c.dataset.all === n) return; c.dataset.all = n; c.classList.add('all-cover'); c.style.setProperty('--h', hue(n.trim())); c.textContent = this.f.initials(n.trim()); });
  }
  install() {
    const p = this.plugin; p.registerMarkdownCodeBlockProcessor('althas-sheet', (s, el, ctx) => this.sheetBlock(s, el, ctx)); p.registerMarkdownCodeBlockProcessor('althas-list', (s, el, ctx) => this.listBlock(s, el, ctx)); p.registerMarkdownCodeBlockProcessor('althas-standing', (s, el, ctx) => this.standingBlock(s, el, ctx)); p.registerInterval(window.setInterval(() => this.covers(), 1500));
  }
}
