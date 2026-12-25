// ===================== Althas frame: the campaign rules of Five Banners Burning for the DM =====================
// What the frame gives the DM to start with. It is only written into the DM's own folder, never into Shared.
const FRAME_SIZE = { major: 10, minor: 4 };
const FRAME = {
  Armada: { has: ['Big, strong navy', 'The best charts of winds and currents', 'Allied sea monsters'], lacks: ['Little land', 'Hard to get anywhere by land', 'Seen as pirates and thieves'], major: 'Friendly ports in Voldaen and Polaris', minor: ['Get hold of airships', 'Send out privateers'] },
  Hilltop: { has: ['Tithes', 'A devout army', 'Priests and seraphs', 'A temple in every town'], lacks: ['Rivals on every side', 'Hardly any ships', 'Too little food of its own'], major: 'Bring Armada back into the fold', minor: ['A blessed harvest', 'Tie Polaris to a Fallen cult'] },
  Jesthaen: { has: ['Strong army', 'Raw materials', 'Good farmland'], lacks: ['Young and politically shaky', 'Circles still loyal to Voldaen'], major: 'Pay Voldaen back for the old injustice', minor: ['Trade deals with Armada and Polaris', 'Take the temples from Hilltop'] },
  Polaris: { has: ['Skilled mages', 'Magitech', 'Airships', 'Magical creatures'], lacks: ['Too few workers', 'Few and poor raw materials'], major: 'Perfect the magical servitors', minor: ['Open new mines and quarries', 'Draw in workers from abroad'] },
  Voldaen: { has: ['Old authority everyone knows', 'Enormous wealth'], lacks: ['Big towns close to hostile borders', 'Unrest since Jesthaen left'], major: 'Get resources back from Jesthaen without a war', minor: ['Turn Armada against its friends', 'Steal talent and magic from Polaris'] },
};
const FRAME_REL = { 'armada-hilltop': -2, 'armada-jesthaen': 2, 'armada-polaris': 1, 'armada-voldaen': -1, 'hilltop-jesthaen': -2, 'hilltop-polaris': -3, 'hilltop-voldaen': 2, 'jesthaen-polaris': 1, 'jesthaen-voldaen': -3, 'polaris-voldaen': -2 };
const REL_WORD = { '-3': ['nemeses', '#f38ba8'], '-2': ['enemies', '#fab387'], '-1': ['unfriendly', '#f9e2af'], 0: ['neutral', '#a6adc8'], 1: ['friendly', '#89dceb'], 2: ['allies', '#94e2d5'], 3: ['close allies', '#a6e3a1'] };

