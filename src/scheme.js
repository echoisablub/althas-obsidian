// ===================== Althas colours: one calm scheme per person, chosen on this computer only =====================
// a = main colour, b = second colour, then the backgrounds from light to dark (used by the AnuPpuccin theme)
const SCHEMES = {
  iris: ['Iris', '#b4befe', '#cba6f7', ['88,91,112', '69,71,90', '49,50,68', '30,30,46', '24,24,37', '17,17,27']],
  moth: ['Moth', '#e09aa2', '#ead2ba', ['106,84,92', '82,64,72', '58,45,52', '33,25,30', '26,20,24', '19,14,18']],
  lamp: ['Lamplight', '#efc083', '#e6d6bd', ['105,92,82', '80,70,63', '56,48,45', '32,27,28', '25,21,23', '18,15,17']],
  ember: ['Ember', '#f0a071', '#f3d3a4', ['110,86,75', '85,66,58', '60,46,41', '35,26,24', '27,20,19', '20,14,14']],
  forest: ['Forest', '#a9cc8c', '#ddd0a0', ['84,100,86', '64,78,67', '45,55,48', '25,32,28', '19,25,22', '14,19,16']],
  tide: ['Tide', '#83cbd6', '#c4dccf', ['78,98,112', '59,76,88', '41,54,64', '22,31,39', '17,24,31', '12,18,24']],
  slate: ['Slate', '#c3ccd8', '#e6e2da', ['92,96,104', '71,74,81', '50,53,59', '29,31,35', '22,24,28', '16,18,21']],
};
const hexRgb = (x) => { const v = parseInt(x.slice(1), 16); return `${v >> 16}, ${(v >> 8) & 255}, ${v & 255}`; };
class SchemeModal extends Modal {
  constructor(app, s) { super(app); this.s = s; }
  onOpen() { this.titleEl.setText('My colours'); this.contentEl.createEl('p', { cls: 'alx-soft', text: 'Only for you, on this computer. The others keep theirs.' }); this.s.picker(this.contentEl); new Setting(this.contentEl).addButton((b) => b.setButtonText('Done').setCta().onClick(() => this.close())); }
  onClose() { this.contentEl.empty(); }
}
class Scheme {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; }
  get id() { return SCHEMES[this.plugin.settings.scheme] ? this.plugin.settings.scheme : 'iris'; }
  vars() {
    const [, a, b, bg] = SCHEMES[this.id], v = { '--alx-a': a, '--alx-b': b, '--alx-a-rgb': hexRgb(a), '--alx-b-rgb': hexRgb(b), '--ctp-accent': hexRgb(a) }; ['surface2', 'surface1', 'surface0', 'base', 'mantle', 'crust'].forEach((k, i) => { v['--ctp-custom-' + k] = bg[i].split(',').join(', '); });
    for (const k of ['mauve', 'lavender']) v['--ctp-' + k] = hexRgb(a); for (const k of ['pink', 'flamingo', 'rosewater']) v['--ctp-' + k] = hexRgb(b); v['--h1-color'] = 'var(--text-normal)'; for (let i = 2; i < 7; i++) v[`--h${i}-color`] = b; return v;
  }
  apply() { this.clear(); const on = this.plugin.settings.scheme !== 'off', st = document.body.style; document.body.classList.toggle('alx-scheme', on); if (!on) return; const dark = document.body.classList.contains('theme-dark'); for (const [k, x] of Object.entries(this.vars())) if (dark || /^--alx/.test(k)) st.setProperty(k, x); }
  clear() { document.body.classList.remove('alx-scheme'); for (const k of Object.keys(this.vars())) document.body.style.removeProperty(k); }
  async pick(id) { this.plugin.settings.scheme = id; this.apply(); await this.plugin.saveSettings(); }
  picker(el) {
    const row = h('div', 'alx-schemes', el), B = {}; row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Colours');
    for (const [id, [n, a, b, bg]] of Object.entries(SCHEMES)) { const x = (B[id] = h('button', '', row)); x.type = 'button'; const s = h('i', '', x); s.style.background = `rgb(${bg[3]})`; h('u', '', s).style.background = a; h('u', '', s).style.background = b; h('span', '', x, n); x.onclick = (e) => { e.preventDefault(); this.pick(id).catch(console.error); mark(); }; }
    const mark = () => { for (const id in B) { B[id].classList.toggle('is-on', id === this.id); B[id].setAttribute('aria-pressed', String(id === this.id)); } }; mark(); return row;
  }
  install() { this.apply(); const p = this.plugin; p.registerEvent(this.app.workspace.on('css-change', () => this.apply())); p.register(() => this.clear()); p.addCommand({ id: 'my-colours', name: 'Choose my colours', callback: () => new SchemeModal(this.app, this).open() }); }
}
