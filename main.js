'use strict';
/* Althas Map – a shared, syncable campaign map for Obsidian.
 * All markings are stored as one JSON object per line inside a ```althas-map-data block
 * in an ordinary markdown note, so any note sync (Relay, Obsidian Sync, Git, OneDrive) carries them. */
const obsidian = require('obsidian');
const { Plugin, MarkdownRenderChild, Modal, Setting, PluginSettingTab, Notice, TFile } = obsidian;

const DATA_LANG = 'althas-map-data';
const DATA_RE = /```althas-map-data[^\n]*\n([\s\S]*?)\n?```/;
const PALETTE = ['#f38ba8', '#fab387', '#f9e2af', '#a6e3a1', '#94e2d5', '#89b4fa', '#cba6f7', '#f5c2e7', '#ffffff', '#1e1e2e'];
const SHAPES = { token: 'Player character (PC)', npc: 'NPC', foe: 'Enemy', dot: 'Point', town: 'Town / house', city: 'City', castle: 'Castle / fortress', temple: 'Temple', tavern: 'Tavern / inn', ship: 'Ship / port', camp: 'Camp', cave: 'Cave / dungeon', mountain: 'Mountain / pass', forest: 'Forest', battle: 'Battle', danger: 'Danger', treasure: 'Treasure / loot', quest: 'Quest', rumor: 'Rumor / unknown', secret: 'Secret', person: 'Person / NPC', flag: 'Flag / goal' };
// glyphs drawn white inside the pin head, designed in a box of about -8..8
const GLYPHS = {
  dot: { d: 'M-3.5,0a3.5,3.5 0 1 0 7,0a3.5,3.5 0 1 0 -7,0Z' },
  town: { d: 'M-7,0L0,-7L7,0H5V7H1.5V3H-1.5V7H-5V0Z' },
  city: { d: 'M-8,7V-1H-5V-4H-2V7ZM0,7V-7L3,-9L6,-7V7ZM-6.5,1V3H-4.5V1ZM1.5,-4V-2H4.5V-4ZM1.5,1V3H4.5V1Z', evenodd: true },
  castle: { d: 'M-7,7V-3H-7V-7H-4.5V-4.5H-2.5V-7H2.5V-4.5H4.5V-7H7V-3V7H2V3A2,2 0 0 0 -2,3V7Z' },
  temple: { d: 'M-8,-2L0,-8L8,-2ZM-6.5,-1H-4V5H-6.5ZM-1.25,-1H1.25V5H-1.25ZM4,-1H6.5V5H4ZM-8,5.5H8V7.5H-8Z' },
  tavern: { d: 'M-6,-6H3V7H-6ZM3,-3H5.5A2.5,2.5 0 0 1 8,-0.5V1.5A2.5,2.5 0 0 1 5.5,4H3V2H5.5A0.5,0.5 0 0 0 6,1.5V-0.5A0.5,0.5 0 0 0 5.5,-1H3ZM-4,-3.5V4.5H-2.5V-3.5ZM-0.5,-3.5V4.5H1V-3.5Z', evenodd: true },
  ship: { d: 'M-8.5,2H8.5L5.5,7H-5.5ZM-0.8,-8H0.8V2H-0.8ZM1.5,-7L7,0.5H1.5ZM-1.5,-5L-6,0.5H-1.5Z' },
  camp: { d: 'M-8.5,7L0,-7.5L8.5,7ZM0,1L-2.5,7H2.5Z', evenodd: true },
  cave: { d: 'M-8.5,7C-8.5,-6 8.5,-6 8.5,7ZM-3.5,7C-3.5,0.5 3.5,0.5 3.5,7Z', evenodd: true },
  mountain: { d: 'M-8.5,6.5L-3,-2.5L-0.5,1L3.5,-7L8.5,6.5Z' },
  forest: { d: 'M0,-8.5L5.5,-1H2.5L7,5H1V8H-1V5H-7L-2.5,-1H-5.5Z' },
  battle: { d: 'M-7,-7L7,7M7,-7L-7,7M-7.5,3.5L-3.5,7.5M3.5,7.5L7.5,3.5', stroke: true },
  danger: { d: 'M-6.5,-0.5A6.5,6.5 0 1 1 6.5,-0.5V3H3.5V7H-3.5V3H-6.5ZM-4.2,-0.5a1.9,1.9 0 1 0 3.8,0a1.9,1.9 0 1 0 -3.8,0ZM0.4,-0.5a1.9,1.9 0 1 0 3.8,0a1.9,1.9 0 1 0 -3.8,0Z', evenodd: true },
  treasure: { d: 'M-7.5,-1H7.5V7H-7.5ZM-7.5,-2C-7.5,-8 7.5,-8 7.5,-2ZM-1.5,0V3.5H1.5V0Z', evenodd: true },
  quest: { d: 'M0,-8.5L2.4,-2.8L8.5,-2.6L3.8,1.3L5.4,7.3L0,3.9L-5.4,7.3L-3.8,1.3L-8.5,-2.6L-2.4,-2.8Z' },
  rumor: { text: '?' },
  secret: { d: 'M-8.5,0C-5,-6 5,-6 8.5,0C5,6 -5,6 -8.5,0ZM-3,0a3,3 0 1 0 6,0a3,3 0 1 0 -6,0Z', evenodd: true },
  person: { d: 'M-3.2,-4.5a3.2,3.2 0 1 0 6.4,0a3.2,3.2 0 1 0 -6.4,0ZM-6.5,8C-6.5,0.5 6.5,0.5 6.5,8Z' },
  flag: { d: 'M-5,8V-8H-3V8ZM-3,-8H7L4,-4.5L7,-1H-3Z' },
};
const LEGACY_SHAPE = { pin: 'dot', circle: 'dot', square: 'dot', diamond: 'dot', triangle: 'dot', star: 'quest', cross: 'battle' };
function drawMarker(parent, shape, color, r) {
  const key = GLYPHS[shape] ? shape : (LEGACY_SHAPE[shape] || 'dot');
  const gl = GLYPHS[key];
  const R = r * 1.25; // head radius
  el('path', { d: `M0,0C${-R * 0.45},${-R * 0.75} ${-R},${-R * 1.15} ${-R},${-R * 1.85}A${R},${R} 0 1 1 ${R},${-R * 1.85}C${R},${-R * 1.15} ${R * 0.45},${-R * 0.75} 0,0Z`, fill: color, stroke: '#1e1e2e', 'stroke-width': 1.5 }, parent);
  const g = el('g', { transform: `translate(0,${-R * 1.85}) scale(${(R * 0.78) / 9})` }, parent);
  if (gl.text) { const tx = el('text', { x: 0, y: 1, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': 17, 'font-weight': 800, fill: '#1e1e2e' }, g); tx.textContent = gl.text; }
  else if (gl.stroke) el('path', { d: gl.d, fill: 'none', stroke: '#1e1e2e', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
  else el('path', { d: gl.d, fill: '#1e1e2e', 'fill-rule': gl.evenodd ? 'evenodd' : 'nonzero' }, g);
  return -R * 1.85; // y of the head centre
}
const DASHES = { solid: { label: 'Solid', arr: '' }, dashed: { label: 'Dashed', arr: '12 7' }, dotted: { label: 'Dotted', arr: '1 7' }, dashdot: { label: 'Dash-dot', arr: '12 6 2 6' } };
const DEFAULT_LAYERS = [
  { id: 'L-permanent', name: 'Permanent', order: 0 },
  { id: 'L-temporary', name: 'Temporary', order: 1 },
  { id: 'L-characters', name: 'Characters', order: 2 },
];
const MONTHS = ['Deepfrost', 'Thawing', 'Seedwake', 'Bloomtide', 'Greenreach', 'Highsun', 'Emberrise', 'Harvest', 'Leafturn', 'Mistfall', 'Duskwind', 'Longnight'];
const TOOLS = [
  ['select', '@hand', 'Select / move / pan (V)'],
  ['marker', '@map-pin', 'Marker (M)'],
  ['text', '@type', 'Text label (T)'],
  ['free', '@pencil', 'Freehand (F)'],
  ['line', '@slash', 'Line (L)'],
  ['arrow', '@move-up-right', 'Arrow (A)'],
  ['rect', '@square', 'Rectangle (R)'],
  ['ellipse', '@circle', 'Ellipse (E)'],
  ['area', '@pentagon', 'Area – click points, double-click to finish (P)'],
  ['measure', '@ruler', 'Measure distance – click points, double-click to stop (D)'],
  ['reveal', '@cloud-fog', 'Clear the fog – drag over the map · with Alt: bring the fog back (G)'],
  ['erase', '@eraser', 'Eraser – click or drag over markings to delete them (X)'],
];
const TOOL_KEYS = { v: 'select', m: 'marker', t: 'text', f: 'free', l: 'line', a: 'arrow', r: 'rect', e: 'ellipse', p: 'area', d: 'measure', x: 'erase', g: 'reveal' };
const SVGNS = 'http://www.w3.org/2000/svg';

/* ---------------- data helpers ---------------- */
const uid = (p) => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const nowIso = () => new Date().toISOString();

function parseData(text) {
  const out = { meta: { t: 'meta' }, layers: new Map(), items: new Map() };
  const m = (text || '').match(DATA_RE);
  if (!m) return out;
  for (const line of m[1].split('\n')) {
    const s = line.trim();
    if (!s || s[0] !== '{') continue;
    let o;
    try { o = JSON.parse(s); } catch (e) { continue; }
    if (o.t === 'meta') Object.assign(out.meta, o);
    else if (o.t === 'layer' && o.id) out.layers.set(o.id, o);
    else if (o.t === 'item' && o.id) {
      const prev = out.items.get(o.id);
      if (!prev || (o.updated || '') >= (prev.updated || '')) out.items.set(o.id, o);
    }
  }
  return out;
}
function ensureDefaults(d) {
  if (d.layers.size === 0) DEFAULT_LAYERS.forEach((l) => d.layers.set(l.id, Object.assign({ t: 'layer' }, l)));
}
function serialize(d) {
  const lines = [JSON.stringify(d.meta)];
  [...d.layers.values()].sort((a, b) => (a.order || 0) - (b.order || 0)).forEach((l) => lines.push(JSON.stringify(l)));
  [...d.items.values()]
    .sort((a, b) => (a.created || '').localeCompare(b.created || '') || a.id.localeCompare(b.id))
    .forEach((i) => lines.push(JSON.stringify(i)));
  return lines.join('\n');
}
function writeBlock(text, body) {
  const block = '```' + DATA_LANG + '\n' + body + '\n```';
  if (DATA_RE.test(text)) return text.replace(DATA_RE, () => block);
  return (text || '').replace(/\s*$/, '') + '\n\n' + block + '\n';
}
const DATA_TEMPLATE = (body) => `---
type: map-data
tags:
  - map
---
# Map data
> Managed by the **Althas Map** plugin – change things on the map, not in this note.

\`\`\`${DATA_LANG}
${body}
\`\`\`
`;

function fmtDate(s) {
  const m = String(s || '').trim().match(/^(-?\d+)-(\d+)-(\d+)/);
  if (!m) return s || '';
  const mo = MONTHS[Number(m[2]) - 1];
  return mo ? `${Number(m[3])} ${mo}, ${m[1]} AA` : s;
}
function dayIdx(s) { const m = String(s || '').trim().match(/^(-?\d+)-(\d+)-(\d+)/); return m ? Number(m[1]) * 360 + (Number(m[2]) - 1) * 30 + (Number(m[3]) - 1) : null; }
function idxToDate(i) { const y = Math.floor(i / 360), r = i - y * 360; return `${y}-${String(Math.floor(r / 30) + 1).padStart(2, '0')}-${String((r % 30) + 1).padStart(2, '0')}`; }
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const pathLen = (pts) => pts.reduce((s, p, i) => (i ? s + dist(pts[i - 1], p) : 0), 0);
function polyArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
  return Math.abs(a) / 2;
}
function bbox(pts) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}
function el(tag, attrs, parent) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs || {}) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function initials(name) {
  const w = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!w.length) return '?';
  return (w.length === 1 ? w[0].slice(0, 2) : w[0][0] + w[w.length - 1][0]).toUpperCase();
}
const TOKENS = { token: 'pc', npc: 'npc', foe: 'foe' };
// character icons for tokens, drawn in a box of about -8..8; `holes` are painted in the token colour
const CHAR_ICONS = {
  initials: { label: 'Initials' },
  fairy: { label: 'Faerie', d: 'M-1.6,-5.6a1.7,1.7 0 1 0 3.4,0a1.7,1.7 0 1 0 -3.4,0ZM-1.3,-3.4H1.5L2.7,4.6H-2.5ZM-0.9,-2.2C-3.6,-7.6 -8.6,-6.6 -7.8,-2.8C-7.2,-0.2 -3.2,-0.2 -0.9,-1.2ZM1.1,-2.2C3.8,-7.6 8.8,-6.6 8,-2.8C7.4,-0.2 3.4,-0.2 1.1,-1.2ZM-1,0.2C-3.8,1 -6.8,3.8 -4.9,5.4C-3.4,6.6 -1.5,3.4 -1,1.4ZM1.2,0.2C4,1 7,3.8 5.1,5.4C3.6,6.6 1.7,3.4 1.2,1.4Z', holes: 'M-6.5,-6.8l0.5,1.1l1.1,0.5l-1.1,0.5l-0.5,1.1l-0.5,-1.1l-1.1,-0.5l1.1,-0.5Z' },
  frog: { label: 'Ribbet / frog', d: 'M-7.2,3C-7.2,-1 -4,-2.6 0,-2.6C4,-2.6 7.2,-1 7.2,3C7.2,5.6 4,6.8 0,6.8C-4,6.8 -7.2,5.6 -7.2,3ZM-6.3,-3a2.7,2.7 0 1 0 5.4,0a2.7,2.7 0 1 0 -5.4,0ZM0.9,-3a2.7,2.7 0 1 0 5.4,0a2.7,2.7 0 1 0 -5.4,0Z', holes: 'M-4.6,-3.2a1.1,1.1 0 1 0 2.2,0a1.1,1.1 0 1 0 -2.2,0ZM2.4,-3.2a1.1,1.1 0 1 0 2.2,0a1.1,1.1 0 1 0 -2.2,0ZM-3.4,2.4Q0,4.8 3.4,2.4Q0,3.9 -3.4,2.4Z' },
  ember: { label: 'Emberkin', d: 'M0,-8.8C2.2,-6.2 4.8,-4.6 4.8,-1.4C4.8,1.1 3,2.6 0,2.6C-3,2.6 -4.8,1.1 -4.8,-1.4C-4.8,-3.6 -3.2,-4.8 -2.6,-6.8C-1.6,-5.2 -1,-4.6 0,-4.6C0,-6.1 -0.6,-7.2 0,-8.8ZM-6.8,8.2C-6.8,4.6 -3.6,3.5 0,3.5C3.6,3.5 6.8,4.6 6.8,8.2Z', holes: 'M-2.4,-0.9a0.95,0.95 0 1 0 1.9,0a0.95,0.95 0 1 0 -1.9,0ZM0.5,-0.9a0.95,0.95 0 1 0 1.9,0a0.95,0.95 0 1 0 -1.9,0Z' },
};
const ANCESTRY_ICON = [[/fae|fairy|faerie|\bfee\b/i, 'fairy'], [/ribbet|frog|frosch/i, 'frog'], [/ember|infernis|drakona|fire|flamm/i, 'ember']];
function iconForAncestry(a) { for (const [re, k] of ANCESTRY_ICON) if (re.test(String(a || ''))) return k; return null; }
function tokenShape(variant, r) {
  if (variant === 'npc') { const k = r * 0.88; return `M${-k + 4},${-k}H${k - 4}Q${k},${-k} ${k},${-k + 4}V${k - 4}Q${k},${k} ${k - 4},${k}H${-k + 4}Q${-k},${k} ${-k},${k - 4}V${-k + 4}Q${-k},${-k} ${-k + 4},${-k}Z`; }
  if (variant === 'foe') { let d = ''; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; d += (i ? 'L' : 'M') + (r * 1.08 * Math.cos(a)).toFixed(2) + ',' + (r * 1.08 * Math.sin(a)).toFixed(2); } return d + 'Z'; }
  return `M${-r},0A${r},${r} 0 1 0 ${r},0A${r},${r} 0 1 0 ${-r},0Z`;
}
// character tokens: PC = circle with a white ring, NPC = rounded square, enemy = hexagon with a red ring.
// Shows initials, or a portrait image clipped to the shape.
function drawToken(parent, color, r, name, imgHref, clipId, variant, icon) {
  variant = variant || 'pc';
  const outer = tokenShape(variant, r + 2.5), inner = tokenShape(variant, r), pic = tokenShape(variant, r - 2.5);
  el('path', { d: outer, fill: '#1e1e2e' }, parent);
  el('path', { d: inner, fill: color }, parent);
  if (imgHref && clipId) {
    const defs = el('defs', {}, parent);
    const cp = el('clipPath', { id: clipId }, defs); el('path', { d: pic }, cp);
    el('image', { href: imgHref, x: -(r - 2.5), y: -(r - 2.5), width: 2 * (r - 2.5), height: 2 * (r - 2.5), preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${clipId})` }, parent);
  } else if (icon && CHAR_ICONS[icon] && CHAR_ICONS[icon].d) {
    const ic = CHAR_ICONS[icon], g = el('g', { transform: `scale(${(r * 0.8) / 8.5})` }, parent);
    el('path', { d: ic.d, fill: isDark(color) ? '#ffffff' : '#1e1e2e' }, g);
    if (ic.holes) el('path', { d: ic.holes, fill: color }, g);
  } else {
    const tx = el('text', { x: 0, y: 0.5, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'am-token-txt', fill: isDark(color) ? '#ffffff' : '#1e1e2e', 'font-size': r * (variant === 'pc' ? 0.95 : 0.85) }, parent);
    tx.textContent = initials(name);
  }
  const ring = { pc: { stroke: '#ffffff', w: 2.2 }, npc: { stroke: '#cdd6f4', w: 1.4, dash: '3 2' }, foe: { stroke: '#f38ba8', w: 2.4 } }[variant];
  el('path', { d: inner, fill: 'none', stroke: ring.stroke, 'stroke-width': ring.w, 'stroke-dasharray': ring.dash, 'stroke-opacity': 0.95 }, parent);
}
function isDark(c) { const m = /^#([0-9a-f]{6})$/i.exec(c || ''); if (!m) return false; const n = parseInt(m[1], 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 110; }
function setIco(el, name) {
  let i = el.querySelector(':scope > .am-ico');
  if (!i) { i = document.createElement('span'); i.className = 'am-ico'; el.prepend(i); }
  i.innerHTML = '';
  if (obsidian.setIcon) obsidian.setIcon(i, name); else i.textContent = name;
  return i;
}
function h(tag, cls, parent, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) {
    const m = typeof text === 'string' && text.match(/^@([a-z0-9-]+)(?:\s([\s\S]*))?$/);
    if (m) { setIco(e, m[1]); if (m[2]) { const s = document.createElement('span'); s.className = 'am-ico-label'; s.textContent = m[2]; e.appendChild(s); } }
    else e.textContent = text;
  }
  if (parent) parent.appendChild(e);
  return e;
}
function markerPath(shape, r) {
  switch (shape) {
    case 'square': return `M${-r},${-r}H${r}V${r}H${-r}Z`;
    case 'diamond': return `M0,${-r * 1.25}L${r * 1.1},0L0,${r * 1.25}L${-r * 1.1},0Z`;
    case 'triangle': return `M0,${-r * 1.2}L${r * 1.15},${r * 0.85}H${-r * 1.15}Z`;
    case 'star': {
      let d = '';
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 ? r * 0.5 : r * 1.25, a = -Math.PI / 2 + (i * Math.PI) / 5;
        d += (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(2) + ',' + (rr * Math.sin(a)).toFixed(2);
      }
      return d + 'Z';
    }
    case 'cross': { const w = r * 0.42; return `M${-w},${-r}H${w}V${-w}H${r}V${w}H${w}V${r}H${-w}V${w}H${-r}V${-w}H${-w}Z`; }
    case 'flag': return `M${-r * 0.7},${r * 1.4}V${-r * 1.3}L${r * 1.2},${-r * 0.75}L${-r * 0.55},${-r * 0.15}V${r * 1.4}Z`;
    case 'pin': return `M0,0C${-r * 0.4},${-r * 0.9} ${-r * 1.05},${-r * 1.2} ${-r * 1.05},${-r * 1.9}A${r * 1.05},${r * 1.05} 0 1 1 ${r * 1.05},${-r * 1.9}C${r * 1.05},${-r * 1.2} ${r * 0.4},${-r * 0.9} 0,0Z`;
    default: return `M${-r},0A${r},${r} 0 1 0 ${r},0A${r},${r} 0 1 0 ${-r},0Z`;
  }
}

const WIDTHS = [2, 3, 5, 8];
function previewSvg(kind, value) {
  const s = document.createElementNS(SVGNS, 'svg');
  s.setAttribute('class', 'am-prev');
  if (kind === 'charicon') {
    s.setAttribute('viewBox', '-15 -15 30 30'); s.setAttribute('width', 22); s.setAttribute('height', 22);
    drawToken(s, 'currentColor', 12, 'Ab', null, null, 'pc', value);
  } else if (kind === 'shape' && TOKENS[value]) {
    s.setAttribute('viewBox', '-15 -15 30 30'); s.setAttribute('width', 20); s.setAttribute('height', 20);
    drawToken(s, 'currentColor', 11, { token: 'PC', npc: 'N', foe: '!' }[value], null, null, TOKENS[value]);
  } else if (kind === 'shape') {
    s.setAttribute('viewBox', '-12.5 -32 25 33'); s.setAttribute('width', 17); s.setAttribute('height', 22);
    drawMarker(s, value, 'currentColor', 9);
  } else {
    s.setAttribute('viewBox', '0 0 36 14'); s.setAttribute('width', 36); s.setAttribute('height', 14);
    const w = kind === 'width' ? Number(value) * 0.8 : 2.4;
    const arr = kind === 'dash' ? DASHES[value].arr.split(' ').filter(Boolean).map((n) => Number(n) * 0.55).join(' ') : '';
    el('line', { x1: 3, y1: 7, x2: 33, y2: 7, stroke: 'currentColor', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-dasharray': arr || undefined }, s);
  }
  return s;
}
function picker(parent, kind, values, titles, onPick) {
  const wrap = h('div', 'am-picker', parent);
  const btns = {};
  values.forEach((v, i) => {
    const b = h('button', 'am-btn am-pick', wrap); b.appendChild(previewSvg(kind, v)); b.title = titles[i];
    b.onclick = (e) => { e.preventDefault(); onPick(v); };
    btns[v] = b;
  });
  return { el: wrap, set(v) { for (const k in btns) btns[k].classList.toggle('is-active', String(k) === String(v)); } };
}
// compact version: one button showing the current choice, click opens a grid
function dropPicker(parent, kind, values, titles, onPick) {
  const wrap = h('div', 'am-drop', parent);
  const cur = h('button', 'am-btn am-pick am-drop-cur', wrap); cur.title = 'Marker symbol';
  const grid = h('div', 'am-drop-grid', wrap);
  const inner = picker(grid, kind, values, titles, (v) => { grid.classList.remove('is-open'); onPick(v); });
  cur.onclick = (e) => { e.preventDefault(); grid.classList.toggle('is-open'); };
  return { el: wrap, set(v) { inner.set(v); cur.innerHTML = ''; cur.appendChild(previewSvg(kind, v)); const n = h('span', 'am-drop-name', cur, titles[values.indexOf(v)] || ''); cur.title = 'Marker symbol: ' + n.textContent; } };
}

/* ---------------- modals ---------------- */
class PromptModal extends Modal {
  constructor(app, title, value, placeholder, onSubmit) { super(app); this.t = title; this.v = value || ''; this.ph = placeholder || ''; this.cb = onSubmit; }
  onOpen() {
    this.titleEl.setText(this.t);
    const input = h('input', 'am-modal-input', this.contentEl);
    input.type = 'text'; input.value = this.v; input.placeholder = this.ph;
    const row = h('div', 'am-modal-buttons', this.contentEl);
    const ok = h('button', 'mod-cta', row, 'OK');
    const cancel = h('button', '', row, 'Cancel');
    const done = (val) => { this.close(); this.cb(val); };
    ok.onclick = () => done(input.value);
    cancel.onclick = () => this.close();
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); done(input.value); } });
    setTimeout(() => input.focus(), 10);
  }
  onClose() { this.contentEl.empty ? this.contentEl.empty() : (this.contentEl.innerHTML = ''); }
}
class ConfirmModal extends Modal {
  constructor(app, title, text, okText, onOk) { super(app); this.t = title; this.x = text; this.o = okText; this.cb = onOk; }
  onOpen() {
    this.titleEl.setText(this.t);
    h('p', '', this.contentEl, this.x);
    const row = h('div', 'am-modal-buttons', this.contentEl);
    const ok = h('button', 'mod-warning', row, this.o);
    const cancel = h('button', '', row, 'Cancel');
    ok.onclick = () => { this.close(); this.cb(); };
    cancel.onclick = () => this.close();
  }
  onClose() { this.contentEl.empty ? this.contentEl.empty() : (this.contentEl.innerHTML = ''); }
}
const ask = (app, title, value, ph) => new Promise((res) => new PromptModal(app, title, value, ph, res).open());
const confirm = (app, title, text, okText) => new Promise((res) => {
  let done = false;
  const m = new ConfirmModal(app, title, text, okText, () => { done = true; res(true); });
  const oc = m.onClose.bind(m); m.onClose = () => { oc(); setTimeout(() => { if (!done) res(false); }, 0); };
  m.open();
});

/* ---------------- storage ---------------- */
class MapStore {
  constructor(app, file) { this.app = app; this.file = file; }
  async load() { const d = parseData(await this.app.vault.read(this.file)); ensureDefaults(d); return d; }
  async mutate(fn) {
    let result;
    await this.app.vault.process(this.file, (text) => {
      const d = parseData(text); ensureDefaults(d);
      result = fn(d);
      return writeBlock(text, serialize(d));
    });
    if (this.onChange) try { this.onChange(); } catch (e) { console.error(e); }
    return result;
  }
}

/* ---------------- the map view ---------------- */
class MapView extends MarkdownRenderChild {
  constructor(plugin, containerEl, cfg, sourcePath) {
    super(containerEl);
    this.plugin = plugin; this.app = plugin.app; this.cfg = cfg; this.sourcePath = sourcePath;
    this.view = { s: 1, tx: 0, ty: 0 };
    this.tool = 'select';
    this.style = Object.assign({ color: '#f38ba8', shape: 'dot', dash: 'solid', width: 3, fill: true }, plugin.settings.lastStyle || {});
    this.data = { meta: { t: 'meta' }, layers: new Map(), items: new Map() };
    this.selected = null; this.draft = null; this.measure = null; this.drag = null;
    this.showLabels = plugin.settings.showLabels !== false;
    this.authorFilter = '';
    this.sidePanel = null; // 'item' | 'multi' | 'layers' | null
    this.multi = new Set(); this.eraseLayerOnly = true; this.erasing = null;
    this.timeOn = false; this.timeVal = null; this.showUndated = true; this.showRoutes = plugin.settings.showRoutes !== false;
  }

  onload() { this.init().catch((e) => { console.error(e); this.containerEl.setText ? this.containerEl.setText('Althas Map: ' + e.message) : (this.containerEl.textContent = 'Althas Map: ' + e.message); }); }

  async init() {
    const mc = this.app.metadataCache;
    const imgName = this.cfg.image || 'Althas Map.png';
    this.imageFile = mc.getFirstLinkpathDest(imgName, this.sourcePath);
    if (!this.imageFile) throw new Error(`image "${imgName}" not found in the vault`);
    const dataName = this.cfg.data;
    // default: keep the map data inside this very note (an althas-map-data block at the bottom)
    let df = dataName ? (mc.getFirstLinkpathDest(dataName, this.sourcePath) || mc.getFirstLinkpathDest(dataName + '.md', this.sourcePath)) : this.app.vault.getAbstractFileByPath(this.sourcePath);
    if (!df && dataName) {
      const folder = this.sourcePath.includes('/') ? this.sourcePath.slice(0, this.sourcePath.lastIndexOf('/')) : '';
      const d = { meta: { t: 'meta' }, layers: new Map(), items: new Map() }; ensureDefaults(d);
      df = await this.app.vault.create((folder ? folder + '/' : '') + dataName + '.md', DATA_TEMPLATE(serialize(d)));
    }
    this.dataFile = df;
    this.store = new MapStore(this.app, df);
    this.store.onChange = () => this.scheduleWiki();
    this.hiddenKey = 'althas-map-hidden:' + df.path;
    try { this.hidden = new Set(JSON.parse(localStorage.getItem(this.hiddenKey) || '[]')); } catch (e) { this.hidden = new Set(); }

    this.buildDom();
    await this.loadImage();
    await this.reload();
    this.fit();
    this.registerEvent(this.app.vault.on('modify', (f) => {
      if (f.path !== this.dataFile.path) return;
      clearTimeout(this._reloadT);
      this._reloadT = setTimeout(() => (this.drag || this.draft || this.erasing || this.reveal) ? (this._pendingReload = true) : this.reload(), 120);
    }));
    this._ro = new ResizeObserver(() => this.render());
    this._ro.observe(this.canvas);
  }
  onunload() { if (this._ro) this._ro.disconnect(); if (this.root && this.root.classList.contains('am-full')) { this.root.classList.remove('am-full'); if (this._placeholder) this._placeholder.remove(); this.root.remove(); } }

  loadImage() {
    return new Promise((res, rej) => {
      this.imgSrc = this.app.vault.getResourcePath(this.imageFile);
      const im = new Image();
      im.onload = () => { this.iw = im.naturalWidth; this.ih = im.naturalHeight; if (this._fitHeight) this._fitHeight(); res(); };
      im.onerror = () => rej(new Error('could not load map image'));
      im.src = this.imgSrc;
    });
  }

  async reload() {
    this._pendingReload = false;
    this.data = await this.store.load();
    if (!this.activeLayer || !this.data.layers.has(this.activeLayer)) this.activeLayer = this.plugin.settings.activeLayer && this.data.layers.has(this.plugin.settings.activeLayer) ? this.plugin.settings.activeLayer : [...this.data.layers.keys()][0];
    if (this.selected && !this.data.items.has(this.selected)) { this.selected = null; if (this.sidePanel === 'item') this.sidePanel = null; }
    for (const id of [...this.multi]) if (!this.data.items.has(id)) this.multi.delete(id);
    if (this.sidePanel === 'multi' && this.multi.size === 0) this.sidePanel = null;
    this.refreshToolbar();
    if (this.timeOn) this.buildTimebar();
    this.render();
    // don't rebuild the panel while someone is typing in it (our own saves trigger a reload too)
    if (!(this.side && this.side.contains(document.activeElement))) this.renderSide();
  }

  /* ---------- DOM ---------- */
  buildDom() {
    const root = this.containerEl;
    root.empty ? root.empty() : (root.innerHTML = '');
    root.classList.add('am-root');
    root.tabIndex = 0;
    ['mousedown', 'click', 'dblclick', 'pointerdown', 'touchstart', 'contextmenu'].forEach((ev) => root.addEventListener(ev, (e) => e.stopPropagation()));
    const auto = !this.cfg.height || this.cfg.height === 'auto';
    root.style.setProperty('--am-height', auto ? '640px' : this.cfg.height);
    if (auto && window.ResizeObserver) {
      // map height follows the page: as tall as the image needs at this width, but never taller than ~80 % of the window
      const fit = () => {
        const w = root.clientWidth; if (!w || root.classList.contains('am-full')) return;
        const ratio = this.iw && this.ih ? this.ih / this.iw : 0.78;
        const hgt = Math.round(Math.max(320, Math.min(w * ratio + 10, window.innerHeight * 0.8)));
        root.style.setProperty('--am-height', hgt + 'px');
      };
      this._ro = new ResizeObserver(() => fit()); this._ro.observe(root); this._fitHeight = fit;
      this.register && this.register(() => this._ro.disconnect());
    }
    this.root = root;

    const tb = h('div', 'am-toolbar', root);
    const g1 = h('div', 'am-group', tb);
    this.toolBtns = {};
    for (const [id, icon, tip] of TOOLS) {
      const b = h('button', 'am-btn am-tool', g1, icon);
      b.title = tip; b.dataset.tool = id;
      b.onclick = () => this.setTool(id);
      this.toolBtns[id] = b;
    }
    const g2 = h('div', 'am-group', tb);
    this.swatches = [];
    for (const c of PALETTE) {
      const s = h('button', 'am-swatch', g2); s.style.background = c; s.title = c; s.dataset.color = c;
      s.onclick = () => this.setStyle({ color: c }); this.swatches.push(s);
    }
    this.colorInput = h('input', 'am-color', g2); this.colorInput.type = 'color'; this.colorInput.title = 'Custom colour';
    this.colorInput.oninput = () => this.setStyle({ color: this.colorInput.value });
    const g3 = h('div', 'am-group', tb);
    this.shapeSel = dropPicker(g3, 'shape', Object.keys(SHAPES), Object.values(SHAPES), (v) => this.setStyle({ shape: v }));
    this.dashSel = picker(g3, 'dash', Object.keys(DASHES), Object.values(DASHES).map((d) => d.label), (v) => this.setStyle({ dash: v }));
    this.widthSel = picker(g3, 'width', WIDTHS, ['Thin', 'Normal', 'Thick', 'Heavy'], (v) => this.setStyle({ width: Number(v) }));
    this.fillChk = h('label', 'am-check', g3); const fc = h('input', '', this.fillChk); fc.type = 'checkbox'; h('span', '', this.fillChk, 'Fill');
    fc.onchange = () => this.setStyle({ fill: fc.checked }); this.fillInput = fc;
    this.eraseChk = h('label', 'am-check', g3); const ec = h('input', '', this.eraseChk); ec.type = 'checkbox'; ec.checked = true; h('span', '', this.eraseChk, 'Only active layer');
    this.eraseChk.title = 'Eraser only removes markings on the layer selected on the right';
    ec.onchange = () => { this.eraseLayerOnly = ec.checked; };
    const g4 = h('div', 'am-group', tb);
    h('span', 'am-lbl', g4, 'Layer');
    this.layerSel = h('select', 'am-select', g4);
    this.layerSel.title = 'New markings go on this layer';
    this.layerSel.onchange = () => { this.activeLayer = this.layerSel.value; this.plugin.settings.activeLayer = this.activeLayer; this.plugin.saveSettings(); };
    const g5 = h('div', 'am-group am-right', tb);
    const btn = (icon, tip, fn) => { const b = h('button', 'am-btn', g5, icon); b.title = tip; b.onclick = fn; return b; };
    this.fogBtn = btn('@cloud', 'Fog over places you have not been to (only for you)', () => { this.plugin.settings.fog = this.plugin.settings.fog === false; this.plugin.saveSettings(); this.refreshToolbar(); this.render(); });
    this.routesBtn = btn('@route', 'Show character routes', () => { this.showRoutes = !this.showRoutes; this.plugin.settings.showRoutes = this.showRoutes; this.plugin.saveSettings(); this.refreshToolbar(); this.render(); });
    this.timeBtn = btn('@history', 'Time travel – show the map at an in-game date', () => { this.timeOn = !this.timeOn; this.buildTimebar(); this.refreshToolbar(); this.render(); });
    this.labelsBtn = btn('@tag', 'Show / hide labels', () => { this.showLabels = !this.showLabels; this.plugin.settings.showLabels = this.showLabels; this.plugin.saveSettings(); this.refreshToolbar(); this.render(); });
    this.layersBtn = btn('@layers', 'Layers & filters', () => { this.sidePanel = this.sidePanel === 'layers' ? (this.selected ? 'item' : null) : 'layers'; this.renderSide(); });
    btn('⤢', 'Fit map', () => this.fit());
    this.fullBtn = btn('@maximize', 'Fullscreen (Esc to leave)', () => this.toggleFull());

    const body = h('div', 'am-body', root);
    this.canvas = h('div', 'am-canvas', body);
    this.svg = el('svg', { class: 'am-svg' }, this.canvas);
    this.imgEl = el('image', { preserveAspectRatio: 'none' }, this.svg);
    this.fogEl = el('image', { preserveAspectRatio: 'none', class: 'am-fog' }, this.svg);
    this.gItems = el('g', {}, this.svg);
    this.gDraft = el('g', {}, this.svg);
    this.status = h('div', 'am-status', this.canvas);
    this.timebar = h('div', 'am-timebar', this.canvas); this.timebar.style.display = 'none';
    this.tip = h('div', 'am-tip', this.canvas);
    this.side = h('div', 'am-side', this.canvas); // floating card that travels with the map

    this.svg.addEventListener('pointerdown', (e) => this.onDown(e));
    this.svg.addEventListener('pointermove', (e) => this.onMove(e));
    this.svg.addEventListener('pointerup', (e) => this.onUp(e));
    this.svg.addEventListener('pointercancel', (e) => this.onUp(e));
    this.svg.addEventListener('dblclick', (e) => this.onDbl(e));
    this.svg.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
    this.svg.addEventListener('pointerleave', () => { this.tip.style.display = 'none'; });
    root.addEventListener('keydown', (e) => this.onKey(e));
  }
  toggleFull(force) {
    const on = force !== undefined ? force : !this.root.classList.contains('am-full');
    if (on === this.root.classList.contains('am-full')) return;
    if (on) {
      // move the map to <body> so no transformed/scrolling ancestor can trap the fixed overlay
      this._placeholder = document.createComment('althas-map');
      this.root.parentNode.insertBefore(this._placeholder, this.root);
      document.body.appendChild(this.root);
      this.root.classList.add('am-full');
    } else {
      this.root.classList.remove('am-full');
      if (this._placeholder && this._placeholder.parentNode) { this._placeholder.parentNode.insertBefore(this.root, this._placeholder); this._placeholder.remove(); }
      else this.root.remove();
      this._placeholder = null;
    }
    this.fullBtn.classList.toggle('is-active', on);
    this.root.focus({ preventScroll: true });
    setTimeout(() => this.fit(), 50);
  }
  select(parent, opts, title, onChange) {
    const s = h('select', 'am-select', parent); s.title = title;
    for (const k in opts) { const o = h('option', '', s, opts[k]); o.value = k; }
    s.onchange = () => onChange(s.value);
    return s;
  }
  refreshToolbar() {
    for (const id in this.toolBtns) this.toolBtns[id].classList.toggle('is-active', id === this.tool);
    this.swatches.forEach((s) => s.classList.toggle('is-active', s.dataset.color === this.style.color));
    this.colorInput.value = /^#[0-9a-f]{6}$/i.test(this.style.color) ? this.style.color : '#ffffff';
    this.shapeSel.set(this.style.shape); this.dashSel.set(this.style.dash); this.widthSel.set(this.style.width);
    this.root.style.setProperty('--am-cur', this.style.color);
    this.fillInput.checked = !!this.style.fill;
    const t = this.tool;
    this.shapeSel.el.style.display = t === 'marker' ? '' : 'none';
    this.dashSel.el.style.display = this.widthSel.el.style.display = ['free', 'line', 'arrow', 'rect', 'ellipse', 'area'].includes(t) ? '' : 'none';
    this.fillChk.style.display = ['rect', 'ellipse', 'area'].includes(t) ? '' : 'none';
    this.eraseChk.style.display = t === 'erase' ? '' : 'none';
    this.labelsBtn.classList.toggle('is-active', this.showLabels);
    if (this.fogBtn) this.fogBtn.classList.toggle('is-active', this.plugin.settings.fog !== false);
    if (this.routesBtn) { this.routesBtn.classList.toggle('is-active', this.showRoutes); this.timeBtn.classList.toggle('is-active', this.timeOn); }
    this.layersBtn.classList.toggle('is-active', this.sidePanel === 'layers');
    const cur = this.layerSel.value;
    this.layerSel.innerHTML = '';
    for (const l of this.sortedLayers()) { const o = h('option', '', this.layerSel, l.name); o.value = l.id; }
    this.layerSel.value = this.activeLayer || cur;
    this.svg.dataset.tool = t;
  }
  sortedLayers() { return [...this.data.layers.values()].sort((a, b) => (a.order || 0) - (b.order || 0)); }
  setTool(t) {
    if (t !== 'select' && (this.sidePanel === 'item' || this.sidePanel === 'multi')) { this.selected = null; this.clearMulti(); this.sidePanel = null; this.renderSide(); }
    this.tool = t; this.draft = null;
    if (t !== 'measure') this.measure = null;
    this.refreshToolbar(); this.render();
    this.root.focus({ preventScroll: true });
  }
  setStyle(patch) {
    Object.assign(this.style, patch);
    this.plugin.settings.lastStyle = Object.assign({}, this.style); this.plugin.saveSettings();
    this.refreshToolbar();
    if (this.selected && this.sidePanel === 'item' && this.tool === 'select') {
      const it = this.data.items.get(this.selected);
      if (it) this.updateItem(it.id, { style: Object.assign({}, it.style, patch) });
    }
  }

  /* ---------- coordinates ---------- */
  rect() { return this.canvas.getBoundingClientRect(); }
  toImg(e) { const r = this.rect(); return [((e.clientX - r.left) - this.view.tx) / this.view.s, ((e.clientY - r.top) - this.view.ty) / this.view.s]; }
  toScr(p) { return [p[0] * this.view.s + this.view.tx, p[1] * this.view.s + this.view.ty]; }
  fit() {
    const r = this.rect(); if (!this.iw || !r.width) return;
    const s = Math.min(r.width / this.iw, r.height / this.ih);
    this.view = { s, tx: (r.width - this.iw * s) / 2, ty: (r.height - this.ih * s) / 2 };
    this.minS = s * 0.5; this.render();
  }
  zoomAt(sx, sy, f) {
    const s2 = Math.max(this.minS || 0.05, Math.min(10, this.view.s * f));
    const k = s2 / this.view.s;
    this.view = { s: s2, tx: sx - (sx - this.view.tx) * k, ty: sy - (sy - this.view.ty) * k };
    this.render();
  }

  /* ---------- distance ---------- */
  fmtDist(px) {
    const sc = this.data.meta.scale;
    if (sc && sc.pxPerUnit > 0) { const v = px / sc.pxPerUnit; return (v >= 100 ? v.toFixed(0) : v.toFixed(1)) + ' ' + (sc.unit || 'mi'); }
    return Math.round(px) + ' px';
  }

  /* ---------- pointer handling ---------- */
  hitId(e) { const t = e.target && e.target.closest ? e.target.closest('[data-id]') : null; return t ? t.dataset.id : null; }
  hitAt(x, y) { const n = document.elementFromPoint(x, y); const t = n && n.closest ? n.closest('[data-id]') : null; return t && this.svg.contains(t) ? t.dataset.id : null; }
  eraseAt(e) {
    const id = this.hitAt(e.clientX, e.clientY); if (!id) return;
    const it = this.data.items.get(id); if (!it) return;
    if (this.eraseLayerOnly && it.layer !== this.activeLayer) return;
    this.erasing.ids.add(id); this.erasing.removed.push(it); this.data.items.delete(id); this.render();
  }
  clearMulti() { this.multi.clear(); if (this.sidePanel === 'multi') this.sidePanel = null; }
  onDown(e) {
    if (e.button === 2) return;
    this.root.focus({ preventScroll: true });
    const p = this.toImg(e);
    const r = this.rect();
    const sp = [e.clientX - r.left, e.clientY - r.top];
    this.svg.setPointerCapture && this.svg.setPointerCapture(e.pointerId);
    const panStart = () => { this.drag = { type: 'pan', sp, tx: this.view.tx, ty: this.view.ty }; };
    if (e.button === 1 || e.shiftKey && this.tool !== 'select' && this.tool !== 'erase') { panStart(); return; }
    const t = this.tool;
    if (t === 'reveal') { this.reveal = { pts: [], r: Math.max(18, 46 / this.view.s), cover: e.altKey, gone: new Set() }; this.revealAt(p); return; }
    if (t === 'erase') { this.erasing = { ids: new Set(), removed: [] }; this.eraseAt(e); return; }
    if (t === 'select' && e.shiftKey) {
      const id = this.hitId(e);
      if (id) { if (this.selected && !this.multi.size) this.multi.add(this.selected); this.multi.has(id) ? this.multi.delete(id) : this.multi.add(id); this.selected = null; this.sidePanel = this.multi.size ? 'multi' : null; this.render(); this.renderSide(); return; }
      this.drag = { type: 'box', sp0: sp, sp }; return;
    }
    if (t === 'select') {
      const id = this.hitId(e);
      if (id && this.multi.size && this.multi.has(id)) {
        this.drag = { type: 'movemulti', start: p, orig: new Map([...this.multi].map((k) => [k, JSON.parse(JSON.stringify((this.data.items.get(k) || {}).pts || []))])), moved: false, sp };
        return;
      }
      if (this.multi.size) { this.clearMulti(); this.renderSide(); }
      if (id) {
        const it = this.data.items.get(id);
        if ((e.metaKey || e.ctrlKey) && it && it.link) { this.openLink(it.link); return; }
        this.selectItem(id);
        this.drag = { type: 'move', id, start: p, orig: JSON.parse(JSON.stringify(it.pts)), moved: false, sp };
      } else { if (this.selected) { this.selected = null; this.sidePanel = this.sidePanel === 'item' ? null : this.sidePanel; this.renderSide(); this.render(); } panStart(); }
      return;
    }
    if (t === 'marker' || t === 'text') {
      const hid = this.hitId(e), hit = hid && this.data.items.get(hid);
      if (hit && (hit.kind === 'marker' || hit.kind === 'text')) {
        this.selectItem(hid);
        this.drag = { type: 'move', id: hid, start: p, orig: JSON.parse(JSON.stringify(hit.pts)), moved: false, sp };
        return;
      }
    }
    if (t === 'marker') { this.createItem('marker', [p]); return; }
    if (t === 'text') { this.createText(p); return; }
    if (t === 'free') { this.draft = { kind: 'path', pts: [p], lastSp: sp }; this.render(); return; }
    if (['line', 'arrow', 'rect', 'ellipse'].includes(t)) { this.draft = { kind: t, pts: [p, p.slice()], sp0: sp }; this.render(); return; }
    const now = Date.now(), last = this._lastDown || { t: 0, sp: [-99, -99] };
    const isDouble = now - last.t < 380 && Math.hypot(sp[0] - last.sp[0], sp[1] - last.sp[1]) < 8;
    this._lastDown = { t: now, sp };
    if (t === 'area') {
      if (this.draft && isDouble) { this.draft.pts.pop(); if (this.draft.pts.length >= 3) this.finishDraft(); else { this.draft = null; this.render(); } this._lastDown = null; return; }
      if (!this.draft) { this.draft = { kind: 'polygon', pts: [p, p.slice()] }; }
      else {
        const first = this.toScr(this.draft.pts[0]);
        if (this.draft.pts.length >= 4 && Math.hypot(first[0] - sp[0], first[1] - sp[1]) < 12) { this.draft.pts.pop(); this.finishDraft(); return; }
        this.draft.pts[this.draft.pts.length - 1] = p; this.draft.pts.push(p.slice());
      }
      this.render(); return;
    }
    if (t === 'measure') {
      if (this.measure && !this.measure.done && isDouble) { this.measure.pts.pop(); this.measure.done = true; this._lastDown = null; this.render(); return; }
      if (!this.measure || this.measure.done) this.measure = { pts: [p, p.slice()], done: false };
      else { this.measure.pts[this.measure.pts.length - 1] = p; this.measure.pts.push(p.slice()); }
      this.render(); return;
    }
  }
  onMove(e) {
    const r = this.rect();
    const sp = [e.clientX - r.left, e.clientY - r.top];
    const p = this.toImg(e);
    if (this.drag && this.drag.type === 'pan') {
      this.view.tx = this.drag.tx + sp[0] - this.drag.sp[0]; this.view.ty = this.drag.ty + sp[1] - this.drag.sp[1]; this.render(); return;
    }
    if (this.reveal) { this.revealAt(p); return; }
    if (this.erasing) { this.eraseAt(e); return; }
    if (this.drag && this.drag.type === 'box') { this.drag.sp = sp; this.render(); return; }
    if (this.drag && this.drag.type === 'movemulti') {
      if (!this.drag.moved && Math.hypot(sp[0] - this.drag.sp[0], sp[1] - this.drag.sp[1]) < 4) return;
      this.drag.moved = true;
      const dx = p[0] - this.drag.start[0], dy = p[1] - this.drag.start[1];
      for (const [k, pts] of this.drag.orig) { const it = this.data.items.get(k); if (it) it.pts = pts.map((q) => [q[0] + dx, q[1] + dy]); }
      this.render(); return;
    }
    if (this.drag && this.drag.type === 'move') {
      if (!this.drag.moved && Math.hypot(sp[0] - this.drag.sp[0], sp[1] - this.drag.sp[1]) < 4) return;
      this.drag.moved = true;
      const dx = p[0] - this.drag.start[0], dy = p[1] - this.drag.start[1];
      const it = this.data.items.get(this.drag.id);
      if (it) { it.pts = this.drag.orig.map((q) => [q[0] + dx, q[1] + dy]); this.render(); }
      return;
    }
    if (this.draft) {
      if (this.draft.kind === 'path') {
        if (e.buttons && Math.hypot(sp[0] - this.draft.lastSp[0], sp[1] - this.draft.lastSp[1]) > 3) { this.draft.pts.push(p); this.draft.lastSp = sp; this.render(); }
      } else { this.draft.pts[this.draft.pts.length - 1] = p; this.render(); }
      return;
    }
    if (this.measure && !this.measure.done) { this.measure.pts[this.measure.pts.length - 1] = p; this.render(); return; }
    this.hover(e, sp);
  }
  onUp(e) {
    if (this.reveal) { this.revealDone().catch(console.error); return; }
    if (this.erasing) {
      const er = this.erasing; this.erasing = null;
      if (er.ids.size) { const ids = [...er.ids]; if (ids.includes(this.selected)) { this.selected = null; if (this.sidePanel === 'item') this.sidePanel = null; } ids.forEach((id) => this.multi.delete(id)); this.renderSide(); this.store.mutate((d) => ids.forEach((id) => d.items.delete(id))).then(() => new Notice(`Erased ${ids.length} marking${ids.length > 1 ? 's' : ''}`)); }
      if (this._pendingReload) this.reload();
      return;
    }
    if (this.drag && this.drag.type === 'box') {
      const d = this.drag; this.drag = null;
      const x0 = Math.min(d.sp0[0], d.sp[0]), x1 = Math.max(d.sp0[0], d.sp[0]), y0 = Math.min(d.sp0[1], d.sp[1]), y1 = Math.max(d.sp0[1], d.sp[1]);
      for (const it of this.data.items.values()) {
        if (!this.visible(it)) continue;
        const b = bbox(it.pts.map((q) => this.toScr(q)));
        if (b.x1 >= x0 && b.x0 <= x1 && b.y1 >= y0 && b.y0 <= y1) this.multi.add(it.id);
      }
      if (this.selected) { this.multi.add(this.selected); this.selected = null; }
      this.sidePanel = this.multi.size ? 'multi' : null;
      this.render(); this.renderSide(); return;
    }
    if (this.drag && this.drag.type === 'movemulti') {
      const d = this.drag; this.drag = null;
      if (d.moved) { const upd = [...d.orig.keys()].map((k) => this.data.items.get(k)).filter(Boolean); const now = nowIso(), who = this.plugin.settings.userName;
        this.store.mutate((dd) => upd.forEach((it) => { const cur = dd.items.get(it.id); if (cur) dd.items.set(it.id, Object.assign({}, cur, { pts: it.pts, updated: now, editedBy: who })); })); }
      if (this._pendingReload) this.reload();
      return;
    }
    if (this.drag) {
      const d = this.drag; this.drag = null;
      if (d.type === 'move' && d.moved) {
        const it = this.data.items.get(d.id);
        if (it && it.kind === 'marker' && TOKENS[(it.style || {}).shape] && dist(d.orig[0], it.pts[0]) * this.view.s > 6) {
          // a character token was moved: remember where it was, so the route can be drawn
          const trail = (it.trail || []).concat([{ pt: d.orig[0], date: it.date || '', at: it.updated || it.created }]);
          const patch = { pts: it.pts, trail };
          if (this.data.meta.today) patch.date = this.data.meta.today;
          this.updateItem(d.id, patch); if (this.sidePanel === 'item') this.renderSide();
        } else if (it) this.updateItem(d.id, { pts: it.pts });
      }
      if (this._pendingReload) this.reload();
      return;
    }
    if (this.draft && ['path', 'line', 'arrow', 'rect', 'ellipse'].includes(this.draft.kind)) {
      const pts = this.draft.pts;
      const a = this.toScr(pts[0]), b = this.toScr(pts[pts.length - 1]);
      const big = this.draft.kind === 'path' ? pts.length >= 2 : Math.hypot(a[0] - b[0], a[1] - b[1]) > 4;
      if (big) this.finishDraft(); else { this.draft = null; this.render(); }
    }
  }
  onDbl(e) {
    if (this.tool === 'select') {
      const id = this.hitId(e); if (id) { this.selectItem(id); this.sidePanel = 'item'; this.renderSide(); }
    }
  }
  onWheel(e) {
    e.preventDefault();
    const r = this.rect();
    const f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015));
    this.zoomAt(e.clientX - r.left, e.clientY - r.top, f);
  }
  onKey(e) {
    const tag = (e.target && e.target.tagName) || '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
    if (e.key === 'Escape' && !this.draft && !this.measure && !this.selected && !this.multi.size && this.root.classList.contains('am-full')) { this.toggleFull(false); e.preventDefault(); return; }
    if (e.key === 'Escape' && this.multi.size) { this.clearMulti(); this.renderSide(); this.render(); e.preventDefault(); return; }
    if (e.key === 'Escape') { this.draft = null; this.measure = null; if (this.selected) { this.selected = null; if (this.sidePanel === 'item') this.sidePanel = null; this.renderSide(); } this.render(); e.preventDefault(); return; }
    if (e.key === 'Enter' && this.draft && this.draft.kind === 'polygon') { this.draft.pts.pop(); if (this.draft.pts.length >= 3) this.finishDraft(); e.preventDefault(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && this.multi.size) { this.deleteItems([...this.multi]); this.clearMulti(); this.renderSide(); e.preventDefault(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && this.selected) { this.deleteItems([this.selected]); e.preventDefault(); return; }
    if (!e.metaKey && !e.ctrlKey && !e.altKey && TOOL_KEYS[e.key.toLowerCase()]) { this.setTool(TOOL_KEYS[e.key.toLowerCase()]); e.preventDefault(); e.stopPropagation(); }
    if (e.key === '+' || e.key === '=') { const r = this.rect(); this.zoomAt(r.width / 2, r.height / 2, 1.25); }
    if (e.key === '-') { const r = this.rect(); this.zoomAt(r.width / 2, r.height / 2, 0.8); }
  }
  hover(e, sp) {
    const id = this.hitId(e);
    const it = id && this.data.items.get(id);
    if (!it) { this.tip.style.display = 'none'; return; }
    const layer = this.data.layers.get(it.layer);
    const lines = [];
    if (it.label) lines.push('<b>' + esc(it.label) + '</b>');
    if (it.date) lines.push('Date: ' + esc(fmtDate(it.date)));
    if (it.link) lines.push('Link: ' + esc(it.link) + ' <span class="am-dim">(Ctrl/Cmd-click)</span>');
    const len = this.itemLength(it); if (len) lines.push('Length: ' + len);
    lines.push('<span class="am-dim">' + esc(it.author || '?') + ' · ' + esc(layer ? layer.name : '?') + '</span>');
    this.tip.innerHTML = lines.join('<br>');
    this.tip.style.display = 'block';
    this.tip.style.left = Math.min(sp[0] + 14, this.rect().width - 230) + 'px'; this.tip.style.top = (sp[1] + 14) + 'px';
  }
  itemLength(it) {
    if (['path', 'line', 'arrow'].includes(it.kind)) return this.fmtDist(pathLen(it.pts));
    if (it.kind === 'polygon') return 'perimeter ' + this.fmtDist(pathLen(it.pts.concat([it.pts[0]])));
    return '';
  }

  /* ---------- create / update / delete ---------- */
  async ensureUser() {
    if (this.plugin.settings.userName) return this.plugin.settings.userName;
    const n = await ask(this.app, 'Who are you? (shown on everything you put on the map)', '', 'e.g. Léonie');
    if (!n) return null;
    this.plugin.settings.userName = n.trim(); await this.plugin.saveSettings();
    return this.plugin.settings.userName;
  }
  async createText(p) {
    const label = await ask(this.app, 'Text on the map', '', 'e.g. Ambush here!');
    if (!label) return;
    this.createItem('text', [p], { label });
  }
  async createItem(kind, pts, extra) {
    const author = await this.ensureUser(); if (!author) { this.draft = null; this.render(); return; }
    if (!this.activeLayer) { new Notice('No layer – add one in Layers'); return; }
    const st = { color: this.style.color };
    if (kind === 'marker') {
      st.shape = this.style.shape;
      // markers on a "Characters" layer become character tokens automatically
      const L = this.data.layers.get(this.activeLayer);
      if (L && /charact|charakter|\bchars?\b|party|tokens?/i.test(L.name) && !(extra && extra.style)) st.shape = 'token';
    }
    if (['path', 'line', 'arrow', 'rect', 'ellipse', 'polygon'].includes(kind)) { st.dash = this.style.dash; st.width = this.style.width; }
    if (['rect', 'ellipse', 'polygon'].includes(kind)) st.fill = !!this.style.fill;
    const it = Object.assign({ t: 'item', id: uid('i'), layer: this.activeLayer, kind, pts: pts.map((q) => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]), style: st, label: '', desc: '', link: '', date: '', author, created: nowIso(), updated: nowIso() }, extra || {});
    this.data.items.set(it.id, it);
    this.draft = null;
    this.selected = it.id;
    if (kind === 'marker' || this.sidePanel === 'item') { this.sidePanel = 'item'; this.renderSide(true); }
    this.render();
    await this.store.mutate((d) => { d.items.set(it.id, it); });
  }
  finishDraft() {
    const d = this.draft; if (!d) return;
    let pts = d.pts;
    if (d.kind === 'path' && pts.length > 2) pts = simplify(pts, 0.8 / this.view.s);
    this.createItem(d.kind, pts);
  }
  async updateItem(id, patch) {
    const it = this.data.items.get(id); if (!it) return;
    Object.assign(it, patch, { updated: nowIso(), editedBy: this.plugin.settings.userName || it.editedBy });
    this.render();
    await this.store.mutate((d) => { const cur = d.items.get(id) || it; d.items.set(id, Object.assign({}, cur, patch, { updated: it.updated, editedBy: it.editedBy })); });
  }
  async deleteItems(ids) {
    ids.forEach((id) => { this.data.items.delete(id); this.multi.delete(id); });
    if (this.sidePanel === 'multi' && !this.multi.size) this.sidePanel = null;
    if (ids.includes(this.selected)) { this.selected = null; if (this.sidePanel === 'item') this.sidePanel = null; }
    this.render(); this.renderSide();
    await this.store.mutate((d) => ids.forEach((id) => d.items.delete(id)));
  }
  selectItem(id) { this.selected = id; this.sidePanel = 'item'; this.render(); this.renderSide(); }
  openLink(link) { this.app.workspace.openLinkText(String(link).replace(/^\[\[|\]\]$/g, ''), this.sourcePath, false); }

  /* ---------- rendering ---------- */
  allDates() {
    const s = new Set();
    for (const it of this.data.items.values()) { const d = dayIdx(it.date); if (d !== null) s.add(d); (it.trail || []).forEach((q) => { const e = dayIdx(q.date); if (e !== null) s.add(e); }); }
    const today = dayIdx(this.data.meta.today); if (today !== null) s.add(today);
    return [...s].sort((a, b) => a - b);
  }
  buildTimebar() {
    const bar = this.timebar; bar.innerHTML = '';
    if (!this.timeOn) { bar.style.display = 'none'; return; }
    bar.style.display = '';
    const dates = this.allDates();
    if (!dates.length) { h('span', '', bar, 'No dated markings yet – give markings an in-game date (e.g. 5-01-15) or set "Today in-game" in Layers.'); return; }
    let lo = dates[0], hi = dates[dates.length - 1]; if (lo === hi) { lo -= 1; hi += 1; }
    if (this.timeVal === null || this.timeVal < lo || this.timeVal > hi) this.timeVal = hi;
    const prev = h('button', 'am-btn am-mini', bar, '◀'); prev.title = 'Previous event';
    const range = h('input', 'am-range', bar); range.type = 'range'; range.min = lo; range.max = hi; range.step = 1; range.value = this.timeVal;
    const next = h('button', 'am-btn am-mini', bar, '▶'); next.title = 'Next event';
    const lab = h('b', 'am-timelabel', bar, fmtDate(idxToDate(this.timeVal)));
    const ul = h('label', 'am-check', bar); const uc = h('input', '', ul); uc.type = 'checkbox'; uc.checked = this.showUndated; h('span', '', ul, 'undated too');
    const play = h('button', 'am-btn am-mini', bar, '@play'); play.title = 'Play through all events';
    const set = (v) => { this.timeVal = Math.max(lo, Math.min(hi, v)); range.value = this.timeVal; lab.textContent = fmtDate(idxToDate(this.timeVal)); this.render(); };
    range.oninput = () => set(Number(range.value));
    prev.onclick = () => { const d = [...dates].reverse().find((x) => x < this.timeVal); set(d !== undefined ? d : lo); };
    next.onclick = () => { const d = dates.find((x) => x > this.timeVal); set(d !== undefined ? d : hi); };
    uc.onchange = () => { this.showUndated = uc.checked; this.render(); };
    play.onclick = () => {
      if (this._play) { clearInterval(this._play); this._play = null; setIco(play, 'play'); return; }
      let i = 0; set(dates[0]); setIco(play, 'pause');
      this._play = setInterval(() => { i++; if (i >= dates.length || !this.timeOn) { clearInterval(this._play); this._play = null; setIco(play, 'play'); return; } set(dates[i]); }, 1100);
    };
  }
  // where an item is at the current time-travel date (tokens with a route jump back along it); null = hidden
  atTime(it) {
    if (!this.timeOn || this.timeVal === null) return it;
    const own = dayIdx(it.date);
    if (it.kind === 'marker' && TOKENS[(it.style || {}).shape] && it.trail && it.trail.length) {
      const stops = it.trail.map((q) => ({ pt: q.pt, d: dayIdx(q.date) })).concat([{ pt: it.pts[0], d: own }]);
      let best = null;
      for (const s of stops) { if (s.d === null ? this.showUndated : s.d <= this.timeVal) best = s; }
      return best ? Object.assign({}, it, { pts: [best.pt] }) : null;
    }
    if (own === null) return this.showUndated ? it : null;
    return own <= this.timeVal ? it : null;
  }
  routeStops(it) {
    let stops = (it.trail || []).map((q) => ({ pt: q.pt, d: dayIdx(q.date), date: q.date })).concat([{ pt: it.pts[0], d: dayIdx(it.date), date: it.date }]);
    if (this.timeOn && this.timeVal !== null) { const out = []; for (const s of stops) { if (s.d === null ? this.showUndated : s.d <= this.timeVal) out.push(s); } stops = out; }
    return stops;
  }
  travelText(px) {
    const sc = this.data.meta.scale; if (!sc || !(sc.pxPerUnit > 0)) return '';
    const u = String(sc.unit || '').toLowerCase();
    const per = Number(this.data.meta.perDay) || (/^km|kilomet/.test(u) ? 40 : /^mi|mile|meil/.test(u) ? 24 : 0);
    if (!per) return '';
    const days = px / sc.pxPerUnit / per;
    return days < 1 ? ' · < 1 day' : ` · ≈ ${days < 10 ? days.toFixed(1) : Math.round(days)} days`;
  }
  drawRoutes() {
    for (const it of this.data.items.values()) {
      if (it.kind !== 'marker' || !TOKENS[(it.style || {}).shape] || !it.trail || !it.trail.length) continue;
      if (this.hidden.has(it.layer) || (this.authorFilter && it.author !== this.authorFilter)) continue;
      const stops = this.routeStops(it); if (stops.length < 2) continue;
      const P = stops.map((s) => this.toScr(s.pt));
      const c = (it.style || {}).color || '#cba6f7';
      el('polyline', { points: P.map((q) => q.join(',')).join(' '), fill: 'none', stroke: '#1e1e2e', 'stroke-width': 5, 'stroke-opacity': 0.35, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, this.gItems);
      el('polyline', { points: P.map((q) => q.join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': 2.6, 'stroke-dasharray': '7 6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, this.gItems);
      P.slice(0, -1).forEach((q, i) => { const dot = el('circle', { cx: q[0], cy: q[1], r: 3.5, fill: c, stroke: '#1e1e2e', 'stroke-width': 1.2 }, this.gItems); if (stops[i].date) { const tt = el('title', {}, dot); tt.textContent = fmtDate(stops[i].date); } });
      const px = pathLen(stops.map((s) => s.pt));
      const k = Math.floor((P.length - 1) / 2);
      this.segTag(this.gItems, P[k], P[k + 1], (it.label ? it.label + ': ' : '') + this.fmtDist(px) + this.travelText(px), 'am-dist am-route-tag');
    }
  }
  /* ---------- fog of war ---------- */
  fogHoles() {
    const H = [], nums = (s) => String(s || '').split(';').map((x) => x.split(',').map(Number)).filter((a) => a.length > 2 && !a.some(isNaN)), R = this.iw * 0.062, mc = this.app.metadataCache;
    nums(this.cfg.known).forEach(([x, y, r]) => H.push([x, y, r]));
    for (const it of this.data.items.values()) {
      if (it.kind === 'reveal') { it.pts.forEach((p) => H.push([p[0], p[1], it.r || R * 0.7])); continue; }
      if (it.kind !== 'marker') continue;
      if ((it.style || {}).shape === 'token') { H.push([...it.pts[0], R]); (it.trail || []).forEach((q) => { if (q.date) H.push([...q.pt, R]); }); }
      else if (it.link) { const f = mc.getFirstLinkpathDest(String(it.link).replace(/^\[\[|\]\]$/g, '').split('|')[0], this.sourcePath), fm = f && (mc.getFileCache(f) || {}).frontmatter; if (fm && fm.visited === true) H.push([...it.pts[0], R]); }
    }
    return H;
  }
  drawFog() {
    const on = this.plugin.settings.fog !== false; this.fogEl.style.display = on ? '' : 'none'; if (!on) return;
    const { s, tx, ty } = this.view, H = this.fogHoles(), key = JSON.stringify(H.map((q) => q.map(Math.round)));
    if (key !== this._fogKey) {
      this._fogKey = key; const k = 4, w = Math.ceil(this.iw / k), hh = Math.ceil(this.ih / k), c = document.createElement('canvas'); c.width = w; c.height = hh; const g = c.getContext('2d'), rnd = seeded('fog');
      g.fillStyle = 'rgba(38,40,62,.86)'; g.fillRect(0, 0, w, hh);
      for (let i = 0; i < 420; i++) { const x = rnd() * w, y = rnd() * hh, r = 14 + rnd() * 52, l = rnd() < 0.55, q = g.createRadialGradient(x, y, 0, x, y, r), a = 0.05 + rnd() * 0.1; q.addColorStop(0, l ? `rgba(172,180,214,${a})` : `rgba(20,20,34,${a})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
      g.globalCompositeOperation = 'destination-out';
      for (const [x, y, r0] of H) { const r = (r0 * 1.35) / k, q = g.createRadialGradient(x / k, y / k, r * 0.45, x / k, y / k, r); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.beginPath(); g.arc(x / k, y / k, r, 0, 7); g.fill(); }
      String(this.cfg.keep || '').split(';').map((x) => x.split(',').map(Number)).filter((a) => a.length === 4 && !a.some(isNaN)).forEach(([x, y, a, b]) => { g.shadowColor = '#000'; g.shadowBlur = 8; g.fillStyle = '#000'; g.fillRect(x / k, y / k, a / k, b / k); g.shadowBlur = 0; });
      this.fogEl.setAttribute('href', c.toDataURL());
    }
    this.fogEl.setAttribute('x', tx); this.fogEl.setAttribute('y', ty); this.fogEl.setAttribute('width', this.iw * s); this.fogEl.setAttribute('height', this.ih * s);
  }
  revealAt(p) { const R = this.reveal, r = R.r; const l = R.pts[R.pts.length - 1]; if (R.cover) { for (const it of [...this.data.items.values()]) if (it.kind === 'reveal' && it.pts.some((q) => dist(q, p) < r)) { R.gone.add(it.id); this.data.items.delete(it.id); } } else if (!l || dist(l, p) > r * 0.45) { R.pts.push(p.map(Math.round)); this.data.items.set('fog-draft', { id: 'fog-draft', kind: 'reveal', pts: R.pts, r }); } this.render(); }
  async revealDone() {
    const R = this.reveal; this.reveal = null; this.data.items.delete('fog-draft');
    if (R.cover) { if (R.gone.size) await this.store.mutate((d) => R.gone.forEach((id) => d.items.delete(id))); return; }
    if (!R.pts.length) return; const it = { t: 'item', id: uid('f'), layer: 'L-fog', kind: 'reveal', pts: R.pts, r: Math.round(R.r), author: this.plugin.settings.userName || '', created: nowIso(), updated: nowIso() };
    this.data.items.set(it.id, it); this.render(); await this.store.mutate((d) => { d.items.set(it.id, it); });
  }
  visible(it) {
    if (it.kind === 'reveal') return false;
    if (this.hidden.has(it.layer)) return false;
    if (this.authorFilter && (it.author || '') !== this.authorFilter) return false;
    return true;
  }
  render() {
    if (!this.svg || !this.iw) return;
    const { s, tx, ty } = this.view;
    this.imgEl.setAttribute('href', this.imgSrc);
    this.imgEl.setAttribute('x', tx); this.imgEl.setAttribute('y', ty);
    this.imgEl.setAttribute('width', this.iw * s); this.imgEl.setAttribute('height', this.ih * s);
    this.drawFog();
    this.gItems.innerHTML = ''; this.gDraft.innerHTML = '';
    if (this.showRoutes) this.drawRoutes();
    const items = [...this.data.items.values()].filter((i) => this.visible(i)).map((i) => this.atTime(i)).filter(Boolean);
    const order = { polygon: 0, rect: 0, ellipse: 0, path: 1, line: 1, arrow: 1, text: 2, marker: 3 };
    const layerOrder = (id) => { const l = this.data.layers.get(id); return l ? (l.order || 0) : 0; };
    items.sort((a, b) => layerOrder(a.layer) - layerOrder(b.layer) || order[a.kind] - order[b.kind]);
    for (const it of items) this.drawItem(this.gItems, it, false);
    if (this.selected && this.data.items.get(this.selected) && this.visible(this.data.items.get(this.selected)) && this.atTime(this.data.items.get(this.selected))) this.drawSelection(this.atTime(this.data.items.get(this.selected)));
    for (const id of this.multi) { const it = this.data.items.get(id); if (it && this.visible(it)) this.drawSelection(it); }
    if (this.drag && this.drag.type === 'box') { const d = this.drag; el('rect', { x: Math.min(d.sp0[0], d.sp[0]), y: Math.min(d.sp0[1], d.sp[1]), width: Math.abs(d.sp[0] - d.sp0[0]), height: Math.abs(d.sp[1] - d.sp0[1]), class: 'am-boxsel' }, this.gDraft); }
    if (this.draft) this.drawItem(this.gDraft, { id: '', kind: this.draft.kind, pts: this.draft.pts, style: Object.assign({}, this.style, { shape: this.style.shape }) }, true);
    if (this.measure) this.drawMeasure();
    this.positionSide();
    const sc = this.data.meta.scale;
    this.status.textContent = (this.timeOn && this.timeVal !== null ? 'Time: ' + fmtDate(idxToDate(this.timeVal)) + ' · ' : '') + `${Math.round(s * 100)}%` + (sc ? ` · scale: ${Math.round(sc.pxPerUnit * 10) / 10} px = 1 ${sc.unit}` : ' · no scale set (Layers → Scale)') + (this.tool === 'area' && this.draft ? ' · double-click or Enter to finish' : '') + (this.tool === 'measure' ? (this.measure && this.measure.pts.length > 1 ? ' · total ' + this.fmtDist(pathLen(this.measure.done ? this.measure.pts : this.measure.pts)) : '') + ' · click points, double-click to stop, Esc to clear' : '') + (this.tool === 'erase' ? ' · click or drag over markings' + (this.eraseLayerOnly ? ' (only on layer "' + ((this.data.layers.get(this.activeLayer) || {}).name || '?') + '")' : '') : '') + (this.tool === 'select' ? ' · Shift-drag: select several' : '');
  }
  drawItem(g, it, isDraft) {
    const st = it.style || {};
    const color = st.color || '#f38ba8';
    const P = it.pts.map((q) => this.toScr(q));
    const id = isDraft ? undefined : it.id;
    const w = st.width || 3;
    const dash = (DASHES[st.dash] || DASHES.solid).arr.split(' ').filter(Boolean).map((n) => Number(n) * Math.max(1, w / 3)).join(' ');
    const common = { stroke: color, 'stroke-width': w, 'stroke-dasharray': dash || undefined, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: isDraft ? 0.75 : 1 };
    const fillOn = (k) => st.fill && ['rect', 'ellipse', 'polygon'].includes(k);
    const fillAttrs = (k) => ({ fill: fillOn(k) ? color : 'transparent', 'fill-opacity': fillOn(k) ? 0.22 : 0, 'pointer-events': 'all' });
    switch (it.kind) {
      case 'marker': {
        const grp = el('g', { transform: `translate(${P[0][0]},${P[0][1]})`, 'data-id': id, class: 'am-item' }, g);
        if (TOKENS[st.shape]) {
          let href = null;
          if (it.image && !this._exporting) { const f = this.app.metadataCache.getFirstLinkpathDest(String(it.image).replace(/^!?\[\[|\]\]$/g, ''), this.sourcePath); if (f) href = this.app.vault.getResourcePath(f); }
          drawToken(grp, color, st.shape === 'token' ? 14 : 12, it.label, href, href ? 'amclip-' + (id || 'draft') : null, TOKENS[st.shape], this.tokenIcon(it));
          if (this.showLabels && it.label) { const t = el('text', { x: 0, y: 27, 'text-anchor': 'middle', 'dominant-baseline': 'middle', class: 'am-label' }, grp); t.textContent = it.label; }
        } else {
          const hy = drawMarker(grp, st.shape || 'dot', color, 10);
          if (this.showLabels && it.label) this.label(grp, it.label, 15, hy);
        }
        break;
      }
      case 'text': {
        const grp = el('g', { transform: `translate(${P[0][0]},${P[0][1]})`, 'data-id': id, class: 'am-item' }, g);
        const t = el('text', { x: 0, y: 0, 'text-anchor': 'middle', 'dominant-baseline': 'middle', class: 'am-text', fill: color }, grp);
        t.textContent = it.label || 'Text';
        break;
      }
      case 'path': case 'line': case 'arrow': {
        const grp = el('g', { 'data-id': id, class: 'am-item' }, g);
        const pts = P.map((q) => q.join(',')).join(' ');
        el('polyline', { points: pts, fill: 'none', stroke: 'transparent', 'stroke-width': Math.max(14, w + 10), 'pointer-events': 'stroke' }, grp);
        el('polyline', Object.assign({ points: pts, fill: 'none' }, common), grp);
        if (it.kind === 'arrow' && P.length >= 2) {
          const a = P[P.length - 2], b = P[P.length - 1];
          const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 9 + w * 2.2, W2 = 5 + w * 1.4;
          const p1 = [b[0] - L * Math.cos(ang) + W2 * Math.sin(ang), b[1] - L * Math.sin(ang) - W2 * Math.cos(ang)];
          const p2 = [b[0] - L * Math.cos(ang) - W2 * Math.sin(ang), b[1] - L * Math.sin(ang) + W2 * Math.cos(ang)];
          el('polygon', { points: [b, p1, p2].map((q) => q.join(',')).join(' '), fill: color, opacity: common.opacity }, grp);
        }
        if (this.showLabels && it.label && P.length) this.label(grp, it.label, 0, 0, P[Math.floor(P.length / 2)]);
        if (isDraft && it.kind !== 'path' && P.length >= 2) this.segTag(g, P[0], P[P.length - 1], this.fmtDist(pathLen(it.pts)));
        break;
      }
      case 'rect': {
        const [a, b] = [P[0], P[P.length - 1]];
        const grp = el('g', { 'data-id': id, class: 'am-item' }, g);
        el('rect', Object.assign({ x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), width: Math.abs(a[0] - b[0]), height: Math.abs(a[1] - b[1]), rx: 3 }, common, fillAttrs('rect')), grp);
        if (this.showLabels && it.label) this.label(grp, it.label, 0, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
        break;
      }
      case 'ellipse': {
        const [a, b] = [P[0], P[P.length - 1]];
        const grp = el('g', { 'data-id': id, class: 'am-item' }, g);
        el('ellipse', Object.assign({ cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2, rx: Math.abs(a[0] - b[0]) / 2, ry: Math.abs(a[1] - b[1]) / 2 }, common, fillAttrs('ellipse')), grp);
        if (this.showLabels && it.label) this.label(grp, it.label, 0, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
        break;
      }
      case 'polygon': {
        const grp = el('g', { 'data-id': id, class: 'am-item' }, g);
        const pts = P.map((q) => q.join(',')).join(' ');
        if (isDraft) {
          el('polyline', Object.assign({ points: pts, fill: 'none' }, common), grp);
          el('circle', { cx: P[0][0], cy: P[0][1], r: 6, fill: '#ffffff', stroke: color, 'stroke-width': 2 }, grp);
        } else el('polygon', Object.assign({ points: pts }, common, fillAttrs('polygon')), grp);
        if (!isDraft && this.showLabels && it.label) { const c = centroid(P); this.label(grp, it.label, 0, 0, c); }
        break;
      }
    }
  }
  tokenIcon(it) {
    const st = it.style || {};
    if (st.icon) return st.icon === 'initials' ? null : st.icon;
    if (!it.link) return null;
    const f = this.app.metadataCache.getFirstLinkpathDest(String(it.link).replace(/^\[\[|\]\]$/g, ''), this.sourcePath);
    const fm = f && (this.app.metadataCache.getFileCache(f) || {}).frontmatter;
    return fm ? iconForAncestry(fm.ancestry) : null;
  }
  label(parent, text, dx, dy, at) {
    const x = at ? at[0] : dx, y = at ? at[1] : dy;
    const t = el('text', { x: at ? x : dx, y: at ? y : y - 2, 'text-anchor': at ? 'middle' : 'start', 'dominant-baseline': 'middle', class: 'am-label' }, parent);
    t.textContent = text;
  }
  distTag(g, at, txt) {
    const t = el('text', { x: at[0] + 12, y: at[1] - 12, class: 'am-dist' }, g); t.textContent = txt;
  }
  // label sitting on the middle of segment a→b, rotated along it and lifted a little off the line
  segTag(g, a, b, txt, cls) {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    let ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 40) ang = 0;
    const r = ang * Math.PI / 180, off = 11;
    const x = mx + off * Math.sin(r), y = my - off * Math.cos(r);
    const t = el('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'middle', transform: `rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`, class: cls || 'am-dist' }, g);
    t.textContent = txt;
  }
  drawSelection(it) {
    let P = it.pts.map((q) => this.toScr(q));
    if (it.kind === 'marker' && TOKENS[(it.style || {}).shape]) P = [[P[0][0] - 17, P[0][1] - 17], [P[0][0] + 17, P[0][1] + 17]];
    else if (it.kind === 'marker') P = [[P[0][0] - 14, P[0][1] - 37], [P[0][0] + 14, P[0][1] + 4]];
    if (it.kind === 'text') P = [[P[0][0] - 40, P[0][1] - 12], [P[0][0] + 40, P[0][1] + 12]];
    const b = bbox(P);
    el('rect', { x: b.x0 - 6, y: b.y0 - 6, width: b.x1 - b.x0 + 12, height: b.y1 - b.y0 + 12, rx: 6, class: 'am-selbox' }, this.gDraft);
  }
  drawMeasure() {
    const P = this.measure.pts.map((q) => this.toScr(q));
    el('polyline', { points: P.map((q) => q.join(',')).join(' '), class: 'am-measure' }, this.gDraft);
    P.forEach((q) => el('circle', { cx: q[0], cy: q[1], r: 4, class: 'am-measure-pt' }, this.gDraft));
    const pts = this.measure.pts;
    let total = 0;
    for (let i = 1; i < P.length; i++) {
      const d = dist(pts[i - 1], pts[i]); total += d;
      if (Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) > 18) this.segTag(this.gDraft, P[i - 1], P[i], this.fmtDist(d));
    }
    this.measureTotal = total;
    if (P.length > 2) { // more than one segment: total sits on the middle segment, in a pill
      const k = Math.floor((P.length - 1) / 2);
      const a = P[k], b = P[k + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const t = el('text', { x: mx, y: my + 16, 'text-anchor': 'middle', 'dominant-baseline': 'middle', class: 'am-dist am-dist-total' }, this.gDraft);
      t.textContent = 'Σ ' + this.fmtDist(total);
    }
  }

  /* ---------- side panel ---------- */
  isWikiLayer(l) { return !!l && (l.wiki !== undefined ? !!l.wiki : l.id !== 'L-temporary'); }
  scheduleWiki() {
    if (!this.cfg.wiki) return;
    clearTimeout(this._wikiT);
    this._wikiT = setTimeout(() => this.exportWiki(false).catch((e) => console.error('Althas Map: website map export failed', e)), 5000);
  }
  wikiPath() {
    let p = String(this.cfg.wiki).trim();
    if (!/\.(jpe?g|png|webp)$/i.test(p)) p += '.jpg';
    if (!p.includes('/')) { const dir = this.imageFile.parent ? this.imageFile.parent.path : ''; p = (dir && dir !== '/' ? dir + '/' : '') + p; }
    return obsidian.normalizePath ? obsidian.normalizePath(p) : p;
  }
  // draws the public layers (no temporary layer, no secret markers, no portraits) onto the map image and saves it as a picture for the website
  async exportWiki(manual) {
    if (!this.cfg.wiki || !this.iw) { if (manual) new Notice('Add a line "wiki: Althas Map (Wiki).jpg" to the map block first.'); return; }
    const K = 1.6, W = this.iw, H = this.ih;
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('xmlns', SVGNS); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const st = document.createElementNS(SVGNS, 'style');
    st.textContent = '.am-label,.am-text,.am-dist,.am-token-txt{font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}.am-label,.am-text,.am-dist{paint-order:stroke;stroke:#1e1e2e;stroke-width:3.5px;stroke-linejoin:round}.am-label{font-size:13px;font-weight:600;fill:#fff}.am-text{font-size:16px;font-weight:700}.am-dist{font-size:13px;font-weight:700;fill:#f9e2af}.am-route-tag{fill:#fff;font-size:12px}.am-token-txt{font-weight:800;letter-spacing:.5px}';
    svg.appendChild(st);
    const g = el('g', { transform: `scale(${K})` }, svg);
    const saved = { view: this.view, g: this.gItems, hidden: this.hidden, af: this.authorFilter, timeOn: this.timeOn, labels: this.showLabels };
    try {
      this._exporting = true;
      this.view = { s: 1 / K, tx: 0, ty: 0 }; this.gItems = g;
      this.hidden = new Set([...this.data.layers.values()].filter((l) => !this.isWikiLayer(l)).map((l) => l.id));
      this.authorFilter = ''; this.timeOn = false; this.showLabels = true;
      if (this.showRoutes) this.drawRoutes();
      const order = { polygon: 0, rect: 0, ellipse: 0, path: 1, line: 1, arrow: 1, text: 2, marker: 3 };
      const lo = (id) => { const l = this.data.layers.get(id); return l ? (l.order || 0) : 0; };
      const items = [...this.data.items.values()].filter((i) => this.visible(i) && (i.style || {}).shape !== 'secret');
      items.sort((a, b) => lo(a.layer) - lo(b.layer) || order[a.kind] - order[b.kind]);
      for (const it of items) this.drawItem(g, it, false);
    } finally {
      this._exporting = false;
      this.view = saved.view; this.gItems = saved.g; this.hidden = saved.hidden; this.authorFilter = saved.af; this.timeOn = saved.timeOn; this.showLabels = saved.labels;
    }
    const bin = await this.app.vault.readBinary(this.imageFile);
    const ext = (this.imageFile.extension || 'png').toLowerCase();
    const mapUrl = URL.createObjectURL(new Blob([bin], { type: ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/' + ext }));
    const svgUrl = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
    const load = (u) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('image load failed')); im.src = u; });
    let buf;
    try {
      const [a, b] = await Promise.all([load(mapUrl), load(svgUrl)]);
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const cx = cv.getContext('2d'); cx.drawImage(a, 0, 0, W, H); cx.drawImage(b, 0, 0, W, H);
      const path0 = this.wikiPath();
      const type = /\.png$/i.test(path0) ? 'image/png' : /\.webp$/i.test(path0) ? 'image/webp' : 'image/jpeg';
      const blob = await new Promise((r) => cv.toBlob(r, type, 0.88));
      buf = await blob.arrayBuffer();
    } finally { URL.revokeObjectURL(mapUrl); URL.revokeObjectURL(svgUrl); }
    const path = this.wikiPath();
    const ex = this.app.vault.getAbstractFileByPath(path);
    if (ex) await this.app.vault.modifyBinary(ex, buf); else await this.app.vault.createBinary(path, buf);
    if (manual) new Notice('Website map updated: ' + path.split('/').pop());
  }
  positionSide() {
    const side = this.side; if (!side || side.style.display === 'none') return;
    const r = this.rect(); const W = side.offsetWidth || 270, H = side.offsetHeight || 200, pad = 10;
    let box = null;
    if (this.sidePanel === 'item' && this.selected && this.data.items.get(this.selected)) box = this.data.items.get(this.selected).pts.map((q) => this.toScr(q));
    else if (this.sidePanel === 'multi' && this.multi.size) box = [...this.multi].map((id) => this.data.items.get(id)).filter(Boolean).flatMap((i) => i.pts.map((q) => this.toScr(q)));
    let x, y;
    if (box && box.length) {
      const b = bbox(box);
      const markerish = this.sidePanel === 'item' && ['marker', 'text'].includes((this.data.items.get(this.selected) || {}).kind);
      const x1 = b.x1 + (markerish ? 18 : 14), x0 = b.x0 - (markerish ? 18 : 14);
      x = x1 + W + pad <= r.width ? x1 : (x0 - W >= pad ? x0 - W : r.width - W - pad);
      y = (markerish ? b.y0 - 40 : b.y0) ;
    } else { x = r.width - W - pad; y = pad; }
    x = Math.max(pad, Math.min(r.width - W - pad, x));
    y = Math.max(pad, Math.min(r.height - H - pad, y));
    side.style.left = Math.round(x) + 'px'; side.style.top = Math.round(y) + 'px';
  }
  renderSide(focusLabel) {
    const side = this.side; side.innerHTML = '';
    this.refreshToolbar();
    if (!this.sidePanel) { side.style.display = 'none'; return; }
    side.style.display = '';
    if (this.sidePanel === 'layers') { this.renderLayers(side); return this.positionSide(); }
    if (this.sidePanel === 'multi') { this.renderMulti(side); return this.positionSide(); }
    const it = this.data.items.get(this.selected);
    if (!it) { side.style.display = 'none'; return; }
    const head = h('div', 'am-side-head', side);
    h('b', '', head, { marker: '@map-pin Marker', text: '@type Text', path: '@pencil Drawing', line: '@slash Line', arrow: '@move-up-right Arrow', rect: '@square Rectangle', ellipse: '@circle Ellipse', polygon: '@pentagon Area' }[it.kind] || it.kind);
    const x = h('button', 'am-btn am-x', head, '@x'); x.onclick = () => { this.selected = null; this.sidePanel = null; this.renderSide(); this.render(); };
    const field = (label) => { const f = h('label', 'am-field', side); h('span', '', f, label); return f; };
    const save = (patch) => this.updateItem(it.id, patch);
    const deb = (fn) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), 500); }; };

    const lab = h('input', '', field(it.kind === 'text' ? 'Text' : 'Name')); lab.value = it.label || ''; lab.placeholder = 'e.g. Roseport, Ambush, Nysa';
    lab.oninput = deb(() => save({ label: lab.value }));
    const desc = h('textarea', '', field('Notes')); desc.value = it.desc || ''; desc.rows = 3;
    desc.oninput = deb(() => save({ desc: desc.value }));

    const lf = field('Linked note (place, NPC, event, session …)');
    const link = h('input', '', lf); link.value = it.link || ''; link.placeholder = 'Note name';
    const dlId = 'am-notes-' + Math.random().toString(36).slice(2, 7);
    link.setAttribute('list', dlId);
    const dl = h('datalist', '', lf); dl.id = dlId;
    [...new Set(this.app.vault.getMarkdownFiles().map((f) => f.basename))].sort().forEach((n) => { const o = h('option', '', dl); o.value = n; });
    link.onchange = () => {
      const patch = { link: link.value.trim() };
      if (it.kind === 'marker') { // linking a character note turns the marker into the matching token
        const lf2 = this.app.metadataCache.getFirstLinkpathDest(patch.link, this.sourcePath);
        const ty = lf2 && ((this.app.metadataCache.getFileCache(lf2) || {}).frontmatter || {}).type;
        const map = { pc: 'token', npc: 'npc', contact: 'npc' };
        if (ty && map[ty] && !(it.style || {}).shapeLocked) patch.style = Object.assign({}, it.style, { shape: map[ty] });
        if (!it.label && lf2) patch.label = lf2.basename;
      }
      save(patch); this.renderSide();
    };
    if (it.link) {
      const row = h('div', 'am-row', side);
      const ob = h('button', 'am-btn', row, '@external-link Open ' + it.link); ob.onclick = () => this.openLink(it.link);
      const lfile = this.app.metadataCache.getFirstLinkpathDest(String(it.link).replace(/^\[\[|\]\]$/g, ''), this.sourcePath);
      const fm = lfile && this.app.metadataCache.getFileCache(lfile) && this.app.metadataCache.getFileCache(lfile).frontmatter;
      if (fm && fm['fc-date']) h('div', 'am-note', side, 'Linked note is on the calendar: ' + fmtDate(fm['fc-date']) + (fm['fc-end'] ? ' – ' + fmtDate(fm['fc-end']) : ''));
      else if (!lfile) h('div', 'am-note am-warn', side, 'No note with this name yet – it will be created when you open the link.');
    }
    const df = field('In-game date (year-month-day, e.g. 5-01-15)');
    const date = h('input', '', df); date.value = it.date || ''; date.placeholder = '5-01-15';
    const dShow = h('div', 'am-note', side, it.date ? fmtDate(it.date) : '');
    date.oninput = deb(() => { save({ date: date.value.trim() }); dShow.textContent = date.value.trim() ? fmtDate(date.value.trim()) : ''; });

    const layf = field('Layer');
    const lsel = h('select', 'am-select', layf);
    for (const l of this.sortedLayers()) { const o = h('option', '', lsel, l.name); o.value = l.id; }
    lsel.value = it.layer; lsel.onchange = () => save({ layer: lsel.value });

    const st = it.style || {};
    const sw = h('div', 'am-row am-swatches', field('Colour'));
    PALETTE.forEach((c) => { const s = h('button', 'am-swatch' + (st.color === c ? ' is-active' : ''), sw); s.style.background = c; s.onclick = (e) => { e.preventDefault(); save({ style: Object.assign({}, st, { color: c }) }); this.renderSide(); }; });
    if (it.kind === 'marker') {
      const sp = dropPicker(field('Symbol'), 'shape', Object.keys(SHAPES), Object.values(SHAPES), (v) => { save({ style: Object.assign({}, it.style, { shape: v }) }); sp.set(v); this.renderSide(); });
      sp.set(st.shape || 'pin'); sp.el.style.color = st.color;
      if (TOKENS[(it.style || {}).shape]) {
        const pf = field('Portrait (image in the vault, optional)');
        const pi = h('input', '', pf); pi.value = it.image || ''; pi.placeholder = 'e.g. Nysa Portrait.jpg';
        const pid = 'am-imgs-' + Math.random().toString(36).slice(2, 7); pi.setAttribute('list', pid);
        const pdl = h('datalist', '', pf); pdl.id = pid;
        (this.app.vault.getFiles ? this.app.vault.getFiles() : []).filter((f) => /^(png|jpe?g|webp|gif|avif|svg)$/i.test(f.extension)).map((f) => f.name).sort().forEach((n) => { const o = h('option', '', pdl); o.value = n; });
        pi.onchange = () => save({ image: pi.value.trim() });
        const icf = field('Token icon (used when there is no portrait)');
        const auto = this.tokenIcon(Object.assign({}, it, { style: Object.assign({}, it.style, { icon: null }) }));
        const ip = picker(icf, 'charicon', Object.keys(CHAR_ICONS), Object.values(CHAR_ICONS).map((c) => c.label), (v) => { save({ style: Object.assign({}, it.style, { icon: v }) }); ip.set(v); });
        ip.set((it.style || {}).icon || auto || 'initials'); ip.el.style.color = st.color;
        if (!(it.style || {}).icon && auto) h('div', 'am-note', icf, 'Picked automatically from the linked note\'s ancestry.');
      }
    }
    if (['path', 'line', 'arrow', 'rect', 'ellipse', 'polygon'].includes(it.kind)) {
      const lineField = field('Line');
      const ds = picker(lineField, 'dash', Object.keys(DASHES), Object.values(DASHES).map((d) => d.label), (v) => { save({ style: Object.assign({}, it.style, { dash: v }) }); ds.set(v); });
      ds.set(st.dash || 'solid'); ds.el.style.color = st.color;
      const ws = picker(lineField, 'width', WIDTHS, ['Thin', 'Normal', 'Thick', 'Heavy'], (v) => { save({ style: Object.assign({}, it.style, { width: Number(v) }) }); ws.set(v); });
      ws.set(st.width || 3); ws.el.style.color = st.color;
      const row = h('div', 'am-row', side);
      if (['rect', 'ellipse', 'polygon'].includes(it.kind)) {
        const fl = h('label', 'am-check', row); const fi = h('input', '', fl); fi.type = 'checkbox'; fi.checked = !!st.fill; h('span', '', fl, 'Fill');
        fi.onchange = () => save({ style: Object.assign({}, it.style, { fill: fi.checked }) });
      }
    }
    const len = this.itemLength(it);
    if (len) h('div', 'am-note', side, 'Length: ' + len);
    if (it.kind === 'marker' && TOKENS[(it.style || {}).shape]) {
      const n = (it.trail || []).length;
      const rr = h('div', 'am-row', side);
      if (n) {
        const px = pathLen((it.trail || []).map((q) => q.pt).concat([it.pts[0]]));
        h('span', 'am-note', rr, `Route: ${n} stop${n > 1 ? 's' : ''} · ${this.fmtDist(px)}${this.travelText(px)}`);
        const cb = h('button', 'am-btn am-mini', rr, 'Clear route'); cb.onclick = () => { save({ trail: [] }); this.renderSide(); };
        const ub = h('button', 'am-btn am-mini', rr, '@undo-2 Undo last move'); ub.title = 'Put the token back on its previous stop';
        ub.onclick = () => { const tr = (it.trail || []).slice(); const last = tr.pop(); if (last) { save({ pts: [last.pt], trail: tr, date: last.date || '' }); this.renderSide(); } };
      } else h('span', 'am-note', rr, 'Drag this token to travel – its route is drawn automatically.');
    }
    const meta = h('div', 'am-meta', side);
    meta.innerHTML = `Placed by <b>${esc(it.author || '?')}</b> · ${esc(new Date(it.created || Date.now()).toLocaleString())}` + (it.editedBy && it.updated !== it.created ? `<br>Last change by <b>${esc(it.editedBy)}</b> · ${esc(new Date(it.updated).toLocaleString())}` : '');
    const row = h('div', 'am-row', side);
    const del = h('button', 'am-btn mod-warning', row, '@trash-2 Delete'); del.onclick = () => this.deleteItems([it.id]);
    const dup = h('button', 'am-btn', row, '⧉ Duplicate');
    dup.onclick = async () => { const off = 20 / this.view.s; const copy = JSON.parse(JSON.stringify(it)); this.createItem(copy.kind, copy.pts.map((q) => [q[0] + off, q[1] + off]), { label: copy.label, desc: copy.desc, link: copy.link, date: copy.date, style: copy.style, layer: copy.layer }); };
    this.positionSide();
    if (focusLabel) setTimeout(() => lab.focus({ preventScroll: true }), 30);
  }
  renderMulti(side) {
    const items = [...this.multi].map((id) => this.data.items.get(id)).filter(Boolean);
    const head = h('div', 'am-side-head', side);
    h('b', '', head, `${items.length} selected`);
    const x = h('button', 'am-btn am-x', head, '@x'); x.onclick = () => { this.clearMulti(); this.renderSide(); this.render(); };
    const byKind = {}; items.forEach((i) => { byKind[i.kind] = (byKind[i.kind] || 0) + 1; });
    h('div', 'am-hint', side, Object.entries(byKind).map(([k, n]) => `${n}× ${k}`).join(' · '));
    const list = h('div', 'am-multilist', side);
    items.slice(0, 40).forEach((i) => { const r = h('div', 'am-multirow', list, `${i.label || i.kind} · ${i.author || '?'}`); r.onclick = () => { this.multi.delete(i.id); this.sidePanel = this.multi.size ? 'multi' : null; this.renderSide(); this.render(); }; r.title = 'Click to remove from selection'; });
    const lf = h('label', 'am-field', side); h('span', '', lf, 'Move to layer');
    const ls = h('select', 'am-select', lf); const o0 = h('option', '', ls, '—'); o0.value = '';
    for (const l of this.sortedLayers()) { const o = h('option', '', ls, l.name); o.value = l.id; }
    ls.onchange = async () => { if (!ls.value) return; const ids = items.map((i) => i.id), L = ls.value, now = nowIso(), who = this.plugin.settings.userName;
      items.forEach((i) => { i.layer = L; }); this.render();
      await this.store.mutate((d) => ids.forEach((id) => { const c = d.items.get(id); if (c) d.items.set(id, Object.assign({}, c, { layer: L, updated: now, editedBy: who })); })); };
    const sw = h('div', 'am-row am-swatches', (() => { const f = h('label', 'am-field', side); h('span', '', f, 'Colour for all'); return f; })());
    PALETTE.forEach((c) => { const s = h('button', 'am-swatch', sw); s.style.background = c; s.onclick = async (e) => { e.preventDefault(); const ids = items.map((i) => i.id), now = nowIso(), who = this.plugin.settings.userName;
      items.forEach((i) => { i.style = Object.assign({}, i.style, { color: c }); }); this.render();
      await this.store.mutate((d) => ids.forEach((id) => { const cur = d.items.get(id); if (cur) d.items.set(id, Object.assign({}, cur, { style: Object.assign({}, cur.style, { color: c }), updated: now, editedBy: who })); })); }; });
    const row = h('div', 'am-row', side);
    const del = h('button', 'am-btn mod-warning', row, `@trash-2 Delete ${items.length}`);
    del.onclick = async () => { if (items.length < 4 || await confirm(this.app, `Delete ${items.length} markings?`, 'They disappear for everyone.', 'Delete')) { await this.deleteItems(items.map((i) => i.id)); this.clearMulti(); this.renderSide(); } };
    h('div', 'am-hint', side, 'Shift-click adds/removes single markings, Shift-drag a box adds more. Drag a selected marking to move all. Esc clears.');
  }
  renderLayers(side) {
    const head = h('div', 'am-side-head', side);
    h('b', '', head, '@layers Layers');
    const x = h('button', 'am-btn am-x', head, '@x'); x.onclick = () => { this.sidePanel = this.selected ? 'item' : null; this.renderSide(); };
    const counts = {}; for (const it of this.data.items.values()) counts[it.layer] = (counts[it.layer] || 0) + 1;
    const layers = this.sortedLayers();
    for (const l of layers) {
      const r = h('div', 'am-layer' + (l.id === this.activeLayer ? ' is-active' : ''), side);
      const vis = h('input', '', r); vis.type = 'checkbox'; vis.checked = !this.hidden.has(l.id); vis.title = 'Show / hide (only for you)';
      vis.onchange = () => { vis.checked ? this.hidden.delete(l.id) : this.hidden.add(l.id); localStorage.setItem(this.hiddenKey, JSON.stringify([...this.hidden])); this.render(); };
      const name = h('span', 'am-layer-name', r, l.name); name.title = 'Click: draw on this layer · double-click: rename';
      name.onclick = () => { this.activeLayer = l.id; this.plugin.settings.activeLayer = l.id; this.plugin.saveSettings(); this.renderSide(); };
      name.ondblclick = async () => { const n = await ask(this.app, 'Rename layer', l.name); if (n) await this.store.mutate((d) => { const L = d.layers.get(l.id); if (L) L.name = n.trim(); }); };
      h('span', 'am-count', r, String(counts[l.id] || 0));
      if (this.cfg.wiki) {
        const on = this.isWikiLayer(l);
        const wb = h('button', 'am-btn am-mini' + (on ? '' : ' am-off'), r, '@globe'); wb.title = on ? 'Shown on the website map – click to keep this layer off the website' : 'Not on the website map – click to show it there';
        wb.onclick = () => this.store.mutate((d) => { const L = d.layers.get(l.id); if (L) L.wiki = !on; });
      }
      const up = h('button', 'am-btn am-mini', r, '@arrow-up'); up.title = 'Move layer up (drawn later = on top)';
      up.onclick = () => this.store.mutate((d) => { const ls = [...d.layers.values()].sort((a, b) => (a.order || 0) - (b.order || 0)); const i = ls.findIndex((q) => q.id === l.id); if (i < ls.length - 1) { [ls[i], ls[i + 1]] = [ls[i + 1], ls[i]]; } ls.forEach((q, k) => { q.order = k; }); });
      const clr = h('button', 'am-btn am-mini', r, '@eraser'); clr.title = 'Remove everything on this layer';
      clr.onclick = async () => { if (await confirm(this.app, `Clear layer "${l.name}"?`, `Deletes all ${counts[l.id] || 0} markings on this layer – for everyone.`, 'Clear layer')) { await this.store.mutate((d) => { for (const [id, it] of d.items) if (it.layer === l.id) d.items.delete(id); }); } };
      const del = h('button', 'am-btn am-mini', r, '@trash-2'); del.title = 'Delete layer and everything on it';
      del.onclick = async () => {
        if (layers.length <= 1) { new Notice('Keep at least one layer'); return; }
        if (await confirm(this.app, `Delete layer "${l.name}"?`, `Deletes the layer and its ${counts[l.id] || 0} markings – for everyone.`, 'Delete layer')) {
          await this.store.mutate((d) => { d.layers.delete(l.id); for (const [id, it] of d.items) if (it.layer === l.id) d.items.delete(id); });
        }
      };
    }
    const add = h('button', 'am-btn am-wide', side, '＋ New layer');
    add.onclick = async () => { const n = await ask(this.app, 'New layer', '', 'e.g. Session 3 plans'); if (n) { const id = uid('L'); await this.store.mutate((d) => { d.layers.set(id, { t: 'layer', id, name: n.trim(), order: d.layers.size }); }); this.activeLayer = id; } };
    h('div', 'am-hint', side, 'Ticks hide layers only for you. Clear/delete affects everyone.' + (this.cfg.wiki ? ' The globe = layer appears on the website map (secret markers never do).' : ''));
    if (this.cfg.wiki) {
      const wbtn = h('button', 'am-btn am-wide', side, '@globe Update website map now');
      wbtn.onclick = () => this.exportWiki(true);
      h('div', 'am-hint', side, 'Also happens by itself a few seconds after you change the map. Publish the wiki afterwards to put it online.');
    }

    h('div', 'am-side-sub', side, '@user Show markings by');
    const af = h('select', 'am-select am-wide', side);
    const authors = [...new Set([...this.data.items.values()].map((i) => i.author || '?'))].sort();
    [['', 'Everyone']].concat(authors.map((a) => [a, a])).forEach(([v, t]) => { const o = h('option', '', af, t); o.value = v; });
    af.value = this.authorFilter; af.onchange = () => { this.authorFilter = af.value; this.render(); };
    const byAuthor = {}; for (const it of this.data.items.values()) byAuthor[it.author || '?'] = (byAuthor[it.author || '?'] || 0) + 1;
    h('div', 'am-hint', side, Object.entries(byAuthor).map(([a, n]) => `${a}: ${n}`).join(' · ') || 'Nothing on the map yet.');

    h('div', 'am-side-sub', side, '@calendar Today in-game');
    const tf = h('div', 'am-row', side);
    const ti = h('input', '', tf); ti.value = this.data.meta.today || ''; ti.placeholder = 'e.g. 5-01-15'; ti.style.width = '110px';
    const tl = h('span', 'am-note', tf, this.data.meta.today ? fmtDate(this.data.meta.today) : '');
    ti.onchange = async () => { const v = ti.value.trim(); tl.textContent = v ? fmtDate(v) : ''; await this.store.mutate((d) => { if (v) d.meta.today = v; else delete d.meta.today; }); };
    h('div', 'am-hint', side, 'Moved character tokens get this date – that makes routes and time travel work.');
    h('div', 'am-side-sub', side, '@ruler Scale');
    const sc = this.data.meta.scale;
    h('div', 'am-hint', side, sc ? `${Math.round(sc.pxPerUnit * 10) / 10} map px = 1 ${sc.unit}` : 'Not set – distances show in pixels.');
    const pdr = h('div', 'am-row', side); h('span', 'am-note', pdr, 'Travel per day:');
    const pdi = h('input', '', pdr); pdi.style.width = '60px'; pdi.value = this.data.meta.perDay || ''; pdi.placeholder = sc && /km/i.test(sc.unit) ? '40' : '24';
    h('span', 'am-note', pdr, (sc && sc.unit) || 'units');
    pdi.onchange = async () => { const v = Number(pdi.value.replace(',', '.')); await this.store.mutate((d) => { if (v > 0) d.meta.perDay = v; else delete d.meta.perDay; }); };
    const scb = h('button', 'am-btn am-wide', side, 'Set scale from a measurement');
    scb.onclick = async () => {
      if (!this.measure || this.measure.pts.length < 2) { new Notice('First measure a known distance with the ruler (e.g. between two towns), then click here.'); this.setTool('measure'); return; }
      const px = pathLen(this.measure.done ? this.measure.pts : this.measure.pts.slice(0, -1));
      const v = await ask(this.app, 'How far is the measured line in reality?', '', 'e.g. 50 miles  or  3 days');
      const m = v && v.trim().match(/^([\d.,]+)\s*(.*)$/);
      if (!m) return;
      const num = Number(m[1].replace(',', '.')); if (!(num > 0)) return;
      await this.store.mutate((d) => { d.meta.scale = { pxPerUnit: px / num, unit: (m[2] || 'mi').trim() }; });
      this.measure = null;
    };

    h('div', 'am-side-sub', side, '@triangle-alert Danger zone');
    const all = h('button', 'am-btn mod-warning am-wide', side, '@trash-2 Delete ALL markings');
    all.onclick = async () => {
      const n = this.data.items.size;
      if (await confirm(this.app, 'Delete all markings?', `Removes all ${n} markings on every layer – for everyone. Layers stay.`, 'Delete everything')) {
        await this.store.mutate((d) => { d.items.clear(); });
      }
    };
  }
}

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function centroid(P) { const b = bbox(P); return [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2]; }
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const sq = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  const segD = (p, a, b) => { const l = sq(a, b); if (!l) return sq(p, a); let t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l; t = Math.max(0, Math.min(1, t)); return sq(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); };
  const keep = new Array(pts.length).fill(false); keep[0] = keep[pts.length - 1] = true;
  const stack = [[0, pts.length - 1]]; const t2 = tol * tol;
  while (stack.length) { const [i, j] = stack.pop(); let md = 0, mi = -1; for (let k = i + 1; k < j; k++) { const d = segD(pts[k], pts[i], pts[j]); if (d > md) { md = d; mi = k; } } if (md > t2 && mi > 0) { keep[mi] = true; stack.push([i, mi], [mi, j]); } }
  return pts.filter((_, i) => keep[i]);
}

