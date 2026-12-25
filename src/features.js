// ===================== Althas features: burning banners, intro, letters, fog, courier, moods, posters, achievements, market, relations =====================
const NATION_STYLE = {
  Armada: { color: '#4fb8c4', icon: 'anchor', mood: 'spray' }, Hilltop: { color: '#e6c36a', icon: 'church', mood: 'motes' },
  Jesthaen: { color: '#8cc46f', icon: 'landmark', mood: 'leaves' }, Polaris: { color: '#8ab8ff', icon: 'snowflake', mood: 'snow' },
  Voldaen: { color: '#e0677b', icon: 'crown', mood: 'embers' },
};
const nationStyle = (n) => NATION_STYLE[n] || { color: '#cba6f7', icon: 'flag', mood: null };
const RELS = [
  ['allied', 'Allied', '#a6e3a1', ''], ['friendly', 'Friendly', '#89dceb', ''], ['unfriendly', 'Unfriendly', '#f9e2af', '7 6'],
  ['enemies', 'Enemies', '#fab387', '3 6'], ['nemeses', 'Nemeses', '#f38ba8', '12 5'],
];
const TENSION = [[0, 'calm'], [1, 'uneasy'], [3, 'tense'], [5, 'smouldering'], [7, 'burning'], [9, 'at war']];
const tensionWord = (t) => TENSION.filter(([n]) => t >= n).pop()[1];
const plain = (s) => String(s || '').replace(/!?\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
const seeded = (s) => { let x = 2166136261; for (const c of String(s)) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; }; };
const num = (v) => { const m = String(v === undefined || v === null ? '' : v).match(/\d+(?:[.,]\d+)?/); return m ? Number(m[0].replace(',', '.')) : 0; };
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');

