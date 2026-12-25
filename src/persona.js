// ===================== Althas persona: a character's own rooms: ```althas-persona, althas-ledger, althas-secrets, althas-cues =====================
const MOTH = 'M0,-3C-3,-11 -14,-15 -20,-10C-22,-3 -14,3 -4,3C-11,5 -13,12 -8,15C-3,15 -1,8 0,4C1,8 3,15 8,15C13,12 11,5 4,3C14,3 22,-3 20,-10C14,-15 3,-11 0,-3Z';
class LedgerModal extends Modal {
  constructor(app, mine, people, done) { super(app); this.mine = mine; this.people = people; this.done = done; this.v = { who: '', what: '', size: 'small' }; }
  onOpen() {
    const c = this.contentEl; this.titleEl.setText(this.mine ? 'I owe someone' : 'Someone owes me'); const list = c.createEl('datalist'); list.id = 'alp-people'; this.people.forEach((n) => { list.createEl('option').value = n; });
    let first; const save = () => { const v = this.v; if (!v.who.trim()) { new Notice('Who is it?'); first.focus(); return; } this.close(); this.done({ who: v.who.trim(), what: v.what.trim(), size: v.size }); }, key = (t) => t.inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); save(); } });
    new Setting(c).setName('Who').addText((t) => { first = t.inputEl; t.inputEl.setAttribute('list', 'alp-people'); t.onChange((x) => { this.v.who = x; }); key(t); }); new Setting(c).setName('What for').addText((t) => { t.setPlaceholder('kept quiet about the ship').onChange((x) => { this.v.what = x; }); key(t); });
    new Setting(c).setName('How big').addDropdown((d) => d.addOptions({ small: 'small', big: 'big', 'life debt': 'life debt' }).onChange((x) => { this.v.size = x; })); new Setting(c).addButton((b) => b.setButtonText('Write it down').setCta().onClick(save)); setTimeout(() => first.focus(), 30);
  }
  onClose() { this.contentEl.empty(); }
}

class Persona {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  fm(f) { return this.c.fm(f) || {}; }
  pic(name, from) { const f = name && this.app.metadataCache.getFirstLinkpathDest(String(name).replace(/^\[\[|\]\]$/g, ''), from); return f ? this.app.vault.getResourcePath(f) : null; }

