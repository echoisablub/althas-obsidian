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
  if (tag === 'input') e.type = 'text'; // without it the theme leaves the field unstyled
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
    if (this._gone) return;
    this.fit(); this.takeOver();
    this.registerEvent(this.app.vault.on('modify', (f) => {
      if (f.path !== this.dataFile.path) return;
      clearTimeout(this._reloadT);
      this._reloadT = setTimeout(() => (this.drag || this.draft || this.erasing || this.reveal || this.pinch) ? (this._pendingReload = true) : this.reload(), 120);
    }));
    this._ro = new ResizeObserver(() => { if (!this._fitted) { this.fit(); this.takeOver(); } else if (this._fitted === JSON.stringify(this.view)) this.fit(); else this.render(); }); // nobody has moved the map yet: keep it centred
    this._ro.observe(this.canvas);
  }
  onunload() {
    this._gone = true; if (this._ro) this._ro.disconnect(); if (!this.root) return;
    // Obsidian may redraw the note underneath: the new map takes over zoom, tool and fullscreen
    const full = this.root.classList.contains('am-full');
    if (full || this.root.offsetWidth) this.plugin._mapHand = { path: this.sourcePath, t: Date.now(), view: this.view, w: this.canvas.clientWidth, full, tool: this.tool, selected: this.selected, side: this.sidePanel };
    this.root.remove(); if (this._wikiT) clearTimeout(this._wikiT);
  }
  takeOver() {
    const k = this.plugin._mapHand; if (!k || k.path !== this.sourcePath || Date.now() - k.t > 2500 || !this.root.offsetWidth) return; this.plugin._mapHand = null;
    if (k.full) this.toggleFull(true);
    this.tool = k.tool; if (k.selected && this.data.items.has(k.selected)) { this.selected = k.selected; this.sidePanel = k.side; }
    if (Math.abs(this.canvas.clientWidth - k.w) < 3) this.view = k.view;
    this.refreshToolbar(); this.render(); this.renderSide();
  }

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
    const host = this.containerEl;
    host.empty ? host.empty() : (host.innerHTML = '');
    host.classList.add('am-host');
    const root = h('div', 'am-root', host);
    root.tabIndex = 0;
    ['mousedown', 'click', 'dblclick', 'pointerdown', 'touchstart', 'contextmenu'].forEach((ev) => root.addEventListener(ev, (e) => e.stopPropagation()));
    const auto = !this.cfg.height || this.cfg.height === 'auto';
    root.style.setProperty('--am-height', auto ? '640px' : this.cfg.height);
    if (auto && window.ResizeObserver) {
      // map height follows the page: as tall as the image needs at this width, but never taller than the window
      const fit = () => {
        const w = root.clientWidth; if (!w || root.classList.contains('am-full')) return;
        const ratio = this.iw && this.ih ? this.ih / this.iw : 0.78;
        const win = root.ownerDocument.defaultView || window, sc = root.closest('.markdown-preview-view, .cm-scroller'), box = root.getBoundingClientRect();
        // near the top of a page the whole map fits into the window without scrolling
        const top = sc ? box.top + sc.scrollTop : win.innerHeight, bar = this.tb0 ? this.tb0.offsetHeight : 54, room = win.innerHeight - top - bar - 44;
        const hgt = Math.round(Math.max(320, Math.min(w * ratio + 10, room >= 360 ? room : win.innerHeight * 0.8)));
        root.style.setProperty('--am-height', hgt + 'px');
      };
      const ro = new ResizeObserver(() => fit()); ro.observe(root); this._fitHeight = fit; for (const ms of [250, 900]) setTimeout(() => { if (root.isConnected) { const z = root.closest('.markdown-preview-sizer, .cm-sizer'); if (z) ro.observe(z); fit(); } }, ms);
      this.register && this.register(() => ro.disconnect());
    }
    this.root = root;

    const tb = this.tb0 = h('div', 'am-toolbar', root);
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
    const g3 = this.opts = h('div', 'am-group am-opts');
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
    this.canvas.appendChild(this.opts);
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
    const host = this.containerEl;
    if (on) {
      // the block keeps its height, so the note underneath doesn't move; the map itself goes to <body>, where nothing can clip it
      const sc = this.root.closest('.markdown-preview-view, .cm-scroller'); this._back = sc && { el: sc, top: sc.scrollTop };
      host.style.minHeight = host.offsetHeight + 'px';
      this.root.classList.add('am-full'); document.body.appendChild(this.root);
    } else {
      this.root.classList.remove('am-full'); host.appendChild(this.root); host.style.minHeight = '';
      if (this._fitHeight) this._fitHeight();
      const k = this._back; this._back = null; if (k && k.el.isConnected) k.el.scrollTop = k.top;
    }
    this.fullBtn.classList.toggle('is-active', on);
    this.root.focus({ preventScroll: true });
    this.fit();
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
    this.opts.style.display = ['marker', 'free', 'line', 'arrow', 'rect', 'ellipse', 'area', 'erase'].includes(t) ? '' : 'none';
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
    this._fitted = JSON.stringify(this.view); this.minS = s * 0.5; this.render();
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
  // two fingers: zoom and move
  fingers() { const r = this.rect(), [a, b] = [...this.touches.values()]; return { d: Math.max(10, Math.hypot(a[0] - b[0], a[1] - b[1])), x: (a[0] + b[0]) / 2 - r.left, y: (a[1] + b[1]) / 2 - r.top }; }
  pinchStart() {
    if (this.drag && this.drag.type === 'move' && this.drag.moved) { const it = this.data.items.get(this.drag.id); if (it) it.pts = this.drag.orig; } if (this.drag && this.drag.type === 'movemulti') for (const [k, pts] of this.drag.orig) { const it = this.data.items.get(k); if (it) it.pts = pts; }
    if (this.erasing) { this.erasing.removed.forEach((it) => this.data.items.set(it.id, it)); this.erasing = null; } if (this.reveal) { this.reveal = null; this.data.items.delete('fog-draft'); this._pendingReload = true; }
    if (this.draft && this.draft.kind !== 'polygon') this.draft = null; this.drag = null; this.tap = null; this.pinch = this.fingers(); this.render();
  }
  onDown(e) {
    if (e.button === 2) return;
    if (e.pointerType === 'touch') { this.touches = this.touches || new Map(); if (e.isPrimary) this.touches.clear(); this.touches.set(e.pointerId, [e.clientX, e.clientY]); if (this.touches.size === 2) { this.pinchStart(); return; } if (this.touches.size > 2) return; this.pinch = null; }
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
    if (e.pointerType === 'touch' && (t === 'marker' || t === 'text')) { this.tap = { t, p, sp }; return; } // set on lifting the finger, a second one may still come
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
    if (e.pointerType === 'touch' && this.touches && this.touches.has(e.pointerId)) this.touches.set(e.pointerId, [e.clientX, e.clientY]);
    if (this.pinch) { if (this.touches.size < 2) return; const f = this.fingers(), k = this.pinch; this.pinch = f; this.view.tx += f.x - k.x; this.view.ty += f.y - k.y; this.zoomAt(f.x, f.y, f.d / k.d); return; }
    const r = this.rect();
    const sp = [e.clientX - r.left, e.clientY - r.top];
    const p = this.toImg(e);
    if (this.tap) { if (Math.hypot(sp[0] - this.tap.sp[0], sp[1] - this.tap.sp[1]) < 10) return; this.drag = { type: 'pan', sp: this.tap.sp, tx: this.view.tx, ty: this.view.ty }; this.tap = null; }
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
    if (this.touches) this.touches.delete(e.pointerId); if (this.pinch) { if (!this.touches.size) { this.pinch = null; if (this._pendingReload) this.reload(); } return; }
    if (this.tap) { const k = this.tap; this.tap = null; if (e.type !== 'pointercancel') { if (k.t === 'marker') this.createItem('marker', [k.p]); else this.createText(k.p); } return; }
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
    const n = await ask(this.app, 'Who are you? (shown on everything you put on the map)', '', 'e.g. Pulke');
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
  openLink(link) { this.toggleFull(false); this.app.workspace.openLinkText(String(link).replace(/^\[\[|\]\]$/g, ''), this.sourcePath, false); }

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
    if (focusLabel) this._nameAt = Date.now(); // a new marker: type its name right away, also when the panel is drawn again after saving
    if (Date.now() - (this._nameAt || 0) < 900 && !obsidian.Platform.isMobile) setTimeout(() => { if (lab.isConnected && !side.contains(document.activeElement)) lab.focus({ preventScroll: true }); }, 60);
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
    this.scheme = new Scheme(this); this.scheme.install(); this.companion = new Companion(this); this.features = new Features(this); this.edit = new Edit(this); this.more = new More(this); this.table = new Table(this); this.companion.install(); this.features.install(); this.more.install(); this.table.install(); this.edit.install(); this.lists = new Lists(this); this.lists.install(); this.frame = new Frame(this); this.frame.install(); this.web = new Web(this); this.web.install(); this.persona = new Persona(this); this.persona.install(); this.mood = new Mood(this); this.mood.install(); this.briefs = new Briefs(this); this.briefs.install(); this.tidy = new Tidy(this); this.tidy.install(); this.sync = new Sync(this); this.sync.install(); this.cal = new Cal(this); this.cal.install(); this.safe = new Safe(this); this.safe.install();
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
    try { remote = (await get('manifest.json')).json; } catch (e) { if (manual === 'ask') throw new Error('No answer from GitHub. Are you online?'); if (manual) new Notice('Update check failed – are you online?'); return; }
    const install = async () => {
      const files = {}; for (const f of ['main.js', 'styles.css', 'manifest.json']) files[f] = (await get(f)).text;
      if (!files['main.js'] || !files['main.js'].includes('AlthasMapPlugin') || JSON.parse(files['manifest.json']).id !== this.manifest.id) throw new Error('The download looks broken.');
      const dir = this.manifest.dir || (this.app.vault.configDir + '/plugins/' + this.manifest.id); for (const [f, text] of Object.entries(files)) await this.app.vault.adapter.write(dir + '/' + f, text);
      new Notice(`Althas ${remote.version} is installed and starts now.`, 5000); setTimeout(async () => { const id = this.manifest.id, P = this.app.plugins; await P.disablePlugin(id); if (P.loadManifests) await P.loadManifests(); await P.enablePlugin(id); }, 800);
    };
    if (manual === 'ask') return remote && newer(remote.version, this.manifest.version) ? { version: remote.version, install } : null;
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
      try { await install(); n.hide();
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