class Frame {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  set(f, fn) { return this.app.fileManager.processFrontMatter(f, fn); }
  goals() { return this.f.privateOf('countdown').filter((f) => this.c.fm(f).done !== true && FRAME[plain(this.c.fm(f).nation)]).map((f) => { const m = this.c.fm(f), size = Math.max(2, Math.min(12, num(m.size) || 6)); return { f, n: plain(m.nation), kind: m.kind === 'major' ? 'major' : 'minor', size, p: Math.max(0, Math.min(size, num(m.progress))), next: m.next === true }; }); }
  async add(nation, kind, name, root) {
    const dir = root ? this.c.join(root, 'Countdowns') : await this.c.privDir('Countdowns'); if (!dir) return null; await this.c.ensureFolder(dir);
    return this.app.vault.create(this.c.uniquePath(dir, safeName(name)), `---\ntype: countdown\nnation: "[[${nation}]]"\nkind: ${kind}\nprogress: 0\nsize: ${FRAME_SIZE[kind]}\ndone: false\n${kind === 'major' ? 'next: true\n' : ''}tags:\n  - countdown\n---\n# ${name}\n\n## What they do for it\n- \n\n## What changes when it is reached\n- \n`);
  }
  async seed(root) { for (const n of Object.keys(FRAME)) { await this.add(n, 'major', FRAME[n].major, root); for (const x of FRAME[n].minor) await this.add(n, 'minor', x, root); } }
  async choose(g, all) { for (const x of all.filter((y) => y.n === g.n)) if (x.next !== (x.f === g.f)) await this.set(x.f, (m) => { if (x.f === g.f) m.next = true; else delete m.next; }); }
  // each nation moves one of its goals: the marked one, otherwise the one that is furthest along
  plan() { const G = this.goals(), out = []; for (const n of Object.keys(FRAME)) { const L = G.filter((g) => g.n === n && g.p < g.size); if (L.length) out.push(L.find((g) => g.next) || L.sort((a, b) => b.p / b.size - a.p / a.size)[0]); } return out; }
  async week() {
    const P = this.plan(); if (!P.length) { new Notice('No nation has a goal to work on.'); return; } for (const g of P) await this.set(g.f, (m) => { m.progress = g.p + 1; });
    const full = P.filter((g) => g.p + 1 >= g.size); new Notice(full.length ? 'Reached: ' + full.map((g) => `${g.n} – ${g.f.basename}`).join(', ') : 'A week has passed. Every nation is one step further.', 8000);
  }
  block(source, el, ctx) {
    const box = h('div', 'alr', el); let sig = '', busy = false; const cfg = this.f.conf(source);
    const act = (fn) => async () => { if (busy) return; busy = true; try { await fn(); } catch (e) { console.error(e); new Notice('Could not save that'); } finally { busy = false; } };
    const draw = () => {
      const G = this.goals(), rel = this.f.privateOf('nations')[0], R = (rel && this.c.fm(rel)) || {}, s = JSON.stringify([G.map((g) => [g.f.path, g.n, g.kind, g.p, g.size, g.next]), R]); if (s === sig) return; sig = s; box.innerHTML = '';
      const plan = this.plan(), top = h('div', 'alr-top', box), wk = h('button', 'alt-action is-primary', top); setIco(wk, 'calendar-check'); h('span', '', wk, 'A week passes'); wk.onclick = act(() => this.week());
      const soon = plan.filter((g) => g.p + 1 >= g.size); h('div', 'alr-hint', top, soon.length > 2 ? `${soon.length} goals would be reached at once. Mark another goal for some nations, one or two a week is best.` : /^marked$/i.test(cfg.show || '') ? 'This is what every nation is working on. All goals are in The five nations.' : 'Every nation moves its marked goal by one. Click a goal\'s target to mark it, click the steps to change them.').classList.toggle('is-warn', soon.length > 2);
      const grid = h('div', 'alr-grid', box), few = /^marked$/i.test(cfg.show || '');
      for (const n of Object.keys(FRAME)) {
        const st = nationStyle(n), d = h('div', 'alr-n', grid); d.style.setProperty('--nat', st.color); const hd = h('div', 'alr-h', d); setIco(hd, st.icon); const b = h('b', '', hd, n); b.onclick = (e) => this.f.go(n, e); const L = G.filter((g) => g.n === n && (!few || plan.some((x) => x.f === g.f))).sort((a, z) => a.kind.localeCompare(z.kind) || a.f.basename.localeCompare(z.f.basename));
        for (const g of L) {
          const full = g.p >= g.size, on = plan.some((x) => x.f === g.f), r = h('div', 'alr-g' + (full ? ' is-full' : ''), d), t = h('div', 'alr-t', r), pick = h('button', 'alr-pick' + (on ? ' is-on' : ''), t); setIco(pick, full ? 'check' : 'target'); pick.title = full ? 'Reached' : on ? 'Moves next week' : 'Move this one next week'; pick.onclick = act(() => (full ? null : this.choose(g, G))); const nm = h('span', 'alr-name', t, g.f.basename); nm.onclick = (e) => this.f.go(g.f, e); h('small', '', t, g.kind);
          const bar = h('div', 'alr-bar', r); for (let i = 0; i < g.size; i++) { const x = h('button', i < g.p ? 'is-on' : '', bar); x.title = `${i + 1} of ${g.size}`; x.onclick = act(() => this.set(g.f, (m) => { m.progress = i + 1 === g.p ? i : i + 1; })); }
          if (full) { h('div', 'alr-done', r, 'Reached. Give them something new, take a problem away or shift a relationship.'); const nx = h('button', 'alm-quiet', r, 'Next goal'); nx.onclick = act(async () => { const v = await this.plugin.more.ask(`${n}: what do they want next?`, '', 'A new goal'); if (!v || !v.trim()) return; await this.add(n, g.kind, v.trim()); await this.set(g.f, (m) => { m.done = true; delete m.next; }); }); }
        }
        if (few) { if (!L.length) h('div', 'alm-hint', d, 'No goal'); continue; }
        const kind = !L.some((g) => g.kind === 'major') ? 'major' : L.filter((g) => g.kind === 'minor').length < 2 ? 'minor' : null; if (kind) { const a = h('button', 'alm-quiet', d, `@plus ${kind} goal`); a.onclick = act(async () => { const v = await this.plugin.more.ask(`${n}: a new ${kind} goal`, '', 'What do they want?'); if (v && v.trim()) await this.add(n, kind, v.trim()); }); }
      }
      if (!rel || /^no$/i.test(cfg.relations || '')) return;
      const N = Object.keys(FRAME), w = h('div', 'alr-rels', box), tb = h('table', 'alr-rel', w), hr = h('tr', '', tb); h('th', '', hr); N.forEach((n) => h('th', '', hr, n));
      N.forEach((a, i) => { const tr = h('tr', '', tb); h('th', '', tr, a); N.forEach((b, j) => { const td = h('td', '', tr); if (i === j) { td.className = 'is-self'; return; } const k = [a, b].map((x) => x.toLowerCase()).sort().join('-'), raw = R['rel_' + k.replace('-', '_')], v = Math.max(-3, Math.min(3, raw === undefined || raw === null || raw === '' ? FRAME_REL[k] : Number(raw) || 0)), W = REL_WORD[v], sel = h('select', '', td); sel.style.setProperty('--rel', W[1]); sel.title = `${a} and ${b}: ${W[0]}`; for (let q = 3; q >= -3; q--) { const o = h('option', '', sel, `${q > 0 ? '+' : ''}${q} ${REL_WORD[q][0]}`); o.value = q; } sel.value = String(v); sel.onchange = act(() => this.set(rel, (m) => { m['rel_' + k.replace('-', '_')] = Number(sel.value); })); }); });
    };
    this.f.live(el, ctx, draw);
  }
  // the DM's page gets the starting table filled in
  table() { const C = (x) => x.join('<br>'); return ['| Nation | What they have | What they lack |', '|---|---|---|', ...Object.keys(FRAME).map((n) => `| [[${n}]] | ${C(FRAME[n].has)} | ${C(FRAME[n].lacks)} |`)].join('\n'); }
  async setup() {
    const root = this.c.privateRoot(); if (root === null) { new Notice('No private folder yet'); return; } if (!this.f.privateOf('nations').length) { const p = this.c.join(root, 'The five nations.md'); if (!this.app.vault.getAbstractFileByPath(p)) await this.app.vault.create(p, `---\ntype: nations\ntags:\n  - private\n  - dm\n---\n# The five nations\n\n\`\`\`althas-nations\n\`\`\`\n\n${this.table()}\n`); }
    if (!this.goals().length) await this.seed(); this.c.open('The five nations');
  }
  install() { this.plugin.registerMarkdownCodeBlockProcessor('althas-nations', (s, el, ctx) => this.block(s, el, ctx)); this.plugin.addCommand({ id: 'dm-nations', name: 'DM: the goals of the five nations', checkCallback: (chk) => { const ok = this.plugin.sync.isDm(); if (!chk && ok) this.setup().catch(console.error); return ok; } }); }
}