  // ---------- the front door ----------
  personaBlock(source, el, ctx) {
    const cfg = this.f.conf(source), all = (k) => cfg.lines.filter(([x]) => x === k).map(([, v]) => v), from = ctx.sourcePath, box = h('div', 'alp-home', el), think = all('thought'); let sig = '', nth = Math.floor(Math.random() * (think.length || 1));
    const draw = () => {
      const P = (t) => this.f.privateOf(t, from), fav = P('favour').filter((f) => this.fm(f).redeemed !== true), me = fav.filter((f) => /they owe/i.test(this.fm(f).direction || '')).length, party = this.c.partyHome(), next = String(this.fm(party).next_session || '').slice(0, 10), day = fmtDay(this.c.todayIngame()), rum = P('rumor').filter((f) => !asList(this.fm(f).sold_to).length).length, sec = P('secret').length, bg = this.pic(cfg.image, from), po = this.pic(cfg.portrait, from);
      const s = JSON.stringify([me, fav.length, next, day, rum, sec, bg, po]); if (s === sig) return; sig = s; box.innerHTML = '';
      const top = h('div', 'alp-top', box); if (bg) h('div', 'alp-bg', top).style.backgroundImage = `url("${bg}")`; const sky = el_('svg', { class: 'alp-sky', viewBox: '0 0 1000 340', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' }, top);
      [[610, 70, 0.8, 0], [735, 150, 0.55, 3], [880, 80, 1, 6], [810, 245, 0.45, 9], [935, 205, 0.65, 4]].forEach(([x, y, k, d]) => { const a = el_('g', { transform: `translate(${x},${y}) scale(${k})` }, sky), b = el_('g', { class: 'alp-drift', style: `animation-delay:-${d}s` }, a); el_('path', { d: MOTH, class: 'alp-moth', style: `animation-delay:-${d / 7}s` }, b); });
      if (po) { const fc = h('div', 'alp-face', top), z = String(cfg.focus || '').split(/\s+/); fc.style.backgroundImage = `url("${po}")`; if (z.length === 3) { fc.style.backgroundPosition = `${z[0]} ${z[1]}`; fc.style.backgroundSize = z[2]; } } const w = h('div', 'alp-w', top); h('div', 'alp-name', w, cfg.name || ''); if (cfg.subtitle) h('div', 'alp-sub', w, cfg.subtitle);
      if (think.length) { const q = h('button', 'alp-think', w, think[nth]); q.title = 'Another thought'; q.onclick = () => { nth = (nth + 1) % think.length; q.classList.remove('is-new'); void q.offsetWidth; q.textContent = think[nth]; q.classList.add('is-new'); }; }
      const chips = h('div', 'alp-chips', box), chip = (ic, t, fn) => { const b = h('button', 'alp-chip', chips); setIco(b, ic); h('span', '', b, t); b.onclick = fn; }, go = (n) => (e) => this.f.go(n, e);
      let when = 'Set the next session'; if (next) { const d = new Date(next + 'T00:00'), n0 = new Date(); n0.setHours(0, 0, 0, 0); const k = Math.round((d - n0) / 864e5); when = k < 0 ? 'Set the next session' : k === 0 ? 'We play today' : k === 1 ? 'We play tomorrow' : `We play in ${k} days`; }
      chip('calendar-clock', when, () => new DateModal(this.c, 'next').open()); chip('sun-moon', day || 'Set the in-game day', () => new DateModal(this.c, 'ingame').open()); chip('handshake', `${me} owe me, I owe ${fav.length - me}`, go('My Ledger')); chip('message-circle-question', `${rum} ${rum === 1 ? 'rumor' : 'rumors'} to sell`, go('Black Market'));
      const rows = cfg.lines.some(([k]) => k === 'row') ? h('div', 'alp-rows', box) : null; let doors = rows ? null : h('div', 'alp-doors', box); cfg.lines.forEach(([kk, v]) => { if (kk === 'row') { const rw = h('div', 'alp-row', rows); h('b', '', rw, v); doors = h('div', 'alp-doors', rw); return; } if (kk !== 'door' || !doors) return; const [l, t, ic, sub] = v.split('|').map((x) => x.trim()), b = h('button', 'alp-door', doors); setIco(h('i', '', b), ic || 'file-text'); h('b', '', b, l); if (sub) h('small', '', b, sub); b.onclick = go(t || l); });
      const act = h('div', 'alt-actions', box), btn = (ic, l, fn, c) => { const b = h('button', 'alt-action ' + (c || ''), act); setIco(b, ic); h('span', '', b, l); b.onclick = fn; }; btn('zap', 'Live notes', () => this.c.startLive(), 'is-primary'); btn('plus', 'New …', () => this.c.quickNew()); all('link').forEach((v) => { const [l, t, ic] = v.split('|').map((x) => x.trim()); btn(ic || 'file-text', l, go(t || l), 'is-link'); });
    };
    this.f.live(el, ctx, draw);
  }

  // ---------- the book of debts ----------
  ledgerBlock(source, el, ctx) {
    const from = ctx.sourcePath, box = h('div', 'alp-book', el), own = this.c.rootFor(from) === this.c.privateRoot(); let sig = '', old = false;
    const draw = () => {
      const F = this.f.privateOf('favour', from).map((f) => ({ f, m: this.fm(f) })).sort((a, b) => String(a.m.since || '').localeCompare(String(b.m.since || ''))), s = JSON.stringify([F.map((x) => [x.f.path, x.m]), old]); if (s === sig) return; sig = s; box.innerHTML = '';
      const gone = F.filter((x) => x.m.redeemed === true).length;
      for (const mine of [false, true]) {
        const pg = h('div', 'alp-page', box), L = F.filter((x) => /they owe/i.test(x.m.direction || '') !== mine); h('div', 'alp-ph', pg, mine ? 'I owe them' : 'They owe me'); const ul = h('div', 'alp-lines', pg);
        for (const { f, m } of L.filter((x) => old || x.m.redeemed !== true)) {
          const done = m.redeemed === true, r = h('div', 'alp-line' + (done ? ' is-done' : ''), ul), t = h('button', 'alp-t', r), who = plain(m.who) || f.basename; h('b', '', t, who); const what = plain(m.for) || (f.basename.startsWith(who) ? '' : f.basename); if (what) h('span', '', t, what); t.title = 'Open the note'; t.onclick = (e) => this.f.go(f, e);
          h('small', '', r, m.size === 'life debt' ? 'a life' : m.size === 'big' ? 'big' : ''); const x = h('button', 'alp-x', r); setIco(x, done ? 'undo-2' : 'check'); x.title = done ? 'Not settled after all' : 'Settled, strike it out'; x.setAttribute('aria-label', x.title); x.onclick = () => { if (!done) r.classList.add('is-done'); setTimeout(() => this.app.fileManager.processFrontMatter(f, (y) => { y.redeemed = !done; }).catch(console.error), done ? 0 : 650); };
        }
        if (!L.some((x) => x.m.redeemed !== true)) h('div', 'alp-none', ul, mine ? 'Nobody. Keep it that way.' : 'Nobody yet.');
        if (own) { const a = h('button', 'alp-add', pg, '@feather Write a line'); a.onclick = () => new LedgerModal(this.app, mine, [...new Set([...this.f.sharedOf('npc'), ...this.f.sharedOf('pc'), ...this.f.privateOf('npc')].map((f) => f.basename))], (v) => this.write(v, mine).catch((e) => { console.error(e); new Notice('Could not write that down'); })).open(); }
      }
      if (gone) { const b = h('button', 'alp-old', box, old ? 'Hide settled debts' : `Show ${gone} settled`); b.onclick = () => { old = !old; draw(); }; }
    };
    this.f.live(el, ctx, draw);
  }
  async write(v, mine) {
    const dir = await this.c.privDir('Favours'); if (!dir) { new Notice('No private folder yet'); return; } await this.c.ensureFolder(dir); const hit = this.c.resolve(v.who), who = hit ? `[[${hit.basename}]]` : v.who.replace(/[[\]]/g, '');
    await this.app.vault.create(this.c.uniquePath(dir, safeName(`${v.who.replace(/[[\]]/g, '')} – ${mine ? 'I owe' : 'owes me'}`)), `---\ntype: favour\nwho: ${JSON.stringify(who)}\ndirection: ${mine ? 'I owe them' : 'they owe me'}\nfor: ${v.what ? JSON.stringify(v.what) : ''}\nsize: ${v.size}\nsince: ${today()}\nredeemed: false\ntags:\n  - favour\n---\n# ${v.who.replace(/[[\]]/g, '')}\n\n## What happened\n- ${v.what}\n`);
  }

  // opened letters stay open while the page is only redrawn, and are sealed again on the next visit
  opened(path) { const o = this._open || (this._open = {}), e = o[path]; if (e && Date.now() - e.gone < 4000) return e.set; return (o[path] = { set: new Set(), gone: 0 }).set; }

  // ---------- sealed secrets ----------
  secretsBlock(source, el, ctx) {
    const from = ctx.sourcePath, box = h('div', 'alp-secrets', el), open = this.opened(from), comp = new obsidian.MarkdownRenderChild(el), own = this.c.rootFor(from) === this.c.privateRoot(); ctx.addChild(comp); comp.register(() => { const e = this._open[from]; if (e) e.gone = Date.now(); }); let sig = '', run = 0;
    const draw = async (force) => {
      const L = this.f.privateOf('secret', from).sort((a, b) => (Number(this.fm(a).order) || 99) - (Number(this.fm(b).order) || 99) || a.basename.localeCompare(b.basename)), s = JSON.stringify([L.map((f) => [f.path, f.stat.mtime, this.fm(f)]), [...open]]); if (s === sig && !force) return; sig = s; const my = ++run, T = await Promise.all(L.map((f) => this.app.vault.cachedRead(f))); if (my !== run) return; box.innerHTML = '';
      const mineName = String(this.c.rootFor(from) || '').split('/').pop().toLowerCase(), pcs = this.f.sharedOf('pc').filter((f) => f.basename.toLowerCase() !== mineName);
      L.forEach((f, i) => {
        const m = this.fm(f), on = open.has(f.path), d = h('div', 'alp-sec' + (on ? ' is-open' : ''), box), knows = asList(m.known_by).map((x) => plain(x));
        if (!on) { const b = h('button', 'alp-shut', d); b.setAttribute('aria-label', `Break the seal: ${f.basename}`); h('b', '', b, f.basename); if (m.teaser) h('span', '', b, plain(m.teaser)); const w = h('i', 'alp-wax', b); setIco(w, 'moon-star'); if (knows.length) h('small', '', b, `${knows.length} ${knows.length === 1 ? 'other knows' : 'others know'}`); b.onclick = () => { b.classList.add('is-breaking'); setTimeout(() => { open.add(f.path); draw().catch(console.error); }, 420); }; return; }
        const hd = h('div', 'alp-sh', d); h('b', '', hd, f.basename); const cl = h('button', 'alp-x', hd); setIco(cl, 'lock'); cl.title = 'Seal it again'; cl.setAttribute('aria-label', cl.title); cl.onclick = () => { open.delete(f.path); draw().catch(console.error); };
        const body = h('div', 'alp-body', d), txt = T[i].replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/^\s*# .*\n/, '').trim(); obsidian.MarkdownRenderer.render(this.app, txt || '*Nothing written yet.*', body, f.path, comp);
        const k = h('div', 'alp-knows', d); h('span', '', k, 'Who knows?'); pcs.forEach((p) => { const has = knows.includes(p.basename), b = h('button', has ? 'is-on' : '', k, p.basename); b.setAttribute('aria-pressed', has ? 'true' : 'false'); b.onclick = () => this.app.fileManager.processFrontMatter(f, (y) => { const n = asList(y.known_by).map((q) => plain(q)); y.known_by = has ? n.filter((q) => q !== p.basename) : [...n, p.basename]; }).catch(console.error); }); const o = h('button', 'alp-note', k, 'Open note'); o.onclick = (e) => this.f.go(f, e);
      });
      if (own) { const a = h('button', 'alp-newsec', box, '@plus A new secret'); a.onclick = () => this.c.quickNew('secret'); }
    };
    this.f.live(el, ctx, () => { draw().catch(console.error); });
  }

  // ---------- lines for the table: "# Title | icon" and then "- a line" ----------
  cuesBlock(source, el) {
    const G = []; for (const l of source.split('\n')) { const t = l.match(/^#\s*(.+)$/), b = l.match(/^\s*-\s+(.+)$/); if (t) { const [n, ic] = t[1].split('|').map((x) => x.trim()); G.push({ n, ic: ic || 'message-circle', L: [] }); } else if (b && G.length) G[G.length - 1].L.push(b[1].trim()); }
    const box = h('div', 'alp-cues', el); G.filter((g) => g.L.length).forEach((g) => {
      const d = h('div', 'alp-cue', box), hd = h('div', 'alp-ch', d); setIco(hd, g.ic); h('b', '', hd, g.n); let pile = [], all = false; const main = h('button', 'alp-cl', d), ft = h('div', 'alp-cf', d), ul = h('ul', '', d); ul.style.display = 'none'; g.L.forEach((x) => h('li', '', ul, x));
      const next = () => { if (!pile.length) { const last = main.textContent; pile = g.L.slice(); for (let i = pile.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pile[i], pile[j]] = [pile[j], pile[i]]; } if (pile.length > 1 && pile[pile.length - 1] === last) pile.unshift(pile.pop()); } main.classList.remove('is-new'); void main.offsetWidth; main.textContent = pile.pop(); main.classList.add('is-new'); };
      main.title = 'Another one'; main.onclick = next; const a = h('button', '', ft, '@shuffle Another'); a.onclick = next; const b = h('button', '', ft, `All ${g.L.length}`); b.onclick = () => { all = !all; ul.style.display = all ? '' : 'none'; b.textContent = all ? 'Hide' : `All ${g.L.length}`; }; next();
    });
  }
  // ---------- "I know someone here": rolls on the tables of the Contact Generator note ----------
  someoneBlock(source, el, ctx) {
    const box = h('div', 'alp-some', el), pick = (a) => (a && a.length ? a[Math.floor(Math.random() * a.length)] : ''), tabs = h('div', 'alp-tabs', box), out = h('div', 'alp-found', box);
    const tables = async () => { const f = this.app.vault.getMarkdownFiles().find((x) => x.basename === 'Contact Generator'), T = {}; if (!f) return T; let rows = []; for (const l of (await this.app.vault.cachedRead(f)).split('\n')) { const r = l.match(/^\|\s*\d+\s*\|\s*(.+?)\s*\|\s*$/), id = l.match(/^\^([\w-]+)\s*$/); if (r) rows.push(r[1]); else if (id) { T[id[1]] = rows; rows = []; } else if (/^#/.test(l)) rows = []; } return T; };
    const roll = async (n) => {
      const T = await tables(), k = n.toLowerCase(), p = { name: pick(T[k + '-names']), job: pick(T[k + '-jobs']), quirk: pick(T.quirks), us: pick(T.relationship), wants: pick(T.wants) }; out.innerHTML = ''; if (!p.name) { h('div', 'alm-hint', out, 'The note "Contact Generator" is missing or has no names for this nation.'); return; }
      h('b', '', out, p.name); h('span', '', out, `${p.job}, ${n}`); const dl = h('dl', '', out); [['Quirk', p.quirk], ['Between us', p.us], ['Wants', p.wants]].forEach(([a, b]) => { if (b) { h('dt', '', dl, a); h('dd', '', dl, plain(b)); } }); const ft = h('div', 'alp-cf', out), again = h('button', '', ft, '@shuffle Someone else'); again.onclick = () => roll(n).catch(console.error);
      if (this.c.rootFor(ctx.sourcePath) === this.c.privateRoot()) { const keep = h('button', '', ft, '@bookmark Keep as contact'); keep.onclick = async () => { keep.disabled = true; const dir = await this.c.privDir('Contacts'); if (!dir) return; await this.c.ensureFolder(dir); const f = await this.app.vault.create(this.c.uniquePath(dir, safeName(p.name)), `---\ntype: contact\nnpc: ${JSON.stringify(p.name)}\nfaction:\n  - "[[${n}]]"\nlocation: "[[${n}]]"\nrelationship: ${JSON.stringify(plain(p.us))}\nattitude: friendly\ndebt: \nstatus: alive\ntags:\n  - contact\n---\n# ${p.name}\n\n- ${p.job}\n- Quirk: ${plain(p.quirk)}\n- Wants: ${plain(p.wants)}\n`); new Notice(`${f.basename} is in your contacts now.`); }; }
    };
    ['Armada', 'Hilltop', 'Jesthaen', 'Polaris', 'Voldaen'].forEach((n) => { const st = nationStyle(n), b = h('button', '', tabs); b.style.setProperty('--nat', st.color); setIco(b, st.icon); h('span', '', b, n); b.onclick = () => { tabs.querySelectorAll('button').forEach((x) => x.classList.toggle('is-on', x === b)); roll(n).catch(console.error); }; }); h('div', 'alm-hint', out, 'Where are you right now?');
  }
  install() { const p = this.plugin; for (const [n, fn] of [['persona', this.personaBlock], ['ledger', this.ledgerBlock], ['secrets', this.secretsBlock], ['cues', this.cuesBlock], ['someone', this.someoneBlock]]) p.registerMarkdownCodeBlockProcessor('althas-' + n, (s, el, ctx) => fn.call(this, s, el, ctx)); }
}