/* ---------------- plugin ---------------- */
const DEFAULT_SETTINGS = { userName: '', showLabels: true, lastStyle: null, activeLayer: null };
class AlthasMapPlugin extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    this.registerMarkdownCodeBlockProcessor('althas-map', (source, elx, ctx) => {
      const cfg = {};
      source.split('\n').forEach((line) => { const m = line.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2].replace(/^\[\[|\]\]$/g, ''); });
      ctx.addChild(new MapView(this, elx, cfg, ctx.sourcePath));
    });
    this.registerMarkdownCodeBlockProcessor('campaign-quote', async (source, elx, ctx) => {
      const cfg = {}; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2].replace(/^\[\[|\]\]$/g, ''); });
      const box = h('div', 'am-quote', elx);
      const f = this.app.metadataCache.getFirstLinkpathDest(cfg.note || 'Quotes', ctx.sourcePath);
      if (!f) { box.textContent = `No note "${cfg.note || 'Quotes'}" found.`; return; }
      const text = await this.app.vault.cachedRead(f);
      const quotes = text.replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => l.trim()).filter((l) => /^[-*] /.test(l) && !/^[-*] \[?\s*\]?\s*$/.test(l) && l.length > 4 && !/^[-*] (quote|zitat)\b/i.test(l)).map((l) => l.replace(/^[-*] /, ''));
      const show = () => {
        box.innerHTML = '';
        if (!quotes.length) { box.textContent = 'No quotes yet – add some to ' + f.basename + '.'; return; }
        const q = quotes[Math.floor(Math.random() * quotes.length)];
        const body = h('div', 'am-quote-body', box);
        if (obsidian.MarkdownRenderer && obsidian.MarkdownRenderer.render) obsidian.MarkdownRenderer.render(this.app, q, body, ctx.sourcePath, this);
        else body.textContent = q;
        const b = h('button', 'am-btn am-mini am-quote-btn', box, '@shuffle'); b.title = 'Another quote'; b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); show(); };
      };
      show();
    });
    this.registerMarkdownCodeBlockProcessor(DATA_LANG, (source, elx) => {
      const d = parseData('```' + DATA_LANG + '\n' + source + '\n```');
      const box = elx.createDiv ? elx.createDiv({ cls: 'am-databox' }) : h('div', 'am-databox', elx);
      const authors = new Set([...d.items.values()].map((i) => i.author));
      box.textContent = `Map data – ${d.items.size} markings on ${d.layers.size || 3} layers by ${authors.size} people. Managed by the Althas Map plugin; edit on the map.`;
    });
    this.addSettingTab(new AlthasMapSettingTab(this.app, this));
    this.companion = new Companion(this); this.features = new Features(this); this.more = new More(this); this.table = new Table(this); this.companion.install(); this.features.install(); this.more.install(); this.table.install(); this.lists = new Lists(this); this.lists.install(); this.tidy = new Tidy(this); this.tidy.install();
    this.addCommand({ id: 'check-update', name: 'Check for plugin updates', callback: () => this.checkUpdate(true) });
    this.app.workspace.onLayoutReady(() => { setTimeout(() => this.checkUpdate(false), 15000); });
    this.registerInterval(window.setInterval(() => this.checkUpdate(false), 6 * 3600 * 1000));
    this.addCommand({ id: 'rebuild-chronicle', name: 'Rebuild chronicle (timeline page)', callback: () => this.buildChronicle(true) });
    this.app.workspace.onLayoutReady(() => {
      this.registerEvent(this.app.metadataCache.on('resolved', () => this.queueChronicle()));
      this.queueChronicle();
    });
  }
  // update check: looks for a newer version on GitHub and OFFERS it – nothing is installed without a click
  async checkUpdate(manual) {
    if (!manual && this.app.plugins.enabledPlugins && this.app.plugins.enabledPlugins.has('obsidian42-brat')) return; // BRAT does the updating
    const BASE = 'https://raw.githubusercontent.com/echoisablub/althas-obsidian/main/';
    const get = async (f) => (await obsidian.requestUrl({ url: BASE + f + '?t=' + Date.now(), throw: true }));
    const newer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) > (y[i] || 0)) return true; if ((x[i] || 0) < (y[i] || 0)) return false; } return false; };
    let remote;
    try { remote = (await get('manifest.json')).json; } catch (e) { if (manual) new Notice('Update check failed – are you online?'); return; }
    if (!remote || !newer(remote.version, this.manifest.version)) { if (manual) new Notice('Althas is up to date (' + this.manifest.version + ')'); return; }
    if (!manual && this._offered === remote.version) return;
    this._offered = remote.version;
    const n = new Notice('', 0);
    const box = n.noticeEl || n.messageEl; if (!box) return;
    box.empty ? box.empty() : (box.innerHTML = '');
    h('div', '', box, `Althas update available: ${this.manifest.version} → ${remote.version}`);
    const row = h('div', 'alt-update-row', box);
    const yes = h('button', 'mod-cta', row, 'Install'); const no = h('button', '', row, 'Later');
    no.onclick = (e) => { e.stopPropagation(); n.hide(); };
    yes.onclick = async (e) => {
      e.stopPropagation(); yes.disabled = true; yes.textContent = 'Installing …';
      try {
        const files = {};
        for (const f of ['main.js', 'styles.css', 'manifest.json']) files[f] = (await get(f)).text;
        if (!files['main.js'] || !files['main.js'].includes('AlthasMapPlugin')) throw new Error('download looks broken');
        const dir = this.manifest.dir || ('.obsidian/plugins/' + this.manifest.id);
        for (const [f, text] of Object.entries(files)) await this.app.vault.adapter.write(dir + '/' + f, text);
        n.hide(); new Notice(`Althas ${remote.version} installed – reloading …`, 5000);
        setTimeout(async () => { const id = this.manifest.id; await this.app.plugins.disablePlugin(id); await this.app.plugins.enablePlugin(id); }, 1200);
      } catch (err) { console.error(err); yes.textContent = 'Failed – try again'; yes.disabled = false; }
    };
  }
  queueChronicle() { clearTimeout(this._chronT); this._chronT = setTimeout(() => this.buildChronicle(false).catch((e) => console.error('Althas Map: chronicle failed', e)), 4000); }
  // fills a note with `chronicle: auto` in its frontmatter with every dated note of the calendar, in in-game order.
  // Only notes marked dg-publish get a link (the page is for the website); sessions appear by name only.
  async buildChronicle(manual) {
    const mc = this.app.metadataCache;
    const files = this.app.vault.getMarkdownFiles();
    const targets = files.filter((f) => ((mc.getFileCache(f) || {}).frontmatter || {}).chronicle === 'auto');
    if (!targets.length) { if (manual) new Notice('No note with "chronicle: auto" in its properties.'); return; }
    for (const target of targets) {
      const tfm = mc.getFileCache(target).frontmatter;
      const cal = tfm['chronicle-calendar'] || 'Althas';
      const pubOnly = tfm['chronicle-public'] !== false;
      const E = [];
      for (const f of files) {
        if (f === target || /(^|\/)Templates?\//.test(f.path)) continue;
        const fm = (mc.getFileCache(f) || {}).frontmatter;
        if (!fm || fm['fc-calendar'] !== cal) continue;
        const d = dayIdx(fm['fc-date']); if (d === null) continue;
        const pub = fm['dg-publish'] === true || fm['dg-publish'] === 'true';
        const session = fm.type === 'session';
        if (pubOnly && !pub && !session) continue;
        const end = dayIdx(fm['fc-end']);
        E.push({ d, end: end !== null && end > d ? end : null, name: String(fm['fc-display-name'] || f.basename), file: f.basename, link: pub || !pubOnly, type: fm.type || '', session, num: Number(fm.session), summary: (pub || !pubOnly) && fm.summary ? String(fm.summary).replace(/\s+/g, ' ') : '' });
      }
      E.sort((a, b) => a.d - b.d || (b.session - a.session) || a.name.localeCompare(b.name));
      let md = '';
      if (!E.length) md = '_Nothing dated yet._\n';
      let lastMonth = null;
      for (const e of E) {
        const y = Math.floor(e.d / 360), m = Math.floor((e.d - y * 360) / 30), day = e.d - y * 360 - m * 30 + 1;
        const key = y + '-' + m;
        if (key !== lastMonth) { md += `${lastMonth === null ? '' : '\n'}### ${MONTHS[m]} ${y} AA\n`; lastMonth = key; }
        let when = String(day);
        if (e.end !== null) { const y2 = Math.floor(e.end / 360), m2 = Math.floor((e.end - y2 * 360) / 30), d2 = e.end - y2 * 360 - m2 * 30 + 1; when += '–' + d2 + (m2 !== m || y2 !== y ? ' ' + MONTHS[m2] : ''); }
        const title = e.session ? (e.link ? `[[${e.file}|Session ${isNaN(e.num) ? '' : e.num}]]` : `Session ${isNaN(e.num) ? '' : e.num} played`) : (e.link ? `[[${e.file}|${e.name}]]` : e.name);
        md += `- **${when}** · ${title}${e.summary ? ' – ' + e.summary : ''}\n`;
      }
      const START = '<!-- chronicle:start -->', END = '<!-- chronicle:end -->';
      const block = START + '\n' + md.trimEnd() + '\n' + END;
      const cur = await this.app.vault.read(target);
      const i = cur.indexOf(START), j = cur.indexOf(END);
      const next = i >= 0 && j > i ? cur.slice(0, i) + block + cur.slice(j + END.length) : cur.replace(/\s*$/, '') + '\n\n' + block + '\n';
      if (next !== cur) await this.app.vault.process(target, () => next);
      if (manual) new Notice('Chronicle updated (' + E.length + ' entries)');
    }
  }
  async saveSettings() { await this.saveData(this.settings); }
}
class AlthasMapSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  display() {
    const c = this.containerEl; c.empty();
    new Setting(c).setName('Your name').setDesc('Saved on everything you put on the map, so the others see who placed it.')
      .addText((t) => t.setPlaceholder('e.g. Léonie').setValue(this.plugin.settings.userName).onChange(async (v) => { this.plugin.settings.userName = v.trim(); await this.plugin.saveSettings(); }));
    new Setting(c).setName('Show labels').addToggle((t) => t.setValue(this.plugin.settings.showLabels !== false).onChange(async (v) => { this.plugin.settings.showLabels = v; await this.plugin.saveSettings(); }));
    c.createEl('h3', { text: 'Automation' });
    const tog = (key, name, desc) => new Setting(c).setName(name).setDesc(desc).addToggle((t) => t.setValue(this.plugin.settings[key] !== false).onChange(async (v) => { this.plugin.settings[key] = v; await this.plugin.saveSettings(); if (key === 'headers') this.plugin.companion.applyHeaders(false); }));
    tog('headers', 'Pretty note headers', 'Header with portrait, badges and links on NPC, place, nation, session, quest … notes.');
    tog('readPages', 'Open finished pages for reading', 'Home pages, map, chronicle, cards … open in reading view. The pencil at the top right switches to editing.');
    tog('tidy', 'Slim sidebar', 'Shows only Home, live notes, quick note and new on the left and hides the system folders. The three dots bring everything back.');
    tog('moods', 'Nation moods', 'Notes take the colour of their nation, with a little snow, sparks, leaves … on the picture.');
    tog('fog', 'Fog on the map', 'Hides places nobody has been to yet. Only changes your own view.');
    tog('autoPublishFlags', 'Put new world notes on the website', 'NPCs, places, nations, events, lore, quests and items in Shared get dg-publish automatically – unless they have secret: true. Sessions and anything in Secrets / your private folder never.');
    tog('autoPublish', 'Publish the website by itself', 'Every 20 min (and after finishing a session) if something marked for the website changed. Only on the device where Digital Garden is set up.');
    tog('askNewNotes', 'Ask what a new note is', 'When you click a link to a note that does not exist yet, choose person / place / quest … and it lands in the right folder with everything filled in.');
    tog('autoProps', 'Fill properties by themselves', 'Sessions get who/where/quests from their links; people get first/last seen; places get visited.');
    tog('autoRelations', 'Add new people to the relations canvas', 'New NPCs appear next to their faction on Relations.canvas.');
    tog('autoPrivate', 'Create my private area', 'If you have no private folder yet, it is made from the Private Starter with your name.');
    new Setting(c).setName('Private folder').setDesc('Found automatically – only set it if the wrong folder is used. Now: ' + (this.plugin.companion.privateRoot() || '—'))
      .addText((t) => t.setPlaceholder('e.g. Nysa').setValue(this.plugin.settings.privateFolder || '').onChange(async (v) => { this.plugin.settings.privateFolder = v.trim(); await this.plugin.saveSettings(); }));
  }
}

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
  'pc-story': { icon: 'scroll-text', label: 'Backstory' }, reputation: { icon: 'scale', label: 'Standing' }, moodboard: { icon: 'image', label: 'Moodboard' },
  'party-note': { icon: 'users', label: 'Private note' }, 'npc-private': { icon: 'user', label: 'Private contact' }, note: { icon: 'scroll-text', label: 'Note' },
};
const NO_HEADER = new Set(['home', 'home-dm', 'briefing']); // these have their own big picture (althas-hero)
// The picture a note gets when it has no `banner:` of its own. Names are files in Assets/Banners (without " Banner.jpg").
const ART = {
  npc: 'People', pc: 'The Party', party: 'The Party', session: ['Mapmaker', 'Campaign Start', 'Five Banners', 'Parlay Point', 'Moonlit Sea', 'Breakwater Sound'],
  event: 'Armistice', lore: 'Chronicle', quest: 'Night Quay', item: 'Old Ledger', rumor: 'Night Quay', favour: 'Card Sharps', contact: 'Card Sharps',
  countdown: 'Lightning Valley', live: 'Quotes', frame: 'Five Banners', map: 'Mapmaker', index: 'Chronicle', secrets: 'Alchemist', secret: 'Alchemist',
  'pc-private': 'Beacon Heights', 'pc-story': 'Moonlit Sea', reputation: 'Council', moodboard: 'Nysa', 'party-note': 'The Party', 'npc-private': 'Card Sharps',
  letter: 'Old Ledger', clock: 'Lightning Valley', courier: 'Council', market: 'Card Sharps', readme: 'Quiet Harbour', setup: 'Quiet Harbour', tool: 'Quiet Harbour', note: 'Moonlit Sea',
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
  secret: { label: 'Secret (private)', icon: 'lock', priv: 'Secrets', fm: () => ({ type: 'secret' }), body: '' },
};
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
    const grid = c.createDiv({ cls: 'alt-kind-grid' });
    const groups = [['Party (Shared)', Object.keys(KINDS_NEW).filter((k) => KINDS_NEW[k].shared)], ['Private (only you)', Object.keys(KINDS_NEW).filter((k) => KINDS_NEW[k].priv)]];
    for (const [title, keys] of groups) {
      grid.createDiv({ cls: 'alt-kind-group', text: title });
      for (const k of keys) {
        const K = KINDS_NEW[k]; const b = grid.createEl('button', { cls: 'alt-kind-btn' }); setIco(b, K.icon); h('span', '', b, K.label.replace(' (private)', ''));
        b.onclick = () => {
          if (!name.trim()) { new Notice('Give it a name first'); return; }
          if (K.date && dayIdx(date) === null) { dwrap.style.display = ''; dinp.focus(); new Notice('When did it happen? e.g. 5-01-15'); return; }
          this.done = true; this.close(); this.res({ kind: k, name: name.trim(), date });
        };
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
  files() { return this.app.vault.getMarkdownFiles(); }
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
      const top = rel.split('/')[0]; if (rel.split('/').length < 2) continue;
      return this.join(base, top);
    }
    return null;
  }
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
    p.registerEvent(this.app.workspace.on('layout-change', refresh));
    p.registerEvent(this.app.workspace.on('active-leaf-change', refresh));
    p.registerEvent(this.app.workspace.on('file-open', (f) => { refresh(); this.readingView(f).catch(console.error); }));
    p.registerEvent(this.app.metadataCache.on('changed', refresh));
    p.registerInterval(window.setInterval(() => { this.applyHeaders(true); this.cardIcons(document.body); }, 1500));
    p.register(() => document.querySelectorAll('.alt-header').forEach((e) => e.remove()));
    refresh();
  }
  // finished pages (dashboards, map, chronicle, guides) open in reading view, so nobody sees raw code; the pencil still switches to editing
  async readingView(f) {
    if (!f || f.extension !== 'md' || this.s.readPages === false) return; const v = this.app.workspace.getActiveViewOfType && this.app.workspace.getActiveViewOfType(obsidian.MarkdownView); if (!v || v.file !== f || !v.leaf) return;
    const fm = this.fm(f) || {}, page = !this.isTemplate(f) && (asList(fm.cssclasses).includes('dashboard') || fm.chronicle || ['wiki-home', 'readme', 'setup', 'credits'].includes(fm.type)), leaf = v.leaf, st = leaf.getViewState(), mode = st.state && st.state.mode;
    const to = page && mode === 'source' ? 'preview' : !page && leaf._altRead && mode === 'preview' ? 'source' : null; leaf._altRead = page ? leaf._altRead || to === 'preview' : false; if (!to) return;
    st.state.mode = to; await leaf.setViewState(st, { focus: true });
  }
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
        const old = host.querySelector(':scope > .alt-header');
        if (!type) { if (old) old.remove(); continue; }
        if (old && old.dataset.sig === sig) continue;
        if (onlyMissing && old) continue;
        if (old) old.remove();
        const hd = this.buildHeader(f, fm || {}, type, title); hd.dataset.sig = sig;
        const inl = host.querySelector(':scope > .inline-title') || host.querySelector(':scope > .mod-header');
        if (inl) inl.insertAdjacentElement('afterend', hd); else host.prepend(hd);
      }
    });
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
    pb.onclick = (e) => { e.preventDefault(); this.toggleProps(); };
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
        if (fm.summary) h('div', 'alt-summary', body, fm.summary);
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
      if (m && ic && ic.dataset.alt !== m[1]) { ic.innerHTML = ''; if (obsidian.setIcon) obsidian.setIcon(ic, m[1]); ic.dataset.alt = m[1]; }
    });
  }


  // ---------- hero header for dashboards: ```althas-hero ----------
  async heroBlock(source, el, ctx) {
    const cfg = {}; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2].replace(/^\[\[|\]\]$/g, ''); });
    const box = h('div', 'alt-hero', el);
    const img = cfg.image && this.app.metadataCache.getFirstLinkpathDest(cfg.image, ctx.sourcePath);
    if (img) box.style.backgroundImage = `url("${this.app.vault.getResourcePath(img)}")`;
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
    const render = () => {
      box.empty();
      const all = this.files().filter((f) => !this.isTemplate(f));
      const shared = this.sharedRoot(), priv = this.privateRoot();
      const of = (t, root) => all.filter((f) => (this.fm(f) || {}).type === t && (root === undefined || root === null || f.path.startsWith(root + '/')));
      const tile = (icon, big, label, target, tone) => {
        const t = h('div', 'alt-tile' + (tone ? ' tone-' + tone : ''), box);
        setIco(h('div', 'alt-tile-icon', t), icon); h('div', 'alt-tile-big' + (String(big).length > 7 ? ' is-text' : ''), t, String(big)); h('div', 'alt-tile-label', t, label);
        if (typeof target === 'function') { t.addClass('is-link'); t.title = 'Click to change'; t.onclick = target; }
        else if (target) { t.addClass('is-link'); t.onclick = (e) => this.app.workspace.openLinkText(target, ctx.sourcePath, e.metaKey || e.ctrlKey); }
      };
      const sess = this.sessions();
      for (const w of want) {
        if (w === 'next') {
          const home = all.find((f) => f.basename === 'Home (Party)'); const v = home && (this.fm(home) || {}).next_session;
          if (!v) { tile('calendar-clock', '—', 'next session: set date', () => new DateModal(this, 'next').open(), 'mute'); continue; }
          const d = new Date(String(v).slice(0, 10) + 'T00:00'), now = new Date(); now.setHours(0, 0, 0, 0);
          const days = Math.round((d - now) / 864e5);
          tile('calendar-clock', days === 0 ? 'Today!' : days === 1 ? 'Tomorrow' : days < 0 ? `${-days} d ago` : `in ${days} d`, 'next · ' + d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }), () => new DateModal(this, 'next').open(), days >= 0 && days <= 1 ? 'good' : undefined);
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
    const text = `---\n${yamlOf(fm)}\ntags:\n  - ${kind}\n---\n# ${name}\n\n${K.body}`;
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
    const r = await new KindModal(this.app, { title: kind ? 'New ' + KINDS_NEW[kind].label.toLowerCase() : 'Create something new', date: this.todayIngame() }).ask();
    if (!r || !r.kind) return;
    await this.createKind(kind || r.kind, r.name, r.date);
  }
  todayIngame() { const o = (this.fm(this.partyHome()) || {}).today_ingame; if (dayIdx(o) !== null) return String(o); const s = this.sessions(); return (s.length && s[s.length - 1].fm['fc-date']) || ''; }
  partyHome() { return this.files().find((f) => f.basename === 'Home (Party)') || null; }
  async setNextSession(v) { const h = this.partyHome(); if (h) await this.app.fileManager.processFrontMatter(h, (x) => { x.next_session = v || null; }); }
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
    const r = await new KindModal(this.app, { title: `What is "${f.basename}"?`, name: f.basename, fixedName: true, allowPlain: true, date: this.todayIngame() }).ask();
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
    return this.app.vault.create(p, `---\ntype: live\ndate: ${today()}\ntags:\n  - live\n---\n# Live – ${d.getDate()}.${d.getMonth() + 1}.\n\n> [!tip] Scribble fast, one line per thing. Write names as [[links]]. After the session press **Finish session** at the top – everything gets sorted.\n\n## People\n- \n\n## Places\n- \n\n## Leads & quests\n- \n\n## Loot / gold\n- \n\n## Quotes\n- \n\n## Questions for next time\n- \n\n## Rumors & secrets (private)\n- \n\n## Favours (private)\n- \n`);
  }
  async startLive() { const f = await this.liveNote(); if (f) await this.app.workspace.getLeaf(false).openFile(f); }
  parseLive(text) {
    const KINDS = [['questions', /question|frage|❓/i], ['rumors', /rumou?r|gerücht|secret|geheim|🤫/i], ['favours', /favou?r|gefallen|🤝/i], ['people', /people|leute|personen|\bnpc|👤/i], ['places', /place|\borte?\b|📍/i], ['leads', /lead|quest|auftrag|🎯/i], ['loot', /loot|gold|beute|💰/i], ['quotes', /quote|zitat|💬/i], ['rumors', /rumou?r|gerücht|secret|geheim|🤫/i], ['favours', /favou?r|gefallen|🤝/i], ['happened', /happen|passiert|story|📝/i]];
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
      summary: '', next: '', counts: L,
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
    const one = (n) => st.children.some((c) => c instanceof TFile && c.basename === n && (this.fm(c) || {}).type);
    return one('Home (private)') && one('My Character');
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
        if (!this.starterReady() && Date.now() - t0 < 30 * 60000 && this.s.autoPrivate !== false) return;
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
    if (!name) { name = await ask(this.app, 'Who are you? Type your character\'s name (or DM). Your private area gets this name.', '', 'e.g. Pulke or DM'); if (!name) return; this.s.userName = name.trim(); }
    const root = this.join(this.campaignRoot(), safeName(name));
    if (this.app.vault.getAbstractFileByPath(root)) { this.s.privateFolder = root; await this.plugin.saveSettings(); return; }
    const copy = async (folder, dest) => {
      await this.ensureFolder(dest);
      for (const c of folder.children) {
        if (c.children) await copy(c, this.join(dest, c.name));
        else if (c instanceof TFile) {
          let n = c.name; if (c.basename === 'Home (private)') n = `Home (${name}).md`; if (c.basename === 'My Character') n = `${name} (my notes).md`;
          let t = await this.app.vault.read(c); t = t.replace(/\[\[My Character\]\]/g, `[[${name} (my notes)]]`).replace(/\{\{name\}\}/g, name);
          await this.app.vault.create(this.join(dest, n), t);
        }
      }
    };
    await copy(starter, root);
    for (const sub of ['Live', 'Rumors', 'Favours']) await this.ensureFolder(this.join(root, sub));
    this.s.privateFolder = root; await this.plugin.saveSettings();
    new Notice(`Your private area "${name}" is ready – only in your vault.`, 8000);
    this.open(this.join(root, `Home (${name}).md`));
  }

  // ---------- wiring ----------
  install() {
    const p = this.plugin;
    p.registerMarkdownCodeBlockProcessor('althas-stats', (src, el, ctx) => this.statsBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-hero', (src, el, ctx) => this.heroBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-nav', (src, el, ctx) => this.navBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-actions', (src, el) => this.actionsBlock(src, el));
    p.addCommand({ id: 'new-thing', name: 'Create something new (person, place, quest, rumor …)', callback: () => this.quickNew() });
    for (const k of Object.keys(KINDS_NEW)) p.addCommand({ id: 'new-' + k, name: 'New ' + KINDS_NEW[k].label.toLowerCase(), callback: () => this.quickNew(k) });
    p.addRibbonIcon('plus-circle', 'Althas: create something new', () => this.quickNew());
    p.registerMarkdownPostProcessor((el) => { this.cardIcons(el); setTimeout(() => this.cardIcons(el), 50); });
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
    if (this.kind === 'next') {
      h('h3', '', el, 'When do we play next?'); const i = h('input', '', el); i.type = 'date'; i.value = String((c.fm(c.partyHome()) || {}).next_session || '').slice(0, 10); setTimeout(() => i.focus(), 30);
      get = async () => { if (!i.value) { new Notice('Pick a date first'); return false; } await c.setNextSession(i.value); }; clear = async () => { await c.setNextSession(''); this.close(); };
    } else {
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
    sum.setText(`${n('people')} people lines (${people} linked) · ${n('places')} places · ${n('leads')} leads · ${n('questions')} questions · ${n('quotes')} quotes · private: ${n('rumors')} rumors, ${n('favours')} favours`);
    new Setting(c).setName('Session number').addText((t) => t.setValue(String(v.num)).onChange((x) => (v.num = x)));
    new Setting(c).setName('Title').setDesc('Short, e.g. "The empty carriage"').addText((t) => t.setValue(v.title).onChange((x) => (v.title = x)));
    let dl;
    new Setting(c).setName('In-game date at the end').setDesc('year-month-day').addText((t) => { t.setValue(v.date).onChange((x) => { v.date = x; dl.setText(fmtDay(x) || '?'); }); }).then((s) => { dl = s.descEl.createDiv({ cls: 'alt-finish-date', text: fmtDay(v.date) }); });
    new Setting(c).setName('One-line summary').addTextArea((t) => { t.setPlaceholder('We found the carriage – Clover was gone.').onChange((x) => (v.summary = x)); t.inputEl.rows = 2; });
    new Setting(c).setName('Next session (real date)').setDesc('Optional – shows up on the dashboards and in the reminder.').addText((t) => { t.inputEl.type = 'date'; t.onChange((x) => (v.next = x)); });
    c.createDiv({ cls: 'alt-finish-note', text: 'People, places, leads, loot, quotes and questions go to the party (Shared). Rumors and favours become private notes in your own folder.' });
    new Setting(c).addButton((b) => b.setButtonText('Cancel').onClick(() => this.close())).addButton((b) => b.setCta().setButtonText('Sort everything').onClick(() => { if (dayIdx(v.date) === null) { new Notice('In-game date like 5-01-12'); return; } this.done = true; this.close(); this.res(v); }));
  }
  onClose() { this.contentEl.empty(); if (!this.done) this.res(null); }
}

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
  // draws only while the element is on screen, stops for good once it is removed
  loop(node, fps, draw) {
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false, last = 0, born = performance.now(), ever = false;
    const io = new IntersectionObserver((es) => { const was = seen; seen = es[es.length - 1].isIntersecting; if (seen && !was) requestAnimationFrame(tick); });
    const tick = (t) => {
      if (this.dead || (!node.isConnected && (ever || t - born > 8000))) { io.disconnect(); return; }
      if (node.isConnected) ever = true;
      if (!seen) return;
      if (t - last >= 1000 / fps) { last = t; draw(t); }
      if (!still) requestAnimationFrame(tick);
    };
    io.observe(node);
  }
  image(src, cb) { if (!src) return null; const im = new Image(); im.onload = () => cb && cb(im); im.src = src; return im; }
  sharedOf(type) { const r = this.c.sharedRoot(); if (r === null) return []; return this.c.files().filter((f) => f.path.startsWith(r + '/') && !this.c.isTemplate(f) && !/99 System\//.test(f.path) && (this.c.fm(f) || {}).type === type); }
  privateOf(type) { const r = this.c.privateRoot(); if (r === null) return []; return this.c.files().filter((f) => f.path.startsWith(r + '/') && !this.c.isTemplate(f) && (this.c.fm(f) || {}).type === type); }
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
    const flag = document.createElement('canvas'); flag.width = W * Q; flag.height = H * Q; flag.getContext('2d').scale(Q, Q);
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
    };
    paint(null);
    const fw = 50, fh = 79, heat = new Float32Array(fw * fh), fire = document.createElement('canvas'); fire.width = fw; fire.height = fh; const fg = fire.getContext('2d'), px = fg.createImageData(fw, fh);
    const cool = 0.16 - t * 0.0085; let sparks = [];
    const draw = (time) => {
      g.clearRect(0, 0, W, H);
      const sway = Math.sin(time / 1500 + jag[0] * 6) * 1.6;
      for (let y = 0; y < H; y += 4) g.drawImage(flag, 0, y * Q, W * Q, 4 * Q, Math.sin(time / 700 + y / 38) * 1.5 * (y / H) + sway * (y / H), y, W, 4);
      if (t <= 0) return;
      for (let x = 0; x < fw; x++) { const ey = Math.min(fh - 1, Math.round(edge[Math.round((x / fw) * W)] / 3)); const on = x > 2 && x < fw - 3 && Math.random() < 0.35 + t * 0.065; const k = ey * fw + x, seed = heat[k] * 0.6 + 0.4 * (on ? 1.15 : 0.35); for (let y = ey - 1; y < fh; y++) heat[y * fw + x] = x < 2 || x > fw - 3 ? 0 : Math.min(1, seed); }
      for (let y = 0; y < fh - 1; y++) for (let x = 0; x < fw; x++) { const v = heat[(y + 1) * fw + Math.max(0, Math.min(fw - 1, x + Math.floor(Math.random() * 3) - 1))]; if (v > 0 || heat[y * fw + x] > 0) { const ey = edge[Math.round((x / fw) * W)] / 3; if (y < Math.round(ey) - 1) heat[y * fw + x] = Math.max(0, v - Math.random() * cool); } }
      for (let i = 0; i < fw * fh; i++) { const v = i / fw > edge[Math.round(((i % fw) / fw) * W)] / 3 + 1.5 ? 0 : heat[i], j = i * 4; px.data[j] = Math.min(255, 330 * v); px.data[j + 1] = 188 * v * v; px.data[j + 2] = 62 * v * v * v * v; px.data[j + 3] = v < 0.12 ? 0 : Math.min(225, 300 * (v - 0.1)); }
      fg.putImageData(px, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.filter = 'blur(3.2px)'; g.drawImage(fire, 0, 0, W, fh * 3); g.filter = 'blur(18px)'; g.globalAlpha = 0.32; g.drawImage(fire, 0, -4, W, fh * 3); g.filter = 'none'; g.globalAlpha = 1;
      if (Math.random() < t * 0.05) { const x = 12 + Math.random() * (W - 24); sparks.push({ x, y: edge[Math.round(x)], v: 0.8 + Math.random() * 1.6, l: 1 }); }
      sparks = sparks.filter((q) => q.l > 0); for (const q of sparks) { q.y -= q.v; q.x += Math.sin(q.y / 9) * 0.5; q.l -= 0.014; g.fillStyle = `rgba(255,${150 + 80 * q.l | 0},80,${q.l})`; g.fillRect(q.x, q.y, 1.8, 1.8); }
      g.restore();
    };
    this.image(src, (im) => { paint(im); draw(performance.now()); });
    for (let i = 0; i < 26; i++) draw(i * 40);
    this.loop(cv, 22, draw);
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
      news.slice(0, 6).forEach((n) => { const cut = n.split(/\s[–—-]\s|[:;,.!?]\s?|\s(?:and|but|before|after|because|while|when|until|und|aber|weil|bevor|nachdem)\s/)[0]; if (cut.length < n.length - 3 && cut.split(' ').length > 1 && cut.split(' ').length < 11) art(cut[0].toUpperCase() + cut.slice(1), n); else art('In brief', n); });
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
    for (const l of String(source || '').split('\n')) { const p = l.split('|').map((x) => x.trim()); if (p.length < 2 || !p[0]) continue; const got = p[3] || ''; list.push({ id: 'own-' + slug(p[0]), icon: p[2] || 'trophy', name: p[0], desc: plain(p[1]) + (got ? ' · ' + plain(got) : ''), have: got ? 1 : 0, need: 1, done: !!got, own: true }); }
    return list;
  }
  achievementsBlock(source, el, ctx) {
    const box = h('div', 'alf-ach', el);
    this.live(el, ctx, () => { this.achievements(source).then((L) => {
      box.innerHTML = ''; const n = L.filter((a) => a.done).length; h('div', 'alf-ach-sum', box, `${n} of ${L.length} earned`); const g = h('div', 'alf-ach-grid', box);
      for (const a of L.sort((x, y) => y.done - x.done || (y.have / y.need) - (x.have / x.need))) { const d = h('div', 'alf-badge' + (a.done ? ' is-done' : ''), g); setIco(h('div', 'alf-medal', d), a.icon); const t = h('div', 'alf-badge-t', d); h('div', 'alf-badge-n', t, a.name); h('div', 'alf-badge-d', t, a.desc); if (!a.done && a.need > 1) { const b = h('div', 'alf-prog', t); h('i', '', b).style.width = (100 * a.have) / a.need + '%'; h('small', '', t, `${a.have} / ${a.need}`); } }
    }).catch(console.error); });
  }
  async checkAchievements() {
    if (this.c.sharedRoot() === null) return; const got = (await this.achievements('')).filter((a) => a.done), seen = this.s.achSeen;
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

// ===================== Althas more: clocks, investigation wall, bets, bonds, journal, tarot, DM cockpit =====================
// Small shared stores: one JSON object per line in a code block of a note (merges well when several people sync).
class LineStore {
  constructor(app, file, lang) { this.app = app; this.file = file; this.lang = lang; this.re = new RegExp('```' + lang + '[^\\n]*\\n([\\s\\S]*?)\\n?```'); }
  parse(text) { const M = new Map(), m = String(text || '').match(this.re); if (m) for (const l of m[1].split('\n')) { try { const o = JSON.parse(l); if (o && o.id) M.set(o.id, o); } catch (e) { /* skip broken line */ } } return M; }
  async load() { return this.parse(await this.app.vault.read(this.file)); }
  async mutate(fn) { await this.app.vault.process(this.file, (t) => { const M = this.parse(t); fn(M); const b = '```' + this.lang + '\n' + [...M.values()].map((o) => JSON.stringify(o)).join('\n') + '\n```'; return this.re.test(t) ? t.replace(this.re, () => b) : t.replace(/\s*$/, '\n\n') + b + '\n'; }); }
}
const hide1 = (s) => btoa(unescape(encodeURIComponent(s))).split('').reverse().join('');
const show1 = (s) => { try { return decodeURIComponent(escape(atob(String(s).split('').reverse().join('')))); } catch (e) { return '?'; } };
const hash = (s) => { let x = 5381; for (const c of String(s)) x = ((x * 33) ^ c.charCodeAt(0)) >>> 0; return x.toString(36); };
const roman = (n) => { let r = ''; for (const [v, s] of [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { r += s; n -= v; } return r; };

class More {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  me() { return this.plugin.settings.userName || 'someone'; }
  // a block that keeps its data in its own note and redraws when that note changes
  stored(el, ctx, lang, render) {
    const file = this.app.vault.getAbstractFileByPath(ctx.sourcePath); if (!file) { el.textContent = 'Open this in its own note.'; return null; }
    const st = new LineStore(this.app, file, lang), child = new obsidian.MarkdownRenderChild(el); let t, busy = 0;
    const go = async () => { const my = ++busy; const M = await st.load(); if (my === busy) await render(M, st, go); };
    child.registerEvent(this.app.vault.on('modify', (f) => { if (f.path !== file.path) return; clearTimeout(t); t = setTimeout(() => { if (!el.querySelector('.is-dragging') && !el.contains(document.activeElement && document.activeElement.matches('input,textarea') ? document.activeElement : null)) go().catch(console.error); }, 150); }));
    ctx.addChild(child); go().catch(console.error); return go;
  }
  ask(title, value, placeholder) { return ask(this.app, title, value || '', placeholder || ''); }

  // ---------- 3. clocks: ```althas-clocks ----------
  clockData() {
    const now = dayIdx(this.c.todayIngame()), ev = [], seg = [];
    if (now !== null) for (const f of this.f.sharedOf('event')) { const fm = this.c.fm(f), a = dayIdx(fm['fc-date']), b = dayIdx(fm['fc-end']); if (a === null || (b === null ? a : b) < now) continue; ev.push({ f, name: String(fm['fc-display-name'] || f.basename), days: a - now, date: fmtDay(fm['fc-date']) }); }
    for (const f of this.f.sharedOf('clock')) { const fm = this.c.fm(f); if (fm.done === true) continue; const size = Math.max(2, Math.min(12, num(fm.size) || 6)); seg.push({ f, name: f.basename, size, p: Math.min(size, num(fm.progress)) }); }
    return { now, ev: ev.sort((a, b) => a.days - b.days), seg };
  }
  clocksBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-clocks', el), max = num(cfg.max) || 6; let sig = '';
    this.f.live(el, ctx, () => {
      const D = this.clockData(), s = JSON.stringify([D.now, D.ev.map((e) => [e.name, e.days]), D.seg.map((e) => [e.name, e.p, e.size])]); if (s === sig) return; sig = s; box.innerHTML = '';
      const polar = (a, r) => [50 + Math.sin(a) * r, 50 - Math.cos(a) * r].map((x) => x.toFixed(2)).join(' ');
      const arc = (a, b, r) => `M50 50L${polar(a, r)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${polar(b, r)}Z`;
      for (const e of D.ev.slice(0, max)) {
        const d = h('div', 'alm-clock' + (e.days <= 3 ? ' is-hot' : ''), box), svg = el_('svg', { viewBox: '0 0 100 100' }, d), left = Math.max(0, Math.min(1, e.days / 30));
        el_('circle', { cx: 50, cy: 50, r: 46, class: 'alm-dial' }, svg); if (left < 1) el_('path', { d: left <= 0 ? '' : arc(0, left * 2 * Math.PI - 0.001, 40), class: 'alm-left' }, svg); else el_('circle', { cx: 50, cy: 50, r: 40, class: 'alm-left' }, svg);
        for (let i = 0; i < 12; i++) el_('line', { x1: 50, y1: 6, x2: 50, y2: i % 3 ? 9 : 12, transform: `rotate(${i * 30} 50 50)`, class: 'alm-tick' }, svg); el_('circle', { cx: 50, cy: 50, r: 25, class: 'alm-core' }, svg);
        el_('text', { x: 50, y: e.days <= 0 ? 55 : 54, class: 'alm-num' + (e.days <= 0 ? ' is-word' : '') }, svg).textContent = e.days <= 0 ? 'NOW' : e.days; if (e.days > 0) el_('text', { x: 50, y: 65, class: 'alm-unit' }, svg).textContent = e.days === 1 ? 'day' : 'days';
        const n = h('div', 'alm-clock-n', d, e.name); n.onclick = svg.onclick = (x) => this.f.go(e.f, x); h('div', 'alm-clock-s', d, e.date);
      }
      for (const e of D.seg) {
        const full = e.p >= e.size, d = h('div', 'alm-clock is-seg' + (full ? ' is-full' : ''), box), svg = el_('svg', { viewBox: '0 0 100 100' }, d); el_('circle', { cx: 50, cy: 50, r: 46, class: 'alm-dial' }, svg);
        const set = (v) => this.app.fileManager.processFrontMatter(e.f, (x) => { x.progress = Math.max(0, Math.min(e.size, v)); }).catch(console.error);
        for (let i = 0; i < e.size; i++) { const p = el_('path', { d: arc((i / e.size) * 2 * Math.PI, ((i + 1) / e.size) * 2 * Math.PI, 42), class: 'alm-seg' + (i < e.p ? ' is-on' : '') }, svg); p.addEventListener('click', () => set(i + 1 === e.p ? i : i + 1)); }
        const n = h('div', 'alm-clock-n', d, e.name); n.onclick = (x) => this.f.go(e.f, x); h('div', 'alm-clock-s', d, full ? 'It happens!' : `${e.p} of ${e.size}`);
      }
      if (D.now === null) h('div', 'alm-hint', box, 'Set the in-game date above and the countdowns to your events start running.');
      const b = h('button', 'alm-addclock', box, '@plus Clock'); b.title = 'A clock you fill by hand, e.g. "The guards find us"'; b.onclick = () => this.c.quickNew('clock');
    });
  }

  // ---------- 4. investigation wall: ```althas-board  (quest: Name) ----------
  async boardItems(quest) {
    const out = [], shared = this.c.sharedRoot(), RL = this.app.metadataCache.resolvedLinks || {}, seen = new Set(), kinds = new Set(['npc', 'location', 'event', 'item', 'nation']);
    const add = (f) => { if (!f || seen.has(f.path) || f.path === quest.path || !f.path.startsWith(shared + '/') || !kinds.has((this.c.fm(f) || {}).type)) return; seen.add(f.path); out.push({ id: 'n:' + f.basename, kind: 'photo', f, type: this.c.fm(f).type }); };
    const get = (p) => this.app.vault.getAbstractFileByPath(p); Object.keys(RL[quest.path] || {}).forEach((p) => add(get(p))); for (const p in RL) if (RL[p][quest.path] && ['npc', 'location', 'event', 'item'].includes((this.c.fm(get(p)) || {}).type)) add(get(p));
    out.sort((a, b) => (a.type === 'nation') - (b.type === 'nation')); const names = new Set(out.filter((o) => o.type !== 'nation').map((o) => o.f.basename).concat(quest.basename)), texts = new Set();
    const clue = (raw, kind) => { const t = plain(raw.replace(/\s*\(\[\[Session[^\]]*\]\]\)\s*$/, '')); const k = t.toLowerCase(); if (!t || texts.has(k)) return; texts.add(k); out.push({ id: 'c:' + hash(k), kind, text: t, to: [...new Set([...linksIn(raw).map((x) => x.split('/').pop()), ...out.filter((o) => o.f && o.type !== 'nation' && t.includes(o.f.basename)).map((o) => o.f.basename)])] }); };
    const raws = (text) => String(text).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => l.match(/^\s*[-*]\s+(\[.\]\s+)?(.*\S)\s*$/)).filter(Boolean);
    raws(await this.app.vault.cachedRead(quest)).forEach((m) => clue(m[2], 'clue'));
    for (const s of this.c.sessions()) if (s.f.path.startsWith(shared + '/')) raws(await this.app.vault.cachedRead(s.f)).forEach((m) => { const L = linksIn(m[2]).map((x) => x.split('/').pop()); if (L.some((x) => names.has(x)) && plain(m[2]) !== L[0]) clue(m[2], 'clue'); });
    const qf = this.c.files().find((x) => x.basename === 'Open Questions'); if (qf) raws(await this.app.vault.cachedRead(qf)).forEach((m) => { if (/\[ \]/.test(m[1] || '') && linksIn(m[2]).some((x) => names.has(x.split('/').pop()))) clue(m[2].replace(/\s*\(\[\[[^\]]*\]\]\)\s*$/, '') + ' ' + '', 'question'); });
    return out.slice(0, 40);
  }
  boardBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-wall-box', el); let mode = null, first = null;
    this.stored(el, ctx, 'althas-board-data', async (M, st, redraw) => {
      const quest = cfg.quest && this.c.resolve(cfg.quest, ctx.sourcePath); if (!quest) { box.textContent = `No quest "${cfg.quest || ''}" found.`; return; }
      const auto = (await this.boardItems(quest)).filter((o) => !(M.get('p:' + o.id) || {}).hidden), own = [...M.values()].filter((o) => o.t === 'note').map((o) => ({ id: o.id, kind: 'sticky', text: o.text, by: o.by, to: [], own: true })), all = [...auto, ...own];
      box.innerHTML = ''; const bar = h('div', 'alm-wall-bar', box), scroll = h('div', 'alm-wall-scroll', box), wall = h('div', 'alm-wall', scroll), svg = el_('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', class: 'alm-strings' }, wall);
      const hint = h('span', 'alm-hint', null, ''), say = () => { hint.textContent = mode === 'string' ? (first ? 'Now click the second pin card.' : 'Click two cards to tie them together. Click a string to cut it.') : 'Drag cards around · double-click opens the note'; wall.classList.toggle('is-tying', mode === 'string'); sb.classList.toggle('is-active', mode === 'string'); };
      const nb = h('button', '', bar, '@sticky-note Add a note'); nb.onclick = async () => { const t = await this.ask('What did you find out?', '', 'The seal was forged'); if (!t) return; await st.mutate((D) => { const id = uid('s'); D.set(id, { id, t: 'note', text: t.trim(), by: this.me() }); D.set('p:' + id, { id: 'p:' + id, x: 42 + Math.random() * 16, y: 38 + Math.random() * 14 }); }); redraw(); };
      const sb = h('button', '', bar, '@spline Red string'); sb.onclick = () => { mode = mode ? null : 'string'; first = null; say(); }; bar.appendChild(hint);
      const hid = [...M.values()].filter((o) => o.hidden).length; if (hid) { const u = h('button', 'alm-quiet', bar, `@rotate-ccw ${hid} taken down`); u.title = 'Put them back on the wall'; u.onclick = async () => { await st.mutate((D) => { for (const o of D.values()) delete o.hidden; }); redraw(); }; }
      const pos = {}, nodes = {}, ph = all.filter((o) => o.kind === 'photo'), tx = all.filter((o) => o.kind !== 'photo');
      ph.forEach((o, i) => { const per = 7, r = Math.floor(i / per), n = Math.min(per, ph.length - r * per); pos[o.id] = { x: 50 + ((i % per) - (n - 1) / 2) * (n > 5 ? 13.4 : 17), y: 5 + r * 30 + ((i % 2) * 3) }; }); const y0 = ph.length > 7 ? 70 : 52;
      tx.forEach((o, i) => { const per = 5, r = Math.floor(i / per), n = Math.min(per, tx.length - r * per); pos[o.id] = { x: 50 + ((i % per) - (n - 1) / 2) * 18.5 + (r % 2 ? 3 : 0), y: y0 + r * 21 + (i % 2) * 3 }; });
      for (const o of all) { const p = M.get('p:' + o.id); if (p && p.x !== undefined) pos[o.id] = { x: p.x, y: p.y }; }
      const low = Math.max(0, ...all.map((o) => pos[o.id].y)); wall.style.setProperty('--rows', String(Math.max(1, (low + 26) / 88))); 
      const strings = []; const byName = {}; ph.forEach((o) => { byName[o.f.basename] = o.id; }); all.forEach((o) => (o.to || []).forEach((n) => { if (byName[n]) strings.push({ a: o.id, b: byName[n], auto: true }); })); for (const o of M.values()) if (o.t === 'string') strings.push(o);
      const cut = new Set([...M.values()].filter((o) => o.t === 'cut').map((o) => o.id)), lines = strings.filter((s) => pos[s.a] && pos[s.b] && !cut.has('x:' + s.a + '|' + s.b));
      const path = (s) => { const a = pos[s.a], b = pos[s.b]; return `M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + 3} ${b.x} ${b.y}`; };
      for (const s of lines) { s.hit = el_('path', { d: path(s), class: 'alm-hit' }, svg); s.el = el_('path', { d: path(s), class: 'alm-string' + (s.auto ? '' : ' is-own') }, svg); s.hit.addEventListener('click', async () => { if (mode !== 'string') return; await st.mutate((D) => { if (s.auto) { const id = 'x:' + s.a + '|' + s.b; D.set(id, { id, t: 'cut' }); } else D.delete(s.id); }); redraw(); }); }
      for (const o of all) {
        const p = pos[o.id], rnd = seeded(o.id), c = h('div', 'alm-pin is-' + o.kind, wall); nodes[o.id] = c; c.style.left = p.x + '%'; c.style.top = p.y + '%'; c.style.setProperty('--rot', ((rnd() - 0.5) * 7).toFixed(1) + 'deg'); h('i', 'alm-tack', c);
        const inner = h('div', 'alm-paper', c); if (o.kind === 'photo') { const im = h('div', 'alm-photo', inner), src = this.f.portraitOf(o.f) || (o.type === 'npc' ? null : this.c.bannerFor(o.f, this.c.fm(o.f), o.type)); if (src) im.style.backgroundImage = `url("${src}")`; else { im.classList.add('is-blank'); setIco(im, 'user-round'); } h('b', '', inner, o.f.basename); const st2 = String(this.c.fm(o.f).status || ''); if (/missing|dead|captured/i.test(st2)) h('em', '', inner, st2); }
        else { h('span', '', inner, o.text); if (o.by) h('small', '', inner, '– ' + o.by); }
        const x = h('button', 'alm-x', c, '@x'); x.title = o.own ? 'Throw away' : 'Take down (the note stays)'; x.onpointerdown = (e) => e.stopPropagation(); x.onclick = async (e) => { e.stopPropagation(); await st.mutate((D) => { if (o.own) { D.delete(o.id); D.delete('p:' + o.id); } else D.set('p:' + o.id, Object.assign({ id: 'p:' + o.id }, D.get('p:' + o.id), { hidden: true })); }); redraw(); };
        if (o.f) c.ondblclick = (e) => this.f.go(o.f, e);
        c.onpointerdown = (e) => {
          if (e.button) return; e.preventDefault();
          if (mode === 'string') { if (!first) { first = o.id; c.classList.add('is-first'); say(); } else if (first !== o.id) { const a = first; first = null; st.mutate((D) => { const id = uid('t'); D.set(id, { id, t: 'string', a, b: o.id, by: this.me() }); }).then(redraw); } return; }
          const r = wall.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ox = p.x, oy = p.y; let moved = false; c.setPointerCapture && c.setPointerCapture(e.pointerId); c.classList.add('is-dragging');
          c.onpointermove = (q) => { if (Math.hypot(q.clientX - sx, q.clientY - sy) > 3) moved = true; if (!moved) return; p.x = Math.max(4, Math.min(96, ox + ((q.clientX - sx) / r.width) * 100)); p.y = Math.max(2, Math.min(92, oy + ((q.clientY - sy) / r.height) * 100)); c.style.left = p.x + '%'; c.style.top = p.y + '%'; lines.forEach((s) => { if (s.a === o.id || s.b === o.id) { s.el.setAttribute('d', path(s)); s.hit.setAttribute('d', path(s)); } }); };
          c.onpointerup = c.onpointercancel = () => { c.onpointermove = c.onpointerup = c.onpointercancel = null; c.classList.remove('is-dragging'); if (moved) st.mutate((D) => { D.set('p:' + o.id, Object.assign({}, D.get('p:' + o.id), { id: 'p:' + o.id, x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 })); }).catch(console.error); };
        };
      }
      say(); if (!all.length) h('div', 'alm-hint alm-center', wall, 'Nothing on the wall yet.');
    });
  }

  // ---------- 6. bets: ```althas-bets ----------
  betsBlock(source, el, ctx) {
    const box = h('div', 'alm-bets', el);
    this.stored(el, ctx, 'althas-bets-data', async (M, st, redraw) => {
      box.innerHTML = ''; const bets = [...M.values()].filter((o) => o.t === 'bet').reverse(), tips = [...M.values()].filter((o) => o.t === 'tip'), me = this.me(), score = {};
      bets.filter((b) => b.done).forEach((b) => tips.filter((t) => t.bet === b.id).forEach((t) => { score[t.who] = (score[t.who] || 0) + (t.ok ? 1 : 0); }));
      const top = h('div', 'alm-bets-top', box); const S = Object.entries(score).sort((a, b) => b[1] - a[1]); if (S.length) S.forEach(([w, n], i) => { const s = h('span', 'alm-score' + (i ? '' : ' is-first'), top); if (!i && n) setIco(s, 'crown'); h('b', '', s, w); h('span', '', s, String(n)); }); else h('span', 'alm-hint', top, 'Nobody has been right yet.');
      const nb = h('button', 'mod-cta', top, '@plus New bet'); nb.onclick = async () => { const q = await this.ask('What are we betting on?', '', 'Who kidnapped Clover?'); if (!q) return; await st.mutate((D) => { const id = uid('b'); D.set(id, { id, t: 'bet', q: q.trim(), by: me, on: today() }); }); redraw(); };
      if (!bets.length) h('div', 'alf-empty', box, 'Start a bet. Everybody writes a guess, and nobody sees the others until you open the envelopes.');
      const g = h('div', 'alm-bet-grid', box);
      for (const b of bets) {
        const T = tips.filter((t) => t.bet === b.id), mine = T.find((t) => t.who === me), d = h('div', 'alm-bet' + (b.open ? ' is-open' : ''), g); h('div', 'alm-bet-q', d, b.q); h('div', 'alm-bet-s', d, `${b.by} · ${b.on}${b.done ? ' · settled' : ''}`);
        const L = h('div', 'alm-tips', d); for (const t of T) { const r = h('div', 'alm-tip' + (b.done ? (t.ok ? ' is-ok' : ' is-no') : ''), L); setIco(r, b.open ? (b.done ? (t.ok ? 'check' : 'x') : 'mail-open') : 'mail'); h('b', '', r, t.who); h('span', '', r, b.open ? show1(t.x) : t.who === me ? show1(t.x) + ' (only you see this)' : 'sealed'); if (b.open && !b.done) { const k = h('button', 'alm-ok' + (t.ok ? ' is-on' : ''), r, '@check'); k.title = 'Was right'; k.onclick = async () => { await st.mutate((D) => { const q = D.get(t.id); if (q) q.ok = !q.ok; }); redraw(); }; } }
        if (!T.length) h('small', '', L, 'No guesses yet.'); const row = h('div', 'alm-bet-b', d);
        if (!b.open) {
          const m = h('button', mine ? '' : 'mod-cta', row, mine ? '@pencil Change my guess' : '@feather My guess'); m.onclick = async () => { const x = await this.ask(b.q, mine ? show1(mine.x) : '', 'Your guess'); if (!x) return; await st.mutate((D) => { const id = 'g:' + b.id + ':' + slug(me); D.set(id, { id, t: 'tip', bet: b.id, who: me, x: hide1(x.trim()) }); }); redraw(); };
          if (T.length) { const o = h('button', '', row, '@mail-open Open the envelopes'); o.onclick = async () => { if (!(await confirm(this.app, 'Open the envelopes?', 'Everybody sees all guesses, and nobody can change theirs any more.', 'Open'))) return; await st.mutate((D) => { const q = D.get(b.id); if (q) q.open = true; }); redraw(); }; }
        } else if (!b.done) { const k = h('button', 'mod-cta', row, '@gavel Settle'); k.title = 'Tick everyone who was right first'; k.onclick = async () => { await st.mutate((D) => { const q = D.get(b.id); if (q) q.done = true; }); redraw(); }; }
      }
    });
  }

  // ---------- 7. bonds between the characters: ```althas-bonds ----------
  bondsBlock(source, el, ctx) {
    const cfg = this.f.conf(source), priv = /^(yes|true)$/i.test(cfg.private || ''), box = h('div', 'alm-bonds', el), TONES = [['warm', '#a6e3a1', 'heart'], ['owes', '#f9e2af', 'hand-coins'], ['doubt', '#fab387', 'eye'], ['tense', '#f38ba8', 'zap'], ['plain', '#89b4fa', 'link']];
    this.stored(el, ctx, 'althas-bonds-data', async (M, st, redraw) => {
      box.innerHTML = ''; const P = this.f.sharedOf('pc').sort((a, b) => a.basename.localeCompare(b.basename)), me = P.find((p) => slug(p.basename) === slug(this.me())); if (P.length < 2) { box.textContent = 'Needs at least two character notes.'; return; }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const A = P[i], B = P[j]; if (priv && me && A !== me && B !== me) continue; const d = h('div', 'alm-bond', box), hd = h('div', 'alm-bond-h', d); this.f.face(hd, A, 'is-s'); setIco(h('span', 'alm-bond-l', hd), priv ? 'lock' : 'link'); this.f.face(hd, B, 'is-s'); h('div', 'alm-bond-n', d, `${A.basename} & ${B.basename}`);
        for (const [x, y] of [[A, B], [B, A]]) {
          const id = `d:${slug(x.basename)}>${slug(y.basename)}`, o = M.get(id) || {}, t = TONES.find((q) => q[0] === o.tone) || TONES[4], r = h('div', 'alm-dir' + (o.text ? '' : ' is-empty'), d); r.style.setProperty('--tone', t[1]); const ic = h('button', 'alm-tone', r); setIco(ic, t[2]); ic.title = 'Change the mood'; const b = h('div', '', r); h('small', '', b, `${x.basename} → ${y.basename}`); h('div', '', b, o.text || (priv ? 'What nobody else knows …' : `How does ${x.basename} feel about ${y.basename}?`));
          b.onclick = async () => { const v = await this.ask(`${x.basename} → ${y.basename}`, o.text, priv ? 'Only in your vault' : 'Trusts him with the ships, not with the money'); if (v === null || v === undefined) return; await st.mutate((D) => { if (!v.trim()) D.delete(id); else D.set(id, Object.assign({ id, tone: 'plain' }, D.get(id), { text: v.trim() })); }); redraw(); };
          ic.onclick = async () => { const n = TONES[(TONES.indexOf(t) + 1) % TONES.length][0]; await st.mutate((D) => D.set(id, Object.assign({ id, text: '' }, D.get(id), { tone: n }))); redraw(); };
        }
      }
    });
  }

  // ---------- 8. travel journal: ```althas-journal ----------
  async journalPages(cfg) {
    const c = this.c, F = this.f, pages = [], pg = (cls) => { const d = document.createElement('div'); d.className = 'alm-page ' + (cls || ''); pages.push(d); return d; }, sess = c.sessions(), quotes = [];
    const qf = c.files().find((x) => x.basename === 'Quotes'); if (qf) (await this.app.vault.cachedRead(qf)).split('\n').forEach((l) => { const m = l.match(/^\s*[-*]\s+(.*?)\s*\(\[\[([^\]|]+)/); if (m) quotes.push([plain(m[1]), m[2]]); });
    const cv = pg('is-cover'); setIco(h('div', 'alm-cover-i', cv), 'compass'); h('div', 'alm-cover-t', cv, cfg.title || 'Travel Journal'); h('div', 'alm-cover-s', cv, F.sharedOf('pc').map((f) => f.basename).join(', ')); 
    const who = pg(); h('h3', '', who, 'Who we are'); for (const f of F.sharedOf('pc')) { const r = h('div', 'alm-j-pc', who), fm = c.fm(f); F.face(r, f, 'is-s'); const t = h('div', '', r); h('b', '', t, f.basename); h('span', '', t, [fm.class, fm.ancestry, fm.community].filter(Boolean).map(plain).join(' · ')); }
    for (const s of sess) {
      const fm = s.fm, text = await this.app.vault.cachedRead(s.f), a = pg('is-pic'), im = c.bannerFor(s.f, fm, 'session'); const p = h('div', 'alm-j-photo', a); if (im) p.style.backgroundImage = `url("${im}")`; h('div', 'alm-j-date', a, fmtDay(fm['fc-date']) || String(fm.date || '')); h('h3', '', a, s.f.basename.replace(/^Session \d+\s*[–-]\s*/, '')); if (fm.summary) h('p', 'alm-j-lead', a, plain(fm.summary)); if (fm.location) h('div', 'alm-j-place', a, plain(fm.location));
      const b = pg(), news = F.bullets(text, /what happened|passiert|recap/i).filter((x) => x !== plain(fm.summary)); h('h4', '', b, news.length ? 'What happened' : 'Nothing written down'); news.slice(0, 9).forEach((x) => h('p', 'alm-j-b', b, x)); if (!news.length) h('p', 'alm-j-b', b, 'The ink must have dried up that evening.');
      const met = asList(fm.npcs).map((n) => c.resolve(n, s.f.path)).filter(Boolean).slice(0, 5); if (met.length) { h('h4', '', b, 'We met'); const r = h('div', 'alm-j-met', b); met.forEach((f) => { const w = h('div', '', r); F.face(w, f, 'is-s'); h('small', '', w, f.basename); }); }
      const q = quotes.find((x) => x[1] === s.f.basename); if (q) h('div', 'alm-j-q', b, q[0]);
    }
    const note = c.files().find((f) => f.basename === 'Althas Map'); if (note) {
      const d = parseData(await this.app.vault.cachedRead(note)), img = this.app.metadataCache.getFirstLinkpathDest('Althas Map.png', note.path); if (img) {
        const m = pg('is-map'); h('h3', '', m, 'Where we have been'); const src = this.app.vault.getResourcePath(img), size = await new Promise((r) => { const i = new Image(); i.onload = () => r([i.naturalWidth, i.naturalHeight]); i.onerror = () => r(null); i.src = src; });
        if (size) { const svg = el_('svg', { viewBox: `60 50 ${size[0] - 120} ${size[1] - 100}` }, m); el_('image', { href: src, width: size[0], height: size[1] }, svg); for (const it of d.items.values()) { if (it.kind !== 'marker' || !TOKENS[(it.style || {}).shape]) continue; const col = (it.style || {}).color || '#a33', P = [...(it.trail || []).filter((q) => q.date).map((q) => q.pt), it.pts[0]]; if (P.length > 1) el_('polyline', { points: P.map((q) => q.join(',')).join(' '), fill: 'none', stroke: col, 'stroke-width': 11, 'stroke-dasharray': '26 18', 'stroke-linejoin': 'round' }, svg); P.forEach((q, i) => el_('circle', { cx: q[0], cy: q[1], r: i === P.length - 1 ? 24 : 12, fill: col, stroke: '#3a2713', 'stroke-width': 6 }, svg)); } }
      } }
    const end = pg('is-end'); h('div', 'alm-j-q', end, 'To be continued …'); if (pages.length % 2) pages.splice(pages.length - 1, 0, (() => { const d = document.createElement('div'); d.className = 'alm-page'; return d; })());
    return pages;
  }
  journalBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-journal', el); let at = 0, sig = '', turning = false;
    this.f.live(el, ctx, () => { (async () => {
      const s = JSON.stringify([this.c.sessions().map((x) => [x.f.path, x.f.stat.mtime]), this.f.sharedOf('pc').map((f) => this.c.fm(f))]); if (s === sig) return; sig = s; const P = await this.journalPages(cfg); box.innerHTML = '';
      const book = h('div', 'alm-book', box), L = h('div', 'alm-side is-l', book), R = h('div', 'alm-side is-r', book), nav = h('div', 'alm-j-nav', box), back = h('button', '', nav, '@chevron-left'), lab = h('span', '', nav), next = h('button', '', nav, '@chevron-right'), pr = h('button', 'alm-print', nav, '@printer Print / PDF');
      const put = (w, i) => { w.innerHTML = ''; if (P[i]) w.appendChild(P[i]); }, narrow = () => box.clientWidth < 620, max = () => (narrow() ? P.length - 1 : P.length - 2);
      const show = () => { book.classList.toggle('is-one', narrow()); at = Math.max(0, Math.min(max(), narrow() ? at : at - (at % 2))); if (narrow()) { L.innerHTML = ''; put(R, at); } else { put(L, at); put(R, at + 1); } lab.textContent = narrow() ? `${at + 1} / ${P.length}` : `${at + 1}–${at + 2} / ${P.length}`; back.disabled = at <= 0; next.disabled = at >= max(); };
      const turn = (d) => { const n = narrow() ? 1 : 2, to = at + d * n; if (turning || to < 0 || to > max()) return; if (narrow()) { at = to; show(); return; } turning = true;
        const leaf = h('div', 'alm-leaf' + (d < 0 ? ' is-back' : ''), book), f = h('div', 'alm-lf', leaf), b = h('div', 'alm-lb', leaf); if (d > 0) { f.appendChild(P[at + 1].cloneNode(true)); b.appendChild(P[to].cloneNode(true)); put(R, to + 1); } else { f.appendChild(P[to + 1].cloneNode(true)); b.appendChild(P[at].cloneNode(true)); put(L, to); }
        requestAnimationFrame(() => requestAnimationFrame(() => leaf.classList.add('is-turned'))); setTimeout(() => { at = to; show(); leaf.remove(); turning = false; }, 820); };
      back.onclick = () => turn(-1); next.onclick = () => turn(1); L.onclick = () => turn(-1); R.onclick = () => turn(1); pr.onclick = () => this.printPages(P); show(); if (box._ro) box._ro.disconnect(); let w0 = narrow(); box._ro = new ResizeObserver(() => { if (narrow() !== w0) { w0 = narrow(); show(); } }); box._ro.observe(box);
    })().catch(console.error); });
  }
  printPages(P) {
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;left:-9999px'; document.body.appendChild(f); const d = f.contentDocument, css = [...document.styleSheets].map((s) => { try { return [...s.cssRules].map((r) => r.cssText).filter((x) => /alm-|alf-face/.test(x)).join('\n'); } catch (e) { return ''; } }).join('\n');
    d.open(); d.write('<!doctype html><html><head><title>Travel Journal</title></head><body></body></html>'); d.close(); const st = d.createElement('style'); st.textContent = css + '\n@page{size:A5;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0}.alm-page{width:148mm!important;height:209mm!important;break-after:page;box-sizing:border-box}'; d.head.appendChild(st); P.forEach((p) => d.body.appendChild(d.importNode(p, true)));
    setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); }, 1200);
  }

  // ---------- 9. tarot: ```althas-tarot ----------
  tarotDeck() { const C = this.c, D = []; const add = (type, ok) => this.f.sharedOf(type).sort((a, b) => a.basename.localeCompare(b.basename)).forEach((f) => D.push({ f, type, fm: C.fm(f), up: ok(C.fm(f)) })); add('pc', () => true); add('nation', () => true); add('npc', () => true); add('location', (m) => m.visited === true); return D.map((x, i) => Object.assign(x, { n: i })); }
  tarotCard(parent, x, o) {
    const nat = this.f.nationOf(x.f, x.fm), ns = nationStyle(nat), w = h('div', 'alm-tarot' + (x.up ? '' : ' is-down'), parent); w.style.setProperty('--nat', ns.color); const inn = h('div', 'alm-t-in', w), a = h('div', 'alm-t-front', inn), b = h('div', 'alm-t-back', inn);
    if (x.up) {
      h('div', 'alm-t-no', a, x.n === 0 ? '0' : roman(x.n)); const art = h('div', 'alm-t-art', a), src = this.f.portraitOf(x.f) || (x.type === 'npc' || x.type === 'pc' ? null : this.c.bannerFor(x.f, x.fm, x.type)); if (src) art.style.backgroundImage = `url("${src}")`; else { art.classList.add('is-blank'); setIco(art, x.type === 'pc' ? 'drama' : 'user-round'); } for (const k of ['tl', 'tr', 'bl', 'br']) setIco(h('i', 'alm-t-c is-' + k, a), ns.icon); h('div', 'alm-t-name', a, x.f.basename);
      const rows = { npc: [x.fm.role, x.fm.attitude, x.fm.status], pc: [x.fm.class, x.fm.ancestry, x.fm.community], nation: [x.fm.government, tensionWord(this.f.tension(x.f).t)], location: [x.fm.kind, x.fm.region] }[x.type].map(plain).filter(Boolean); h('div', 'alm-t-bn', b, x.f.basename); rows.forEach((r) => h('div', 'alm-t-r', b, r)); if (nat && x.type !== 'nation') h('div', 'alm-t-r', b, nat); const op = h('button', '', b, '@arrow-up-right Open'); op.onclick = (e) => { e.stopPropagation(); this.f.go(x.f, e); };
    } else { a.classList.add('is-cover'); setIco(h('div', 'alm-t-q', a), 'moon-star'); h('div', 'alm-t-name', a, o && o.label ? o.label : 'not visited yet'); }
    w.onclick = () => { if (x.up) w.classList.toggle('is-flipped'); }; return w;
  }
  tarotBlock(source, el, ctx) {
    const box = h('div', 'alm-deck', el); let show = 'all', spread = null, sig = '';
    const draw = (force) => {
      const D = this.tarotDeck(), s = JSON.stringify(D.map((x) => [x.f.path, x.fm])); if (s === sig && !force) return; sig = s; box.innerHTML = ''; const bar = h('div', 'alm-deck-bar', box), up = D.filter((x) => x.up);
      for (const [k, l] of [['all', 'All'], ['pc', 'Party'], ['npc', 'People'], ['nation', 'Nations'], ['location', 'Places']]) { const b = h('button', show === k ? 'is-active' : '', bar, l); b.onclick = () => { show = k; draw(true); }; } h('span', 'alm-hint', bar, `${up.length} of ${D.length} collected`); const r = h('button', 'mod-cta', bar, '@sparkles Draw three'); r.title = 'What do the cards say about tonight?';
      r.onclick = () => { const p = up.slice(); spread = []; while (spread.length < 3 && p.length) spread.push(p.splice(Math.floor(Math.random() * p.length), 1)[0]); draw(true); };
      if (spread && spread.length) { const S = h('div', 'alm-spread', box); spread.forEach((x, i) => { const w = h('div', '', S); h('small', '', w, ['What was', 'What is', 'What comes'][i]); const c = this.tarotCard(w, x); c.classList.add('is-dealt'); c.style.animationDelay = i * 0.35 + 's'; }); const x = h('button', 'alm-quiet', S, '@x'); x.title = 'Put them back'; x.onclick = () => { spread = null; draw(true); }; }
      const g = h('div', 'alm-deck-grid', box); D.filter((x) => show === 'all' || x.type === show).forEach((x) => this.tarotCard(g, x));
    };
    this.f.live(el, ctx, () => draw(false));
  }

  // ---------- 10. DM cockpit: ```althas-dm ----------
  dmBlock(source, el, ctx) {
    const box = h('div', 'alm-dm', el), F = this.f, C = this.c; let run = 0, sig = '';
    const render = async () => {
      const my = ++run, sess = C.sessions(), last = sess[sess.length - 1], hooks = last ? F.bullets(await this.app.vault.cachedRead(last.f), /hooks|open threads/i) : [], questions = await F.openQuestions(), know = []; for (const f of F.sharedOf('npc')) know.push([f, F.bullets(await this.app.vault.cachedRead(f), /party knows/i)]); if (my !== run) return;
      const ql = F.sharedOf('quest').filter((f) => /^open/i.test(String(C.fm(f).status || 'open'))), letters = [...F.privateOf('letter'), ...F.sharedOf('letter')].filter((f) => !/^Example\b/.test(f.basename)), pcs = F.sharedOf('pc'), s = JSON.stringify([hooks, questions, know.map(([f, k]) => [f.path, C.fm(f), k]), ql.map((f) => f.path), letters.map((f) => C.fm(f)), pcs.map((f) => C.fm(f)), last && last.fm]); if (s === sig) return; sig = s; box.innerHTML = '';
      const act = h('div', 'alt-actions', box), btn = (ic, l, fn, cta) => { const b = h('button', 'alt-action' + (cta ? ' is-primary' : ''), act); setIco(b, ic); h('span', '', b, l); b.onclick = fn; }; btn('mail', 'Write a letter', () => this.privateLetter().catch(console.error), true); btn('user', 'New person', () => C.quickNew('npc')); btn('timer', 'New clock', () => C.quickNew('clock')); btn('clapperboard', 'Previously on …', () => F.playIntro());
      this.plugin.table.bar(box); const g = h('div', 'alm-dm-grid', box), card = (ic, t, wide) => { const d = h('div', 'alm-dm-card' + (wide ? ' is-wide' : ''), g), x = h('div', 'alm-dm-h', d); setIco(x, ic); h('span', '', x, t); return h('div', 'alm-dm-b', d); }, li = (p, t, f, sub) => { const r = h('div', 'alm-dm-l' + (f ? ' is-link' : ''), p); h('span', '', r, t); if (sub) h('small', '', r, sub); if (f) r.onclick = (e) => F.go(f, e); }, none = (p, t) => h('div', 'alm-hint', p, t);
      let b = card('drama', 'The characters', true); const row = h('div', 'alm-dm-pcs', b); for (const f of pcs) { const m = C.fm(f), w = h('div', 'alm-dm-pc', row); F.face(w, f, 'is-s'); const t = h('div', '', w); h('b', '', t, f.basename); h('small', '', t, [m.class && `${plain(m.class)}${m.subclass ? ' (' + plain(m.subclass) + ')' : ''}`, m.level && 'level ' + m.level, m.player].filter(Boolean).join(' · ')); w.onclick = (e) => F.go(f, e); }
      b = card('compass', 'Open threads'); ql.forEach((f) => li(b, f.basename, f, 'quest')); hooks.filter((x) => !ql.some((f) => f.basename === x)).forEach((x) => li(b, x)); if (!ql.length && !hooks.length) none(b, 'No open threads.');
      b = card('circle-help', 'What they wonder about'); questions.slice(0, 8).forEach((x) => li(b, x)); if (!questions.length) none(b, 'No open questions.');
      b = card('eye', 'What the party knows'); for (const [f, k] of know) li(b, f.basename, f, k.join(' · ') || 'nothing yet');
      b = card('mail', 'Letters'); letters.forEach((f) => { const m = C.fm(f), st = F.letterState(m); li(b, f.basename, f, st === 'open' ? 'opened by ' + plain(m.opened_by) : st === 'sealed' ? 'sealed, waiting' : f.path.startsWith((C.privateRoot() || '\0') + '/') ? 'your draft – nobody else sees it' : 'draft in the shared folder – the others can read it'); }); if (!letters.length) none(b, 'None sent yet.');
    };
    F.live(el, ctx, () => { render().catch(console.error); });
  }
  // the DM writes in the private folder; sealing hands the letter over
  async privateLetter() {
    const n = await this.ask('What is the letter called?', '', 'A note under the door'); if (!n) return; const dir = await this.c.privDir('Letters'); if (!dir) { new Notice('No private folder yet'); return; } await this.c.ensureFolder(dir);
    const f = await this.app.vault.create(this.c.uniquePath(dir, safeName(n)), `---\n${yamlOf(KINDS_NEW.letter.fm(n))}\ntags:\n  - letter\n---\n# ${n}\n\n`); await this.app.workspace.getLeaf(false).openFile(f);
  }
  async makeCockpit() {
    const root = this.c.privateRoot(); if (root === null) { new Notice('No private folder yet'); return; } const p = this.c.join(root, 'DM Cockpit.md');
    if (!this.app.vault.getAbstractFileByPath(p)) await this.app.vault.create(p, DM_NOTE); this.c.open(p);
  }

  install() {
    const p = this.plugin, B = (n, fn) => p.registerMarkdownCodeBlockProcessor('althas-' + n, (s, el, ctx) => fn.call(this, s, el, ctx));
    B('clocks', this.clocksBlock); B('board', this.boardBlock); B('bets', this.betsBlock); B('bonds', this.bondsBlock); B('journal', this.journalBlock); B('tarot', this.tarotBlock); B('dm', this.dmBlock);
    for (const k of ['board', 'bets', 'bonds']) p.registerMarkdownCodeBlockProcessor(`althas-${k}-data`, (s, el) => { h('div', 'am-databox', el, 'Saved automatically – change things above, not here.'); });
    p.addCommand({ id: 'dm-cockpit', name: 'Open my DM cockpit (makes one if needed)', callback: () => this.makeCockpit().catch(console.error) });
  }
}
const DM_NOTE = `---
type: home-dm
tags:
  - private
  - dm
cssclasses:
  - dashboard
---
\`\`\`althas-hero
image: Campaign Start Banner.jpg
kicker: Behind the screen
title: DM Cockpit
\`\`\`

\`\`\`althas-stats
show: next, today, sessions, quests, questions, npcs
\`\`\`

\`\`\`althas-banners
\`\`\`

\`\`\`althas-dm
\`\`\`

\`\`\`althas-clocks
\`\`\`

## My notes for the next session
- 
`;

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
    this.plugin.settings.tts = on; await this.plugin.saveSettings(); if (on) this.listen(); else this.stop(); this.c.applyHeaders(false); new Notice(on ? 'Table connected. Notes now have a "send to table" button.' : 'Table disconnected.');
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
    p.addCommand({ id: 'tts-box', name: 'Table: put the Althas box down', callback: () => this.box().catch(console.error) }); p.addCommand({ id: 'tts-banners', name: 'Table: update the burning banners', callback: () => this.banners().catch(console.error) });
    p.addCommand({ id: 'tts-send', name: 'Table: send this note', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(), ok = f && this.on && ['npc', 'pc', 'location', 'nation', 'item', 'event', 'letter', 'lore'].includes((this.c.fm(f) || {}).type); if (!chk && ok) this.send(f).catch(console.error); return !!ok; } });
    p.registerMarkdownCodeBlockProcessor('althas-table', (s, el) => { this.bar(el); }); if (this.on) this.listen(); p.register(() => this.stop());
  }
}
// readable text of a note: no properties, no title, no markup
const plain2 = (t) => String(t).replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/^\s*(!\[\[[^\]]*\]\]\s*)?# .*\n/, '').replace(/```[\s\S]*?```/g, '').replace(/!\[\[[^\]]*\]\]/g, '').replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').replace(/^#+\s+/gm, '').replace(/[*_`]/g, '').replace(/\n{3,}/g, '\n\n').trim();

