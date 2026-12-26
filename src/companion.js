// ===================== Althas companion: headers, dashboards, automation =====================
// Appended to main.js by build.sh. Uses obsidian, h(), dayIdx, idxToDate, MONTHS, parseData, writeBlock, serialize, ask, confirm from above.

const PUBLIC_TYPES = new Set(['npc', 'location', 'nation', 'event', 'lore', 'quest', 'item']);
const TYPE_INFO = {
  npc: { icon: 'user', label: 'NPC' }, pc: { icon: 'drama', label: 'Player character' }, nation: { icon: 'flag', label: 'Nation' },
  location: { icon: 'map-pin', label: 'Place' }, event: { icon: 'calendar-days', label: 'Event' }, session: { icon: 'dices', label: 'Session' },
  quest: { icon: 'compass', label: 'Quest' }, item: { icon: 'gem', label: 'Loot' }, lore: { icon: 'scroll-text', label: 'Lore' },
  rumor: { icon: 'message-circle-question', label: 'Rumor' }, favour: { icon: 'handshake', label: 'Favour' }, contact: { icon: 'contact', label: 'Contact' },
  countdown: { icon: 'hourglass', label: 'Countdown' }, live: { icon: 'zap', label: 'Live notes' },
  party: { icon: 'users', label: 'Our party' }, frame: { icon: 'flag', label: 'Campaign frame' }, map: { icon: 'map', label: 'Map' },
  index: { icon: 'library', label: 'Overview' }, 'wiki-home': { icon: 'book-open', label: 'Wiki' }, credits: { icon: 'image', label: 'Credits' },
  letter: { icon: 'mail', label: 'Letter' }, clock: { icon: 'timer', label: 'Clock' }, courier: { icon: 'newspaper', label: 'Newspaper' }, market: { icon: 'coins', label: 'Information market' },
  readme: { icon: 'book-open', label: 'Guide' }, setup: { icon: 'book-open', label: 'Guide' }, tool: { icon: 'dices', label: 'Tool' },
  secrets: { icon: 'lock', label: 'Spoilers' }, secret: { icon: 'lock', label: 'Secret' }, 'pc-private': { icon: 'drama', label: 'Private character notes' },
  'dm-briefings': { icon: 'inbox', label: 'From the players, for you' }, 'dm-briefing': { icon: 'send', label: 'Only for the DM' },
  'pc-story': { icon: 'scroll-text', label: 'Backstory' }, reputation: { icon: 'scale', label: 'Standing' }, moodboard: { icon: 'image', label: 'Moodboard' },
  'party-note': { icon: 'users', label: 'Private note' }, 'npc-private': { icon: 'user', label: 'Private contact' }, note: { icon: 'scroll-text', label: 'Note' }, nations: { icon: 'flag', label: 'Five Banners Burning' }, 'dm-screen': { icon: 'shield', label: 'Rules at a glance' },
};
const NO_HEADER = new Set(['home', 'home-dm', 'briefing']); // these have their own big picture (althas-hero)
// The picture a note gets when it has no `banner:` of its own. Names are files in Assets/Banners (without " Banner.jpg").
const ART = {
  npc: 'People', pc: 'The Party', party: 'The Party', session: ['Mapmaker', 'Campaign Start', 'Five Banners', 'Parlay Point', 'Moonlit Sea', 'Breakwater Sound'],
  event: 'Armistice', lore: 'Chronicle', quest: 'Night Quay', item: 'Old Ledger', rumor: 'Night Quay', favour: 'Card Sharps', contact: 'Card Sharps',
  countdown: 'Lightning Valley', live: 'Quotes', frame: 'Five Banners', map: 'Mapmaker', index: 'Chronicle', secrets: 'Alchemist', secret: 'Alchemist',
  'pc-private': 'Beacon Heights', 'pc-story': 'Moonlit Sea', reputation: 'Council', moodboard: 'Nysa', 'party-note': 'The Party', 'npc-private': 'Card Sharps',
  letter: 'Old Ledger', clock: 'Lightning Valley', courier: 'Council', market: 'Card Sharps', readme: 'Quiet Harbour', setup: 'Quiet Harbour', tool: 'Quiet Harbour', note: 'Moonlit Sea', nations: 'Five Banners', 'dm-screen': 'Last Fortress',
};
const ART_PLACE = [[/port|harbou?r|dock|town|city|settlement|village/, 'Roseport'], [/fort|keep|castle|outpost|tower/, 'Last Fortress'], [/mount|peak|height|hill/, 'Mount Arvold'], [/forest|wood/, 'Sempiternal Woods'],
  [/lake|river/, 'Shimmerlake'], [/bay|cove|coast|headland/, 'Sunset Cove'], [/sea|ocean|sound/, 'Breakwater Sound'], [/isle|island/, 'Stonelayer Isle'], [/field|farm|plain/, 'Blessed Fields'], [/valley/, 'Lightning Valley'], [/ruin|temple|church|chapel/, 'Faintwatch']];
const TONE = {
  alive: 'good', dead: 'bad', missing: 'warn', unknown: 'mute', captured: 'warn',
  friendly: 'good', allied: 'good', neutral: 'mute', wary: 'warn', unfriendly: 'warn', hostile: 'bad', enemy: 'bad',
  open: 'info', done: 'good', failed: 'bad', true: 'good', false: 'bad', partly: 'warn',
  high: 'bad', medium: 'warn', low: 'mute',
};
const fmtDay = (s) => { const i = dayIdx(s); if (i === null) return ''; const y = Math.floor(i / 360), m = Math.floor((i - y * 360) / 30), d = i - y * 360 - m * 30 + 1; return `${d} ${MONTHS[m]} ${y} AA`; };
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const safeName = (s) => String(s).replace(/[\\/:#^[\]|*"<>?]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
const asList = (v) => (v === undefined || v === null || v === '' ? [] : Array.isArray(v) ? v.filter((x) => x !== null && x !== '') : [v]);
const linkText = (v) => { const m = String(v).match(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/); return m ? { path: m[1].trim(), alias: (m[2] || m[1].split('/').pop()).trim() } : null; };
const linksIn = (s) => [...String(s).matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]+)?\]\]/g)].map((m) => m[1].trim());
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const hue = (s) => { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) % 360; return x; };


// ---------- what can be created, and where it lives ----------
const KINDS_NEW = {
  npc: { label: 'Person (NPC)', icon: 'user', shared: '03 World/NPCs', fm: (n) => ({ type: 'npc', portrait: '', faction: [], location: '', role: '', attitude: 'neutral', status: 'alive', secret: false }), body: '## What the party knows\n- \n\n## Notes\n- \n' },
  location: { label: 'Place', icon: 'map-pin', shared: '03 World/Locations', fm: () => ({ type: 'location', nation: '', region: '', kind: '', visited: false, secret: false }), body: '## What it is like\n- \n\n## Visits\n' },
  quest: { label: 'Quest / lead', icon: 'compass', shared: '04 Quests & Plans/Quests', fm: () => ({ type: 'quest', status: 'open', giver: '', faction: [], reward: '', started: today(), secret: false }), body: '## What we know\n- \n\n## Progress\n' },
  item: { label: 'Loot / item', icon: 'gem', shared: '04 Quests & Plans/Loot', fm: () => ({ type: 'item', holder: '', found_in: '', found_at: '', value: '', secret: false }), body: '## Where we got it\n- \n\n## What we know about it\n- \n\n## Who carries it\n- \n' },
  event: { label: 'Event (with date)', icon: 'calendar-days', shared: '03 World/Events', date: true, fm: (n, d) => ({ type: 'event', 'fc-calendar': 'Althas', 'fc-date': d, 'fc-end': d, 'fc-category': 'events', 'fc-display-name': n, importance: 'medium', secret: false }), body: '## What happened\n- \n' },
  clock: { label: 'Clock (fills up)', icon: 'timer', shared: '04 Quests & Plans/Clocks', fm: () => ({ type: 'clock', progress: 0, size: 6, done: false }), body: '## What happens when it is full\n- \n' },
  letter: { label: 'Letter (sealed)', icon: 'mail', shared: '04 Quests & Plans/Letters', fm: () => ({ type: 'letter', from: '', to: 'The party', nation: '', sealed: false }), body: 'Write the letter here. Then pick a seal at the top and press "Seal the letter".\n' },
  lore: { label: 'Lore / history', icon: 'scroll-text', shared: '03 World/Lore', fm: () => ({ type: 'lore', secret: false }), body: '' },
  rumor: { label: 'Rumor (private)', icon: 'message-circle-question', priv: 'Rumors', fm: () => ({ type: 'rumor', source: '', about: [], heard_in: '', heard_on: today(), truth: 'unknown', value: '', sold_to: [] }), body: '' },
  favour: { label: 'Favour (private)', icon: 'handshake', priv: 'Favours', fm: () => ({ type: 'favour', who: '', direction: 'they owe me', size: 'small', since: today(), redeemed: false }), body: '## What happened\n- \n' },
  contact: { label: 'Contact (private)', icon: 'contact', priv: 'Contacts', fm: (n) => ({ type: 'contact', npc: `[[${n}]]`, faction: [], location: '', relationship: '', attitude: 'friendly', debt: '', status: 'alive' }), body: '## How I know them\n- \n' },
  countdown: { label: 'Countdown (private)', icon: 'hourglass', priv: 'Countdowns', fm: () => ({ type: 'countdown', nation: '', kind: '', progress: 0, size: 6, done: false }), body: '## What happens when it runs out\n- \n' },
  mynpc: { label: 'My notes on an NPC (private)', icon: 'user-round', priv: 'NPCs', fm: (n) => ({ type: 'npc-private', about: `[[${n}]]` }), body: '## What I know\n- \n\n## What I think of them\n- \n' },
  secret: { label: 'Secret (private)', icon: 'lock', priv: 'Secrets', fm: () => ({ type: 'secret', teaser: '', known_by: [] }), body: '- \n' },
};
const kindTitle = (k) => (k === 'mynpc' ? 'My notes on an NPC' : 'New ' + KINDS_NEW[k].label[0].toLowerCase() + KINDS_NEW[k].label.slice(1).replace(/ \((?:private|NPC|with date|fills up)\)/, ''));
const yamlOf = (o) => Object.entries(o).map(([k, v]) => Array.isArray(v) ? (v.length ? `${k}:\n` + v.map((x) => `  - ${JSON.stringify(x)}`).join('\n') : `${k}: []`) : `${k}: ${v === '' ? '' : typeof v === 'string' && /[\[:#{}"']|^\s|\s$/.test(v) ? JSON.stringify(v) : v}`).join('\n');

