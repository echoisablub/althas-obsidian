// ===================== Althas settings =====================
const sizeText = (b) => (b >= 1e9 ? (b / 1e9).toFixed(2) + ' GB' : b >= 1e6 ? (b / 1e6).toFixed(b < 1e7 ? 1 : 0) + ' MB' : Math.max(b ? 1 : 0, Math.round(b / 1e3)) + ' KB');
const FREE_SPACE = 5e9; // Cloudflare, free plan, all storages of the account together
class AlthasMapSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  hide() { if (this.w) this.plugin.sync.watchers.delete(this.w); this.w = null; this.containerEl.empty(); }
  display() {
    const p = this.plugin, s = p.settings, C = p.companion, S = p.sync, c = this.containerEl; if (this.w) S.watchers.delete(this.w); c.empty(); c.addClass('alo');
    const head = (t) => new Setting(c).setName(t).setHeading(), save = () => p.saveSettings(), cmd = (id) => { this.app.setting.close(); this.app.commands.executeCommandById(p.manifest.id + ':' + id); };
    const tog = (key, name, desc, after) => new Setting(c).setName(name).setDesc(desc).addToggle((t) => t.setValue(s[key] !== false).onChange(async (v) => { s[key] = v; await save(); if (after) after(v); }));
    const open = (n) => { const f = C.files().find((x) => x.basename === n); if (f) { this.app.setting.close(); C.open(f.path); } else new Notice(`No note called "${n}" found.`); };

    // version and updates
    const up = new Setting(c).setName('Althas ' + p.manifest.version).setDesc('Looking for updates …'); up.settingEl.addClass('alo-top'); let found = null, btn;
    const look = async () => { btn.setDisabled(true); up.setDesc('Looking for updates …'); try { found = await p.checkUpdate('ask'); up.setDesc(found ? `Version ${found.version} is out.` : 'You have the newest version.'); btn.setButtonText(found ? 'Update to ' + found.version : 'Check again'); if (found) btn.setCta(); } catch (e) { found = null; up.setDesc(e.message); btn.setButtonText('Try again'); } btn.setDisabled(false); };
    up.addButton((b) => { btn = b; b.setButtonText('Check again').onClick(async () => { if (!found) return look(); b.setDisabled(true); b.setButtonText('Installing …'); try { await found.install(); } catch (e) { up.setDesc(e.message); b.setDisabled(false); b.setButtonText('Try again'); } }); }); look();
    const news = h('details', 'alo-news', c); h('summary', '', news, 'What is new'); const nb = h('div', '', news); news.addEventListener('toggle', async () => { if (!news.open || nb.childElementCount) return; nb.textContent = 'Loading …'; try { const t = (await obsidian.requestUrl({ url: 'https://raw.githubusercontent.com/echoisablub/althas-obsidian/main/CHANGELOG.md?t=' + Date.now(), throw: true })).text, parts = t.split(/^## /m).slice(1, 7); nb.innerHTML = ''; for (const x of parts) { const [v, ...L] = x.trim().split('\n'); h('b', '', nb, v); const u = h('ul', '', nb); L.filter((l) => /^- /.test(l)).forEach((l) => h('li', '', u, l.slice(2))); } } catch (e) { nb.innerHTML = ''; nb.append('Could not be loaded. Are you online?'); } });

    head('You');
    new Setting(c).setName('Your name').setDesc('Your character, or DM. The others see it on the map and next to your cursor.').addText((t) => t.setPlaceholder('e.g. Pulke').setValue(s.userName).onChange(async (v) => { s.userName = v.trim(); await save(); }));
    new Setting(c).setName('My colours').setDesc('Only for you, on this computer.').addButton((b) => b.setButtonText('Choose').onClick(() => new SchemeModal(this.app, p.scheme).open()));
    new Setting(c).setName('Private folder').setDesc('Found by itself: ' + (C.privateRoot() || 'none yet') + '. Only fill this in if it is the wrong one.').addText((t) => t.setPlaceholder('e.g. Pulke').setValue(s.privateFolder || '').onChange(async (v) => { s.privateFolder = v.trim(); await save(); }));

    head('Party');
    const st = new Setting(c).setName('Sync').addButton((b) => b.setButtonText('Open').setCta().onClick(() => new SyncModal(S).open())), T = { live: 'Everything is synced', busy: 'Syncing', connecting: 'Connecting', offline: 'Offline. Your notes are kept and sent later', stopped: 'Stopped', off: 'Not connected. Press Open and paste your invite' };
    const store = new Setting(c).setName('Storage'), bar = h('div', 'alo-bar', store.infoEl), fill = h('i', '', bar), more = h('div', 'setting-item-description', store.infoEl); bar.style.display = 'none'; let asked = false;
    const full = async () => {
      if (asked) return; asked = true; store.setDesc('Asking …'); more.textContent = ''; try {
        const u = await S.usage(), q = u.total / FREE_SPACE; store.setDesc(`${sizeText(u.total)} of ${sizeText(FREE_SPACE)} used (${q < 0.01 ? 'less than 1' : Math.round(q * 100)} %)`); bar.style.display = ''; fill.style.width = Math.max(0.6, Math.min(100, q * 100)) + '%'; bar.toggleClass('is-high', q > 0.7); bar.toggleClass('is-full', q > 0.9);
        more.textContent = `Notes ${sizeText(u.notes)} · ${u.pictures} pictures and files ${sizeText(u.files)}` + (u.rooms ? ` · ${u.rooms} private folder${u.rooms > 1 ? 's' : ''} ${sizeText(u.priv)}` : '') + (q > 0.7 ? '. It is getting full: big pictures and PDFs take the most room.' : u.biggest > 8e8 ? '. One folder alone is close to 1 GB, that may be the limit for a single one.' : '');
      } catch (e) { store.setDesc(e.message); bar.style.display = 'none'; }
    };
    store.addExtraButton((b) => b.setIcon('refresh-cw').setTooltip('Look again').onClick(() => { asked = false; full(); })).addButton((b) => b.setButtonText('Cloudflare').setTooltip('For whoever set it up: use per day and all details').onClick(() => window.open('https://dash.cloudflare.com/?to=/:account/workers/durable-objects')));
    new Setting(c).setName('Safety copies').setDesc('Once a day on this computer, for seven days. Older versions of a note are in its menu (three dots at the top right).').addButton((b) => b.setButtonText('Deleted notes').onClick(() => new GoneModal(p.safe).open()));
    const draw = () => { const who = S.on ? S.names() : []; st.setDesc((T[S.status] || T.off) + (S.status === 'live' ? (who.length ? ', together with ' + who.join(', ') : '. Nobody else is here right now') : '') + '.'); store.settingEl.toggle(!!S.config()); if (S.status === 'live') full(); else if (!asked) store.setDesc('Shows up as soon as you are connected.'); }; this.w = draw; S.watchers.add(draw); draw();
    const N = p.cal.next(); new Setting(c).setName('Next session').setDesc((N ? new Date(N.day + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + (N.time ? ', ' + N.time : '') : 'No date yet') + '. Invitations and the calendar to subscribe to are in here, too.').addButton((b) => b.setButtonText(N ? 'Change' : 'Set').onClick(() => new NextModal(p.cal).open()));

    head('Look');
    tog('headers', 'Pretty note headers', 'Picture, badges and links at the top of people, places, sessions, quests …', () => { document.querySelectorAll('.alt-header').forEach((e) => e.remove()); C.applyHeaders(false); });
    tog('moods', 'Nation moods', 'Notes take the colour of their nation, with a little snow, sparks or leaves on the picture.');
    tog('readPages', 'Open finished pages for reading', 'Home pages, map, cards and sheets open in reading view. The pencil at the top right switches to editing.');
    tog('tidy', 'Slim sidebar', 'Only home, live notes, quick note and new on the left. The three dots bring everything back.', () => p.tidy.ribbon());
    tog('fog', 'Fog on the map', 'Hides places nobody has been to yet. Only changes your own view.');
    tog('showLabels', 'Names on the map', 'Shows the labels next to the markers.');

    head('Done for you');
    tog('askNewNotes', 'Ask what a new note is', 'Click a link to a note that does not exist yet, choose person, place, quest …, and it lands in the right folder.');
    tog('autoProps', 'Fill in properties', 'Sessions get their people, places and quests from the links in the text. People get first and last seen, places get visited.');
    tog('autoRelations', 'New people on the relations canvas', 'They appear next to their nation.');
    tog('autoPrivate', 'Make my private area', 'If you have no private folder yet, it is made with your name.');

    head('Website');
    if (C.canPublish()) new Setting(c).setName('Publish now').setDesc(s.lastPublish ? 'Last time: ' + new Date(s.lastPublish).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Not published from this computer yet.').addButton((b) => b.setButtonText('Publish').onClick(() => { this.app.setting.close(); C.publishWebsite(true).catch(console.error); }));
    tog('autoPublishFlags', 'Put new world notes on the website', 'People, places, nations, events, lore, quests and loot from Shared, unless they are kept off the website. Sessions, secrets and private folders never.');
    if (C.canPublish()) tog('autoPublish', 'Publish by itself', 'Every 20 minutes and after a session, if something changed.');

    head('Help');
    new Setting(c).setName('Guide').setDesc('How everything works, and all buttons and shortcuts.').addButton((b) => b.setButtonText('Open').onClick(() => open('README – Setup')));
    new Setting(c).setName('Something does not work?').setDesc('Copies version and status, without names, notes or keys. Send it along with a screenshot.').addButton((b) => b.setButtonText('Copy details').onClick(async () => {
      const cfg = S.config(), P = this.app.plugins, L = [`Althas ${p.manifest.version}`, `Obsidian ${obsidian.apiVersion || '?'}, ${obsidian.Platform && obsidian.Platform.isMacOS ? 'Mac' : obsidian.Platform && obsidian.Platform.isWin ? 'Windows' : obsidian.Platform && obsidian.Platform.isMobile ? 'mobile' : 'other'}`, `Sync: ${S.status}${S.detail ? ' (' + S.detail + ')' : ''}${cfg ? '' : ', no party'}`, `Shared folder: ${C.sharedRoot() === null ? 'missing' : 'found'}, private folder: ${C.privateRoot() === null ? 'missing' : 'found'}, ready: ${C.settled()}`, `Notes: ${this.app.vault.getMarkdownFiles().length}, too big to sync: ${S.big.length}`, `Plugins: ${[...(P.enabledPlugins || [])].map((x) => x + ' ' + ((P.manifests[x] || {}).version || '')).join(', ')}`];
      await (window.activeWindow || window).navigator.clipboard.writeText(L.join('\n')); new Notice('Copied.');
    }));
  }
}
