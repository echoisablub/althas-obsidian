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
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; }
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
  later() { clearTimeout(this._t); this._t = setTimeout(() => this.send().catch((e) => console.warn('Althas calendar', e)), 3000 + Math.random() * 5000); }
  install() { const p = this.plugin; p.registerEvent(this.app.metadataCache.on('changed', (f) => { if (f.basename === 'Home (Party)' || (this.c.fm(f) || {}).type === 'session') this.later(); })); p.register(() => clearTimeout(this._t)); this.sync.watchers.add(() => { if (this.sync.status === 'live' && !this._once) { this._once = true; this.later(); } }); p.addCommand({ id: 'next-session', name: 'Next session: date and invitation', callback: () => new NextModal(this).open() }); }
}
class NextModal extends FormModal {
  constructor(cal) { super(cal.app); this.cal = cal; }
  onOpen() {
    const c = this.contentEl, C = this.cal, fm = C.c.fm(C.c.partyHome()) || {}; this.modalEl.addClass('ale-modal'); this.titleEl.setText('When do we play next?');
    const r = h('div', 'ale-row', c), day = this.day(r, 'Day', fm.next_session), t = h('input', 'ale-in', this.box(r, 'From')), n = h('input', 'ale-in', this.box(r, 'Hours')); t.type = 'time'; t.value = fm.next_time || ''; n.type = 'number'; n.min = 1; n.max = 24; n.step = 0.5; n.value = Number(fm.next_hours) || 4; const place = this.line(c, 'Where', fm.next_place, 'At Paul\'s, or a link');
    const save = async () => { if (!day()) throw new Error('Pick a day first.'); await C.c.setNextSession(day(), { next_time: t.value || null, next_hours: t.value ? Number(n.value) || 4 : null, next_place: place() || null, next_zone: t.value ? Intl.DateTimeFormat().resolvedOptions().timeZone : null }); }, now = () => { const e = C.next() || { title: 'Daggerheart', about: String(fm.campaign || '') }; return Object.assign(e, { day: day(), time: t.value, hours: Number(n.value) || 4, place: place(), zone: Intl.DateTimeFormat().resolvedOptions().timeZone }); };
    const err = h('div', 'ale-err', c), run = (fn) => async () => { err.textContent = ''; try { await fn(); } catch (e) { err.textContent = e.message; } }, act = (p, ic, l, fn, cta) => { const b = h('button', 'alt-action' + (cta ? ' is-primary' : ''), p); b.type = 'button'; setIco(b, ic); h('span', '', b, l); b.onclick = run(fn); return b; };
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
}