// ===================== Althas lists: calm lists instead of raw tables =====================
class Lists {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  row(p, o) {
    const r = h('div', 'all-row' + (o.f || o.go ? ' is-link' : ''), p); if (o.face) this.f.face(r, o.face, 'is-xs'); else setIco(h('span', 'all-ico', r), o.icon || 'dot'); const t = h('div', 'all-t', r); h('div', 'all-n', t, o.name); if (o.sub) h('div', 'all-s', t, o.sub);
    for (const [x, tone] of o.tags || []) if (x) this.c.badge(r, x, tone); if (o.f || o.go) r.onclick = (e) => (o.go ? o.go(e) : this.f.go(o.f, e)); return r;
  }
  data(kind) {
    const C = this.c, F = this.f, fm = (f) => C.fm(f) || {}, S = (t) => F.sharedOf(t), P = (t) => F.privateOf(t), byName = (a, b) => a.basename.localeCompare(b.basename), join = (...a) => a.map((x) => plain(x)).filter(Boolean).join(' · '), sess = C.sessions();
    const sRow = (s) => ({ f: s.f, icon: 'dices', name: s.f.basename, sub: join(s.fm.summary), tags: [[fmtDay(s.fm['fc-date']) || String(s.fm.date || ''), 'mute']] });
    switch (kind) {
      case 'last-session': return { rows: sess.slice(-1).map(sRow), empty: 'The first session is still to come.' };
      case 'sessions': return { rows: sess.slice().reverse().map(sRow), empty: 'No sessions yet.' };
      case 'leads': return { rows: S('quest').filter((f) => /^open/i.test(String(fm(f).status || 'open').trim())).sort(byName).map((f) => ({ f, icon: 'compass', name: f.basename, sub: join(plain(fm(f).giver) && 'from ' + plain(fm(f).giver), plain(fm(f).reward) && 'reward: ' + plain(fm(f).reward)) })), empty: 'No open leads.', add: 'quest' };
      case 'loot': return { rows: S('item').sort(byName).map((f) => ({ f, icon: 'gem', name: f.basename, sub: join(fm(f).value), tags: [[plain(fm(f).holder) || 'nobody carries it', plain(fm(f).holder) ? 'good' : 'warn']] })), empty: 'Your pockets are empty.', add: 'item' };
      case 'letters': return { rows: S('letter').sort(byName).map((f) => ({ f, icon: fm(f).sealed === true ? 'mail' : 'mail-open', name: f.basename, sub: join(plain(fm(f).from) && 'from ' + plain(fm(f).from)), tags: [[fm(f).sealed === true ? 'sealed' : '', 'warn']] })), empty: 'No letters.', add: 'letter' };
      case 'owed-to-me': case 'i-owe': { const mine = kind === 'owed-to-me'; return { rows: P('favour').filter((f) => fm(f).redeemed !== true && /they owe/i.test(fm(f).direction || '') === mine).map((f) => ({ f, icon: mine ? 'handshake' : 'hand-coins', name: plain(fm(f).who) || f.basename, sub: join(plain(fm(f).who) ? f.basename : ''), tags: [[fm(f).size, fm(f).size === 'life debt' ? 'bad' : 'info']] })), empty: mine ? 'Nobody owes you anything.' : 'You owe nobody. Suspicious.', add: 'favour' }; }
      case 'rumors': return { rows: P('rumor').filter((f) => !asList(fm(f).sold_to).length).map((f) => ({ f, icon: 'message-circle-question', name: f.basename, sub: join(plain(fm(f).source) && 'from ' + plain(fm(f).source)), tags: [[fm(f).value ? (/^\d+$/.test(String(fm(f).value)) ? fm(f).value + ' handfuls' : fm(f).value) : '', 'warn']] })), empty: 'Nothing to sell right now.', add: 'rumor' };
      case 'countdowns': return { rows: P('countdown').filter((f) => fm(f).done !== true).map((f) => ({ f, icon: 'hourglass', name: f.basename, sub: join(fm(f).nation), tags: [[`${num(fm(f).progress)} / ${num(fm(f).size) || 6}`, 'warn']] })), empty: 'No countdowns running.', add: 'countdown' };
      case 'contacts': return { rows: P('contact').sort(byName).map((f) => { const n = C.resolve(fm(f).npc, f.path); return { f, face: n || f, name: n ? n.basename : f.basename, sub: join(fm(f).relationship, fm(f).location), tags: [[plain(fm(f).debt), 'info']] }; }), empty: 'No contacts yet.', add: 'contact' };
      case 'private': return { rows: ['party-note', 'secret', 'npc-private', 'pc-private'].flatMap(P).filter((f) => !/^_/.test(f.basename)).sort((a, b) => b.stat.mtime - a.stat.mtime).map((f) => ({ f, icon: (TYPE_INFO[fm(f).type] || {}).icon, name: f.basename, sub: join(fm(f).about) })), empty: 'No private notes yet.' };
      case 'party': case 'people': return { faces: S(kind === 'party' ? 'pc' : 'npc').sort(byName).map((f) => ({ f, sub: kind === 'party' ? join(fm(f).class, fm(f).player) : join(fm(f).role), tag: /missing|dead|captured/i.test(fm(f).status || '') ? fm(f).status : '' })), empty: 'Nobody yet.', add: kind === 'people' ? 'npc' : null };
    }
    return null;
  }
  listBlock(source, el, ctx) {
    const cfg = this.f.conf(source), kind = String(cfg.show || source.trim()).toLowerCase().trim(), max = num(cfg.max) || 8, box = h('div', 'all-list', el); let sig = '', all = false;
    if (kind === 'questions') { this.f.live(el, ctx, () => { this.f.openQuestions().then((Q) => { const s = JSON.stringify(Q); if (s === sig) return; sig = s; box.innerHTML = ''; Q.slice(0, max).forEach((q) => this.row(box, { icon: 'circle-help', name: q, go: (e) => this.f.go('Open Questions', e) })); if (!Q.length) h('div', 'all-empty', box, 'No open questions.'); }).catch(console.error); }); return; }
    const draw = () => {
      const D = this.data(kind); if (!D) { box.textContent = `Unknown list "${kind}".`; return; } const s = JSON.stringify([(D.rows || []).map((r) => [r.f && r.f.path, r.name, r.sub, r.tags]), (D.faces || []).map((x) => [x.f.path, x.sub, x.tag, this.f.portraitOf(x.f)]), all]); if (s === sig) return; sig = s; box.innerHTML = '';
      if (D.faces) { const g = h('div', 'all-faces', box); D.faces.forEach((x) => { const w = h('div', 'all-face', g); this.f.face(w, x.f); h('div', 'all-n', w, x.f.basename); if (x.sub) h('div', 'all-s', w, x.sub); if (x.tag) this.c.badge(w, x.tag); w.onclick = (e) => this.f.go(x.f, e); }); }
      else { D.rows.slice(0, all ? 999 : max).forEach((r) => this.row(box, r)); if (D.rows.length > max) { const m = h('button', 'alm-quiet', box, all ? 'Show less' : `Show all ${D.rows.length}`); m.onclick = () => { all = !all; draw(); }; } }
      if (!(D.rows || D.faces).length) h('div', 'all-empty', box, D.empty); if (D.add) { const a = h('button', 'all-add', box, '@plus'); a.title = KINDS_NEW[D.add].label.replace(' (private)', ''); a.onclick = () => this.c.quickNew(D.add); }
    };
    this.f.live(el, ctx, draw);
  }
  // how the nations see me: five crests with a scale from -3 to +3
  standingBlock(source, el, ctx) {
    const box = h('div', 'all-stand', el); let sig = ''; const W = { '-3': 'nemesis', '-2': 'enemy', '-1': 'unfriendly', 0: 'neutral', 1: 'friendly', 2: 'ally', 3: 'close ally' };
    this.f.live(el, ctx, () => {
      const f = this.f.privateOf('reputation')[0]; if (!f) { box.textContent = 'No reputation note found.'; return; } const fm = this.c.fm(f), s = JSON.stringify(fm); if (s === sig) return; sig = s; box.innerHTML = '';
      for (const n of this.f.nations()) { const k = 'standing_' + n.basename.toLowerCase(), v = Math.max(-3, Math.min(3, Number(fm[k]) || 0)), st = nationStyle(n.basename), d = h('div', 'all-st', box); d.style.setProperty('--nat', st.color); setIco(h('div', 'all-crest', d), st.icon); h('b', '', d, n.basename); h('small', '', d, W[v]); const p = h('div', 'all-pips', d); for (let i = -3; i <= 3; i++) { const b = h('button', (i < 0 ? 'is-neg' : i > 0 ? 'is-pos' : 'is-zero') + ((v < 0 && i < 0 && i >= v) || (v > 0 && i > 0 && i <= v) || (i === 0 && v === 0) ? ' is-on' : ''), p); b.title = `${i > 0 ? '+' : ''}${i} ${W[i]}`; b.onclick = () => { this.app.fileManager.processFrontMatter(f, (x) => { x[k] = i; }).catch(console.error); }; } }
    });
  }
  // cards of Obsidian's own tables that have no picture get initials instead of a black box
  covers() {
    document.querySelectorAll('.bases-cards-cover').forEach((c) => { const empty = !c.style.backgroundImage && !c.querySelector('img'); if (!empty) { if (c.classList.contains('all-cover')) { c.classList.remove('all-cover'); c.textContent = ''; } return; } const it = c.closest('.bases-cards-item'), ln = it && it.querySelector('.bases-cards-line, .bases-cards-property'), n = ln && ((ln.querySelector('.bases-rendered-value') || ln).textContent || '').trim().replace(/^file\s*(base)?name\s*/i, ''); if (!n || c.dataset.all === n) return; c.dataset.all = n; c.classList.add('all-cover'); c.style.setProperty('--h', hue(n.trim())); c.textContent = this.f.initials(n.trim()); });
  }
  install() {
    const p = this.plugin; p.registerMarkdownCodeBlockProcessor('althas-list', (s, el, ctx) => this.listBlock(s, el, ctx)); p.registerMarkdownCodeBlockProcessor('althas-standing', (s, el, ctx) => this.standingBlock(s, el, ctx)); p.registerInterval(window.setInterval(() => this.covers(), 1500));
  }
}

