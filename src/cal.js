// ===================== Althas calendar: the next session as a Google invitation or as a calendar to subscribe to =====================
const icsText = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
const icsFold = (l) => { const te = new TextEncoder(); let out = '', n = 0; for (const c of l) { const k = te.encode(c).length; if (n + k > 73) { out += '\r\n '; n = 1; } out += c; n += k; } return out; };
// wall clock in a time zone -> UTC
function zoneUtc(day, time, zone) {
  const [Y, M, D] = day.split('-').map(Number), [H, I] = time.split(':').map(Number), want = Date.UTC(Y, M - 1, D, H, I), at = (t) => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(t)).forEach((x) => { p[x.type] = Number(x.value); }); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); };
  let t = want; for (let i = 0; i < 2; i++) t += want - at(t); return new Date(t);
}
const compact = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
class Cal {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.cards = new Set(); }
  get sync() { return this.plugin.sync; }
  next() {
    const fm = this.c.fm(this.c.partyHome()) || {}, day = String(fm.next_session || '').slice(0, 10); if (!/^\d{4}-\d\d-\d\d$/.test(day)) return null; const time = /^\d\d:\d\d$/.test(fm.next_time || '') ? fm.next_time : '', S = this.c.sessions(), n = S.length ? S[S.length - 1].n + 1 : 1;
    return { day, time, hours: Number(fm.next_hours) || 4, place: String(fm.next_place || ''), zone: fm.next_zone || Intl.DateTimeFormat().resolvedOptions().timeZone, title: `Daggerheart: session ${n}`, about: fm.campaign ? String(fm.campaign) : '' };
  }
  span(e) { if (!e.time) { const d = new Date(e.day + 'T00:00:00Z'), z = new Date(d.getTime() + 864e5); return [compact(d).slice(0, 8), compact(z).slice(0, 8)]; } const a = zoneUtc(e.day, e.time, e.zone); return [compact(a), compact(new Date(a.getTime() + e.hours * 36e5))]; }
  google(e, guests) { const q = new URLSearchParams({ action: 'TEMPLATE', text: e.title, dates: this.span(e).join('/') }); if (e.time) q.set('ctz', e.zone); if (e.about) q.set('details', e.about); if (e.place) q.set('location', e.place); if (guests.length) q.set('add', guests.join(',')); return 'https://calendar.google.com/calendar/render?' + q; }
  ics(e, id, stamp) {
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Althas//Obsidian//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Daggerheart', 'REFRESH-INTERVAL;VALUE=DURATION:PT2H', 'X-PUBLISHED-TTL:PT2H'];
    if (e) { const [a, b] = this.span(e), v = e.time ? '' : ';VALUE=DATE'; L.push('BEGIN:VEVENT', `UID:next-${id.slice(0, 16)}@althas`, 'DTSTAMP:' + stamp, 'LAST-MODIFIED:' + stamp, 'SEQUENCE:' + Math.floor(Date.UTC(+stamp.slice(0, 4), stamp.slice(4, 6) - 1, +stamp.slice(6, 8), +stamp.slice(9, 11), +stamp.slice(11, 13)) / 6e4 - 29e6), `DTSTART${v}:${a}`, `DTEND${v}:${b}`, 'SUMMARY:' + icsText(e.title)); if (e.about) L.push('DESCRIPTION:' + icsText(e.about)); if (e.place) L.push('LOCATION:' + icsText(e.place)); L.push('END:VEVENT'); }
    return L.concat('END:VCALENDAR', '').map(icsFold).join('\r\n');
  }
  get ready() { const s = this.sync; return !!(s && s.on && s.ready && s.desk && s.crypto); }
  get on() { return this.ready && !!this.sync.desk.get('cal'); }
  async id() { return (await this.sync.crypto.name('calendar')).slice(0, 40); }
  async address() { return `${this.sync.host}/cal/${await this.id()}.ics`; }
  async put(text) { const s = this.sync; try { await s.web(`/cal/${await this.id()}.ics`, 'PUT', new TextEncoder().encode(text).buffer); } catch (e) { throw new Error(/ 404$/.test(e.message) ? 'The storage is too old for this. Update it on Cloudflare first.' : 'The storage did not answer. Try again in a moment.'); } }
  async send(force) {
    if (!this.ready || (!force && !this.on)) return; const e = this.next(), h0 = JSON.stringify(e), was = this.sync.desk.get('cal'); if (!force && was && was.h === h0) return; await this.put(this.ics(e, await this.id(), compact(new Date()))); this.sync.tell('cal', { h: h0 });
  }
  async stop() { await this.put(''); this.sync.tell('cal', null); }
  // ---------- finding a date: the question lies in the party's room, every person has an answer of their own ----------
  poll() { const p = this.ready && this.sync.desk.get('poll'); if (!p || !Array.isArray(p.opts)) return null; const n = new Date(), day = new Date(n - n.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), opts = p.opts.filter((o) => o.day >= day); return opts.length ? { ...p, opts } : null; }
  get me() { return this.nameOf(this.plugin.settings.userName || ''); }
  // people may have written the player's name instead of the character's
  nameOf(n) { const low = (x) => String(x || '').trim().toLowerCase(), pc = this.plugin.features.sharedOf('pc').find((f) => low(f.basename) === low(n) || low(plain((this.c.fm(f) || {}).player)) === low(n)); return pc ? pc.basename : /^(dm|gm)$/i.test(String(n).trim()) ? 'DM' : String(n).trim(); }
  votes(p) { const R = new Map(); this.sync.desk.forEach((v, k) => { if (v && k.startsWith(`vote:${p.id}:`)) R.set(k.slice(6 + p.id.length), v); }); return R; }
  vote(p, opt, y) { const k = `vote:${p.id}:${this.me}`, v = { ...(this.sync.desk.get(k) || {}) }; if (v[opt] === y) delete v[opt]; else v[opt] = y; this.sync.tell(k, v); }
  clearPoll() { const D = this.sync.desk; [...D.keys()].filter((k) => k.startsWith('vote:')).forEach((k) => this.sync.tell(k, null)); this.sync.tell('poll', null); }
  ask(o) { this.clearPoll(); const id = Math.random().toString(36).slice(2, 9), p = { id, by: this.me, ...o }; this.sync.tell('poll', p); const v = {}; p.opts.forEach((x) => { v[x.id] = 1; }); this.sync.tell(`vote:${id}:${this.me}`, v); } // whoever suggests a day can make it
  optText(o) { return new Date(o.day + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) + (o.time ? ', ' + o.time : ''); }
  async take(p, o) { await this.c.setNextSession(o.day, { next_time: o.time || null, next_hours: o.time ? p.hours || 4 : null, next_place: p.place || null, next_zone: o.time ? p.zone : null }); this.clearPoll(); new Notice(`Next session: ${this.optText(o)}`); }
  // draws the open question and keeps it fresh; empty while nobody asks
  card(el, inModal) {
    const box = h('div', 'alk', el); let was = null;
    const draw = () => {
      const p = this.poll(), V = p ? this.votes(p) : null, st = JSON.stringify([p, V && [...V], this.me]); if (st === was) return; was = st; box.innerHTML = ''; box.style.display = p ? '' : 'none'; if (!p) return;
      const pcs = this.plugin.features.sharedOf('pc'), all = [...new Set([...pcs.map((f) => f.basename), 'DM', ...V.keys()])], mine = V.get(this.me) || {}, can = (o) => all.filter((n) => (V.get(n) || {})[o.id] === 1), cant = (o) => all.filter((n) => (V.get(n) || {})[o.id] === 0), best = Math.max(...p.opts.map((o) => can(o).length));
      const top = h('div', 'alk-top', box); setIco(top, 'calendar-search'); h('b', '', top, 'When can we play?'); h('span', 'alk-by', top, `${p.by} asks`); const x = h('button', 'alk-x', top, 'Close'); x.type = 'button'; x.title = 'Stop asking, without choosing a day'; x.onclick = async () => { if (await confirm(this.app, 'Stop asking?', 'The suggested days and all answers are removed for everybody.', 'Stop asking')) this.clearPoll(); };
      for (const o of p.opts) {
        const c = can(o), n = cant(o), r = h('div', 'alk-r' + (c.length === best && best > 1 ? ' is-best' : ''), box), w = h('div', 'alk-w', r); h('b', '', w, this.optText(o)); h('small', '', w, c.length === all.length ? 'Everybody can' : [c.length && 'Can: ' + c.join(', '), n.length && 'Can\'t: ' + n.join(', ')].filter(Boolean).join(' · ') || 'No answers yet');
        const bs = h('div', 'alk-b', r), b = (ic, y, l) => { const on = mine[o.id] === y, q = h('button', 'alk-v' + (on ? ' is-on' : '') + (y ? '' : ' is-no'), bs); q.type = 'button'; setIco(q, ic); q.title = l; q.setAttribute('aria-label', `${this.optText(o)}: ${l}`); q.setAttribute('aria-pressed', String(on)); q.onclick = (e) => { e.stopPropagation(); this.vote(p, o.id, y); draw(); }; };
        b('check', 1, 'I can'); b('x', 0, 'I can\'t'); const t = h('button', 'alk-t', bs, 'Take it'); t.type = 'button'; t.title = 'Make this the next session'; t.onclick = async (e) => { e.stopPropagation(); if (c.length < all.length && !(await confirm(this.app, `Play on ${this.optText(o)}?`, `${all.filter((q) => !c.includes(q)).join(', ')} cannot or did not answer yet.`, 'Take it'))) return; await this.take(p, o); if (inModal) inModal(); };
      }
      const open = all.filter((n) => !p.opts.some((o) => (V.get(n) || {})[o.id] !== undefined)); if (open.length) h('div', 'alk-open', box, 'No answer yet: ' + open.join(', '));
    };
    draw(); const w = () => { if (!box.isConnected && Date.now() - born > 8000) { this.cards.delete(w); return; } draw(); }, born = Date.now(); this.cards.add(w); return () => this.cards.delete(w);
  }
  // somebody asked: say it once
  changed() {
    this.cards.forEach((w) => w()); const p = this.poll(); if (!p || this.sync.status !== 'live' || !this.plugin.settings.userName) return; const seen = this.app.loadLocalStorage('althas-poll'); if (seen === p.id) return; this.app.saveLocalStorage('althas-poll', p.id); if (p.by === this.me || this.votes(p).has(this.me)) return;
    const n = new Notice(`${p.by} asks when you can play. Click to answer.`, 15000), e = n.noticeEl || n.messageEl; if (e) e.addEventListener('click', () => new NextModal(this).open());
  }
  later() { clearTimeout(this._t); this._t = setTimeout(() => this.send().catch((e) => console.warn('Althas calendar', e)), 3000 + Math.random() * 5000); }
  install() { const p = this.plugin; p.registerEvent(this.app.metadataCache.on('changed', (f) => { if (f.basename === 'Home (Party)' || (this.c.fm(f) || {}).type === 'session') this.later(); })); p.register(() => clearTimeout(this._t)); this.sync.watchers.add(() => { this.changed(); if (this.sync.status === 'live' && !this._once) { this._once = true; this.later(); } }); p.addCommand({ id: 'next-session', name: 'Next session: date and invitation', callback: () => new NextModal(this).open() }); p.addCommand({ id: 'find-date', name: 'Find a date for the next session', checkCallback: (chk) => { if (!chk && this.ready) (this.poll() ? new NextModal(this) : new AskModal(this)).open(); return this.ready; } }); }
}
class NextModal extends FormModal {
  constructor(cal) { super(cal.app); this.cal = cal; }
  onOpen() {
    const c = this.contentEl, C = this.cal, fm = C.c.fm(C.c.partyHome()) || {}; this.modalEl.addClass('ale-modal'); this.titleEl.setText('When do we play next?'); if (C.poll()) this.off = C.card(c, () => { this.sure = true; this.close(); });
    const r = h('div', 'ale-row', c), day = this.day(r, 'Day', fm.next_session), t = h('input', 'ale-in', this.box(r, 'From')), n = h('input', 'ale-in', this.box(r, 'Hours')); t.type = 'time'; t.value = fm.next_time || ''; n.type = 'number'; n.min = 1; n.max = 24; n.step = 0.5; n.value = Number(fm.next_hours) || 4; const place = this.line(c, 'Where', fm.next_place, 'At Paul\'s, or a link');
    const save = async () => { if (!day()) throw new Error('Pick a day first.'); await C.c.setNextSession(day(), { next_time: t.value || null, next_hours: t.value ? Number(n.value) || 4 : null, next_place: place() || null, next_zone: t.value ? Intl.DateTimeFormat().resolvedOptions().timeZone : null }); }, now = () => { const e = C.next() || { title: 'Daggerheart', about: String(fm.campaign || '') }; return Object.assign(e, { day: day(), time: t.value, hours: Number(n.value) || 4, place: place(), zone: Intl.DateTimeFormat().resolvedOptions().timeZone }); };
    const err = h('div', 'ale-err', c), run = (fn) => async () => { err.textContent = ''; try { await fn(); } catch (e) { err.textContent = e.message; } }, act = (p, ic, l, fn, cta) => { const b = h('button', 'alt-action' + (cta ? ' is-primary' : ''), p); b.type = 'button'; setIco(b, ic); h('span', '', b, l); b.onclick = run(fn); return b; };
    if (C.ready && !C.poll()) { const Q = h('div', 'alk-ask', c); h('span', '', Q, 'Not sure when yet?'); const b = h('button', 'alt-action', Q); b.type = 'button'; setIco(b, 'calendar-search'); h('span', '', b, 'Ask the others'); b.onclick = () => { this.sure = true; this.close(); new AskModal(C).open(); }; }
    const A = h('div', 'ale-part', c); h('h4', '', A, 'Invite everybody'); const mails = this.line(A, '', C.plugin.settings.guests || '', 'paul@…, jonas@…'); h('p', 'ale-soft', A, 'The e-mail addresses stay on this computer. Google Calendar opens with everything filled in, there you press Save and Send.');
    act(h('div', 'alt-actions', A), 'calendar-plus', 'Invite with Google Calendar', async () => { const G = mails().split(/[\s,;]+/).filter(Boolean), bad = G.find((x) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)); if (bad) throw new Error(`"${bad}" is not an e-mail address.`); await save(); C.plugin.settings.guests = G.join(', '); await C.plugin.saveSettings(); window.open(C.google(now(), G)); });
    const B = h('div', 'ale-part', c), sub = async () => {
      B.innerHTML = ''; h('h4', '', B, 'Or subscribe once'); if (!C.ready) { h('p', 'ale-soft', B, 'For this you have to be connected to the party (the cloud at the bottom right).'); return; }
      if (!C.on) { h('p', 'ale-soft', B, 'One address for the whole party. Whoever subscribes always has the next session in their calendar. Day, time and place are then readable for anybody who knows the address, the notes stay encrypted.'); act(h('div', 'alt-actions', B), 'rss', 'Make the address', async () => { if (day()) await save(); await syncWait(400); await C.send(true); await sub(); }); return; }
      const url = await C.address(), web = url.replace(/^https?:/, 'webcal:'); h('p', 'ale-soft', B, 'Everybody subscribes once. After that new dates arrive by themselves. Google looks for changes only a few times a day.'); const row = h('div', 'alt-actions', B);
      act(row, 'copy', 'Copy address', async () => { await (window.activeWindow || window).navigator.clipboard.writeText(url); new Notice('Address copied. Send it to the others.'); }, true); act(row, 'calendar-plus', 'Google', () => { window.open('https://calendar.google.com/calendar/r?cid=' + encodeURIComponent(web)); }); act(row, 'calendar', 'Apple, Outlook', () => { window.open(web); }); const off = act(row, 'x', 'Turn off', async () => { await C.stop(); await sub(); }); off.classList.add('is-link');
    }; sub().catch(console.error);
    this.foot(save, 'Save', fm.next_session ? [['No date', async () => { await C.c.setNextSession(''); this.close(); }]] : []);
  }
  onClose() { if (this.off) this.off(); super.onClose(); }
}
class AskModal extends FormModal {
  constructor(cal) { super(cal.app); this.cal = cal; }
  onOpen() {
    const c = this.contentEl, C = this.cal, fm = C.c.fm(C.c.partyHome()) || {}, R = []; this.modalEl.addClass('ale-modal'); this.titleEl.setText('Suggest a few days'); h('p', 'ale-soft', c, 'Everybody sees them on the start page and taps what works. Then one of you takes a day, and it is set.');
    const list = h('div', 'alk-list', c), iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), add = (day) => {
      const r = h('div', 'alk-opt', list), d = h('input', 'ale-in', r), t = h('input', 'ale-in', r), x = h('button', 'alk-del', r), o = { d, t }; d.type = 'date'; d.value = day || ''; d.setAttribute('aria-label', 'Day'); t.type = 'time'; t.value = R.length ? R[R.length - 1].t.value : fm.next_time || ''; t.setAttribute('aria-label', 'From'); x.type = 'button'; setIco(x, 'x'); x.setAttribute('aria-label', 'Remove this day'); x.onclick = () => { R.splice(R.indexOf(o), 1); r.remove(); }; R.push(o); return d;
    };
    // the usual weekday, after the last known date
    const last = /^\d{4}-\d\d-\d\d/.test(fm.next_session || '') ? new Date(String(fm.next_session).slice(0, 10) + 'T00:00') : null, today = new Date(); today.setHours(0, 0, 0, 0); if (last) { const d = new Date(last); do d.setDate(d.getDate() + 7); while (d < today); for (let i = 0; i < 3; i++) { add(iso(d)); d.setDate(d.getDate() + 7); } } else { add(); add(); }
    const more = h('button', 'ale-chip is-more', c, 'Another day'); more.type = 'button'; more.onclick = () => { const L = R.length && R[R.length - 1].d.value, d = L ? new Date(L + 'T00:00') : null; if (d) d.setDate(d.getDate() + 1); add(d ? iso(d) : '').focus(); };
    const row = h('div', 'ale-row alk-more', c), n = h('input', 'ale-in', this.box(row, 'Hours')); n.type = 'number'; n.min = 1; n.max = 24; n.step = 0.5; n.value = Number(fm.next_hours) || 4; const place = this.line(row, 'Where', fm.next_place, 'At Paul\'s, or a link');
    this.foot(async () => {
      const seen = new Set(), O = R.filter((o) => o.d.value).map((o) => ({ day: o.d.value, time: o.t.value })).filter((o) => { const k = o.day + o.time; return seen.has(k) ? false : seen.add(k); }).sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time)); if (!O.length) throw new Error('Pick at least one day.'); if (O.some((o) => o.day < iso(today))) throw new Error('One of the days is already over.'); if (!C.ready) throw new Error('For this you have to be connected to the party.');
      if (C.poll() && !(await confirm(this.app, 'Ask again?', `${C.poll().by} is already asking. The days and answers so far would be replaced.`, 'Replace'))) return false;
      C.ask({ opts: O.map((o, i) => ({ id: 'o' + i, ...o })), hours: Number(n.value) || 4, place: place(), zone: Intl.DateTimeFormat().resolvedOptions().timeZone }); new Notice('Asked. The answers appear on the start page.');
    }, 'Ask the others');
  }
}