class KindModal extends Modal {
  constructor(app, opts) { super(app); this.o = opts; }
  ask() { return new Promise((res) => { this.res = res; this.open(); }); }
  onOpen() {
    const { contentEl: c, o } = this; c.addClass('alt-kind-modal');
    c.createEl('h3', { text: o.title || 'New' });
    let name = o.name || '', date = o.date || '';
    if (!o.fixedName) { const inp = c.createEl('input', { type: 'text' }); inp.addClass('alt-kind-name'); inp.placeholder = 'Name'; inp.value = name; inp.oninput = () => (name = inp.value); setTimeout(() => inp.focus(), 30); }
    const dwrap = c.createDiv({ cls: 'alt-kind-date' }); dwrap.hide && dwrap.hide(); dwrap.style.display = 'none';
    const dinp = dwrap.createEl('input', { type: 'text' }); dinp.placeholder = 'In-game date, e.g. 5-01-15'; dinp.value = date; const dlab = dwrap.createDiv({ cls: 'alt-finish-date' });
    dinp.oninput = () => { date = dinp.value; dlab.setText(fmtDay(date)); }; dlab.setText(fmtDay(date));
    const pick = (k) => {
      const K = KINDS_NEW[k]; if (!name.trim()) { new Notice('Give it a name first'); return; }
      if (K.date && dayIdx(date) === null) { dwrap.style.display = ''; dinp.focus(); new Notice('When did it happen? e.g. 5-01-15'); return; }
      this.done = true; this.close(); this.res({ kind: k, name: name.trim(), date });
    };
    if (o.only) { // the kind is already clear: a name is enough
      if (KINDS_NEW[o.only].date) dwrap.style.display = ''; c.querySelectorAll('input').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); pick(o.only); } }));
      const b = c.createDiv({ cls: 'am-modal-buttons' }).createEl('button', { cls: 'mod-cta', text: 'Create' }); b.onclick = () => pick(o.only); return;
    }
    const grid = c.createDiv({ cls: 'alt-kind-grid' });
    const groups = [['Party (Shared)', Object.keys(KINDS_NEW).filter((k) => KINDS_NEW[k].shared)], ['Private (only you)', this.o.priv || Object.keys(KINDS_NEW).filter((k) => KINDS_NEW[k].priv)]];
    for (const [title, keys] of groups) {
      grid.createDiv({ cls: 'alt-kind-group', text: title });
      for (const k of keys) {
        const K = KINDS_NEW[k]; const b = grid.createEl('button', { cls: 'alt-kind-btn' }); setIco(b, K.icon); h('span', '', b, K.label.replace(' (private)', ''));
        b.onclick = () => pick(k);
      }
    }
    if (o.allowPlain) { const p = c.createEl('button', { cls: 'alt-kind-plain', text: 'Just a normal note' }); p.onclick = () => { this.done = true; this.close(); this.res({ kind: null }); }; }
  }
  onClose() { this.contentEl.empty(); if (!this.done) this.res(undefined); }
}