class Features {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; }
  get s() { return this.plugin.settings; }
  // ---------- small helpers ----------
  // draws only while the element is on screen and Obsidian is the window in use, stops for good once it is removed
  loop(node, fps, draw) {
    const win = node.win || window, still = win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches, born = performance.now();
    let seen = false, on = false, ever = false;
    const end = () => { io.disconnect(); win.removeEventListener('focus', go); }, gone = () => this.dead || this.plugin._gone || (!node.isConnected && (ever || performance.now() - born > 8000));
    const tick = (t) => {
      on = false; if (gone()) { end(); return; } if (node.isConnected) ever = true; if (!seen) return;
      draw(t); if (!still && node.ownerDocument.hasFocus()) { on = true; win.setTimeout(() => win.requestAnimationFrame(tick), 1000 / fps - 6); }
    };
    const go = () => { if (gone()) { end(); return; } if (seen && !on) { on = true; win.requestAnimationFrame(tick); } };
    const io = new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; go(); }); io.observe(node); win.addEventListener('focus', go);
  }
  image(src, cb) { if (!src) return null; const im = new Image(); im.onload = () => cb && cb(im); im.src = src; return im; }
  sharedOf(type) { const r = this.c.sharedRoot(); if (r === null) return []; return this.c.files().filter((f) => f.path.startsWith(r + '/') && !this.c.isTemplate(f) && !/99 System\//.test(f.path) && (this.c.fm(f) || {}).type === type); }
  privateOf(type, from) { const r = from ? this.c.rootFor(from) : this.c.privateRoot(); if (r === null) return []; return this.c.filesIn(r).filter((f) => (this.c.fm(f) || {}).type === type); }
  nations() { return this.sharedOf('nation').sort((a, b) => a.basename.localeCompare(b.basename)); }
  linkNames(v) { return asList(v).map((x) => (linkText(x) || { path: String(x) }).path.split('/').pop().trim()).filter(Boolean); }
  nationOf(f, fm, depth) {
    if (!f || !fm) return null; if (fm.type === 'nation') return f.basename;
    if ((depth || 0) > 1) return null;
    for (const v of [fm.nation, ...asList(fm.faction), fm.location, fm.npc, ...asList(fm.about)]) {
      if (!v || !String(v).trim()) continue; const g = this.c.resolve(v, f.path); if (!g || g.path === f.path) continue;
      const n = this.nationOf(g, this.c.fm(g), (depth || 0) + 1); if (n) return n;
    }
    return null;
  }
  // tension 0-10: set by hand, or guessed from how many enemies a nation has
  tension(f) {
    const fm = this.c.fm(f) || {}; const v = fm.tension;
    if (v !== undefined && v !== null && v !== '' && !isNaN(Number(v))) return { t: Math.max(0, Math.min(10, Math.round(Number(v)))), set: true };
    return { t: Math.min(10, asList(fm.enemies).length + 2 * asList(fm.nemeses).length), set: false };
  }
  portraitOf(f) { const fm = this.c.fm(f) || {}; return this.c.imgFor(fm.portrait, f.path) || this.c.embeddedImage(f, 'portrait'); }
  live(el, ctx, render) {
    render(); const child = new obsidian.MarkdownRenderChild(el); let t;
    child.registerEvent(this.app.metadataCache.on('resolved', () => { clearTimeout(t); t = setTimeout(render, 700); })); ctx.addChild(child);
  }
  go(f, e) { this.app.workspace.openLinkText(typeof f === 'string' ? f : f.path, '', !!(e && (e.metaKey || e.ctrlKey))); }
  conf(source) { const o = { lines: [] }; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) { const k = m[1].toLowerCase(); o[k] = m[2]; o.lines.push([k, m[2]]); } }); return o; }
  initials(name) { return String(name).split(/\s+/).filter((w) => /^[A-ZÄÖÜ]/.test(w)).slice(0, 2).map((w) => w[0]).join('') || String(name).slice(0, 2); }
  face(parent, f, cls) {
    const d = h('div', 'alf-face ' + (cls || ''), parent), p = this.portraitOf(f);
    if (p) d.style.backgroundImage = `url("${p}")`; else { d.textContent = this.initials(f.basename); d.style.setProperty('--h', hue(f.basename)); d.classList.add('is-initials'); }
    return d;
  }
  // bullets of one "## Section" of a note (callouts and empty bullets are skipped)
  bullets(text, re) {
    const out = []; let on = false;
    for (const l of String(text).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n')) {
      const m = l.match(/^#{1,6}\s+(.*)$/); if (m) { on = re.test(m[1]); continue; }
      const b = on && l.match(/^\s*[-*]\s+(?:\[.\]\s+)?(.*\S)\s*$/); if (b) out.push(plain(b[1]));
    }
    return out;
  }
  async quotes() {
    const f = this.c.files().find((x) => x.basename === 'Quotes'); if (!f) return [];
    return (await this.app.vault.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').filter((l) => /^\s*[-*] \S/.test(l) && l.trim().length > 4).map((l) => l.replace(/^\s*[-*] /, '').replace(/\s*\(\[\[[^\]]+\]\]\)\s*$/, '')).map(plain);
  }
  async openQuestions() {
    const f = this.c.files().find((x) => x.basename === 'Open Questions'); if (!f) return [];
    return (await this.app.vault.cachedRead(f)).split('\n').map((l) => l.match(/^\s*[-*] \[ \]\s+(\S.*)$/)).filter(Boolean).map((m) => plain(m[1]).replace(/\s*\([^)]*\)\s*$/, ''));
  }

  // ---------- 1. five burning banners: ```althas-banners ----------
  bannersBlock(source, el, ctx) {
    const box = h('div', 'alf-banners', el); let sig = '';
    this.live(el, ctx, () => {
      const list = this.nations(); const s = JSON.stringify(list.map((f) => [f.path, this.tension(f), (this.c.fm(f) || {}).banner])); if (s === sig) return; sig = s;
      box.innerHTML = ''; if (!list.length) { box.textContent = 'No nation notes found.'; return; }
      for (const f of list) this.oneBanner(box, f);
    });
  }
  oneBanner(box, f) {
    const { t, set } = this.tension(f), st = nationStyle(f.basename);
    const w = h('div', 'alf-banner', box); w.style.setProperty('--nat', st.color);
    const cv = h('canvas', 'alf-flag', w); cv.width = 300; cv.height = 472; cv.title = `${f.basename} – open`; cv.onclick = (e) => this.go(f, e);
    setIco(h('div', 'alf-crest', w), st.icon);
    h('div', 'alf-banner-name', w, f.basename);
    const row = h('div', 'alf-banner-row', w);
    const less = h('button', 'alf-step', row, '@minus'), word = h('span', 'alf-word', row, `${tensionWord(t)} · ${t}`), more = h('button', 'alf-step', row, '@plus');
    less.title = 'Tension down'; more.title = 'Tension up'; word.title = set ? 'Tension 0 (calm) to 10 (war)' : 'Guessed from its enemies – press + or − to set it yourselves';
    if (!set) word.classList.add('is-guess');
    const step = (d) => (e) => { e.preventDefault(); e.stopPropagation(); const n = Math.max(0, Math.min(10, t + d)); this.app.fileManager.processFrontMatter(f, (x) => { x.tension = n; }).catch(console.error); };
    less.onclick = step(-1); more.onclick = step(1); less.disabled = t <= 0; more.disabled = t >= 10;
    this.burn(cv, this.c.bannerFor(f, this.c.fm(f) || {}, 'nation'), st.color, t, f.basename);
  }
  burn(cv, src, color, t, seed) {
    const Q = 2, W = cv.width / Q, H = cv.height / Q, g = cv.getContext('2d'), rnd = seeded(seed); g.scale(Q, Q);
    const flag = document.createElement('canvas'); flag.width = W * Q; flag.height = H * Q; flag.getContext('2d').scale(Q, Q); const cloth = document.createElement('canvas'); cloth.width = flag.width; cloth.height = flag.height;
    // jagged edge the fire has eaten into the cloth
    const n = 31, jag = Array.from({ length: n }, () => rnd()), edgeAt = (x) => { const p = (x / W) * (n - 1), i = Math.min(n - 2, Math.floor(p)), k = p - i; return jag[i] * (1 - k) + jag[i + 1] * k; };
    const eaten = t <= 0 ? 0 : 14 + t * 13, edge = [];
    const bottom = (x) => H - 8 - 26 * (1 - Math.abs(x / W - 0.5) * 2) * (t > 5 ? 0 : 1); // swallowtail
    for (let x = 0; x <= W; x++) edge.push(Math.min(bottom(x), H - 8 - eaten - (edgeAt(x) - 0.5) * (t ? 16 + t * 3 : 0)));
    const paint = (im) => {
      const f = flag.getContext('2d'); f.clearRect(0, 0, W, H); f.save();
      f.beginPath(); f.moveTo(5, 9); f.lineTo(W - 5, 9); for (let x = W - 5; x >= 5; x--) f.lineTo(x, edge[x]); f.closePath(); f.clip();
      f.fillStyle = color; f.fillRect(0, 0, W, H);
      if (im) { const k = Math.max(W / im.width, H / im.height), iw = im.width * k, ih = im.height * k; f.globalAlpha = 0.82; f.drawImage(im, (W - iw) / 2, (H - ih) / 2, iw, ih); f.globalAlpha = 1; }
      f.fillStyle = color; f.globalAlpha = 0.3; f.fillRect(0, 0, W, H); f.globalAlpha = 1;
      const sh = f.createLinearGradient(0, 0, W, 0); for (let i = 0; i <= 6; i++) sh.addColorStop(i / 6, i % 2 ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.24)'); f.fillStyle = sh; f.fillRect(0, 0, W, H);
      f.strokeStyle = color; f.lineWidth = 7; f.strokeRect(5, 9, W - 10, H);
      if (t > 0) for (let x = 0; x <= W; x += 2) { const y = edge[x], c = f.createLinearGradient(0, y - 34, 0, y); c.addColorStop(0, 'rgba(12,6,4,0)'); c.addColorStop(1, 'rgba(12,6,4,.95)'); f.fillStyle = c; f.fillRect(x, y - 34, 2, 35); }
      f.restore();
      f.fillStyle = '#6b4a2c'; f.fillRect(0, 3, W, 7); f.fillStyle = '#d9b36c'; f.beginPath(); f.arc(4, 6.5, 4, 0, 7); f.arc(W - 4, 6.5, 4, 0, 7); f.fill();
      const c = cloth.getContext('2d'); c.clearRect(0, 0, cloth.width, cloth.height); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 12; c.shadowOffsetY = 8; c.drawImage(flag, 0, 0); // the shadow is painted once, not on every frame
    };
    paint(null);
    const fw = 50, fh = 79, heat = new Float32Array(fw * fh), fire = document.createElement('canvas'); fire.width = fw; fire.height = fh; const fg = fire.getContext('2d'), px = fg.createImageData(fw, fh);
    const glow = document.createElement('canvas'); glow.width = 10; glow.height = 16; const gg = glow.getContext('2d'), col = Array.from({ length: fw }, (_, x) => edge[Math.round((x / fw) * W)] / 3);
    const cool = 0.16 - t * 0.0085, top = Math.max(0, Math.floor(Math.min(...col)) - 16); let sparks = [];
    const step = () => {
      for (let x = 0; x < fw; x++) { const ey = Math.min(fh - 1, Math.round(col[x])); const on = x > 2 && x < fw - 3 && Math.random() < 0.35 + t * 0.065; const k = ey * fw + x, seed = heat[k] * 0.6 + 0.4 * (on ? 1.15 : 0.35); for (let y = ey - 1; y < fh; y++) heat[y * fw + x] = x < 2 || x > fw - 3 ? 0 : Math.min(1, seed); }
      for (let y = 0; y < fh - 1; y++) for (let x = 0; x < fw; x++) { const v = heat[(y + 1) * fw + Math.max(0, Math.min(fw - 1, x + Math.floor(Math.random() * 3) - 1))]; if (v > 0 || heat[y * fw + x] > 0) { const ey = col[x]; if (y < Math.round(ey) - 1) heat[y * fw + x] = Math.max(0, v - Math.random() * cool); } }
    };
    const draw = (time) => {
      g.clearRect(0, 0, W, H);
      const sway = Math.sin(time / 1500 + jag[0] * 6) * 1.6;
      for (let y = 0; y < H; y += 4) g.drawImage(cloth, 0, y * Q, W * Q, 4 * Q, Math.sin(time / 700 + y / 38) * 1.5 * (y / H) + sway * (y / H), y, W, 4);
      if (t <= 0) return;
      step();
      for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) { // softened here on the small picture, far cheaper than a blur on the big one
        const i = y * fw + x; let v = 0; const m = Math.min(1, col[x] + 2.4 - y); if (m > 0) { const l = x ? i - 1 : i, q = x < fw - 1 ? i + 1 : i, u = y ? -fw : 0, d = y < fh - 1 ? fw : 0; v = (heat[i] * 4 + (heat[l] + heat[q] + heat[i + u] + heat[i + d]) * 2 + heat[l + u] + heat[q + u] + heat[l + d] + heat[q + d]) / 16 * m; }
        const j = i * 4; px.data[j] = Math.min(255, 330 * v); px.data[j + 1] = 188 * v * v; px.data[j + 2] = 62 * v * v * v * v; px.data[j + 3] = v < 0.1 ? 0 : Math.min(225, 300 * (v - 0.1));
      }
      fg.putImageData(px, 0, 0); gg.clearRect(0, 0, 10, 16); gg.drawImage(fire, 0, 0, 10, 16); fg.globalCompositeOperation = 'lighter'; fg.globalAlpha = 0.3; fg.drawImage(glow, 0, -1, fw, fh); fg.globalAlpha = 1; fg.globalCompositeOperation = 'source-over';
      g.save(); g.globalCompositeOperation = 'lighter'; g.drawImage(fire, 0, top, fw, fh - top, 0, top * 3, W, (fh - top) * 3); // only the part that burns
      if (Math.random() < t * 0.05) { const x = 12 + Math.random() * (W - 24); sparks.push({ x, y: edge[Math.round(x)], v: 0.8 + Math.random() * 1.6, l: 1 }); }
      sparks = sparks.filter((q) => q.l > 0); for (const q of sparks) { q.y -= q.v; q.x += Math.sin(q.y / 9) * 0.5; q.l -= 0.014; g.fillStyle = `rgba(255,${150 + 80 * q.l | 0},80,${q.l})`; g.fillRect(q.x, q.y, 1.8, 1.8); }
      g.restore();
    };
    this.image(src, (im) => { paint(im); draw(performance.now()); });
    if (t > 0) for (let i = 0; i < 26; i++) step(); draw(0);
    this.loop(cv, 18, draw);
  }

  // ---------- 2. "Previously on ..." ----------
  async introSlides() {
    const c = this.c, art = (n) => c.art(n) || c.art('Althas'), home = c.files().find((f) => f.basename === 'Home (Party)');
    const sess = c.sessions(), last = sess[sess.length - 1], S = [];
    S.push({ bg: art('Althas'), kicker: 'Previously on', big: 'Five Banners Burning' });
    if (last) {
      const text = await this.app.vault.cachedRead(last.f), fm = last.fm, bg = c.bannerFor(last.f, fm, 'session');
      S.push({ bg, kicker: fmtDay(fm['fc-date']) || 'Last time', big: last.f.basename, sub: plain(fm.summary) });
      const happened = this.bullets(text, /what happened|recap|passiert/i).filter((x) => x !== plain(fm.summary)).slice(0, 5);
      const arts = ['Campaign Start', 'Night Quay', 'Parlay Point', 'Breakwater Sound', 'Lightning Valley'];
      happened.forEach((x, i) => S.push({ bg: art(arts[i % arts.length]), text: x }));
      const met = asList(fm.npcs).map((n) => c.resolve(n, last.f.path)).filter(Boolean).slice(0, 5); if (met.length) S.push({ bg: art('People'), kicker: 'You met', faces: met });
    }
    const hot = this.nations().filter((f) => this.tension(f).set).map((f) => ({ f, t: this.tension(f).t })).sort((a, b) => b.t - a.t)[0];
    if (hot && hot.t > 0) S.push({ bg: c.bannerFor(hot.f, c.fm(hot.f), 'nation'), kicker: 'The banners', big: `${hot.f.basename} is ${tensionWord(hot.t)}` });
    const q = (await this.openQuestions()).slice(0, 4); if (q.length) S.push({ bg: art('Open Questions'), kicker: 'Still unanswered', list: q });
    const quotes = await this.quotes(); if (quotes.length) S.push({ bg: art('Quotes'), quote: quotes[Math.floor(Math.random() * quotes.length)] });
    const next = last ? last.n + 1 : 0;
    S.push({ bg: art('Five Banners'), kicker: 'And now', big: `Session ${String(next).padStart(2, '0')}`, sub: (home && (c.fm(home) || {}).campaign) || '', end: true });
    return S;
  }
  async playIntro() {
    if (this._intro) return; this._intro = true;
    let S; try { S = await this.introSlides(); } catch (e) { this._intro = false; throw e; }
    const o = h('div', 'alf-intro', document.body); o.tabIndex = 0; const stage = h('div', 'alf-stage', o);
    const bars = h('div', 'alf-intro-bars', o); const B = S.map(() => h('i', '', h('span', '', bars)));
    const x = h('button', 'alf-intro-x', o, '@x'); x.title = 'Close (Esc)'; const pause = h('button', 'alf-intro-x is-pause', o, '@pause'); pause.title = 'Pause (Space)';
    let i = -1, timer, paused = false;
    const close = () => { clearTimeout(timer); document.removeEventListener('keydown', key, true); o.classList.add('is-out'); setTimeout(() => o.remove(), 500); this._intro = false; };
    const arm = () => { clearTimeout(timer); if (!paused && !S[i].end) timer = setTimeout(() => show(i + 1), S[i].dur); };
    const show = (n) => {
      if (n >= S.length) { close(); return; } if (n < 0) n = 0; i = n; const s = S[i];
      const words = [s.big, s.sub, s.text, s.quote, ...(s.list || [])].join(' ').split(/\s+/).length; s.dur = Math.max(5000, 2600 + words * 330);
      [...stage.children].forEach((k) => { k.classList.remove('is-in'); setTimeout(() => k.remove(), 1400); });
      const d = h('div', 'alf-slide' + (i % 2 ? ' is-alt' : ''), stage); const bg = h('div', 'alf-slide-bg', d); if (s.bg) bg.style.backgroundImage = `url("${s.bg}")`; bg.style.animationDuration = s.dur + 3000 + 'ms';
      const b = h('div', 'alf-slide-body', d);
      if (s.kicker) h('div', 'alf-kicker', b, s.kicker); if (s.big) h('div', 'alf-big', b, s.big); if (s.sub) h('div', 'alf-sub', b, s.sub);
      if (s.text) h('div', 'alf-text', b, s.text); if (s.quote) h('div', 'alf-quote', b, s.quote);
      (s.list || []).forEach((t, k) => { h('div', 'alf-line', b, t).style.animationDelay = 0.5 + k * 0.7 + 's'; });
      if (s.faces) { const r = h('div', 'alf-faces', b); s.faces.forEach((f) => { const w = h('div', '', r); this.face(w, f); h('div', 'alf-face-name', w, f.basename); }); }
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-in')));
      B.forEach((q, k) => { q.style.transition = 'none'; q.style.width = k < i ? '100%' : '0'; }); void B[i].offsetWidth; if (!paused) { B[i].style.transition = `width ${s.dur}ms linear`; B[i].style.width = '100%'; }
      arm();
    };
    const toggle = () => { paused = !paused; setIco(pause, paused ? 'play' : 'pause'); if (paused) { clearTimeout(timer); const w = getComputedStyle(B[i]).width; B[i].style.transition = 'none'; B[i].style.width = w; } else if (S[i].end) return; else show(i + 1); };
    const key = (e) => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight' || e.key === 'Enter') show(i + 1); else if (e.key === 'ArrowLeft') show(i - 1); else if (e.key === ' ') toggle(); else return; e.preventDefault(); e.stopPropagation(); };
    document.addEventListener('keydown', key, true);
    x.onclick = (e) => { e.stopPropagation(); close(); }; pause.onclick = (e) => { e.stopPropagation(); toggle(); }; stage.onclick = () => show(i + 1);
    o.focus(); show(0);
  }

  // ---------- 3. sealed letters (type: letter) ----------
  letterState(fm) { return fm.sealed === true ? 'sealed' : fm.opened_by ? 'open' : 'draft'; }
  letterHeader(f, fm, box) {
    const st = this.letterState(fm), nat = this.linkNames(fm.nation)[0], ns = nationStyle(nat);
    const set = (fn) => this.app.fileManager.processFrontMatter(f, fn).catch((e) => { console.error(e); new Notice('Could not change the letter'); });
    if (st === 'draft') {
      const r = h('div', 'alf-draft', box); h('span', 'alf-draft-l', r, 'Seal of');
      for (const n of [...this.nations().map((x) => x.basename), '']) {
        const s = nationStyle(n), b = h('button', 'alf-sealpick' + ((nat || '') === n ? ' is-on' : ''), r); b.style.setProperty('--nat', s.color); setIco(b, n ? s.icon : 'feather'); b.title = n || 'No nation';
        b.onclick = (e) => { e.preventDefault(); set((q) => { q.nation = n ? `[[${n}]]` : ''; }); };
      }
      const root = this.c.sharedRoot(), priv = root !== null && !f.path.startsWith(root + '/'), go = h('button', 'mod-cta alf-sealbtn', r, priv ? '@send Seal and give to the party' : '@stamp Seal the letter'); go.onclick = (e) => { e.preventDefault(); set((q) => { q.sealed = true; delete q.opened_by; delete q.opened_on; }).then(async () => { if (!priv) return; const dir = this.c.join(root, '04 Quests & Plans/Letters'); await this.c.ensureFolder(dir); await this.app.fileManager.renameFile(f, this.c.uniquePath(dir, f.basename)); new Notice('The letter is with the party now.'); }).catch(console.error); };
      return;
    }
    if (st === 'open') { h('div', 'alf-opened', box, `Opened by ${plain(fm.opened_by)}${fm.opened_on ? ' · ' + fm.opened_on : ''}`); return; }
    const env = h('div', 'alf-env', box); env.style.setProperty('--nat', ns.color); h('div', 'alf-env-paper', env); h('div', 'alf-env-back', env); h('div', 'alf-env-flap', env);
    const to = h('div', 'alf-env-to', env); h('small', '', to, 'To'); h('div', '', to, plain(fm.to) || 'The party');
    const seal = h('button', 'alf-seal', env); seal.title = 'Break the seal'; for (const k of ['l', 'r']) { const half = h('span', 'alf-half is-' + k, seal); setIco(half, nat ? ns.icon : 'feather'); }
    h('div', 'alf-env-hint', box, 'Click the seal to break it – then everyone can read the letter.');
    seal.onclick = (e) => { e.preventDefault(); if (env.classList.contains('is-breaking')) return; env.classList.add('is-breaking'); setTimeout(() => set((q) => { q.sealed = false; q.opened_by = this.s.userName || 'someone'; q.opened_on = today(); }), 1900); };
  }

  // ---------- 5. the Althas Courier: ```althas-courier ----------
  courierBlock(source, el, ctx) {
    const cfg = this.conf(source), box = h('div', 'alf-paper', el); let at = null, run = 0;
    const render = async () => {
      const my = ++run, sess = this.c.sessions(); if (!sess.length) { box.textContent = 'The first edition appears after the first session.'; return; }
      if (at === null || at >= sess.length) at = sess.length - 1; const S = sess[at], fm = S.fm, text = await this.app.vault.cachedRead(S.f), quotes = await this.quotes(); if (my !== run) return;
      const rnd = seeded('courier' + S.n), pick = (a) => a[Math.floor(rnd() * a.length)];
      box.innerHTML = '';
      const top = h('div', 'alf-paper-top', box); h('span', '', top, `No. ${S.n + 1}`); h('span', '', top, fmtDay(fm['fc-date']) || (fm.date ? `Printed ${fm.date}` : '')); h('span', '', top, 'Price: one copper');
      h('div', 'alf-mast', box, cfg.name || 'The Althas Courier'); h('div', 'alf-motto', box, cfg.motto || 'All the news the five nations would rather not see printed');
      const lead = h('div', 'alf-lead', box); const title = plain(fm.headline) || S.f.basename.replace(/^Session \d+\s*[–-]\s*/, ''); const hd = h('div', 'alf-head', lead, title); hd.onclick = (e) => this.go(S.f, e);
      if (fm.summary) h('div', 'alf-deck', lead, plain(fm.summary));
      const cols = h('div', 'alf-cols', box); const img = this.c.bannerFor(S.f, fm, 'session'); if (img) { const p = h('div', 'alf-photo', cols); p.style.backgroundImage = `url("${img}")`; }
      const art = (hdl, body, cls) => { const a = h('div', 'alf-art ' + (cls || ''), cols); h('div', 'alf-art-h', a, hdl); (Array.isArray(body) ? body : [body]).forEach((b) => h('p', '', a, b)); return a; };
      const news = this.bullets(text, /what happened|passiert|political shifts/i);
      const brief = [];
      news.slice(0, 6).forEach((n) => { const cut = n.split(/\s[–—-]\s|[:;,.!?]\s?|\s(?:and|but|before|after|because|while|when|until|und|aber|weil|bevor|nachdem)\s/)[0]; if (cut.length < n.length - 3 && cut.split(' ').length > 1 && cut.split(' ').length < 11) art(cut[0].toUpperCase() + cut.slice(1), n); else brief.push(n); }); if (brief.length) art('In brief', brief);
      const nat = this.nations().filter((f) => this.tension(f).set).map((f) => `${f.basename}: ${tensionWord(this.tension(f).t)}`); if (at === sess.length - 1 && nat.length) art('The state of the banners', nat);
      const miss = this.sharedOf('npc').filter((f) => /missing/i.test((this.c.fm(f) || {}).status || '')); if (miss.length && at === sess.length - 1) miss.slice(0, 2).forEach((f) => art('Have you seen this person?', `${f.basename}${this.c.fm(f).role ? ', ' + plain(this.c.fm(f).role).replace(/^./, (x) => x.toLowerCase()) : ''}. Word to the editor, discretion assured.`, 'is-boxed'));
      const people = [...asList(fm.npcs).map((x) => (linkText(x) || {}).alias).filter(Boolean), ...this.sharedOf('pc').map((f) => f.basename)], who = () => pick(people.length ? people : ['a certain broker']), land = () => pick(this.nations().map((f) => f.basename).concat(this.nations().length ? [] : ['Armada']));
      const own = cfg.lines.filter(([k]) => k === 'gossip').map(([, v]) => { const m = v.match(/^(\d+)\s*\|\s*(.*)$/); return m ? (Number(m[1]) === S.n ? m[2] : null) : v; }).filter(Boolean);
      const T = [() => `A reader insists that ${who()} is in fact two people sharing one coat.`, () => `${who()} was allegedly banned from three taverns in ${land()} for winning at cards.`, () => `Fishmongers in ${land()} report a smell of treason. It may also be the fish.`, () => `${who()} is said to have proposed to a lighthouse. The lighthouse declined.`, () => `An astrologer from ${land()} predicts war, rain or a good harvest.`, () => `Sources close to nobody claim ${who()} owns a second, better hat.`];
      const g = []; while (g.length < 2 && T.length) g.push(T.splice(Math.floor(rnd() * T.length), 1)[0]()); art('Unconfirmed gossip', [...own, ...g], 'is-gossip');
      if (quotes.length) { const a = h('div', 'alf-art alf-pull', cols); h('p', '', a, quotes[Math.floor(rnd() * quotes.length)]); }
      if (sess.length > 1) { const nav = h('div', 'alf-paper-nav', box); const b = (t, d) => { const x = h('button', '', nav, t); x.disabled = at + d < 0 || at + d >= sess.length; x.onclick = () => { at += d; render(); }; }; b('@chevron-left Older edition', -1); b('@chevron-right Newer edition', 1); }
    };
    this.live(el, ctx, () => { render().catch(console.error); });
  }

  // ---------- 6. nation moods ----------
  mood(view, f, fm, box) {
    const n = this.s.moods === false ? null : this.nationOf(f, fm); if (!n || !NATION_STYLE[n]) return; const st = NATION_STYLE[n];
    box.style.setProperty('--alt-acc', rgbOf(st.color)); const b = box.querySelector('.alt-banner'); if (!b) return;
    const cv = h('canvas', 'alf-mood', b), g = cv.getContext('2d'), kind = st.mood, N = { snow: 46, embers: 34, motes: 26, leaves: 16, spray: 30 }[kind];
    const P = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), z: 0.4 + Math.random() * 0.6, p: Math.random() * 6.3 })); let W = 0, H = 0;
    this.loop(cv, 24, (t) => {
      const w = b.clientWidth, hh = b.clientHeight; if (!w) return; if (w !== W || hh !== H) { cv.width = W = w; cv.height = H = hh; } g.clearRect(0, 0, W, H);
      for (const q of P) {
        if (kind === 'snow') { q.y += 0.0022 * q.z; q.x += Math.sin(t / 1400 + q.p) * 0.0006; g.fillStyle = `rgba(255,255,255,${0.75 * q.z})`; g.beginPath(); g.arc(q.x * W, q.y * H, 2.1 * q.z, 0, 7); g.fill(); }
        else if (kind === 'embers') { q.y -= 0.0028 * q.z; q.x += Math.sin(t / 900 + q.p) * 0.0009; g.fillStyle = `rgba(255,${110 + 80 * q.z | 0},50,${(0.45 + 0.45 * Math.sin(t / 220 + q.p)) * q.z})`; g.beginPath(); g.arc(q.x * W, q.y * H, 1.9 * q.z, 0, 7); g.fill(); }
        else if (kind === 'motes') { q.y -= 0.0006 * q.z; q.x += Math.sin(t / 2600 + q.p) * 0.0004; g.fillStyle = `rgba(255,226,140,${(0.4 + 0.4 * Math.sin(t / 900 + q.p)) * q.z})`; g.beginPath(); g.arc(q.x * W, q.y * H, 2.4 * q.z, 0, 7); g.fill(); }
        else if (kind === 'leaves') { q.y += 0.0014 * q.z; q.x += 0.0009 + Math.sin(t / 1100 + q.p) * 0.0009; g.save(); g.translate(q.x * W, q.y * H); g.rotate(t / 1300 + q.p); g.fillStyle = `rgba(190,220,130,${0.7 * q.z})`; g.beginPath(); g.ellipse(0, 0, 5 * q.z, 2.2 * q.z, 0, 0, 7); g.fill(); g.restore(); }
        else { q.x += 0.0013 * q.z; g.strokeStyle = `rgba(220,245,255,${0.4 * q.z})`; g.lineWidth = 1; const y = q.y * H + Math.sin(t / 1200 + q.p) * 4; g.beginPath(); g.moveTo(q.x * W, y); g.lineTo(q.x * W + 13 * q.z, y - 1.5); g.stroke(); }
        if (q.y > 1.03) { q.y = -0.03; q.x = Math.random(); } if (q.y < -0.03) { q.y = 1.03; q.x = Math.random(); } if (q.x > 1.03) q.x = -0.03; if (q.x < -0.03) q.x = 1.03;
      }
    });
  }

  // ---------- 7. posters ----------
  posterButton(f, fm, box) { const b = h('a', 'alt-props-btn alf-poster-btn', box, '@scroll'); b.title = 'Make a wanted / missing poster'; b.onclick = (e) => { e.preventDefault(); new PosterModal(this, f).open(); }; }
  async drawPoster(cv, f, o) {
    const fm = this.c.fm(f) || {}, W = (cv.width = 900), H = (cv.height = 1240), g = cv.getContext('2d'), rnd = seeded(f.basename);
    const bg = g.createRadialGradient(W / 2, H / 2, 150, W / 2, H / 2, 800); bg.addColorStop(0, '#ecd9ae'); bg.addColorStop(0.7, '#d9bd84'); bg.addColorStop(1, '#8d6636'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,40,10' : '255,245,215'},${rnd() * 0.09})`; const r = rnd() * 5; g.fillRect(rnd() * W, rnd() * H, r * 2, r); }
    const ink = '#2b1a0c', serif = 'Georgia, "Times New Roman", serif'; g.strokeStyle = ink; g.lineWidth = 7; g.strokeRect(38, 38, W - 76, H - 76); g.lineWidth = 2; g.strokeRect(52, 52, W - 104, H - 104);
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const fit = (t, size, max, weight) => { do { g.font = `${weight || 'bold'} ${size}px ${serif}`; size -= 2; } while (g.measureText(t).width > max && size > 14); };
    fit(o.title.toUpperCase(), 170, W - 150, '900'); g.fillText(o.title.toUpperCase(), W / 2, 206);
    const px = 210, py = 250, pw = 480, ph = 510; g.fillStyle = '#b99a62'; g.fillRect(px, py, pw, ph);
    const l = linkText(fm.portrait) || (fm.portrait ? { path: String(fm.portrait) } : null), pf = l && this.app.metadataCache.getFirstLinkpathDest(l.path, f.path); let im = null;
    if (pf) { const url = URL.createObjectURL(new Blob([await this.app.vault.readBinary(pf)])); im = await new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = url; }); setTimeout(() => URL.revokeObjectURL(url), 5000); }
    g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip();
    if (im) { const k = Math.max(pw / im.width, ph / im.height), a = im.width * k, b = im.height * k; g.filter = 'sepia(.75) contrast(1.12)'; g.drawImage(im, px + (pw - a) / 2, py + (ph - b) * 0.2, a, b); g.filter = 'none'; }
    else { g.fillStyle = 'rgba(43,26,12,.82)'; g.beginPath(); g.ellipse(px + pw / 2, py + 205, 92, 116, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(px + pw / 2, py + ph + 20, 200, 195, 0, 0, 7); g.fill(); g.fillStyle = '#d9bd84'; g.font = `bold 130px ${serif}`; g.fillText('?', px + pw / 2, py + 252); }
    g.restore(); g.strokeStyle = ink; g.lineWidth = 5; g.strokeRect(px, py, pw, ph); g.fillStyle = ink;
    fit(f.basename.toUpperCase(), 74, W - 150); g.fillText(f.basename.toUpperCase(), W / 2, 856);
    const wrap = (t, y, size, max, lines) => { g.font = `${size}px ${serif}`; let line = '', n = 0; for (const w of plain(t).split(' ')) { if (g.measureText(line + ' ' + w).width > max && line) { g.fillText(line, W / 2, y); y += size * 1.3; line = w; if (++n >= lines) return y; } else line = line ? line + ' ' + w : w; } if (line) { g.fillText(line, W / 2, y); y += size * 1.3; } return y; };
    if (o.text) wrap(o.text, 916, 36, W - 190, 3);
    if (o.reward) { g.font = `italic 34px ${serif}`; g.fillText('Reward', W / 2, 1072); fit(o.reward, 78, W - 160, '900'); g.fillText(o.reward, W / 2, 1150); }
  }

  // ---------- 8. achievements: ```althas-achievements ----------
  async achievements(source) {
    const c = this.c, sess = c.sessions(), npc = this.sharedOf('npc'), loc = this.sharedOf('location').filter((f) => c.fm(f).visited === true), quests = this.sharedOf('quest'), items = this.sharedOf('item').filter((f) => !/^Example\b/.test(f.basename));
    const nat = new Set(loc.map((f) => this.nationOf(f, c.fm(f))).filter(Boolean)), done = quests.filter((f) => /^done/i.test(String(c.fm(f).status || ''))).length, letters = this.sharedOf('letter').filter((f) => c.fm(f).opened_by && !/^Example\b/.test(f.basename)).length;
    const quotes = (await this.quotes()).length, hot = Math.max(0, ...this.nations().map((f) => (this.tension(f).set ? this.tension(f).t : 0)));
    const qf = c.files().find((x) => x.basename === 'Open Questions'); const answered = qf ? ((await this.app.vault.cachedRead(qf)).match(/^\s*[-*] \[x\]/gim) || []).length : 0;
    const A = (id, icon, name, desc, have, need) => ({ id, icon, name, desc, have: Math.min(have, need), need, done: have >= need });
    const list = [
      A('s1', 'dices', 'And so it begins', 'Play your first session', sess.length, 1), A('s5', 'flame', 'Still alive', 'Play 5 sessions', sess.length, 5), A('s20', 'crown', 'A saga', 'Play 20 sessions', sess.length, 20),
      A('n5', 'users', 'People person', 'Meet 5 people', npc.length, 5), A('n20', 'contact', 'Knows a guy', 'Meet 20 people', npc.length, 20), A('p1', 'map-pin', 'First footprints', 'Visit a place', loc.length, 1), A('p10', 'compass', 'Wayfinders', 'Visit 10 places', loc.length, 10),
      A('five', 'flag', 'Under five banners', 'Visit a place in all five nations', nat.size, 5), A('q1', 'check-circle', 'Job done', 'Finish a quest', done, 1), A('q5', 'swords', 'Problem solvers', 'Finish 5 quests', done, 5), A('l1', 'gem', 'Finders, keepers', 'Pick up loot worth a note', items.length, 1),
      A('m1', 'mail-open', 'Not addressed to you', 'Break the seal of a letter', letters, 1), A('w', 'flame-kindling', 'It was like that when we got here', 'A nation reaches "at war"', hot, 9), A('c10', 'quote', 'Quotable', 'Collect 10 quotes', quotes, 10), A('a5', 'lightbulb', 'We figured it out', 'Answer 5 open questions', answered, 5),
    ];
    for (const l of String(source || '').split('\n')) { const p = l.split('|').map((x) => x.trim()); if (p.length < 2 || !p[0]) continue; const got = p[3] || ''; list.push({ id: 'own-' + slug(p[0]), icon: p[2] || 'trophy', name: p[0], desc: plain(p[1]) + (got ? ' · ' + plain(got) : ''), have: got ? 1 : 0, need: 1, done: !!got, own: true, what: p[1], got, line: l }); }
    return list;
  }
  achievementsBlock(source, el, ctx) {
    const box = h('div', 'alf-ach', el);
    this.live(el, ctx, () => { this.achievements(source).then((L) => {
      box.innerHTML = ''; const n = L.filter((a) => a.done).length; const bar = h('div', 'alz-bar', box), add = h('button', 'alt-action is-primary', bar), E = this.plugin.edit, file = this.app.vault.getAbstractFileByPath(ctx.sourcePath); setIco(add, 'plus'); h('span', '', add, 'New achievement'); add.onclick = () => new AchModal(E, file).open(); h('div', 'alf-ach-sum', bar, `${n} of ${L.length} earned`); const g = h('div', 'alf-ach-grid', box);
      for (const a of L.sort((x, y) => y.done - x.done || (y.have / y.need) - (x.have / x.need))) { const d = h('div', 'alf-badge' + (a.done ? ' is-done' : ''), g); setIco(h('div', 'alf-medal', d), a.icon); const t = h('div', 'alf-badge-t', d); h('div', 'alf-badge-n', t, a.name); h('div', 'alf-badge-d', t, a.desc); if (!a.done && a.need > 1) { const b = h('div', 'alf-prog', t); h('i', '', b).style.width = (100 * a.have) / a.need + '%'; h('small', '', t, `${a.have} / ${a.need}`); } if (a.own) { d.classList.add('is-own'); d.title = 'Change'; d.onclick = () => new AchModal(E, file, a).open(); } }
    }).catch(console.error); });
  }
  async ownAchievements() { const f = this.c.files().find((x) => x.basename === 'Achievements'); return f ? ((await this.app.vault.cachedRead(f)).match(/^```althas-achievements[^\n]*\n([\s\S]*?)^```/m) || [])[1] || '' : ''; }
  async checkAchievements() {
    if (this.c.sharedRoot() === null) return; const got = (await this.achievements(await this.ownAchievements())).filter((a) => a.done), seen = this.s.achSeen;
    const fresh = seen ? got.filter((a) => !seen.includes(a.id)) : []; if (seen && !fresh.length) return;
    this.s.achSeen = [...new Set([...(seen || []), ...got.map((a) => a.id)])]; await this.plugin.saveSettings();
    fresh.forEach((a, i) => setTimeout(() => { const t = h('div', 'alf-toast', document.body); setIco(h('div', 'alf-medal', t), a.icon); const b = h('div', '', t); h('small', '', b, 'Achievement earned'); h('div', 'alf-badge-n', b, a.name); h('div', 'alf-badge-d', b, a.desc); setTimeout(() => { t.classList.add('is-out'); setTimeout(() => t.remove(), 600); }, 6500); }, i * 1500));
  }

  // ---------- 9. information market (private): ```althas-market ----------
  // who pays for news about whom: enemies want to use it, friends want it buried
  buyers(f, fm) {
    const about = new Set(); for (const v of asList(fm.about)) { const g = this.c.resolve(v, f.path); const n = g ? this.nationOf(g, this.c.fm(g)) : NATION_STYLE[plain(v)] ? plain(v) : null; if (n) about.add(n); }
    const sold = this.linkNames(fm.sold_to), out = [];
    for (const subj of about) { const sf = this.nations().find((x) => x.basename === subj); if (!sf) continue; const m = this.c.fm(sf);
      for (const [k, score, why] of [['nemeses', 5, `nemesis of ${subj}`], ['enemies', 4, `enemy of ${subj}`], ['unfriendly', 3, `no friend of ${subj}`], ['allied', 2, `ally of ${subj} – would pay to bury it`]]) for (const n of this.linkNames(m[k])) if (!about.has(n)) { const o = out.find((q) => q.n === n); if (!o) out.push({ n, score, why }); else if (score > o.score) Object.assign(o, { score, why }); }
      out.push({ n: subj, score: 3, why: 'would pay for silence', self: true }); }
    return { about: [...about], list: out.map((b) => Object.assign(b, { sold: sold.includes(b.n) })).sort((a, b) => b.score - a.score) };
  }
  risk(fm, B) {
    if (fm.risk) return { r: String(fm.risk).toLowerCase(), why: 'set by you' };
    let p = 0; const why = []; const tr = String(fm.truth); if (tr === 'false') { p += 2; why.push('it is false'); } else if (tr !== 'true') { p += 1; why.push('not verified'); }
    const home = this.linkNames((this.c.fm(this.c.files().find((f) => f.path.startsWith((this.c.privateRoot() || '\0') + '/') && (this.c.fm(f) || {}).type === 'pc-private' && !/Party notes/.test(f.path))) || {}).nation)[0];
    if (home && B.about.includes(home)) { p += 1; why.push('hurts home'); } const sold = asList(fm.sold_to).length; if (sold) { p += sold; why.push(`sold ${sold}×`); }
    return { r: p >= 3 ? 'high' : p === 2 ? 'medium' : 'low', why: why.join(', ') || 'clean goods' };
  }
  marketBlock(source, el, ctx) {
    const box = h('div', 'alf-market', el);
    this.live(el, ctx, () => {
      box.innerHTML = ''; const R = this.privateOf('rumor'), F = this.privateOf('favour').filter((f) => this.c.fm(f).redeemed !== true), W = { small: 1, big: 3, 'life debt': 6 };
      const earned = R.reduce((s, f) => s + num(this.c.fm(f).earned), 0), mine = F.filter((f) => /they owe/i.test(this.c.fm(f).direction || '')), owe = F.filter((f) => !/they owe/i.test(this.c.fm(f).direction || '')), wt = (a) => a.reduce((s, f) => s + (W[String(this.c.fm(f).size)] || 1), 0);
      const L = h('div', 'alf-ledger', box); const cell = (ic, big, lab) => { const d = h('div', 'alf-led', L); setIco(h('span', '', d), ic); const t = h('div', '', d); h('b', '', t, big); h('small', '', t, lab); };
      cell('coins', `${earned} ${earned === 1 ? 'handful' : 'handfuls'}`, 'earned from secrets'); cell('message-circle-question', String(R.filter((f) => !asList(this.c.fm(f).sold_to).length).length), 'unsold – still exclusive');
      const a = wt(mine), b = wt(owe), sc = h('div', 'alf-scale', L), beam = h('div', 'alf-beam', sc); beam.style.transform = `rotate(${Math.max(-13, Math.min(13, (b - a) * 3))}deg)`; for (const [n, l] of [[mine.length, 'owe me'], [owe.length, 'I owe']]) { const p = h('div', 'alf-pan', beam); h('b', '', p, String(n)); h('small', '', p, l); }
      if (!R.length) { const e = h('div', 'alf-empty', box); h('p', '', e, 'No goods on the shelf yet. Rumors from your live notes land here after a session, or add one now.'); const nb = h('button', 'mod-cta', e, '@plus New rumor'); nb.onclick = () => this.c.quickNew('rumor'); return; }
      const g = h('div', 'alf-goods', box);
      for (const f of R.sort((x, y) => asList(this.c.fm(x).sold_to).length - asList(this.c.fm(y).sold_to).length || y.stat.mtime - x.stat.mtime)) {
        const fm = this.c.fm(f), B = this.buyers(f, fm), rk = this.risk(fm, B), d = h('div', 'alf-good', g), st = nationStyle(B.about[0]); d.style.setProperty('--nat', st.color);
        const tp = h('div', 'alf-good-top', d); h('span', 'alf-tag', tp, B.about.length ? 'about ' + B.about.join(' & ') : 'about: not set'); h('span', 'alf-tag is-risk-' + rk.r, tp, `risk ${rk.r}`).title = rk.why;
        const t = h('div', 'alf-good-n', d, f.basename); t.onclick = (e) => this.go(f, e); h('div', 'alf-good-s', d, [String(fm.truth) === 'true' ? 'verified' : String(fm.truth) === 'partly' ? 'partly true' : '', plain(fm.source) && 'from ' + plain(fm.source), rk.why].filter(Boolean).join(' · '));
        const bl = h('div', 'alf-buyers', d); if (!B.list.length) h('small', '', bl, 'Set "about" (a nation or person) to see who would pay.');
        for (const x of B.list.slice(0, 4)) { const r = h('div', 'alf-buyer' + (x.sold ? ' is-sold' : ''), bl); const ns = nationStyle(x.n); r.style.setProperty('--nat', ns.color); setIco(h('span', 'alf-bi', r), ns.icon); const m = h('div', '', r); h('b', '', m, x.n); h('small', '', m, x.sold ? 'sold' : x.why); const c = h('span', 'alf-int', r); c.title = 'How much they want it'; for (let i = 0; i < 5; i++) h('i', i < x.score ? 'on' : '', c); }
        const bt = h('div', 'alf-good-b', d); h('b', '', bt, fm.value ? (/^\d+$/.test(String(fm.value).trim()) ? fm.value + ' handfuls' : String(fm.value)) : 'no price yet'); const sell = h('button', '', bt, '@hand-coins Sell'); sell.onclick = () => new SellModal(this, f, B).open();
      }
    });
  }

  // ---------- relations: ```althas-relations ----------
  relationsBlock(source, el, ctx) {
    const cfg = this.conf(source), box = h('div', 'alf-rel', el), off = new Set(); let pinned = null, sig = '';
    const draw = (force) => {
      const N = this.nations(), P = this.sharedOf('pc'), all = this.sharedOf('npc'); const s = JSON.stringify([...N, ...P, ...all].map((f) => [f.path, this.c.fm(f)])); if (s === sig && !force) return; sig = s; box.innerHTML = '';
      const wrap = h('div', 'alf-rel-wrap', box), bar = h('div', 'alf-rel-bar', wrap); for (const [k, l, c] of RELS) { const b = h('button', 'alf-rel-f' + (off.has(k) ? ' is-off' : ''), bar); h('i', '', b).style.background = c; h('span', '', b, l); b.title = 'Show / hide'; b.onclick = () => { off.has(k) ? off.delete(k) : off.add(k); draw(true); }; }
      const VW = 1500, VH = 900, svg = el_('svg', { viewBox: `0 0 ${VW} ${VH}`, class: 'alf-rel-svg' }, wrap), info = h('div', 'alf-rel-info', wrap);
      const defs = el_('defs', {}, svg), gE = el_('g', {}, svg), gN = el_('g', {}, svg), pos = {}, meta = {}, edges = [], cx = VW / 2, cy = 430, R = 262; const uidp = 'r' + Math.random().toString(36).slice(2, 7);
      const order = ['Polaris', 'Hilltop', 'Armada', 'Jesthaen', 'Voldaen'], ns = N.slice().sort((a, b) => (order.indexOf(a.basename) + 99) % 99 - (order.indexOf(b.basename) + 99) % 99);
      ns.forEach((f, i) => { const a = -Math.PI / 2 + (i / ns.length) * Math.PI * 2; pos[f.basename] = { x: cx + Math.cos(a) * R * 1.62, y: cy + Math.sin(a) * R, r: 62, a }; });
      const node = (name, p, o) => {
        const g = el_('g', { class: 'alf-node ' + (o.cls || ''), transform: `translate(${p.x},${p.y})` }, gN); meta[name] = Object.assign({ g }, o);
        const id = uidp + slug(name); const cp = el_('clipPath', { id }, defs); el_('circle', { r: p.r - 3 }, cp); el_('circle', { r: p.r, class: 'alf-ring', style: `stroke:${o.color}` }, g);
        if (o.img) el_('image', { href: o.img, x: -p.r, y: -p.r, width: 2 * p.r, height: 2 * p.r, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${id})` }, g); else { el_('circle', { r: p.r - 3, style: `fill:hsl(${hue(name)} 40% 34%)` }, g); el_('text', { class: 'alf-ini', y: p.r * 0.22, 'font-size': p.r * 0.72 }, g).textContent = this.initials(name); }
        const ty = p.r + (o.big ? 26 : 19); el_('text', { class: o.big ? 'alf-nn' : 'alf-pn', y: ty }, g).textContent = name.length > 24 ? name.slice(0, 23) + '…' : name; if (o.sub) el_('text', { class: 'alf-ps', y: ty + 17 }, g).textContent = o.sub.length > 30 ? o.sub.slice(0, 29) + '…' : o.sub;
        g.addEventListener('mouseenter', () => { if (!pinned) focus(name); }); g.addEventListener('mouseleave', () => { if (!pinned) focus(null); }); g.addEventListener('click', (e) => { e.stopPropagation(); if ((e.metaKey || e.ctrlKey) && o.f) { this.go(o.f, e); return; } pinned = pinned === name ? null : name; focus(pinned); });
      };
      const pc = P.slice(0, 6); pc.forEach((f, i) => { const k = pc.length; pos[f.basename] = { x: cx + (i - (k - 1) / 2) * 92, y: cy - 8 + (i % 2 ? 34 : -12), r: 33 }; });
      const free = cfg.lines.filter(([k]) => k === 'person').map(([, v]) => v.split('|').map((x) => x.trim()));
      const groups = {}; all.forEach((f) => { const n = this.nationOf(f, this.c.fm(f)) || ''; (groups[n] = groups[n] || []).push(f); });
      for (const n in groups) { const G = groups[n], q = pos[n]; if (!q) continue; G.slice(0, 9).forEach((f, i) => { const ring = Math.floor(i / 5), k = Math.min(5, G.length - ring * 5), a = q.a + (n === 'Polaris' ? ((i % 5) % 2 ? 1 : -1) * (0.95 + Math.floor((i % 5) / 2) * 0.55) : ((i % 5) - (k - 1) / 2) * 0.78), d = 168 + ring * 82; pos[f.basename] = { x: Math.max(70, Math.min(VW - 70, q.x + Math.cos(a) * d)), y: Math.max(40, Math.min(VH - 58, q.y + Math.sin(a) * d)), r: 28 }; }); }
      const loose = [...(groups[''] || []).map((f) => f.basename), ...free.map((x) => x[0])]; loose.slice(0, 8).forEach((n, i) => { pos[n] = { x: cx + (i - (Math.min(8, loose.length) - 1) / 2) * 130, y: cy + 152, r: 26 }; });
      // crop to what is really there
      { const V = Object.values(pos); if (V.length) { const x0 = Math.min(...V.map((p) => p.x - p.r - 62)), x1 = Math.max(...Object.entries(pos).map(([n, p]) => p.x + Math.max(p.r + 30, n.length * 4.6 + 14))), y0 = Math.min(...V.map((p) => p.y - p.r)) - 24, y1 = Math.max(...V.map((p) => p.y + p.r + (p.r > 50 ? 52 : 46))) + 8; svg.setAttribute('viewBox', `${x0} ${y0} ${x1 - x0} ${y1 - y0}`); } }
      const edge = (a, b, color, dash, label, kind) => { const p = pos[a], q = pos[b]; if (!p || !q) return; const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2, big = p.r > 50 && q.r > 50; let vx = mx - cx, vy = my - cy; const vl = Math.hypot(vx, vy) || 1; const k = big ? 46 : 0; const path = el_('path', { d: `M${p.x},${p.y}Q${mx + (vx / vl) * k * 2},${my + (vy / vl) * k * 2} ${q.x},${q.y}`, class: 'alf-edge' + (big ? ' is-big' : ''), style: `stroke:${color}`, 'stroke-dasharray': dash || 'none' }, gE); const t = label ? el_('text', { class: 'alf-el', x: mx + (vx / vl) * k, y: my + (vy / vl) * k - 5 }, gE) : null; if (t) t.textContent = label; edges.push({ a, b, path, t, label, kind, color }); };
      const pairs = new Map(); RELS.forEach(([k, l, c, d], lvl) => ns.forEach((f) => this.linkNames((this.c.fm(f) || {})[k]).forEach((o) => { const key = [f.basename, o].sort().join('|'); if (!pairs.has(key) || pairs.get(key).lvl < lvl) pairs.set(key, { a: f.basename, b: o, k, l, c, d, lvl }); })));
      for (const e of pairs.values()) if (!off.has(e.k)) edge(e.a, e.b, e.c, e.d, '', e.l);
      for (const n in groups) if (pos[n]) groups[n].forEach((f) => edge(f.basename, n, nationStyle(n).color, '', '', plain(this.c.fm(f).role) || 'belongs to'));
      cfg.lines.filter(([k]) => k === 'link').forEach(([, v]) => { const m = v.match(/^(.+?)\s*(?:->|→)\s*(.+?)\s*(?:\|\s*(.*))?$/); if (m) edge(m[1], m[2], '#cba6f7', '2 5', m[3] || '', m[3] || 'connected'); });
      const tone = { hostile: '#f38ba8', enemy: '#f38ba8', unfriendly: '#fab387', wary: '#f9e2af', friendly: '#a6e3a1', allied: '#a6e3a1' };
      ns.forEach((f) => node(f.basename, pos[f.basename], { f, big: true, cls: 'is-nation', color: nationStyle(f.basename).color, img: this.c.bannerFor(f, this.c.fm(f), 'nation'), sub: plain(this.c.fm(f).government) }));
      pc.forEach((f) => node(f.basename, pos[f.basename], { f, cls: 'is-pc', color: '#f5c2e7', img: this.portraitOf(f), sub: plain(this.c.fm(f).class) }));
      all.forEach((f) => { if (pos[f.basename]) node(f.basename, pos[f.basename], { f, cls: 'is-npc', color: tone[String(this.c.fm(f).attitude || '').toLowerCase()] || '#9399b2', img: this.portraitOf(f), sub: [plain(this.c.fm(f).role), /alive/i.test(this.c.fm(f).status || 'alive') ? '' : this.c.fm(f).status].filter(Boolean).pop() }); });
      free.forEach(([n, sub]) => { if (pos[n]) node(n, pos[n], { cls: 'is-npc', color: '#9399b2', sub }); });
      const focus = (name) => {
        const near = new Set([name]); edges.forEach((e) => { const on = !name || e.a === name || e.b === name; e.path.classList.toggle('is-dim', !on); e.path.classList.toggle('is-on', !!name && on); if (e.t) e.t.classList.toggle('is-on', !!name && on); if (on) { near.add(e.a); near.add(e.b); } });
        for (const n in meta) meta[n].g.classList.toggle('is-dim', !!name && !near.has(n)); info.innerHTML = ''; info.classList.toggle('is-on', !!name); if (!name) return;
        const m = meta[name]; h('div', 'alf-ri-n', info, name); if (m.sub) h('div', 'alf-ri-s', info, m.sub); edges.filter((e) => e.a === name || e.b === name).forEach((e) => { const r = h('div', 'alf-ri-r', info); h('i', '', r).style.background = e.color; h('span', '', r, e.a === name ? e.b : e.a); h('small', '', r, e.label || e.kind); });
        if (m.f) { const b = h('button', '', info, '@arrow-up-right Open note'); b.onclick = (ev) => { ev.stopPropagation(); this.go(m.f, ev); }; }
      };
      svg.addEventListener('click', () => { pinned = null; focus(null); }); if (pinned && meta[pinned]) focus(pinned); else pinned = null;
    };
    this.live(el, ctx, () => draw(false));
  }

  install() {
    const p = this.plugin, B = (n, fn) => p.registerMarkdownCodeBlockProcessor('althas-' + n, (s, el, ctx) => fn.call(this, s, el, ctx));
    B('banners', this.bannersBlock); B('courier', this.courierBlock); B('achievements', this.achievementsBlock); B('market', this.marketBlock); B('relations', this.relationsBlock);
    p.addCommand({ id: 'play-intro', name: 'Play the "Previously on …" intro', callback: () => this.playIntro() });
    p.register(() => { this.dead = true; document.querySelectorAll('.alf-intro, .alf-toast').forEach((e) => e.remove()); });
    this.app.workspace.onLayoutReady(() => { setTimeout(() => this.checkAchievements().catch(console.error), 12000); let t; p.registerEvent(this.app.metadataCache.on('resolved', () => { clearTimeout(t); t = setTimeout(() => this.checkAchievements().catch(console.error), 15000); })); });
  }
}
const el_ = (tag, attrs, parent) => el(tag, attrs, parent);

class PosterModal extends Modal {
  constructor(feat, f) { super(feat.app); this.feat = feat; this.f = f; }
  onOpen() {
    const c = this.contentEl, fm = this.feat.c.fm(this.f) || {}; c.addClass('alf-poster'); const miss = /missing|captured/i.test(fm.status || '');
    const o = { title: miss ? 'Missing' : 'Wanted', text: plain(fm.role), reward: miss ? 'For any word' : '10 bags of gold' }; const cv = h('canvas', 'alf-poster-cv', c), side = h('div', 'alf-poster-side', c); h('h3', '', side, 'Poster'); let t;
    const draw = () => { clearTimeout(t); t = setTimeout(() => this.feat.drawPoster(cv, this.f, o).catch(console.error), 120); };
    const quick = h('div', 'alf-poster-q', side); const I = {}; const inp = (k, l) => { h('label', '', side, l); const i = h('input', '', side); i.type = 'text'; i.value = o[k]; i.oninput = () => { o[k] = i.value; draw(); }; I[k] = i; };
    for (const x of ['Wanted', 'Missing', 'Dead or alive', 'Traitor']) { const b = h('button', '', quick, x); b.onclick = () => { o.title = I.title.value = x; draw(); }; }
    inp('title', 'Heading'); inp('text', 'Text'); inp('reward', 'Reward');
    const save = h('button', 'mod-cta', side, '@download Save to the note'); save.onclick = async () => {
      save.disabled = true;
      try {
        await this.feat.drawPoster(cv, this.f, o); const blob = await new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.88)), app = this.app, C = this.feat.c, shared = C.sharedRoot(), inS = shared !== null && this.f.path.startsWith(shared + '/');
        const dir = C.join(inS ? shared : C.privateRoot() || '', '99 System/Assets/Posters'); await C.ensureFolder(dir); const name = safeName(this.f.basename) + ' Poster.jpg', p = C.join(dir, name), old = app.vault.getAbstractFileByPath(p), buf = await blob.arrayBuffer();
        if (old) await app.vault.modifyBinary(old, buf); else await app.vault.createBinary(p, buf);
        await app.vault.process(this.f, (x) => (x.includes('[[' + name) ? x : x.replace(/\s*$/, '\n\n') + `## Poster\n![[${name}|360]]\n`)); new Notice('Poster saved in ' + this.f.basename); this.close();
      } catch (e) { console.error(e); new Notice('Could not save the poster: ' + e.message); save.disabled = false; }
    };
    draw();
  }
  onClose() { this.contentEl.empty(); }
}
class SellModal extends Modal {
  constructor(feat, f, B) { super(feat.app); this.feat = feat; this.f = f; this.B = B; }
  onOpen() {
    const c = this.contentEl; c.addClass('alf-sell'); h('h3', '', c, 'Sell: ' + this.f.basename); let who = (this.B.list.find((b) => !b.sold) || {}).n || '', price = String(num((this.feat.c.fm(this.f) || {}).value) || 1);
    h('label', '', c, 'To whom?'); const row = h('div', 'alf-poster-q', c), inp = h('input', '', c); inp.type = 'text'; inp.value = who; inp.placeholder = 'A nation or a person'; inp.oninput = () => (who = inp.value); for (const b of this.B.list) { const x = h('button', '', row, b.n); x.onclick = () => { who = inp.value = b.n; }; }
    h('label', '', c, 'For how many handfuls of gold?'); const pr = h('input', '', c); pr.type = 'number'; pr.min = '0'; pr.value = price; pr.oninput = () => (price = pr.value);
    const ok = h('button', 'mod-cta', c, '@hand-coins Deal'); ok.onclick = async () => { const n = plain(who); if (!n) { new Notice('Who buys it?'); return; } await this.app.fileManager.processFrontMatter(this.f, (x) => { x.sold_to = [...asList(x.sold_to), `[[${n}]]`]; x.earned = num(x.earned) + num(price); }); new Notice(`Sold to ${n} for ${num(price)}. Pleasure doing business.`); this.close(); };
  }
  onClose() { this.contentEl.empty(); }
}