// ===================== Althas tidy: what is new, quick note, slim sidebar =====================
const QUICK = [ // [kind, icon, label, heading in the live note, what to type first, private]
  ['happened', 'scroll-text', 'Happened', 'What happened', ''], ['people', 'user', 'Person', 'People', '@'], ['places', 'map-pin', 'Place', 'Places', '#'], ['leads', 'compass', 'Lead', 'Leads & quests', '!'], ['loot', 'gem', 'Loot', 'Loot / gold', '$'],
  ['quotes', 'quote', 'Quote', 'Quotes', '"'], ['questions', 'circle-help', 'Question', 'Questions for next time', '?'], ['rumors', 'message-circle-question', 'Rumor', 'Rumors & secrets (private)', '~'], ['favours', 'handshake', 'Favour', 'Favours (private)', '='],
];
const addUnder = (text, re, head, line) => { const L = text.split('\n'); let i = L.findIndex((l) => /^#{2,3}\s/.test(l) && re.test(l)); if (i < 0) return text.replace(/\s*$/, '\n\n') + `## ${head}\n- ${line}\n`; let j = L.findIndex((l, k) => k > i && /^#{1,3}\s/.test(l)); if (j < 0) j = L.length; while (j > i + 1 && /^\s*(?:-\s*)?$/.test(L[j - 1])) L.splice(--j, 1); L.splice(j, 0, '- ' + line, ''); return L.join('\n'); };

class Tidy {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; this.typed = {}; this.mineUntil = 0; this.wait = {}; }
  get s() { return this.plugin.settings; }
  mine(sec) { this.mineUntil = Math.max(this.mineUntil, Date.now() + sec * 1000); }

  // ---------- what the others changed: ```althas-news ----------
  // Only the text people write counts: properties, saved data and self-writing pages are left out.
  async print(f) { const t = (await this.app.vault.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/```althas-[\w-]*data[\s\S]*?```/g, '').replace(/\s+/g, ' ').trim(); return hash(t); }
  watched(f) { const r = this.c.sharedRoot(); if (r === null || !f || f.extension !== 'md' || !f.path.startsWith(r + '/') || /99 System\/|_to_delete/.test(f.path)) return false; const fm = this.c.fm(f) || {}; return !fm.chronicle && !this.c.isTemplate(f); }
  async scan() {
    if (this.c.sharedRoot() === null) return; const N = this.s.news || (this.s.news = {}), S = this.s.seen, now = {}; let ch = !S;
    for (const f of this.c.files()) if (this.watched(f)) { const p = (now[f.path] = await this.print(f)); if (S && S[f.path] !== p) { ch = true; if (!N[f.path]) N[f.path] = { at: f.stat.mtime || Date.now(), add: S[f.path] === undefined }; } }
    for (const p in N) if (!now[p]) { delete N[p]; ch = true; } this.s.seen = now; this.ready = true; if (ch) await this.save();
  }
  async save() { await this.plugin.saveSettings(); (this.views || []).forEach((v) => v()); }
  changed(f, add) {
    if (!this.ready || !(f && f.extension === 'md')) return; const at = Date.now(), own = () => at < this.mineUntil || at - (this.typed[f.path] || 0) < 90000; clearTimeout(this.wait[f.path]);
    this.wait[f.path] = setTimeout(async () => { delete this.wait[f.path]; if (!this.app.vault.getAbstractFileByPath(f.path) || !this.watched(f)) return; const p = await this.print(f), had = this.s.seen[f.path]; if (had === p) return; this.s.seen[f.path] = p; const a = this.app.workspace.getActiveFile(); if (!own() && !(a && a.path === f.path)) this.s.news[f.path] = { at, add: add || had === undefined }; await this.save(); }, 4000);
  }
  async read(paths) { const N = this.s.news || {}; let ch = false; for (const p of paths) if (N[p]) { delete N[p]; ch = true; } if (ch) await this.save(); }
  newsBlock(source, el, ctx) {
    const box = h('div', 'all-news', el); let open = false, sig = '';
    const ago = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 60 ? 'just now' : m < 1440 ? Math.round(m / 60) + ' h ago' : m < 2880 ? 'yesterday' : Math.round(m / 1440) + ' days ago'; };
    const draw = () => {
      const N = this.s.news || {}, L = Object.keys(N).map((p) => ({ f: this.app.vault.getAbstractFileByPath(p), at: N[p].at, add: N[p].add })).filter((x) => x.f).sort((a, b) => b.at - a.at), s = JSON.stringify([L.map((x) => [x.f.path, x.at]), open]); if (s === sig) return; sig = s; box.innerHTML = ''; box.style.display = L.length ? '' : 'none'; if (!L.length) return;
      const hd = h('div', 'all-news-h', box); setIco(hd, 'bell'); h('b', '', hd, L.length === 1 ? '1 page is new for you' : `${L.length} pages are new for you`); const ok = h('button', 'alm-quiet', hd, '@check Seen'); ok.onclick = () => this.read(L.map((x) => x.f.path)).catch(console.error);
      const g = h('div', 'all-news-l', box); L.slice(0, open ? 99 : 5).forEach((x) => { const t = (TYPE_INFO[(this.c.fm(x.f) || {}).type] || {}).icon || 'scroll-text'; const b = h('button', 'all-chip', g); setIco(b, t); h('span', '', b, x.f.basename); h('small', '', b, (x.add ? 'new · ' : '') + ago(x.at)); b.onclick = (e) => this.f.go(x.f, e); }); if (L.length > 5) { const m = h('button', 'alm-quiet', g, open ? 'Less' : `+ ${L.length - 5} more`); m.onclick = () => { open = !open; draw(); }; }
    };
    this.views = this.views || new Set(); this.views.add(draw); const ch = new obsidian.MarkdownRenderChild(el); if (ch.register) ch.register(() => this.views.delete(draw)); ctx.addChild(ch); draw();
  }

  // ---------- quick note ----------
  // names of existing notes become links; "Name – what about them" links a new name
  link(text, kind) {
    let t = text.replace(/\s+/g, ' ').trim(); if (/\[\[/.test(t) || kind === 'quotes') return t; const L = ['npc', 'pc', 'location', 'quest', 'nation'].flatMap((k) => this.f.sharedOf(k)).sort((a, b) => b.basename.length - a.basename.length);
    for (const f of L) { const i = t.toLowerCase().indexOf(f.basename.toLowerCase()), e = i + f.basename.length; if (i < 0 || /[\p{L}\d]/u.test(t[i - 1] || ' ') || /[\p{L}\d]/u.test(t[e] || ' ')) continue; t = `${t.slice(0, i)}[[${f.basename}]]${t.slice(e)}`; break; }
    if (!/\[\[/.test(t) && ['people', 'places'].includes(kind)) { const m = t.match(/^(.{2,40}?)(\s+[–—-]\s+|\s*[:,]\s+)(.*)$/), n = m ? m[1] : t.split(' ').length <= 4 ? t : null; if (n) t = `[[${safeName(n)}]]${m ? m[2] + m[3] : ''}`; }
    return t;
  }
  async addQuick(kind, text) {
    const K = QUICK.find((q) => q[0] === kind) || QUICK[0], f = await this.c.liveNote(); if (!f) return null; let t = this.link(text, K[0]); if (K[0] === 'quotes' && !/^["“„]/.test(t)) t = `"${t.replace(/"$/, '')}"`;
    const re = { happened: /happened|passiert/i, people: /people/i, places: /place/i, leads: /lead/i, loot: /loot/i, quotes: /quote/i, questions: /question/i, rumors: /rumou?r/i, favours: /favou?r/i }[K[0]]; await this.app.vault.process(f, (s) => addUnder(s, re, K[3], t)); return f;
  }
  quick() { new QuickModal(this).open(); }

  // ---------- slim sidebar ----------
  ribbon() {
    const on = this.s.tidy !== false && !this.showAll; document.body.classList.toggle('alt-tidy', on);
    const own = this.rib, R = own && own.parentElement; if (!R) return; // our own icon tells us where the bar is
    const all = Array.from(R.children), name = (a) => a.getAttribute('aria-label') || a.getAttribute('data-tooltip') || '';
    const keep = all.filter((a) => /^Althas: (start live|quick note|create|show everything)|homepage/i.test(name(a)));
    for (const a of all) a.classList.toggle('alt-hide', on && keep.length > 0 && !keep.includes(a));
  }
  install() {
    const p = this.plugin; this.views = new Set(); p.registerMarkdownCodeBlockProcessor('althas-news', (s, el, ctx) => this.newsBlock(s, el, ctx));
    p.registerEvent(this.app.workspace.on('editor-change', (e, info) => { const f = info && info.file; if (f) this.typed[f.path] = Date.now(); }));
    p.registerEvent(this.app.workspace.on('file-open', (f) => { if (f) this.read([f.path]).catch(console.error); }));
    p.registerEvent(this.app.vault.on('modify', (f) => this.changed(f, false)));
    p.addCommand({ id: 'quick-note', name: 'Quick note (goes into the live notes)', hotkeys: [{ modifiers: ['Mod', 'Shift'], key: 'l' }], callback: () => this.quick() });
    this.rib = p.addRibbonIcon('pencil-line', 'Althas: quick note', () => this.quick()); p.addRibbonIcon('ellipsis', 'Althas: show everything / tidy up', () => { this.showAll = !this.showAll; this.ribbon(); });
    this.app.workspace.onLayoutReady(() => { p.registerEvent(this.app.vault.on('create', (f) => this.changed(f, true))); const first = () => (this.c.settled() ? this.scan().catch(console.error) : setTimeout(first, 5000)); setTimeout(first, 20000); this.ribbon(); setTimeout(() => this.ribbon(), 2500); });
    p.registerInterval(window.setInterval(() => this.ribbon(), 15000)); p.register(() => { document.body.classList.remove('alt-tidy'); document.querySelectorAll('.alt-hide').forEach((a) => a.classList.remove('alt-hide')); });
  }
}
class QuickModal extends Modal {
  constructor(t) { super(t.app); this.t = t; }
  onOpen() {
    const c = this.contentEl; c.addClass('alf-sell'); c.addClass('all-quick'); let kind = 'happened', hand = false; const inp = h('input', '', c); inp.type = 'text'; inp.placeholder = 'What just happened?'; const g = h('div', 'all-quick-k', c), B = {};
    const pick = (k) => { kind = k; for (const x in B) B[x].classList.toggle('is-active', x === k); };
    for (const [k, ic, l, , ch] of QUICK) { const b = (B[k] = h('button', '', g, `@${ic} ${l}`)); b.title = ch ? `or start the line with ${ch}` : ''; b.tabIndex = -1; b.onmousedown = (e) => e.preventDefault(); b.onclick = () => { hand = true; pick(k); inp.focus(); }; } pick(kind);
    inp.oninput = () => { if (hand) return; const q = QUICK.find((x) => x[4] && inp.value.startsWith(x[4])); pick(q ? q[0] : /\?\s*$/.test(inp.value) ? 'questions' : 'happened'); };
    h('div', 'alm-hint', c, 'Enter saves · Shift+Enter saves and keeps writing · Tab changes the kind');
    const save = async (stay) => { let v = inp.value.trim(); const q = QUICK.find((x) => x[0] === kind); if (q[4] && q[4] !== '"' && v.startsWith(q[4])) v = v.slice(1).trim(); if (!v) return; inp.value = ''; try { const f = await this.t.addQuick(kind, v); if (!f) { inp.value = v; return; } if (stay) { new Notice('Noted.'); hand = false; pick('happened'); } else { this.close(); new Notice(`Noted in ${f.basename}`); } } catch (e) { console.error(e); inp.value = v; new Notice('Could not save the note'); } };
    inp.onkeydown = (e) => { if (e.isComposing) return; if (e.key === 'Enter') { e.preventDefault(); save(e.shiftKey); } else if (e.key === 'Tab') { e.preventDefault(); hand = true; const i = QUICK.findIndex((x) => x[0] === kind); pick(QUICK[(i + (e.shiftKey ? QUICK.length - 1 : 1)) % QUICK.length][0]); } }; setTimeout(() => inp.focus(), 30);
  }
  onClose() { this.contentEl.empty(); }
}

module.exports = AlthasMapPlugin;
module.exports._test = { parseData, serialize, writeBlock, ensureDefaults, MapView, fmtDate, Companion, FinishModal, DateModal, KindModal, Features, More, Table, Lists, Tidy, QuickModal, addUnder, ttsTile, ttsObj, ttsBanner, ttsScribe, ttsLetter, ttsImage, TTS_BASE, LUA_LETTER, LUA_SCRIBE, CHAR_ICONS, PosterModal, SellModal };