class Companion {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; }
  get s() { return this.plugin.settings; }
  fm(f) { return (f && (this.app.metadataCache.getFileCache(f) || {}).frontmatter) || null; }
  files() { const y = this.plugin.sync, l = this.app.vault.getMarkdownFiles(); return y && y.players.length ? l.filter((f) => !y.hides(f.path)) : l; } // the DM's vault can hold the players' private folders
  isTemplate(f) { return /(^|\/)Templates?\//.test(f.path); }

  // ---------- where things live ----------
  sharedRoot() {
    const home = this.files().find((f) => f.basename === 'Home (Party)');
    return home ? (home.parent && home.parent.path !== '/' ? home.parent.path : '') : null;
  }
  campaignRoot() { const s = this.sharedRoot(); if (s === null) return null; const i = s.lastIndexOf('/'); return i < 0 ? '' : s.slice(0, i); }
  join(...p) { return obsidian.normalizePath(p.filter((x) => x !== '' && x !== null && x !== undefined).join('/')); }
  privateRoot() {
    if (this.s.privateFolder && this.app.vault.getAbstractFileByPath(this.s.privateFolder)) return this.s.privateFolder;
    const shared = this.sharedRoot(); if (shared === null) return null;
    const base = this.campaignRoot();
    for (const f of this.files()) {
      if (f.path.startsWith(shared + '/') || this.isTemplate(f) || /Setup\//.test(f.path)) continue;
      const fm = this.fm(f); if (!fm || fm.type !== 'home' || !/^Home \(/.test(f.basename)) continue;
      const rel = base ? f.path.slice(base.length + 1) : f.path;
      const top = rel.split('/')[0]; if (rel.split('/').length < 2 || top === 'Players') continue;
      return this.join(base, top);
    }
    return null;
  }
  // the private area a note belongs to: mine, or for the DM the one of the player whose folder it is in
  rootFor(path) { const base = this.campaignRoot(), pre = base ? base + '/Players/' : 'Players/'; return path && path.startsWith(pre) && path.slice(pre.length).includes('/') ? pre + path.slice(pre.length).split('/')[0] : this.privateRoot(); }
  // rumors, favours, contacts and countdowns are only offered to whoever keeps folders for them
  trader() { const r = this.privateRoot(); return r === null || !!(this.findFolder(r, 'Rumors') || this.findFolder(r, 'Favours')); }
  privKinds() { const t = this.trader(), r = this.privateRoot(); return Object.keys(KINDS_NEW).filter((k) => KINDS_NEW[k].priv && (k === 'secret' || (k === 'countdown' && r !== null && this.findFolder(r, 'Countdowns')) || (k === 'mynpc') !== t)); }
  filesIn(root) { return root === null ? [] : this.app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(root + '/') && !this.isTemplate(f)); } // also a player's folder, which files() leaves out
  findFolder(root, name) {
    const r = this.app.vault.getAbstractFileByPath(root); if (!r || !r.children) return null;
    const want = String(name).toLowerCase();
    const stack = [r];
    while (stack.length) { const d = stack.shift(); for (const c of d.children || []) if (c.children) { if (c.name.toLowerCase().replace(/^\d+\s+/, '') === want) return c.path; stack.push(c); } }
    return null;
  }
  async ensureFolder(p) { if (!p) return; if (this.app.vault.getAbstractFileByPath(p)) return; const parts = p.split('/'); let cur = ''; for (const x of parts) { cur = cur ? cur + '/' + x : x; if (!this.app.vault.getAbstractFileByPath(cur)) { try { await this.app.vault.createFolder(cur); } catch (e) { /* exists */ } } } }
  async privDir(name) { const root = this.privateRoot(); if (root === null) return null; return this.findFolder(root, name) || (await this.ensureFolder(this.join(root, name)), this.join(root, name)); }
  uniquePath(dir, name) { let p = this.join(dir, name + '.md'), i = 2; while (this.app.vault.getAbstractFileByPath(p)) p = this.join(dir, `${name} ${i++}.md`); return p; }
  resolve(link, from) { const l = linkText(link) || { path: String(link) }; return this.app.metadataCache.getFirstLinkpathDest(l.path, from || ''); }
  open(path) { this.app.workspace.openLinkText(path, '', false); }

  // ---------- 1. pretty note headers ----------
  initHeaders() {
    const p = this.plugin;
    const refresh = () => this.queueHeaders();
    p.registerEvent(this.app.workspace.on('layout-change', () => { refresh(); this.readingAll(); })); this.app.workspace.onLayoutReady(() => this.readingAll());
    p.registerEvent(this.app.workspace.on('active-leaf-change', () => { refresh(); this.readingAll(); }));
    p.registerEvent(this.app.workspace.on('file-open', () => { refresh(); this.readingAll(); }));
    p.registerEvent(this.app.metadataCache.on('changed', refresh));
    p.registerInterval(window.setInterval(() => { this.applyHeaders(true); this.cardIcons(document.body); }, 1500));
    p.register(() => document.querySelectorAll('.alt-header').forEach((e) => { const k = e.closest('.markdown-preview-sizer, .cm-sizer'); if (k) k._altHd = null; e.remove(); }));
    refresh();
  }
  // Pages that draw themselves (home, map, cards, tables, sheets) open in reading view, so nobody sees raw code. Notes you write in stay as they are.
  // It happens once per visit: after a click on the pencil the page stays in editing until another note is opened in that tab.
  async isPage(f) {
    if (this.isTemplate(f)) return false; const t = await this.app.vault.cachedRead(f), y = (t.match(/^---\n([\s\S]*?)\n---/) || [])[1] || '', type = (y.match(/^type:\s*"?([\w-]+)/m) || [])[1] || '';
    if (type === 'live') return false; if (['home', 'home-dm', 'wiki-home', 'readme', 'setup', 'credits', 'moodboard', 'briefing'].includes(type) || /^\s*-\s*"?dashboard"?\s*$/m.test(y) || /^cssclasses:.*\bdashboard\b/m.test(y) || /^chronicle:\s*\S/m.test(y)) return true;
    return /^(?:> ?)*```(?:althas-|daggerforge-|base\b|js-engine|dataview|campaign-quote)/m.test(t) || /^(?:> ?)+\[!grid\]/m.test(t) || /<iframe\s/.test(t);
  }
  async readingLeaf(leaf, again) {
    const v = leaf && leaf.view, f = v && v.getViewType && v.getViewType() === 'markdown' && v.file; if (leaf && !f) leaf._altPath = null; if (!f || f.extension !== 'md' || this.s.readPages === false || leaf._altPath === f.path) return; leaf._altPath = f.path;
    const page = await this.isPage(f); if (leaf.view !== v || v.file !== f) { if (leaf._altPath === f.path) leaf._altPath = null; setTimeout(() => this.readingLeaf(leaf).catch(console.error), 150); return; } const st = leaf.getViewState(), mode = st.state && st.state.mode;
    const to = page && mode === 'source' ? 'preview' : !page && leaf._altRead && mode === 'preview' ? 'source' : null; leaf._altRead = page ? leaf._altRead || to === 'preview' : false;
    // a canvas, a board or the Homepage plugin may set the mode once more, a moment later
    if (!again && (to || page)) setTimeout(() => { const w = leaf.view; if (w && w.file && w.file.path === f.path && leaf._altPath === f.path && w.getMode && w.getMode() !== (page ? 'preview' : to)) { leaf._altPath = null; this.readingLeaf(leaf, true).catch(console.error); } }, 450);
    if (!to) return;
    st.state.mode = to; await leaf.setViewState(st, { focus: leaf === this.app.workspace.activeLeaf });
  }
  readingAll() { this.app.workspace.iterateAllLeaves((l) => { this.readingLeaf(l).catch(console.error); }); }
  queueHeaders() { clearTimeout(this._hT); this._hT = setTimeout(() => this.applyHeaders(false), 60); }
  applyHeaders(onlyMissing) {
    if (this.s.headers === false) return;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view; if (!v || v.getViewType() !== 'markdown' || !v.file) return;
      const f = v.file, fm = this.fm(f);
      const type = this.headerType(f, fm);
      const title = type ? this.titleOf(f) : '';
      const sig = type ? JSON.stringify(fm) + f.path + title : '';
      // the only "# Heading" is already the big title: hide that line (class on the view, because the editor redraws its lines)
      v.containerEl.toggleClass('alt-sealed', type === 'letter' && fm.sealed === true); v.containerEl.toggleClass('alt-letter', type === 'letter' && fm.sealed !== true);
      v.containerEl.toggleClass('alt-h1-shown', !!type && this.hasTitleHeading(f));
      if (type) try { this.leaveTitle(v, f); } catch (e) { console.error(e); }
      v.containerEl.toggleClass('alt-headed', !!type);
      if (type) v.containerEl.setAttr('data-alt-type', type); else v.containerEl.removeAttribute('data-alt-type');
      // the header shows the name, so the note's own "# Name" heading is hidden (it comes back while you edit that line)
      v.containerEl.querySelectorAll('.alt-dup-title').forEach((e) => { if (!type) e.removeClass('alt-dup-title'); });
      if (type) {
        const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
        const h1 = v.containerEl.querySelector('.markdown-preview-sizer h1');
        if (h1 && [norm(f.basename), norm(title)].includes(norm(h1.textContent))) { const blk = h1.closest('.markdown-preview-sizer > div') || h1; blk.addClass('alt-dup-title'); }
        const line = [...v.containerEl.querySelectorAll('.cm-content > .HyperMD-header-1')].find((l) => [norm(f.basename), norm(title)].includes(norm(l.textContent.replace(/^#\s*/, ''))));
        if (line) line.addClass('alt-dup-title');
      }
      const hosts = [...v.containerEl.querySelectorAll('.cm-sizer, .markdown-preview-sizer')];
      for (const host of hosts) {
        const all = this.headersIn(host), old = all.find((e) => e.dataset.sig === sig) || all[0]; all.forEach((e) => { if (e !== old) e.remove(); }); // never two
        if (!type) { host._altHd = null; if (old) old.remove(); continue; }
        if (old && old.dataset.sig === sig) continue;
        if (onlyMissing && old && old.dataset.path === f.path) continue;
        const hd = this.buildHeader(f, fm || {}, type, title); hd.dataset.sig = sig; hd.dataset.path = f.path; host._altHd = hd; host._altFor = f.path;
        if (old) old.replaceWith(hd); else this.placeHeader(host, hd);
        this.keepHeader(host, v);
      }
    });
  }
  headersIn(host) { return [...host.querySelectorAll(':scope > .alt-header, :scope > .mod-header > .alt-header')]; }
  placeHeader(host, hd) {
    this.headersIn(host).forEach((e) => { if (e !== hd) e.remove(); });
    // reading view: inside Obsidian's own note header, which survives every redraw
    const own = host.matches('.markdown-preview-sizer') && host.querySelector(':scope > .mod-header'); if (own) { own.append(hd); return; }
    const inl = host.querySelector(':scope > .inline-title') || host.querySelector(':scope > .mod-header');
    if (inl) inl.insertAdjacentElement('afterend', hd); else host.prepend(hd);
  }
  // Obsidian throws the header out whenever it redraws a note (every save). Put it back before anything is painted, or the page jumps.
  keepHeader(host, v) {
    if (host._altMo) return;
    host._altMo = new MutationObserver(() => { const hd = host._altHd; if (hd && !host.contains(hd) && host.isConnected && v.file && v.file.path === host._altFor) this.placeHeader(host, hd); });
    host._altMo.observe(host, { childList: true }); this.plugin.register(() => { host._altHd = null; host._altMo.disconnect(); });
  }
  chipLinks(row, values, from, cls) {
    for (const v of asList(values)) {
      const l = linkText(v);
      if (l) { const a = h('a', 'alt-chip internal-link ' + (cls || ''), row, l.alias); a.setAttr('data-href', l.path); a.onclick = (e) => { e.preventDefault(); this.app.workspace.openLinkText(l.path, from, e.metaKey || e.ctrlKey); }; }
      else h('span', 'alt-chip ' + (cls || ''), row, String(v));
    }
  }
  badge(row, text, tone) { if (text === undefined || text === null || text === '') return; const b = h('span', 'alt-badge tone-' + (tone || TONE[String(text).toLowerCase()] || 'mute'), row, String(text)); return b; }
  field(grid, label, values, from, cls) {
    const vals = asList(values); if (!vals.length) return;
    const cell = h('div', 'alt-field' + (cls ? ' ' + cls : ''), grid); h('div', 'alt-field-label', cell, label); const row = h('div', 'alt-field-val', cell);
    this.chipLinks(row, vals, from);
  }
  imgFor(value, from) {
    const l = linkText(value) || (value ? { path: String(value) } : null); if (!l) return null;
    const f = this.app.metadataCache.getFirstLinkpathDest(l.path, from); return f ? this.app.vault.getResourcePath(f) : null;
  }
  embeddedImage(f, kind) {
    const c = this.app.metadataCache.getFileCache(f) || {};
    for (const e of c.embeds || []) { if (new RegExp('\\|\\s*' + kind + '\\s*\\]\\]$').test(e.original)) { const t = this.app.metadataCache.getFirstLinkpathDest(e.link, f.path); if (t) return this.app.vault.getResourcePath(t); } }
    return null;
  }
  headerType(f, fm) {
    if (this.isTemplate(f) || (fm && (fm['kanban-plugin'] || fm['excalidraw-plugin']))) return null;
    const t = fm && fm.type; if (t && NO_HEADER.has(t)) return null;
    if (t && Object.prototype.hasOwnProperty.call(TYPE_INFO, t)) return t;
    const inside = (r) => r !== null && r !== '' && f.path.startsWith(r + '/');
    return inside(this.sharedRoot()) || inside(this.privateRoot()) ? 'note' : null;
  }
  // a note with exactly one "# Heading" at its top uses that as its title, otherwise the file name
  // a freshly opened note has its cursor on the (hidden) title line, which would make that line visible again: start below it
  leaveTitle(v, f) {
    const cm = v.editor && v.editor.cm; if (!cm || !cm.state || v._altCursor === f.path) return; v._altCursor = f.path;
    if (!this.hasTitleHeading(f)) return; const doc = cm.state.doc, h = this.app.metadataCache.getFileCache(f).headings[0], sel = cm.state.selection.main;
    let n = h.position.start.line + 1; if (n > doc.lines || !sel.empty || doc.lineAt(sel.head).number > n) return;
    // only onto an empty line: a cursor inside a code block or heading would show its raw text
    for (let k = n + 1; k <= Math.min(doc.lines, n + 3); k++) if (!doc.line(k).text.trim()) { cm.dispatch({ selection: { anchor: doc.line(k).from } }); return; }
    if (!cm.hasFocus) return; cm.contentDOM.blur();
  }
  hasTitleHeading(f) { const hs = (this.app.metadataCache.getFileCache(f) || {}).headings || []; return hs.length > 0 && hs[0].level === 1 && hs.filter((x) => x.level === 1).length === 1; }
  titleOf(f) {
    return this.hasTitleHeading(f) ? this.app.metadataCache.getFileCache(f).headings[0].heading.replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').replace(/[*_`]/g, '') : f.basename;
  }
  art(name) { const x = this.app.metadataCache.getFirstLinkpathDest(name + ' Banner.jpg', ''); return x ? this.app.vault.getResourcePath(x) : null; }
  bannerFor(f, fm, type) {
    if (fm.banner === false || fm.banner === 'none') return null;
    const own = this.imgFor(fm.banner, f.path) || this.embeddedImage(f, 'banner'); if (own) return own;
    const via = { session: [fm.location], npc: [fm.location, ...asList(fm.faction)], contact: [fm.npc, ...asList(fm.faction)], countdown: [fm.nation] }[type] || [];
    for (const l of via) { if (!l) continue; const g = this.resolve(l, f.path); const b = g && this.imgFor((this.fm(g) || {}).banner, g.path); if (b) return b; }
    let a = ART[type];
    if (type === 'location') { const k = String(fm.kind || '').toLowerCase(), hit = ART_PLACE.find(([re]) => re.test(k)); a = hit ? hit[1] : 'Campaign Start'; }
    if (Array.isArray(a)) a = a[Math.abs(Number(fm.session) || 0) % a.length];
    return (a && this.art(a)) || this.art('Althas');
  }
  buildHeader(f, fm, type, title) {
    const info = TYPE_INFO[type], from = f.path;
    const box = document.createElement('div'); box.className = `alt-header alt-type-${type}`;
    box.setAttr('contenteditable', 'false');
    const banner = this.bannerFor(f, fm, type);
    if (banner) { box.addClass('has-banner'); const b = h('div', 'alt-banner', box); b.style.backgroundImage = `url("${banner}")`; }
    const main = h('div', 'alt-main', box);
    const portrait = ['npc', 'pc', 'contact'].includes(type) ? (this.imgFor(fm.portrait, from) || this.embeddedImage(f, 'portrait') || (type === 'contact' && fm.npc ? this.npcPortrait(fm.npc, from) : null)) : null;
    if (['npc', 'pc', 'contact'].includes(type)) {
      const av = h('div', 'alt-avatar', main);
      if (portrait) av.style.backgroundImage = `url("${portrait}")`;
      else { av.addClass('alt-initials'); av.style.setProperty('--h', hue(f.basename)); av.textContent = f.basename.split(/\s+/).filter((w) => /^[A-ZÄÖÜ]/.test(w)).slice(0, 2).map((w) => w[0]).join('') || f.basename.slice(0, 2); }
    } else { setIco(h('div', 'alt-icon', main), info.icon); }
    const body = h('div', 'alt-body', main);
    const top = h('div', 'alt-top', body);
    h('span', 'alt-kind', top, info.label);
    h('div', 'alt-title', body, title || f.basename);
    const pb = h('a', 'alt-props-btn', box, '@sliders-horizontal'); pb.title = 'Show / hide properties';
    pb.onclick = (e) => { e.preventDefault(); this.toggleProps(); }; this.plugin.edit.button(f, type, box);
    const sub = h('div', 'alt-sub', body);
    const grid = h('div', 'alt-grid', box);
    const add = (label, v, cls) => this.field(grid, label, v, from, cls);
    switch (type) {
      case 'npc':
        this.badge(top, fm.status); this.badge(top, fm.attitude);
        if (fm.role) sub.textContent = fm.role;
        add('Faction', fm.faction); add('Where', fm.location); add('First seen', fm.first_seen);
        break;
      case 'pc':
        if (fm.level) this.badge(top, 'Level ' + fm.level, 'info');
        sub.textContent = [fm.class && (fm.class + (fm.subclass ? ' – ' + fm.subclass : '')), [fm.ancestry, fm.community].filter(Boolean).join(' · ')].filter(Boolean).join('  ·  ');
        add('Player', fm.player); add('Home', fm.nation); add('Domains', fm.domains);
        break;
      case 'nation':
        sub.textContent = fm.government || '';
        add('Allied', fm.allied, 'rel-allied'); add('Friendly', fm.friendly, 'rel-friendly'); add('Unfriendly', fm.unfriendly, 'rel-unfriendly'); add('Enemies', fm.enemies, 'rel-enemies'); add('Nemeses', fm.nemeses, 'rel-nemeses');
        break;
      case 'location':
        if (fm.visited === true) this.badge(top, 'visited', 'good'); else if (fm.visited === false) this.badge(top, 'not visited', 'mute');
        sub.textContent = [fm.kind, fm.region].filter(Boolean).join(' · ');
        add('Nation', fm.nation);
        break;
      case 'event': case 'lore': {
        this.badge(top, fm.importance);
        const a = fmtDay(fm['fc-date']), b = fmtDay(fm['fc-end']);
        sub.textContent = a ? (b && b !== a ? `${a} – ${b}` : a) : '';
        if (fm['fc-category']) this.badge(top, fm['fc-category'], 'info');
        break;
      }
      case 'session': {
        const n = Number(fm.session);
        sub.textContent = [fmtDay(fm['fc-date']), fm.date && 'played ' + fm.date].filter(Boolean).join('   ·   ');
        if (fm.summary) h('div', 'alt-summary', body, fm.summary); else { const a = h('a', 'alt-summary alt-todo', body, 'Write what happened'); a.onclick = (e) => { e.preventDefault(); this.plugin.edit.open(f); }; }
        add('Where', fm.location); add('Met', fm.npcs); add('Quests', fm.quests);
        const sess = this.sessions();
        const nav = h('div', 'alt-nav', box);
        const prev = sess.filter((x) => x.n < n).pop(), next = sess.find((x) => x.n > n);
        if (prev) { const a = h('a', 'alt-navbtn', nav, '@chevron-left ' + prev.f.basename); a.onclick = () => this.open(prev.f.path); }
        h('span', 'alt-spacer', nav);
        if (next) { const a = h('a', 'alt-navbtn alt-next', nav, '@chevron-right ' + next.f.basename); a.onclick = () => this.open(next.f.path); }
        if (!prev && !next) nav.remove();
        break;
      }
      case 'quest': this.badge(top, fm.status); add('Given by', fm.giver); add('Faction', fm.faction); add('Reward', fm.reward); break;
      case 'item': if (fm.holder) this.badge(top, 'carried', 'good'); else this.badge(top, 'nobody carries it', 'warn'); add('Carried by', fm.holder || fm.owner); add('Got it in', fm.found_in); add('Found at', fm.found_at); add('Worth', fm.value); break;
      case 'rumor': this.badge(top, fm.truth === 'unknown' ? 'unverified' : fm.truth, fm.truth === 'unknown' ? 'warn' : undefined); add('Source', fm.source); add('About', fm.about); add('Heard in', fm.heard_in); add('Worth', fm.value); add('Sold to', fm.sold_to); break;
      case 'favour': {
        const mine = /they owe/i.test(fm.direction || '');
        this.badge(top, mine ? 'they owe me' : 'I owe them', mine ? 'good' : 'warn'); this.badge(top, fm.size, fm.size === 'life debt' ? 'bad' : 'info');
        if (fm.redeemed === true) this.badge(top, 'redeemed', 'mute');
        add('Who', fm.who); add('Since', fm.since); break;
      }
      case 'contact': this.badge(top, fm.attitude); sub.textContent = fm.relationship || ''; add('NPC', fm.npc); add('Where', fm.location); add('Faction', fm.faction); add('Debt', fm.debt); break;
      case 'countdown': {
        const p = Number(fm.progress) || 0, s = Number(fm.size) || 6;
        const bar = h('div', 'alt-progress', body); const fill = h('div', 'alt-progress-fill', bar); fill.style.width = Math.min(100, (p / s) * 100) + '%';
        sub.textContent = `${p} / ${s}` + (fm.kind ? ' · ' + fm.kind : ''); add('Nation', fm.nation); break;
      }
      case 'live': {
        if (fm.session) { this.badge(top, 'done', 'good'); add('Became', fm.session); }
        else { sub.textContent = 'Scribble during play. Afterwards one click sorts everything into the right notes.'; }
        const nav = h('div', 'alt-nav', box);
        const b = h('button', 'mod-cta alt-cta', nav, fm.session ? '@refresh-cw Sort again into a new session' : '@flag Finish session – sort everything');
        b.onclick = () => this.finishSession(f);
        break;
      }
    }
    const feat = this.plugin.features;
    if (feat) { if (type === 'letter') { add('From', fm.from); add('To', fm.to); feat.letterHeader(f, fm, box); } if (type === 'npc') feat.posterButton(f, fm, box); if (this.plugin.table && ['npc', 'pc', 'location', 'nation', 'item', 'event', 'letter', 'lore'].includes(type)) this.plugin.table.sendButton(f, box); feat.mood(null, f, fm, box); }
    if (!grid.childElementCount) grid.remove();
    if (!sub.textContent) sub.remove();
    return box;
  }
  npcPortrait(npc, from) { const f = this.resolve(npc, from); if (!f) return null; const fm = this.fm(f); return (fm && this.imgFor(fm.portrait, f.path)) || this.embeddedImage(f, 'portrait'); }
  sessions() {
    return this.files().filter((f) => !this.isTemplate(f) && (this.fm(f) || {}).type === 'session').map((f) => ({ f, n: Number(this.fm(f).session), fm: this.fm(f) })).filter((x) => !isNaN(x.n)).sort((a, b) => a.n - b.n);
  }

  toggleProps(on) { const b = document.body; b.toggleClass('alt-show-props', on === undefined ? !b.hasClass('alt-show-props') : on); }

  // ---------- auto-filled properties (derived from links, so nobody has to type them) ----------
  queueAutoProps() { clearTimeout(this._apT); this._apT = setTimeout(() => this.autoProps().catch((e) => console.error('Althas: auto properties', e)), 8000); }
  async autoProps() {
    if (!this.settled()) return;
    if (this.s.autoProps === false) return;
    const shared = this.sharedRoot(); if (shared === null) return;
    const RL = this.app.metadataCache.resolvedLinks || {};
    const inShared = (f) => f.path.startsWith(shared + '/') && !this.isTemplate(f);
    const sess = this.sessions().filter((s) => inShared(s.f));
    const typeOf = (p) => { const f = this.app.vault.getAbstractFileByPath(p); return f && (this.fm(f) || {}).type; };
    const L = (f) => `[[${f.basename}]]`;
    const same = (a, b) => JSON.stringify(asList(a).map(String).sort()) === JSON.stringify(asList(b).map(String).sort());
    const seen = new Map(); // path -> [session numbers]
    for (const s of sess) {
      const targets = Object.keys(RL[s.f.path] || {}).filter((p) => p !== s.f.path);
      const files = targets.map((p) => this.app.vault.getAbstractFileByPath(p)).filter((f) => f instanceof TFile && inShared(f));
      const npcs = files.filter((f) => typeOf(f.path) === 'npc').map(L).sort();
      const quests = files.filter((f) => typeOf(f.path) === 'quest').map(L).sort();
      const places = files.filter((f) => typeOf(f.path) === 'location');
      for (const f of files) { if (!seen.has(f.path)) seen.set(f.path, []); seen.get(f.path).push(s); }
      const fm = s.fm;
      const upd = {};
      if (!same(fm.npcs, npcs) && npcs.length) upd.npcs = npcs;
      if (!same(fm.quests, quests) && quests.length) upd.quests = quests;
      if (!fm.location && places.length) upd.location = L(places[0]);
      if (Object.keys(upd).length) await this.app.fileManager.processFrontMatter(s.f, (x) => Object.assign(x, upd));
    }
    for (const [p, list] of seen) {
      const f = this.app.vault.getAbstractFileByPath(p), fm = this.fm(f) || {};
      list.sort((a, b) => a.n - b.n);
      const first = L(list[0].f), last = L(list[list.length - 1].f), upd = {};
      if (fm.type === 'npc' || fm.type === 'quest') {
        if (String(fm.last_seen || '') !== last) upd.last_seen = last;
        if (fm.type === 'npc' && (!fm.first_seen || /^\d{4}-\d\d-\d\d$/.test(String(fm.first_seen)))) upd.first_seen = first;
        if (fm.type === 'npc' && !fm.location) { const loc = list[list.length - 1].fm.location; if (loc) upd.location = loc; }
      } else if (fm.type === 'location') {
        if (fm.visited !== true) upd.visited = true;
        if (String(fm.last_visited || '') !== last) upd.last_visited = last;
      } else continue;
      if (Object.keys(upd).length) await this.app.fileManager.processFrontMatter(f, (x) => Object.assign(x, upd));
    }
  }

  // ---------- nav pills: ```althas-nav  (Label | Note | icon) ----------
  navBlock(source, el, ctx) {
    const box = h('div', 'alt-navrow', el);
    for (const line of source.split('\n')) {
      const [label, target, icon] = line.split('|').map((x) => (x || '').trim()); if (!label) continue;
      const a = h('a', 'alt-pill', box); if (icon) setIco(a, icon); h('span', '', a, label);
      a.onclick = (e) => { e.preventDefault(); this.app.workspace.openLinkText(target || label, ctx.sourcePath, e.metaKey || e.ctrlKey); };
    }
  }
  // ---------- icons on dashboard cards: > [!card|blue|icon-dices] ----------
  cardIcons(el) {
    el.querySelectorAll('.callout[data-callout-metadata*="icon-"]').forEach((c) => {
      const m = (c.getAttribute('data-callout-metadata') || '').match(/icon-([a-z0-9-]+)/); const ic = c.querySelector(':scope > .callout-title > .callout-icon');
      if (m && ic && (ic.dataset.alt !== m[1] || ic._alt !== ic.firstElementChild)) { ic.innerHTML = ''; if (obsidian.setIcon) obsidian.setIcon(ic, m[1]); ic.dataset.alt = m[1]; ic._alt = ic.firstElementChild; } // Obsidian may draw its own icon over it
    });
  }


  // ---------- hero header for dashboards: ```althas-hero ----------
  async heroBlock(source, el, ctx) {
    const cfg = {}; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2].replace(/^\[\[|\]\]$/g, ''); });
    const box = h('div', 'alt-hero', el);
    const paint = () => { const img = cfg.image && this.app.metadataCache.getFirstLinkpathDest(cfg.image, ctx.sourcePath); if (img) box.style.backgroundImage = `url("${this.app.vault.getResourcePath(img)}")`; return !!img; };
    if (!paint() && cfg.image) { const child = new obsidian.MarkdownRenderChild(el), name = cfg.image.split('/').pop(); child.registerEvent(this.app.vault.on('create', (f) => { if (f.name === name) setTimeout(paint, 300); })); ctx.addChild(child); }
    if (cfg.position) box.style.backgroundPosition = cfg.position;
    const inner = h('div', 'alt-hero-inner', box);
    if (cfg.kicker) h('div', 'alt-hero-kicker', inner, cfg.kicker);
    h('div', 'alt-hero-title', inner, cfg.title || '');
    if (cfg.subtitle) h('div', 'alt-hero-sub', inner, cfg.subtitle);
    if (cfg.quote) {
      const qf = this.app.metadataCache.getFirstLinkpathDest(cfg.quote, ctx.sourcePath);
      if (qf) {
        const text = await this.app.vault.cachedRead(qf);
        const qs = text.replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => l.trim()).filter((l) => /^[-*] /.test(l) && l.length > 4).map((l) => l.replace(/^[-*] /, '').replace(/\s*\(\[\[[^\]]+\]\]\)\s*$/, ''));
        if (qs.length) {
          const row = h('div', 'alt-hero-quote', inner);
          const q = h('span', '', row);
          const show = () => { q.textContent = qs[Math.floor(Math.random() * qs.length)].replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2'); };
          show();
          if (qs.length > 1) { const b = h('a', 'alt-hero-shuffle', row, '@shuffle'); b.title = 'Another quote'; b.onclick = (e) => { e.preventDefault(); show(); }; }
        }
      }
    }
  }

  // ---------- 2. dashboard tiles: ```althas-stats ----------
  statsBlock(source, el, ctx) {
    const cfg = {}; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2]; });
    const want = (cfg.show || 'next, today, sessions, quests, questions, npcs').split(/[,\s]+/).filter(Boolean);
    const box = h('div', 'alt-stats', el);
    if (want.includes('next') && this.plugin.cal) this.plugin.cal.card(el);
    const render = () => {
      box.empty();
      const all = this.files().filter((f) => !this.isTemplate(f));
      const shared = this.sharedRoot(), priv = this.rootFor(ctx.sourcePath);
      const of = (t, root) => (priv !== null && root === priv ? this.filesIn(priv) : all).filter((f) => (this.fm(f) || {}).type === t && (root === undefined || root === null || f.path.startsWith(root + '/')));
      const tile = (icon, big, label, target, tone) => {
        const t = h('div', 'alt-tile' + (tone ? ' tone-' + tone : ''), box);
        setIco(h('div', 'alt-tile-icon', t), icon); h('div', 'alt-tile-big' + (String(big).length > 7 ? ' is-text' : ''), t, String(big)); h('div', 'alt-tile-label', t, label);
        if (typeof target === 'function') { t.addClass('is-link'); t.title = 'Click to change'; t.onclick = target; }
        else if (target) { t.addClass('is-link'); t.onclick = (e) => { const own = /\.base$/.test(target) && priv && this.app.vault.getFiles().find((f) => f.name === target && f.path.startsWith(priv + '/')); this.app.workspace.openLinkText(own ? own.path : target, ctx.sourcePath, e.metaKey || e.ctrlKey); }; }
      };
      const sess = this.sessions();
      for (const w of want) {
        if (w === 'next') {
          const home = all.find((f) => f.basename === 'Home (Party)'); const v = home && (this.fm(home) || {}).next_session;
          if (!v) { tile('calendar-clock', '—', 'next session: set date', () => new NextModal(this.plugin.cal).open(), 'mute'); continue; }
          const d = new Date(String(v).slice(0, 10) + 'T00:00'), now = new Date(); now.setHours(0, 0, 0, 0);
          const days = Math.round((d - now) / 864e5);
          tile('calendar-clock', days === 0 ? 'Today!' : days === 1 ? 'Tomorrow' : days < 0 ? `${-days} d ago` : `in ${days} d`, 'next · ' + d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) + (/^\d\d:\d\d$/.test(this.fm(home).next_time || '') ? ', ' + this.fm(home).next_time : ''), () => new NextModal(this.plugin.cal).open(), days >= 0 && days <= 1 ? 'good' : undefined);
        } else if (w === 'today') {
          const d = fmtDay(this.todayIngame());
          tile('sun-moon', d ? d.replace(/ \d+ AA$/, '') : '—', d ? 'in-game · year ' + d.match(/(\d+) AA$/)[1] + ' AA' : 'in-game date: set', () => new DateModal(this, 'ingame').open());
        } else if (w === 'sessions') tile('dices', sess.length, 'sessions played', sess.length ? sess[sess.length - 1].f.path : null);
        else if (w === 'quests') tile('compass', of('quest', shared).filter((f) => String(this.fm(f).status || 'open').trim().startsWith('open')).length, 'open quests', 'Quests.base');
        else if (w === 'questions') {
          const q = all.find((f) => f.basename === 'Open Questions'); let n = 0;
          if (q) { const c = this.app.metadataCache.getFileCache(q) || {}; n = (c.listItems || []).filter((li) => li.task === ' ').length; }
          tile('circle-help', n, 'open questions', 'Open Questions');
        } else if (w === 'npcs') tile('users', of('npc', shared).length, 'people met', 'People');
        else if (w === 'places') tile('map-pin', of('location', shared).filter((f) => this.fm(f).visited === true).length, 'places visited', 'Althas Map');
        else if (w === 'favours') {
          const fs = of('favour', priv).filter((f) => this.fm(f).redeemed !== true);
          const mine = fs.filter((f) => /they owe/i.test(this.fm(f).direction || '')).length;
          tile('handshake', `${mine} / ${fs.length - mine}`, 'owed to me / I owe', 'Favours.base', mine > fs.length - mine ? 'good' : undefined);
        } else if (w === 'rumors') tile('message-circle-question', of('rumor', priv).filter((f) => this.fm(f).truth === 'unknown').length, 'rumors to sell', 'Rumors.base');
        else if (w === 'countdowns') { const n = of('countdown', priv).filter((f) => this.fm(f).done !== true).length; tile('hourglass', n, 'countdowns running', 'Countdowns.base', n ? 'warn' : undefined); }
        else if (w === 'contacts') tile('contact', of('contact', priv).length, 'contacts', 'Contacts.base');
      }
    };
    render();
    const child = new obsidian.MarkdownRenderChild(el);
    child.registerEvent(this.app.metadataCache.on('resolved', () => { clearTimeout(child._t); child._t = setTimeout(render, 500); }));
    ctx.addChild(child);
  }


  // ---------- create anything in the right place ----------
  async createKind(kind, name, date, existing) {
    this.plugin.tidy.mine(12);
    const K = KINDS_NEW[kind]; const shared = this.sharedRoot();
    let dir;
    if (K.shared) { if (shared === null) { new Notice('Shared folder not found'); return null; } dir = this.join(shared, K.shared); }
    else dir = await this.privDir(K.priv);
    if (!dir) { new Notice('No private folder yet'); return null; }
    await this.ensureFolder(dir);
    const fm = K.fm(name, date);
    const text = `---\n${yamlOf(fm)}\ntags:\n  - ${kind === 'mynpc' ? 'private' : kind}\n---\n# ${name}\n\n${K.body}`;
    if (existing) {
      const target = this.uniquePath(dir, safeName(name));
      await this.app.vault.modify(existing, text);
      if (existing.path !== target) await this.app.fileManager.renameFile(existing, target);
      return existing;
    }
    const f = await this.app.vault.create(this.uniquePath(dir, safeName(name)), text);
    await this.app.workspace.getLeaf(false).openFile(f);
    return f;
  }
  async quickNew(kind) {
    const r = await new KindModal(this.app, { priv: this.privKinds(), title: kind ? kindTitle(kind) : 'Create something new', only: kind, date: this.todayIngame() }).ask();
    if (!r || !r.kind) return;
    const f = await this.createKind(kind || r.kind, r.name, r.date); if (f) await this.plugin.edit.fresh(f);
  }
  todayIngame() { const o = (this.fm(this.partyHome()) || {}).today_ingame; if (dayIdx(o) !== null) return String(o); const s = this.sessions(); return (s.length && s[s.length - 1].fm['fc-date']) || ''; }
  partyHome() { return this.files().find((f) => f.basename === 'Home (Party)') || null; }
  async setNextSession(v, more) { const h = this.partyHome(); if (h) await this.app.fileManager.processFrontMatter(h, (x) => { x.next_session = v || null; for (const k in more || {}) if (more[k] === null) delete x[k]; else x[k] = more[k]; }); }
  async setTodayIngame(v) {
    const h = this.partyHome(); if (h) await this.app.fileManager.processFrontMatter(h, (x) => { x.today_ingame = v; });
    const m = this.files().find((f) => f.basename === 'Althas Map'); if (m) await this.app.vault.process(m, (t) => { const d = parseData(t); d.meta = d.meta || {}; d.meta.today = v; return writeBlock(t, serialize(d)); });
  }
  // clicking a not-yet-existing [[link]] makes an empty note – ask what it is and put it where it belongs
  async classifyNew(f) {
    if (!this.settled()) return;
    if (this.s.askNewNotes === false || !(f instanceof TFile) || f.extension !== 'md') return;
    await new Promise((r) => setTimeout(r, 400));
    if (!this.app.vault.getAbstractFileByPath(f.path)) return;
    if ((await this.app.vault.read(f)).trim() !== '') return;
    const active = this.app.workspace.getActiveFile(); if (!active || active.path !== f.path) return;
    const shared = this.sharedRoot(); if (shared === null) return;
    const base = this.campaignRoot(), priv = this.privateRoot();
    const dir = f.parent ? f.parent.path : '';
    const loose = dir === '' || dir === '/' || dir === base || dir === shared || (priv && dir === priv);
    if (!loose) return;
    const r = await new KindModal(this.app, { priv: this.privKinds(), title: `What is "${f.basename}"?`, name: f.basename, fixedName: true, allowPlain: true, date: this.todayIngame() }).ask();
    if (!r || !r.kind) return;
    await this.createKind(r.kind, f.basename, r.date, f);
  }
  actionsBlock(source, el) {
    let box = h('div', 'alt-actions', el);
    const items = source.split('\n').map((l) => l.trim()).filter(Boolean);
    for (const it of items) {
      let label, icon, fn;
      if (it === 'intro') { label = 'Previously on …'; icon = 'clapperboard'; fn = () => this.plugin.features.playIntro(); }
      else if (it === 'live') { label = 'Live notes'; icon = 'zap'; fn = () => this.startLive(); }
      else if (it === 'new') { label = 'New …'; icon = 'plus'; fn = () => this.quickNew(); }
      else if (KINDS_NEW[it]) { label = KINDS_NEW[it].label.replace(' (private)', ''); icon = KINDS_NEW[it].icon; fn = () => this.quickNew(it); }
      else if (it === 'mine') { label = 'My area'; icon = 'lock'; fn = () => { const r = this.privateRoot(), f = r !== null && this.files().find((x) => x.path.startsWith(r + '/') && (this.fm(x) || {}).type === 'home'); if (f) this.open(f.path); else new Notice('Your private area is not there yet. Restart Obsidian and tell it who you are.'); }; }
      else if (it === 'map') { label = 'Map'; icon = 'map'; fn = () => this.open('Althas Map'); }
      else if (it === 'briefing') { label = 'Briefing'; icon = 'key-round'; fn = () => this.open('Briefing'); }
      else if (it.includes('|')) { const [l, target, ic] = it.split('|').map((x) => x.trim()); label = l; icon = ic || 'file-text'; fn = (e) => this.app.workspace.openLinkText(target || l, '', e && (e.metaKey || e.ctrlKey)); }
      else if (it === '---') { h('span', 'alt-action-sep', box); continue; }
      else if (/^more\b/i.test(it)) { const b = h('button', 'alt-action is-link', box), m = h('div', 'alt-actions alt-more', el); setIco(b, 'chevron-down'); h('span', '', b, it.replace(/^more:?\s*/i, '') || 'More'); m.style.display = 'none'; b.onclick = (e) => { e.preventDefault(); const on = m.style.display === 'none'; m.style.display = on ? '' : 'none'; b.classList.toggle('is-open', on); }; box = m; continue; }
      else continue;
      const b = h('button', 'alt-action' + (it === 'live' ? ' is-primary' : it.includes('|') ? ' is-link' : ''), box); setIco(b, icon); h('span', '', b, label);
      b.onclick = (e) => { e.preventDefault(); fn(e); };
    }
  }

  // ---------- 3. live notes and "finish session" ----------
  // tonight's live note: the unfinished one from today or last night, otherwise a new one
  async liveNote() {
    const dir = await this.privDir('Live'); if (!dir) { new Notice('No private folder found.'); return null; }
    const now = new Date(), iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, days = [iso(now)]; if (now.getHours() < 9) days.push(iso(new Date(now.getTime() - 86400000)));
    const open = this.files().filter((f) => f.path.startsWith(dir + '/') && (this.fm(f) || {}).type === 'live' && !(this.fm(f) || {}).session && days.includes(String((this.fm(f) || {}).date || '').slice(0, 10))).sort((a, b) => (b.stat.mtime || 0) - (a.stat.mtime || 0))[0]; if (open) return open;
    await this.ensureFolder(dir); const d = new Date(), name = `Live – ${today()}`, p = this.uniquePath(dir, name);
    return this.app.vault.create(p, `---\ntype: live\ndate: ${today()}\ntags:\n  - live\n---\n# Live – ${d.getDate()}.${d.getMonth() + 1}.\n\n> [!tip] Scribble fast, one line per thing. Write names as [[links]]. After the session press **Finish session** at the top – everything gets sorted.\n\n## People\n- \n\n## Places\n- \n\n## Leads & quests\n- \n\n## Loot / gold\n- \n\n## Quotes\n- \n\n## Questions for next time\n- \n\n${this.trader() ? '## Rumors & secrets (private)\n- \n\n## Favours (private)\n- \n' : '## Just for me\n- \n'}`);
  }
  async startLive() { const f = await this.liveNote(); if (f) await this.app.workspace.getLeaf(false).openFile(f); }
  parseLive(text) {
    const KINDS = [['own', /just for me|nur für mich/i], ['questions', /question|frage|❓/i], ['rumors', /rumou?r|gerücht|secret|geheim|🤫/i], ['favours', /favou?r|gefallen|🤝/i], ['people', /people|leute|personen|\bnpc|👤/i], ['places', /place|\borte?\b|📍/i], ['leads', /lead|quest|auftrag|🎯/i], ['loot', /loot|gold|beute|💰/i], ['quotes', /quote|zitat|💬/i], ['rumors', /rumou?r|gerücht|secret|geheim|🤫/i], ['favours', /favou?r|gefallen|🤝/i], ['happened', /happen|passiert|story|📝/i]];
    const out = {}; let cur = 'happened';
    for (const raw of text.replace(/^---[\s\S]*?\n---\n/, '').split('\n')) {
      const hm = raw.match(/^#{2,3}\s+(.*)$/);
      if (hm) { cur = (KINDS.find(([, re]) => re.test(hm[1])) || ['happened'])[0]; continue; }
      const m = raw.match(/^\s*(?:[-*+]|\d+\.)\s+(?:\[[ x]\]\s+)?(.*\S)\s*$/); if (!m) continue;
      (out[cur] = out[cur] || []).push(m[1]);
    }
    return out;
  }
  async finishSession(live) {
    const shared = this.sharedRoot(); if (shared === null) { new Notice('Home (Party) not found – is the Shared folder there?'); return; }
    this.plugin.tidy.mine(600); const L = this.parseLive(await this.app.vault.read(live)); await this.plugin.table.mergeLog(L);
    const sess = this.sessions(), last = sess[sess.length - 1];
    const mapNote = this.files().find((f) => f.basename === 'Althas Map');
    let mapToday = null; if (mapNote) { const d = parseData(await this.app.vault.cachedRead(mapNote)); mapToday = d.meta && d.meta.today; }
    const answers = await new FinishModal(this.app, {
      num: last ? last.n + 1 : 1, title: '', date: mapToday || (last && last.fm['fc-date']) || '5-01-01',
      summary: '', next: '', counts: L, trader: this.trader(),
    }).ask();
    if (!answers) return;
    const num = Number(answers.num), tag = `Session ${String(num).padStart(2, '0')}`;
    const sname = safeName(tag + (answers.title ? ' – ' + answers.title : ''));
    const sdir = this.join(shared, '01 Sessions'); await this.ensureFolder(sdir);
    const spath = this.uniquePath(sdir, sname), sbase = spath.split('/').pop().replace(/\.md$/, ''), slink = `[[${sbase}]]`;
    const created = [], updated = [];
    const npcs = [...new Set((L.people || []).flatMap(linksIn))], places = [...new Set((L.places || []).flatMap(linksIn))], quests = [...new Set((L.leads || []).flatMap(linksIn))];
    // --- shared notes: people, places, quests
    const touch = async (name, dir, fmLines, sectionTitle, line) => {
      let f = this.resolve(name, spath);
      if (!f) {
        await this.ensureFolder(dir);
        const p = this.join(dir, safeName(name.split('/').pop()) + '.md');
        if (this.app.vault.getAbstractFileByPath(p)) f = this.app.vault.getAbstractFileByPath(p);
        else { f = await this.app.vault.create(p, `---\n${fmLines.join('\n')}\n---\n# ${name.split('/').pop()}\n\n## ${sectionTitle}\n- ${slink}: ${line}\n`); created.push(f.basename); return f; }
      }
      await this.app.vault.process(f, (t) => {
        const entry = `- ${slink}: ${line}`; if (t.includes(entry)) return t;
        const lines = t.split('\n');
        const hi = lines.findIndex((l) => new RegExp('^##\\s+' + sectionTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$').test(l));
        if (hi < 0) return t.replace(/\s*$/, '\n\n') + `## ${sectionTitle}\n${entry}\n`;
        let end = lines.findIndex((l, i) => i > hi && /^#{1,2}\s/.test(l)); if (end < 0) end = lines.length;
        let ins = end; while (ins > hi + 1 && /^\s*([-*]\s*)?$/.test(lines[ins - 1])) ins--;
        const tail = lines.slice(ins, end).filter((l) => !/^\s*[-*]\s*$/.test(l));
        return [...lines.slice(0, ins), entry, ...tail, ...lines.slice(end)].join('\n');
      });
      updated.push(f.basename); return f;
    };
    const lineFor = (arr, name) => (arr || []).filter((l) => linksIn(l).includes(name)).map((l) => { const own = new RegExp('^\\s*\\[\\[' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\|[^\\]]*)?\\]\\]\\s*[:–—-]?\\s*'); return l.replace(own, '').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1'); }).join(' · ');
    for (const n of npcs) await touch(n, this.join(shared, '03 World/NPCs'), ['type: npc', 'portrait: ', 'faction: []', 'location: ' + (places[0] ? `"[[${places[0]}]]"` : ''), 'role: ', 'attitude: neutral', 'status: alive', `first_seen: "${slink}"`, 'secret: false', 'tags:', '  - npc'], 'What the party knows', lineFor(L.people, n));
    for (const n of places) { const f = await touch(n, this.join(shared, '03 World/Locations'), ['type: location', 'nation: ', 'region: ', 'kind: ', 'visited: true', 'secret: false', 'tags:', '  - location'], 'Visits', lineFor(L.places, n)); if (f) await this.app.fileManager.processFrontMatter(f, (fm) => { if (fm.type === 'location') fm.visited = true; }); }
    const loot = [...new Set((L.loot || []).flatMap(linksIn))].filter((n) => { const f = this.resolve(n, spath); return !f || (this.fm(f) || {}).type === 'item' || !f; });
    for (const n of loot) await touch(n, this.join(shared, '04 Quests & Plans/Loot'), ['type: item', 'holder: ', `found_in: "${slink}"`, 'found_at: ' + (places[0] ? `"[[${places[0]}]]"` : ''), 'value: ', 'secret: false', 'tags:', '  - loot'], 'Where we got it', lineFor(L.loot, n));
    for (const n of quests) await touch(n, this.join(shared, '04 Quests & Plans/Quests'), ['type: quest', 'status: open', 'giver: ', 'faction: []', 'reward: ', `started: ${today()}`, 'secret: false', 'tags:', '  - quest'], 'Progress', lineFor(L.leads, n));
    // --- questions & quotes
    const qf = this.files().find((f) => f.basename === 'Open Questions');
    if (qf && (L.questions || []).length) { await this.app.vault.process(qf, (t) => t.replace(/\n- \[ \] *\n/g, '\n').replace(/\s*$/, '\n') + L.questions.map((q) => `- [ ] ${q} (${slink})`).join('\n') + '\n'); updated.push('Open Questions'); }
    const quf = this.files().find((f) => f.basename === 'Quotes');
    if (quf && (L.quotes || []).length) { await this.app.vault.process(quf, (t) => t.replace(/\s*$/, '\n') + L.quotes.map((q) => `- ${q} (${slink})`).join('\n') + '\n'); updated.push('Quotes'); }
    // --- private: rumors & favours
    const privMade = [];
    const me = this.s.userName || 'me';
    for (const r of L.rumors || []) {
      const dir = await this.privDir('Rumors'); if (!dir) break;
      const who = linksIn(r)[0];
      const title = safeName(r.replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').split(/\s+/).slice(0, 7).join(' ')) || 'Rumor';
      const f = await this.app.vault.create(this.uniquePath(dir, title), `---\ntype: rumor\nsource: ${who ? `"[[${who}]]"` : ''}\nabout: []\nheard_in: "${slink}"\nheard_on: ${today()}\ntruth: unknown\nvalue: \nsold_to: []\ntags:\n  - rumor\n---\n# ${title}\n\n${r}\n`);
      privMade.push(f.basename);
    }
    for (const r of L.favours || []) {
      const dir = await this.privDir('Favours'); if (!dir) break;
      const who = linksIn(r)[0];
      const mine = /owes? me|schuldet mir|schulden mir|in my debt|they owe/i.test(r) || !/i owe|ich schulde|we owe|wir schulden/i.test(r);
      const big = /life|leben/i.test(r) ? 'life debt' : /big|gro(ß|ss)/i.test(r) ? 'big' : 'small';
      const f = await this.app.vault.create(this.uniquePath(dir, safeName(`${who ? who.split('/').pop() : 'Someone'} – ${mine ? 'owes me' : 'I owe'}`)), `---\ntype: favour\nwho: ${who ? `"[[${who}]]"` : ''}\ndirection: ${mine ? 'they owe me' : 'I owe them'}\nsize: ${big}\nsince: ${today()}\nredeemed: false\ntags:\n  - favour\n---\n# ${who ? who.split('/').pop() : 'Favour'} – ${mine ? 'owes me' : 'I owe'}\n\nRedeemed: \`INPUT[toggle:redeemed]\`\n\n## What happened\n- ${r} (${slink})\n`);
      privMade.push(f.basename);
    }
    // --- the session note
    const prev = last ? last.f : null;
    const bl = (arr) => (arr && arr.length ? arr.map((x) => '- ' + x).join('\n') : '- ');
    const fmq = (arr) => (arr.length ? '\n' + arr.map((x) => `  - "[[${x}]]"`).join('\n') : ' []');
    let body = `---\ntype: session\nsession: ${num}\nfc-calendar: Althas\nfc-date: ${answers.date}\nfc-category: sessions\nfc-display-name: Session ${num}\ndate: ${today()}\nlocation: ${places[0] ? `"[[${places[0]}]]"` : ''}\nnpcs:${fmq(npcs)}\nquests:${fmq(quests)}\nsummary: ${JSON.stringify(answers.summary || '')}\nscribe: ${me}\ntags:\n  - session\n---\n# ${sbase}\n\n`;
    if (prev) { body += `> [!quote]- Previously on… [[${prev.basename}]]\n` + (this.fm(prev).summary ? `> **${this.fm(prev).summary}**\n>\n` : '') + `> ![[${prev.basename}#Hooks & open threads]]\n\n`; }
    body += `## Recap\n${answers.summary ? '- ' + answers.summary : '- '}\n\n## What happened\n${bl([...(L.happened || []), ...(L.places || [])])}\n\n## NPCs met\n${bl(L.people)}\n\n## Loot / gold\n${bl(L.loot)}\n\n## Hooks & open threads\n${bl(L.leads)}\n\n## Questions raised\n${bl(L.questions)}\n\n## Political shifts\n- \n`;
    const sfile = await this.app.vault.create(spath, body); await this.plugin.table.clearLog();
    await this.app.fileManager.processFrontMatter(live, (fm) => { fm.session = slink; });
    // --- in-game today on the map, next session date
    if (mapNote && answers.date) {
      await this.app.vault.process(mapNote, (text) => { const d = parseData(text); d.meta = d.meta || {}; d.meta.today = answers.date; return writeBlock(text, serialize(d)); });
    }
    const home = this.files().find((f) => f.basename === 'Home (Party)');
    if (home) await this.app.fileManager.processFrontMatter(home, (fm) => { if (answers.next) fm.next_session = answers.next; if (answers.date) fm.today_ingame = answers.date; });
    await this.app.workspace.getLeaf(false).openFile(sfile);
    new Notice(`${sbase} written.\n${created.length ? 'New: ' + created.join(', ') + '\n' : ''}${updated.length ? 'Updated: ' + [...new Set(updated)].join(', ') + '\n' : ''}${privMade.length ? 'Private: ' + privMade.length + ' rumors / favours' : ''}`, 12000);
    if (this.s.autoPublish !== false && this.canPublish()) setTimeout(() => this.publishWebsite(true), 8000);
  }

  // ---------- 4. website: publish flags + push ----------
  isPublicCandidate(f) {
    const shared = this.sharedRoot(); if (shared === null || !f.path.startsWith(shared + '/')) return false;
    const rel = f.path.slice(shared.length + 1);
    if (/^(99 System|01 Sessions)\//.test(rel) || /(^|\/)(Secrets?|Templates?)\//i.test(rel)) return false;
    return true;
  }
  async autoFlag(f) {
    if (!this.settled()) return;
    if (this.s.autoPublishFlags === false || !(f instanceof TFile) || f.extension !== 'md' || !this.isPublicCandidate(f)) return;
    const fm = this.fm(f); if (!fm || !PUBLIC_TYPES.has(fm.type)) return;
    const secret = fm.secret === true || fm.secret === 'true' || asList(fm.tags).some((t) => /^#?secret$/i.test(t));
    const want = !secret;
    const has = Object.prototype.hasOwnProperty.call(fm, 'dg-publish');
    if (secret && fm['dg-publish'] === true) await this.app.fileManager.processFrontMatter(f, (x) => { x['dg-publish'] = false; });
    else if (!has) await this.app.fileManager.processFrontMatter(f, (x) => { x['dg-publish'] = want; });
  }
  canPublish() { const dg = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins.digitalgarden; return !!(dg && dg.settings && dg.settings.githubToken); }
  websiteDirty() {
    const last = this.s.lastPublish || 0;
    return this.app.vault.getFiles().some((f) => f.stat.mtime > last && (f.extension === 'md' ? (this.fm(f) || {})['dg-publish'] === true : /\(Wiki\)\.(jpe?g|png)$/.test(f.name)));
  }
  async publishWebsite(manual) {
    if (!this.canPublish()) { if (manual) new Notice('Digital Garden is not set up on this device.'); return; }
    if (!manual && !this.websiteDirty()) return;
    const ok = this.app.commands.executeCommandById('digitalgarden:publish-multiple-notes');
    if (ok !== false) { this.s.lastPublish = Date.now(); await this.plugin.saveSettings(); }
  }

  // ---------- 5. relations canvas keeps up with new people ----------
  async syncRelations() {
    if (!this.settled()) return;
    if (this.s.autoRelations === false) return;
    const shared = this.sharedRoot(); if (shared === null) return;
    const cf = this.app.vault.getAbstractFileByPath(this.join(shared, '03 World/Relations.canvas')); if (!(cf instanceof TFile)) return;
    let data; try { data = JSON.parse(await this.app.vault.read(cf)); } catch (e) { return; }
    const text = JSON.stringify(data.nodes || []);
    const npcs = this.files().filter((f) => f.path.startsWith(shared + '/') && !this.isTemplate(f) && (this.fm(f) || {}).type === 'npc');
    const missing = npcs.filter((f) => !text.includes('[[' + f.basename + ']]') && !text.includes('[[' + f.basename + '|') && !(data.nodes || []).some((n) => n.file === f.path || n.id === 'auto-' + slug(f.basename)));
    if (!missing.length) return;
    await this.app.vault.process(cf, (raw) => {
      let d; try { d = JSON.parse(raw); } catch (e) { return raw; }
      d.nodes = d.nodes || []; d.edges = d.edges || [];
      const nodeFor = (name) => d.nodes.find((n) => n.type === 'text' && new RegExp('\\[\\[' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\]\\]|\\|)').test(n.text || ''));
      const cx = d.nodes.reduce((s, n) => s + n.x + n.width / 2, 0) / Math.max(1, d.nodes.length), cy = d.nodes.reduce((s, n) => s + n.y + n.height / 2, 0) / Math.max(1, d.nodes.length);
      let loose = 0;
      for (const f of missing) {
        const id = 'auto-' + slug(f.basename); if (d.nodes.some((n) => n.id === id)) continue;
        const fm = this.fm(f) || {};
        const fac = asList(fm.faction).map((v) => (linkText(v) || {}).path).filter(Boolean).map((p) => p.split('/').pop())[0];
        const anchor = fac && nodeFor(fac);
        let x, y;
        if (anchor) {
          const ax = anchor.x + anchor.width / 2, ay = anchor.y + anchor.height / 2;
          const k = d.nodes.filter((n) => n.id.startsWith('auto-') && n._near === anchor.id).length;
          const base = Math.atan2(ay - cy, ax - cx), ang = base + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.55, r = 330 + Math.floor(k / 5) * 160;
          x = ax + Math.cos(ang) * r - 130; y = ay + Math.sin(ang) * r - 55;
        } else { x = d.nodes.reduce((m, n) => Math.min(m, n.x), 0) - 420; y = d.nodes.reduce((m, n) => Math.min(m, n.y), 0) + 160 * loose++; }
        const tone = { hostile: '1', unfriendly: '2', wary: '3', friendly: '4', allied: '4' }[String(fm.attitude || '').toLowerCase()];
        const node = { id, type: 'text', text: `**[[${f.basename}]]**${fm.role ? '\n' + fm.role : ''}`, x: Math.round(x), y: Math.round(y), width: 260, height: 100 };
        if (tone) node.color = tone;
        d.nodes.push(node);
        if (anchor) { node._near = anchor.id; d.edges.push({ id: id + '-e', fromNode: id, fromSide: 'top', toNode: anchor.id, toSide: 'bottom', label: fm.role ? String(fm.role).split(/[,.;–-]/)[0].trim().slice(0, 30) : 'belongs to' }); }
      }
      d.nodes.forEach((n) => { if (n._near) { n.near = n._near; delete n._near; } });
      return JSON.stringify(d, null, '\t');
    });
  }

  // ---------- 6. private area appears by itself ----------
  // A fresh vault fills up bit by bit while Relay downloads Shared. Until that is over nothing is written automatically.
  settled() { return this._ok === true; }
  starterReady() {
    const shared = this.sharedRoot(); if (shared === null) return false;
    const st = this.app.vault.getAbstractFileByPath(this.join(shared, '99 System/Setup/Private Starter')); if (!st || !st.children) return false;
    const all = this.files().filter((f) => f.path.startsWith(st.path + '/')), one = (t) => all.some((f) => (this.fm(f) || {}).type === t);
    return one('home') && one('pc-private') && one('pc-story');
  }
  async settle(quiet) {
    const p = this.plugin; if (this._ok || this._settling) return;
    if (this.sharedRoot() !== null && this.privateRoot() !== null) { this._ok = true; return; }
    this._last = Date.now(); const t0 = Date.now(), touch = (f) => { if (f && f.extension === 'md') this._last = Date.now(); };
    for (const ev of ['create', 'modify']) p.registerEvent(this.app.vault.on(ev, touch));
    this._settling = true; let told = false;
    return new Promise((done) => {
      const id = window.setInterval(() => {
        if (this.sharedRoot() === null) { this._last = Date.now(); return; }
        if (!told) { told = true; new Notice('Shared is loading. Keep Obsidian open, your private area comes right after.', 12000); }
        if (Date.now() - this._last < quiet) return;
        if (this.privateRoot() === null && !this.starterReady() && Date.now() - t0 < 30 * 60000 && this.s.autoPrivate !== false) return;
        window.clearInterval(id); this._settling = false; this._ok = true; done();
      }, Math.min(2000, quiet / 3));
      p.registerInterval(id);
    });
  }
  async ensurePrivateArea() {
    if (this.s.autoPrivate === false || this.privateRoot() !== null) return;
    const shared = this.sharedRoot(); if (shared === null) return;
    const starter = this.app.vault.getAbstractFileByPath(this.join(shared, '99 System/Setup/Private Starter')); if (!starter || !starter.children) return;
    let name = this.s.userName;
    if (!name) { const w = await new Promise((r) => new WhoModal(this.app, this.plugin.scheme, r).open()); if (!w) return; name = this.s.userName = w.name; if (!/^(dm|gm)$/i.test(name)) this.s.shareDm = w.share; }
    const root = this.join(this.campaignRoot(), safeName(name)), dm = /^(dm|gm)$/i.test(name);
    if (this.app.vault.getAbstractFileByPath(root)) { this.s.privateFolder = root; await this.plugin.saveSettings(); return; }
    // what the shared character note already says goes in by itself
    const pcs = this.files().filter((f) => f.path.startsWith(shared + '/') && !this.isTemplate(f) && !/Setup\//.test(f.path) && (this.fm(f) || {}).type === 'pc'), low = (x) => String(x || '').trim().toLowerCase(), names = (f) => [f.basename, (this.fm(f) || {}).character_name].map(low).filter(Boolean);
    const mine = dm ? null : pcs.find((f) => names(f).includes(low(name))) || pcs.find((f) => names(f).some((n) => n.split(/\s+/)[0] === low(name).split(/\s+/)[0])), m = (mine && this.fm(mine)) || {}, one = (x) => plain(Array.isArray(x) ? x.map(plain).filter(Boolean).join(', ') : x || '').replace(/["\\]/g, '').trim(), art = (f, x) => { const l = linkText((x || {}).banner); return (l && l.path) || null; }; // pictures arrive last, so the name is enough
    const V = { name, root, pc: mine ? mine.basename : '', banner: art(mine, m) || 'Althas Banner.jpg', subtitle: [[m.ancestry, m.class].map(one).filter(Boolean).join(' '), one(m.subclass), one(m.community)].filter(Boolean).join(' · ') || 'Everything that is not for the whole party' };
    for (const k of ['class', 'subclass', 'ancestry', 'community', 'domains', 'level', 'player']) V[k] = one(m[k]);
    V.nation = m.nation ? String([].concat(m.nation)[0]).replace(/"/g, '') : '';
    V.others = pcs.filter((f) => f !== mine).map((f) => `- [[${f.basename}]]: `).join('\n') || '- ';
    const sheet = mine ? (await this.app.vault.read(mine)).match(/^```daggerforge-character\n[\s\S]*?\n```/m) : null; V.sheet = sheet ? sheet[0] : '```althas-sheet\n```';
    const fill = (t, v) => t.replace(/\{\{(\w+)\}\}/g, (x, k) => (v[k] === undefined ? x : String(v[k])));
    const copy = async (folder, dest) => {
      await this.ensureFolder(dest);
      for (const c of folder.children) {
        if (c.children) { await copy(c, this.join(dest, c.name)); continue; } if (!(c instanceof TFile)) continue;
        const t = await this.app.vault.read(c), n = c.basename === 'Home (private)' ? `Home (${name}).md` : fill(c.name, Object.assign({}, V, { name: safeName(name) }));
        if (!this.app.vault.getAbstractFileByPath(this.join(dest, n))) await this.app.vault.create(this.join(dest, n), fill(t, V));
      }
    };
    if (dm) V.nations = this.plugin.frame.table();
    const own = dm && this.app.vault.getAbstractFileByPath(this.join(shared, '99 System/Setup/DM Starter'));
    await copy(own && own.children ? own : starter, root);
    if (dm && own) await this.plugin.frame.seed(root); else if (!dm) for (const sub of ['NPCs', 'Live']) await this.ensureFolder(this.join(root, sub));
    this.s.privateFolder = root; await this.plugin.saveSettings();
    new Notice(`Your private area "${name}" is ready.${this.s.shareDm ? ' Only you and the DM can see it.' : ' Only you can see it.'}`, 8000);
    this.open(this.join(root, `Home (${name}).md`));
  }
  // the welcome note of the starter pack goes to the trash once everything is set up; a note with own text in it stays
  async dropWelcome() {
    const V = this.app.vault, get = () => V.getAbstractFileByPath('START HIER.md'); if (!(get() instanceof TFile)) return;
    const done = () => { const r = this.privateRoot(), y = this.plugin.sync; return this.sharedRoot() !== null && r !== null && !!V.getAbstractFileByPath(r) && !!y && y.status === 'live'; };
    for (let i = 0; i < 720 && !(done() && !document.querySelector('.modal')); i++) { await new Promise((r) => setTimeout(r, 5000)); if (this.plugin._gone) return; }
    const f = get(); if (!done() || !(f instanceof TFile)) return;
    const t = (await V.read(f)).trim(); if (!t.startsWith('# Willkommen bei der Gruppe') || !/\nFertig\. [^\n]*$/.test(t) || t.length > 1600) return;
    const home = this.files().find((x) => x.path.startsWith(this.privateRoot() + '/') && (this.fm(x) || {}).type === 'home');
    for (const l of this.app.workspace.getLeavesOfType('markdown')) if (l.view.file === f && home) await l.openFile(home);
    await V.trash(f, true); new Notice('Setup is done. The note "START HIER" is in the trash now.', 8000);
  }

  // ---------- wiring ----------
  install() {
    const p = this.plugin;
    p.registerMarkdownCodeBlockProcessor('althas-stats', (src, el, ctx) => this.statsBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-hero', (src, el, ctx) => this.heroBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-nav', (src, el, ctx) => this.navBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-actions', (src, el) => this.actionsBlock(src, el));
    p.addCommand({ id: 'new-thing', name: 'Create something new (person, place, quest, rumor …)', callback: () => this.quickNew() });
    for (const k of Object.keys(KINDS_NEW)) p.addCommand({ id: 'new-' + k, name: kindTitle(k), checkCallback: (chk) => { const ok = !KINDS_NEW[k].priv || (this.privateRoot() !== null && this.privKinds().includes(k)); if (!chk && ok) this.quickNew(k); return ok; } });
    p.addRibbonIcon('plus-circle', 'Althas: create something new', () => this.quickNew());
    p.registerMarkdownPostProcessor((el) => { this.cardIcons(el); setTimeout(() => this.cardIcons(el), 50); });
    // a nation's relations already stand in its header, so the list in the note is only there for the website and for editing
    p.registerMarkdownPostProcessor((el, ctx) => {
      if (this.s.headers === false || (ctx.frontmatter || {}).type !== 'nation') return; const h2 = el.querySelector(':scope > h2'), ul = el.querySelector(':scope > ul');
      if ((h2 && /^relationships$/i.test(h2.textContent.trim())) || (ul && [...ul.children].every((li) => /^(allied|friendly|unfriendly|enemies|nemeses) \(/i.test(li.textContent.trim())))) el.addClass('alt-twice');
    });
    p.addCommand({ id: 'toggle-properties', name: 'Show / hide properties', callback: () => this.toggleProps() });
    p.addCommand({ id: 'fill-properties', name: 'Fill properties from links now', callback: () => this.autoProps() });
    p.addCommand({ id: 'start-live-notes', name: 'Start live notes for tonight', callback: () => this.startLive() });
    p.addCommand({ id: 'finish-session', name: 'Finish session (live notes → session note)', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(); const ok = f && (this.fm(f) || {}).type === 'live'; if (!chk && ok) this.finishSession(f); return !!ok; } });
    p.addCommand({ id: 'publish-website', name: 'Publish website now', callback: () => this.publishWebsite(true) });
    p.addCommand({ id: 'sync-relations', name: 'Add new people to the relations canvas', callback: () => this.syncRelations() });
    p.addRibbonIcon('zap', 'Althas: start live notes', () => this.startLive());
    p.addRibbonIcon('sliders-horizontal', 'Althas: show / hide properties', () => this.toggleProps());
    this.app.workspace.onLayoutReady(() => {
      this.initHeaders();
      p.registerEvent(this.app.vault.on('create', (f) => { this.classifyNew(f).catch(console.error); }));
      p.registerEvent(this.app.metadataCache.on('changed', (f) => { this.autoFlag(f).catch(console.error); this.queueAutoProps(); clearTimeout(this._relT); this._relT = setTimeout(() => this.syncRelations().catch(console.error), 6000); }));
      setTimeout(async () => {
        await this.settle(25000);
        try { await this.ensurePrivateArea(); } catch (e) { console.error(e); }
        this.dropWelcome().catch(console.error);
        if (this.plugin.sync && this.plugin.sync.on) this.plugin.sync.deskWork();
        for (const f of this.files()) await this.autoFlag(f).catch(() => {});
        this.syncRelations().catch(console.error);
        this.autoProps().catch(console.error);
      }, 4000);
      p.registerInterval(window.setInterval(() => { if (this.s.autoPublish !== false) this.publishWebsite(false).catch(console.error); }, 20 * 60 * 1000));
    });
  }
}

class DateModal extends Modal {
  constructor(c, kind) { super(c.app); this.c = c; this.kind = kind; }
  onOpen() {
    const el = this.contentEl; el.addClass('alf-sell'); const c = this.c; let get, clear = null;
    {
      h('h3', '', el, 'What day is it in Althas?'); const cur = dayIdx(c.todayIngame()), k = cur === null ? 5 * 360 : cur, y0 = Math.floor(k / 360), m0 = Math.floor((k - y0 * 360) / 30), d0 = k - y0 * 360 - m0 * 30 + 1;
      const r = h('div', 'alf-date', el), d = h('input', '', r), m = h('select', 'dropdown', r), y = h('input', '', r); d.type = y.type = 'number'; d.min = 1; d.max = 30; d.value = d0; y.value = y0; MONTHS.forEach((n, i) => { const o = h('option', '', m, n); o.value = i + 1; }); m.value = m0 + 1; h('span', '', r, 'AA');
      get = async () => { const D = Number(d.value), Y = Number(y.value); if (!(D >= 1 && D <= 30) || !Number.isInteger(D) || !Number.isInteger(Y) || y.value === '') { new Notice('A day from 1 to 30 and a year, please'); return false; } await c.setTodayIngame(`${Y}-${String(m.value).padStart(2, '0')}-${String(D).padStart(2, '0')}`); };
    }
    const row = h('div', 'alf-date', el), ok = h('button', 'mod-cta', row, 'Save'); if (clear) { const x = h('button', '', row, 'No date'); x.onclick = () => clear().catch(console.error); }
    const save = async () => { try { if ((await get()) !== false) this.close(); } catch (e) { console.error(e); new Notice('Could not save the date'); } }; ok.onclick = save; el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); save(); } });
  }
  onClose() { this.contentEl.empty(); }
}

class FinishModal extends Modal {
  constructor(app, v) { super(app); this.v = Object.assign({}, v); }
  ask() { return new Promise((res) => { this.res = res; this.open(); }); }
  onOpen() {
    const { contentEl: c, v } = this; c.addClass('alt-finish');
    c.createEl('h2', { text: 'Finish session' });
    const n = (k) => (v.counts[k] || []).length;
    const sum = c.createDiv({ cls: 'alt-finish-sum' });
    const people = [...new Set((v.counts.people || []).flatMap(linksIn))].length;
    sum.setText(`${n('people')} people lines (${people} linked) · ${n('places')} places · ${n('leads')} leads · ${n('questions')} questions · ${n('quotes')} quotes${v.trader ? ` · private: ${n('rumors')} rumors, ${n('favours')} favours` : ''}`);
    new Setting(c).setName('Session number').addText((t) => t.setValue(String(v.num)).onChange((x) => (v.num = x)));
    new Setting(c).setName('Title').setDesc('Short, e.g. "The empty carriage"').addText((t) => t.setValue(v.title).onChange((x) => (v.title = x)));
    let dl;
    new Setting(c).setName('In-game date at the end').setDesc('year-month-day').addText((t) => { t.setValue(v.date).onChange((x) => { v.date = x; dl.setText(fmtDay(x) || '?'); }); }).then((s) => { dl = s.descEl.createDiv({ cls: 'alt-finish-date', text: fmtDay(v.date) }); });
    new Setting(c).setName('One-line summary').addTextArea((t) => { t.setPlaceholder('We found the carriage – Clover was gone.').onChange((x) => (v.summary = x)); t.inputEl.rows = 2; });
    new Setting(c).setName('Next session (real date)').setDesc('Optional – shows up on the dashboards and in the reminder.').addText((t) => { t.inputEl.type = 'date'; t.onChange((x) => (v.next = x)); });
    c.createDiv({ cls: 'alt-finish-note', text: 'People, places, leads, loot, quotes and questions go to the party (Shared). ' + (v.trader ? 'Rumors and favours become private notes in your own folder.' : '"Just for me" stays in your live notes.') });
    new Setting(c).addButton((b) => b.setButtonText('Cancel').onClick(() => this.close())).addButton((b) => b.setCta().setButtonText('Sort everything').onClick(() => { if (dayIdx(v.date) === null) { new Notice('In-game date like 5-01-12'); return; } this.done = true; this.close(); this.res(v); }));
  }
  onClose() { this.contentEl.empty(); if (!this.done) this.res(null); }
}

// First start: the name, and openly whether the DM may see the private area (on unless switched off)
class WhoModal extends Modal {
  constructor(app, scheme, done) { super(app); this.scheme = scheme; this.done = done; this.share = true; this.name = ''; }
  onOpen() {
    const c = this.contentEl; this.modalEl.addClass('alx-modal'); this.titleEl.setText('Who are you?'); let row, err;
    const ok = () => { const n = this.name.trim(); if (!n) { err.setText('Type a name first.'); return; } this.res = { name: n, share: this.share }; this.close(); };
    const input = c.createEl('input', { type: 'text', cls: 'alx-who', placeholder: "Your character's name, or DM" });
    input.oninput = () => { this.name = input.value; row.settingEl.toggle(!/^\s*(dm|gm)\s*$/i.test(this.name)); }; input.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ok(); } };
    c.createEl('p', { cls: 'alx-soft', text: 'You get a private area with this name.' });
    row = new Setting(c).setName('Share it with the DM').setDesc('The DM can read and write in your private area. The other players never see it.').addToggle((t) => t.setValue(true).onChange((v) => { this.share = v; }));
    c.createEl('p', { cls: 'alx-soft', text: 'Pick your colours. You can change them any time.' }); this.scheme.picker(c);
    err = c.createDiv({ cls: 'alx-err' }); new Setting(c).addButton((b) => b.setButtonText('OK').setCta().onClick(ok)); setTimeout(() => input.focus(), 30);
  }
  onClose() { this.done(this.res || null); }
}
