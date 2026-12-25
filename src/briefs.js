// ===================== Althas briefings: what every player tells the DM, on one page: ```althas-briefings =====================
class Briefs {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  roots() { const b = this.c.campaignRoot(), d = this.app.vault.getAbstractFileByPath(b ? b + '/Players' : 'Players'); return d && d.children ? d.children.filter((x) => x.children).map((x) => x.path).sort((a, z) => a.localeCompare(z)) : []; }
  // "## Heading" parts of a note; parts with nothing but empty bullets or a lone link are left out
  parts(t) {
    const out = []; let cur = null, fence = false;
    for (const l of t.replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n')) { if (/^\s*```/.test(l)) fence = !fence; const m = !fence && l.match(/^## +(.+)/); if (m) out.push((cur = { t: m[1].trim(), l: [] })); else if (cur) cur.l.push(l); }
    return out.map((p) => ({ t: p.t, b: p.l.join('\n').trim() })).filter((p) => p.b.split('\n').some((l) => l.trim() && !/^\s*(?:[-*]\s*)?(?:\[\[[^\]]*\]\]\s*:?)?\s*$/.test(l) && !/^\s*(?:---+|\|[\s:|-]+\|)\s*$/.test(l)));
  }
  async read(root) {
    const V = this.app.vault, C = this.c, ty = (f) => (C.fm(f) || {}).type, F = C.filesIn(root).filter((f) => !/^(?:_|Example\b)/.test(f.basename) && !/\/(?:Old|Party notes)\//.test(f.path)), P = [];
    const letters = F.filter((f) => ty(f) === 'dm-briefing'), own = F.filter((f) => ['pc-private', 'pc-story'].includes(ty(f)));
    for (const f of letters) for (const p of this.parts(await V.cachedRead(f))) P.push({ ...p, f, k: 'note' });
    // without a letter to the DM the character and backstory notes speak for themselves
    if (!P.length) for (const f of own.sort((a, b) => (ty(a) === 'pc-story' ? 1 : 0) - (ty(b) === 'pc-story' ? 1 : 0))) for (const p of this.parts(await V.cachedRead(f))) P.push({ ...p, f, k: 'auto' });
    const S = []; for (const f of F.filter((x) => ty(x) === 'secret')) { const t = (await V.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => plain(l.replace(/^\s*(?:#.*|[-*>]\s*)/, '')).replace(/[*_`]/g, '').trim()).filter(Boolean); if (t.length) S.push({ f, t: t[0].length > 170 ? t[0].slice(0, 168).replace(/\s+\S*$/, '') + ' …' : t[0], o: Number((C.fm(f) || {}).order) || 99 }); }
    S.sort((a, b) => a.o - b.o || a.f.basename.localeCompare(b.f.basename));
    const name = root.split('/').pop(), low = (x) => String(x || '').toLowerCase(), w = low(name).split(/\s+/)[0], pc = this.f.sharedOf('pc').find((f) => low(f.basename).split(/\s+/)[0] === w || low((C.fm(f) || {}).character_name).split(/\s+/)[0] === w), src = letters.length ? letters : own;
    return { root, name, pc, P, S, home: F.find((f) => ty(f) === 'home'), when: Math.max(0, ...src.concat(S.map((x) => x.f)).map((f) => f.stat.mtime)), src };
  }
  block(source, el, ctx) {
    const box = h('div', 'alb', el); let sig = '', run = 0, sel = this._sel || '', comp = null; const parent = new obsidian.MarkdownRenderChild(el); ctx.addChild(parent);
    const draw = async () => {
      const my = ++run, L = await Promise.all(this.roots().map((r) => this.read(r))); if (my !== run) return;
      const s = JSON.stringify([sel, L.map((x) => [x.root, x.pc && this.c.fm(x.pc), x.home && x.home.path, x.P.map((p) => [p.t, p.b, p.f.path]), x.S.map((q) => [q.f.path, q.t])])]); if (s === sig) return; sig = s; box.innerHTML = ''; if (comp) parent.removeChild(comp); comp = parent.addChild(new obsidian.Component());
      if (!L.length) { const e = h('div', 'alb-none', box); setIco(h('i', '', e), 'inbox'); h('b', '', e, 'No briefings yet'); h('span', '', e, 'As soon as a player joins and shares their private folder with you, their briefing shows up here by itself.'); return; }
      const me = L.find((x) => x.root === sel) || L.find((x) => x.P.length || x.S.length) || L[0], tabs = h('div', 'alb-tabs', box); tabs.setAttribute('role', 'tablist');
      for (const x of L) { const b = h('button', x === me ? 'is-on' : '', tabs); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(x === me)); if (x.pc) this.f.face(b, x.pc, 'is-s'); const t = h('span', '', b); h('b', '', t, x.name); h('small', '', t, plain((x.pc && (this.c.fm(x.pc) || {}).player) || '') || (x.P.length || x.S.length ? '' : 'nothing yet')); b.onclick = () => { sel = this._sel = x.root; draw().catch(console.error); }; }
      const m = (me.pc && this.c.fm(me.pc)) || {}, one = (v) => plain(Array.isArray(v) ? v.map(plain).filter(Boolean).join(', ') : v || ''), hd = h('div', 'alb-hd', box); h('span', '', hd, [[one(m.ancestry), one(m.class)].filter(Boolean).join(' '), one(m.subclass), one(m.community), m.level && 'Level ' + m.level].filter(Boolean).join(' · ')); if (me.when) h('small', '', hd, 'changed ' + new Date(me.when).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }));
      const go = (ic, t, f) => { const b = h('button', '', hd); setIco(b, ic); h('span', '', b, t); b.onclick = (e) => this.f.go(f, e); }; me.src.forEach((f) => go('file-text', me.src.length > 1 ? f.basename.replace(/^.* – /, '') : 'Open the note', f)); if (me.home) go('folder-open', 'Private folder', me.home);
      if (!me.P.length && !me.S.length) { h('div', 'alb-none', box, `${me.name} has not written anything yet. The answers in their character and backstory notes appear here.`); return; }
      const grid = h('div', 'alb-grid', box), card = (t, wide) => { const d = h('section', wide ? 'is-wide' : '', grid); h('h4', '', d, t); return h('div', 'alb-b', d); };
      for (const p of me.P) await obsidian.MarkdownRenderer.render(this.app, p.b, card(p.t, /^\|/m.test(p.b)), p.f.path, comp);
      if (me.S.length) { const b = card('Secrets'); for (const q of me.S) { const r = h('button', 'alb-s', b); setIco(r, 'lock'); const t = h('span', '', r); h('b', '', t, q.f.basename); h('small', '', t, q.t); r.onclick = (e) => this.f.go(q.f, e); } }
      box.querySelectorAll('a.internal-link').forEach((a) => { a.onclick = (e) => { e.preventDefault(); this.app.workspace.openLinkText(a.dataset.href || a.getAttribute('href'), me.root + '/x.md', e.metaKey || e.ctrlKey); }; });
    };
    this.f.live(el, ctx, () => { draw().catch(console.error); });
  }
  async page() {
    const root = this.c.privateRoot(); if (root === null) { new Notice('No private folder yet'); return; } const p = this.c.join(root, 'Briefings.md');
    if (!this.app.vault.getAbstractFileByPath(p)) await this.app.vault.create(p, '---\ntype: dm-briefings\nbanner: "[[Council Banner.jpg]]"\ntags:\n  - private\n  - dm\ncssclasses:\n  - dashboard\n---\n# Briefings\n\n```althas-briefings\n```\n'); this.c.open(p);
  }
  install() { this.plugin.registerMarkdownCodeBlockProcessor('althas-briefings', (s, el, ctx) => this.block(s, el, ctx)); this.plugin.addCommand({ id: 'dm-briefings', name: "DM: the players' briefings", checkCallback: (chk) => { const ok = this.plugin.sync.isDm(); if (!chk && ok) this.page().catch(console.error); return ok; } }); }
}
