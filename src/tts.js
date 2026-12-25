// ===================== Tabletop Simulator: put things on the table, and let the table write back =====================
// Uses the game's own editor connection (only on this computer): we talk to port 39999, the game answers on 39998.
const TTS_BASE = 'https://raw.githubusercontent.com/echoisablub/althas-obsidian/main/tts/';
const luaStr = (s) => '"' + String(s === undefined || s === null ? '' : s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r?\n/g, '\\n').replace(/[\0\r]/g, '') + '"';
const LUA_LETTER = `-- Althas letter: the text is in the GM notes, so only the GM can read it before the seal is broken
function onLoad()
  self.createButton({click_function='breakSeal', function_owner=self, label='', position={0,0.3,0.1}, width=420, height=420, color={0,0,0,0}, tooltip='Break the seal'})
end
function breakSeal(obj, color)
  local text, title, pos = self.getGMNotes(), self.getName(), self.getPosition()
  broadcastToAll((Player[color].steam_name or color) .. ' breaks the seal of "' .. title .. '"', {0.91,0.74,0.35})
  spawnObject({type='Notecard', position={pos.x, pos.y+2, pos.z}, rotation={0,180,0}, scale={1.6,1.6,1.6}, sound=true, callback_function=function(o) o.setName(title) o.setDescription(text) end})
  self.destruct()
end`;
const LUA_SCRIBE = `-- Althas scribe: type a line, press what it is. Obsidian picks it up; a copy stays in this object's description.
txt = ''
function onLoad()
  self.createInput({input_function='typed', function_owner=self, label='Write it down ...', position={0,0.15,-0.32}, width=2700, height=420, font_size=150, alignment=2, scale={0.33,1,0.33}, value=''})
  local names = {{'happened','Happened'},{'people','Person'},{'places','Place'},{'leads','Lead'},{'loot','Loot'},{'quotes','Quote'},{'questions','Question'}}
  for i, n in ipairs(names) do
    local row = i <= 4 and 0 or 1
    local col = row == 0 and (i - 2.5) or (i - 6)
    self.createButton({click_function='k_' .. n[1], function_owner=self, label=n[2], position={col * 0.47, 0.15, 0.12 + row * 0.27}, width=620, height=290, font_size=130, scale={0.33,1,0.33}, color={0.86,0.75,0.52}, font_color={0.2,0.13,0.05}})
  end
end
function typed(obj, color, value, editing) txt = value end
function send(kind, color)
  if txt == nil or txt == '' then broadcastToColor('Write something first.', color, {1,1,1}) return end
  local who = Player[color].steam_name or color
  sendExternalMessage({althas='log', kind=kind, by=who, text=txt})
  self.setDescription(self.getDescription() .. '[' .. kind .. '] ' .. txt .. ' (' .. who .. ')\\n')
  broadcastToAll(who .. ' noted: ' .. txt, {0.91,0.74,0.35})
  txt = '' self.editInput({index=0, value=''})
end
function k_happened(o,c) send('happened',c) end
function k_people(o,c) send('people',c) end
function k_places(o,c) send('places',c) end
function k_leads(o,c) send('leads',c) end
function k_loot(o,c) send('loot',c) end
function k_quotes(o,c) send('quotes',c) end
function k_questions(o,c) send('questions',c) end`;
const ttsObj = (Name, o) => Object.assign({ Name, Transform: Object.assign({ posX: 0, posY: 3, posZ: 0, rotX: 0, rotY: 180, rotZ: 0, scaleX: 1, scaleY: 1, scaleZ: 1 }, o.T || {}), Nickname: '', Description: '', GMNotes: '', ColorDiffuse: { r: 1, g: 1, b: 1 }, Locked: false, Grid: false, Snap: false, Autoraise: true, Sticky: true, Tooltip: true, GridProjection: false, HideWhenFaceDown: false, Hands: false, LuaScript: '', LuaScriptState: '', XmlUI: '' }, (() => { const q = Object.assign({}, o); delete q.T; return q; })());
const ttsImage = (url, back, wide) => ({ ImageURL: url, ImageSecondaryURL: back || '', ImageScalar: 1, WidthScale: wide || 0 });
const ttsTile = (name, url, o) => ttsObj('Custom_Tile', Object.assign({ Nickname: name, CustomImage: Object.assign(ttsImage(url, (o || {}).back), { CustomTile: { Type: 0, Thickness: 0.1, Stackable: false, Stretch: true } }) }, (() => { const q = Object.assign({}, o); delete q.back; return q; })()));
const ttsLetter = (title, text, nation) => ttsTile(title, TTS_BASE + 'letters/' + (NATION_STYLE[nation] ? nation : 'Plain') + '.png', { GMNotes: text, LuaScript: LUA_LETTER, T: { scaleX: 2.2, scaleZ: 2.2 } });
const ttsBanner = (n) => { const mk = (i) => ttsObj('Figurine_Custom', { Nickname: n, Description: ['At peace', 'Uneasy', 'Smouldering', 'At war'][i - 1], GMNotes: 'althas:banner:' + n, CustomImage: ttsImage(`${TTS_BASE}banners/${n}-${i}.png`), T: { scaleX: 1.5, scaleY: 1.5, scaleZ: 1.5 } }); const o = mk(1); o.States = { 2: mk(2), 3: mk(3), 4: mk(4) }; return o; };
const ttsScribe = () => ttsTile('Scribe', TTS_BASE + 'scribe.jpg', { LuaScript: LUA_SCRIBE, Description: '', T: { scaleX: 3, scaleZ: 3 } });

class Table {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  get on() { return !!this.plugin.settings.tts; }
  net() { try { return (window.require || require)('net'); } catch (e) { return null; } }
  run(script) {
    const net = this.net(); if (!net) { new Notice('This works in Obsidian on a computer only.'); return Promise.resolve(false); }
    return new Promise((res) => { let done = false; const end = (ok) => { if (!done) { done = true; res(ok); } }, s = net.connect({ host: '127.0.0.1', port: 39999 }, () => { s.end(JSON.stringify({ messageID: 3, guid: '-1', script }), () => end(true)); }); s.on('error', () => { if (!done) new Notice('Tabletop Simulator is not reachable. Start it on this computer and load your table first.', 7000); end(false); }); s.setTimeout(4000, () => { s.destroy(); end(false); }); });
  }
  spawn(o) { return this.run(`spawnObjectJSON({json=${luaStr(JSON.stringify(o))}, position={math.random(-5,5), 4, math.random(-4,4)}})`); }
  async connect(on) {
    this.plugin.settings.tts = on; await this.plugin.saveSettings(); if (on) this.listen(); else this.stop(); this.c.applyHeaders(false); if (!on) new Notice('Table disconnected.'); else if (await this.run('return 1')) new Notice('Table connected. Notes now have a "send to table" button.');
    document.querySelectorAll('.alt-header').forEach((e) => { e.dataset.sig = ''; }); this.c.applyHeaders(false);
  }
  listen() {
    const net = this.net(); if (!net || this.server) return;
    const srv = net.createServer((s) => { let b = ''; s.setEncoding('utf8'); s.on('data', (d) => { b += d; if (b.length > 4e6) s.destroy(); }); s.on('error', () => {}); s.on('end', () => { let m; try { m = JSON.parse(b); } catch (e) { return; } this.message(m).catch(console.error); }); });
    srv.on('error', (e) => { this.server = null; if (e.code === 'EADDRINUSE') new Notice('Another program (a script editor?) is already listening to Tabletop Simulator. Notes from the table will not arrive.', 9000); }); srv.listen(39998, '127.0.0.1'); this.server = srv;
  }
  stop() { if (this.server) { try { this.server.close(); } catch (e) { /* closed */ } this.server = null; } }
  async message(m) {
    if (m.messageID === 3 && m.error) { console.error('Tabletop Simulator:', m.error); new Notice('Tabletop Simulator reports: ' + String(m.error).slice(0, 160)); return; }
    const x = m.messageID === 4 && m.customMessage; if (!x || x.althas !== 'log' || typeof x.text !== 'string') return;
    const H = { happened: 'What happened', people: 'People', places: 'Places', leads: 'Leads & quests', loot: 'Loot / gold', quotes: 'Quotes', questions: 'Questions for next time' }, head = H[x.kind] || H.happened, by = plain(String(x.by || '')).slice(0, 40); let t = x.text.replace(/\s+/g, ' ').trim().slice(0, 500); if (!t) return; if (x.kind === 'quotes') t = `"${t.replace(/^"|"$/g, '')}"` + (/—|–\s*\w+$/.test(t) ? '' : by ? ` — noted by ${by}` : '');
    // names of notes that exist become links
    if (x.kind !== 'quotes') for (const f of [...this.f.sharedOf('npc'), ...this.f.sharedOf('location'), ...this.f.sharedOf('quest')]) if (!t.includes('[[') || !t.includes(f.basename)) { const i = t.indexOf(f.basename); if (i >= 0 && t.slice(Math.max(0, i - 2), i) !== '[[') t = t.slice(0, i) + `[[${f.basename}]]` + t.slice(i + f.basename.length); }
    const f = await this.log(true); await this.app.vault.process(f, (s) => { const L = s.split('\n'); let i = L.findIndex((l) => l.trim() === '## ' + head); if (i < 0) return s.replace(/\s*$/, '\n\n') + `## ${head}\n- ${t}\n`; let j = L.findIndex((l, k) => k > i && /^##? /.test(l)); if (j < 0) j = L.length; while (j > i + 1 && /^\s*-?\s*$/.test(L[j - 1])) j--; L.splice(j, 0, '- ' + t); return L.join('\n'); }); new Notice(`From the table: ${t}`);
  }
  async log(make) {
    const shared = this.c.sharedRoot(); if (shared === null) return null; const p = this.c.join(shared, '01 Sessions/Table Log.md'), f = this.app.vault.getAbstractFileByPath(p); if (f || !make) return f;
    await this.c.ensureFolder(this.c.join(shared, '01 Sessions')); return this.app.vault.create(p, '---\ntype: index\ntags:\n  - table\n---\n# Table Log\n\n> Lines written on the Scribe board in Tabletop Simulator. *Finish session* sorts them into the session note and empties this page.\n');
  }
  async mergeLog(L) { const f = await this.log(false); if (!f) return; const T = this.c.parseLive((await this.app.vault.read(f)).replace(/^---\n[\s\S]*?\n---\n?/, '')); for (const k of ['happened', 'people', 'places', 'leads', 'loot', 'quotes', 'questions']) for (const x of T[k] || []) { L[k] = L[k] || []; if (!L[k].includes(x)) L[k].push(x); } this._merged = f; }
  async clearLog() { const f = this._merged; this._merged = null; if (f) await this.app.vault.process(f, (t) => { const fm = (t.match(/^---\n[\s\S]*?\n---\n?/) || [''])[0]; return fm + t.slice(fm.length).split('\n').filter((l) => !/^\s*-\s/.test(l) && !/^## /.test(l)).join('\n').replace(/\n{3,}/g, '\n\n'); }); }

  // ---------- sending ----------
  async objectFor(f) {
    const fm = this.c.fm(f) || {}, body = plain2((await this.app.vault.cachedRead(f)));
    if (fm.type === 'letter') return ttsLetter(plain(fm.from) ? 'Letter from ' + plain(fm.from) : 'A sealed letter', (this.f.c.titleOf(f) !== f.basename ? this.f.c.titleOf(f) + '\n\n' : '') + body, this.f.linkNames(fm.nation)[0]);
    const own = /^https:\/\//.test(String(fm.tts_image || '')) ? fm.tts_image : null; let art = null; for (const v of [fm.banner]) { const l = linkText(v); if (l) art = l.path.split('/').pop().replace(/ Banner\.jpg$/, ''); }
    const nat = this.f.nationOf(f, fm); if (!art) art = nat || 'Althas'; const facts = [fm.role, fm.government, fm.kind, fm.status && fm.type === 'npc' ? fm.status : '', nat && fm.type !== 'nation' ? nat : '', fm.value ? 'Worth ' + fm.value : ''].map(plain).filter(Boolean).join(' · ');
    return ttsTile(f.basename, own || TTS_BASE + 'art/' + encodeURIComponent(art.replace(/ /g, '_')) + '.jpg', { Description: facts, T: { scaleX: 2.4, scaleZ: 2.4 }, LuaScript: `function onLoad() self.createButton({click_function='nothing', function_owner=self, label=self.getName(), position={0,0.15,0.36}, width=0, height=0, font_size=95, font_color={1,1,1}}) end\nfunction nothing() end` });
  }
  async send(f) { const o = await this.objectFor(f); if (await this.spawn(o)) new Notice(`"${f.basename}" is on the table.`); }
  async box() { const ok = await this.run(`WebRequest.get(${luaStr(TTS_BASE + 'box-object.json')} .. '?' .. os.time(), function(r) if r.is_error then broadcastToAll('Althas box: ' .. r.error) return end spawnObjectJSON({json=r.text, position={0,3,0}}) broadcastToAll('The Althas box is on the table.') end)`); if (ok) new Notice('The Althas box is on its way.'); }
  async banners() { const S = this.f.nations().map((f) => { const t = this.f.tension(f).t; return `[${luaStr(f.basename)}]=${t >= 9 ? 4 : t >= 5 ? 3 : t >= 1 ? 2 : 1}`; }); if (await this.run(`local want={${S.join(',')}} local n=0 for _,o in ipairs(getAllObjects()) do local b=o.getGMNotes():match('^althas:banner:(.+)$') if b and want[b] and o.getStateId()>0 then n=n+1 if o.getStateId()~=want[b] then o.setState(want[b]) end end end if n==0 then broadcastToAll('Take the banners out of the Althas box first.') end`)) new Notice('Banners on the table updated.'); }
  sendButton(f, box) { if (!this.on) return; const b = h('a', 'alt-props-btn alm-send', box, '@dices'); b.title = 'Send to the table (Tabletop Simulator)'; b.onclick = (e) => { e.preventDefault(); this.send(f).catch(console.error); }; }
  bar(parent) {
    const d = h('div', 'alm-table', parent); setIco(h('span', '', d), 'dices'); h('b', '', d, 'Tabletop Simulator'); const B = (ic, l, fn, t) => { const b = h('button', '', d, `@${ic} ${l}`); b.title = t; b.onclick = () => { Promise.resolve(fn()).catch(console.error); }; return b; };
    if (!this.on) { h('span', 'alm-hint', d, 'Only on the computer that hosts the table.'); B('plug', 'Connect', async () => { await this.connect(true); d.replaceWith(this.bar(parent)); }, 'Start Tabletop Simulator first'); }
    else { B('package-open', 'Althas box', () => this.box(), 'Map, cards, banners, figures, wiki tablet and scribe'); B('flame', 'Update banners', () => this.banners(), 'Sets the burning banners to the tension in the notes'); B('unplug', 'Disconnect', async () => { await this.connect(false); d.replaceWith(this.bar(parent)); }, 'Stop listening'); }
    return d;
  }
  install() {
    const p = this.plugin; p.addCommand({ id: 'tts-connect', name: 'Table: connect / disconnect Tabletop Simulator', callback: () => this.connect(!this.on).catch(console.error) });
    p.addCommand({ id: 'tts-box', name: 'Table: put the Althas box down', checkCallback: (chk) => { if (!chk && this.on) this.box().catch(console.error); return this.on; } }); p.addCommand({ id: 'tts-banners', name: 'Table: update the burning banners', checkCallback: (chk) => { if (!chk && this.on) this.banners().catch(console.error); return this.on; } });
    p.addCommand({ id: 'tts-send', name: 'Table: send this note', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(), ok = f && this.on && ['npc', 'pc', 'location', 'nation', 'item', 'event', 'letter', 'lore'].includes((this.c.fm(f) || {}).type); if (!chk && ok) this.send(f).catch(console.error); return !!ok; } });
    p.registerMarkdownCodeBlockProcessor('althas-table', (s, el) => { this.bar(el); }); if (this.on) this.listen(); p.register(() => this.stop());
  }
}
// readable text of a note: no properties, no title, no markup
const plain2 = (t) => String(t).replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/^\s*(!\[\[[^\]]*\]\]\s*)?# .*\n/, '').replace(/```[\s\S]*?```/g, '').replace(/!\[\[[^\]]*\]\]/g, '').replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').replace(/^#+\s+/gm, '').replace(/[*_`]/g, '').replace(/\n{3,}/g, '\n\n').trim();
