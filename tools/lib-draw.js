// Drawing helpers shared by tools/draw-p7-diagrams.js and later topics (taken from tools/draw-p6-diagrams.js, 2026-12-22).
// Old-palette colours: python3 tools/art/diagrams.py --write turns them into the Home School day and evening copies.
const INK = '#f5f0e8', PAPER = '#0f0e0c', MUTED = 'rgba(245,240,232,0.6)', BRASS = '#e8a040', BLUE = '#4ecfaa', RED = '#e05252', GREY = '#9a948a';
const r1 = n => Math.round(n * 10) / 10, rad = d => d * Math.PI / 180, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const line = (x1, y1, x2, y2, c = INK, w = 2.5, x = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const dash = (x1, y1, x2, y2, c = MUTED, w = 1.8) => line(x1, y1, x2, y2, c, w, 'stroke-dasharray="6 5"');
const pth = (d, c = INK, w = 2.5, f = 'none', x = '') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const poly = p => p.map((q, i) => (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1])).join(' ');
const head = (x, y, a, c, s = 9) => `<path d="M${r1(x)} ${r1(y)} L${r1(x - s * 1.5 * Math.cos(a - 0.38))} ${r1(y - s * 1.5 * Math.sin(a - 0.38))} L${r1(x - s * 1.5 * Math.cos(a + 0.38))} ${r1(y - s * 1.5 * Math.sin(a + 0.38))} Z" fill="${c}"/>`;
const arrow = (x1, y1, x2, y2, c = INK, w = 2.5, s = 9) => { const a = Math.atan2(y2 - y1, x2 - x1); return line(x1, y1, x2 - s * Math.cos(a), y2 - s * Math.sin(a), c, w) + head(x2, y2, a, c, s); };
const both = (x1, y1, x2, y2, c = INK, w = 2.2, s = 7) => { const a = Math.atan2(y2 - y1, x2 - x1); return line(x1 + s * Math.cos(a), y1 + s * Math.sin(a), x2 - s * Math.cos(a), y2 - s * Math.sin(a), c, w) + head(x2, y2, a, c, s) + head(x1, y1, a + Math.PI, c, s); };
const ray = (x1, y1, x2, y2, c, at = 0.55, w = 2.8) => line(x1, y1, x2, y2, c, w) + head(x1 + (x2 - x1) * at, y1 + (y2 - y1) * at, Math.atan2(y2 - y1, x2 - x1), c, 9);
const t = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-family="Inter, sans-serif" font-size="${o.size || 16}"${o.bold ? ' font-weight="600"' : ''} fill="${o.c || INK}"${o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : ''}${o.halo ? ` stroke="${PAPER}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(s)}</text>`;
const title = s => t(20, 32, s, { size: 22, bold: 1 });
let _id = 0; const resetIds = p => { _id = 0; _pre = p || 'h'; }; let _pre = 'h';
// engraver's shading: parallel lines inside a shape
const hatch = (d, box, { a = 45, gap = 5, c = 'rgba(245,240,232,0.3)', w = 1 } = {}) => {
  const id = _pre + (++_id), [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + 4, k = rad(a); let L = '';
  for (let o = -R; o <= R; o += gap) L += `M${r1(cx + o * -Math.sin(k) - R * Math.cos(k))} ${r1(cy + o * Math.cos(k) - R * Math.sin(k))} L${r1(cx + o * -Math.sin(k) + R * Math.cos(k))} ${r1(cy + o * Math.cos(k) + R * Math.sin(k))} `;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${L.trim()}" stroke="${c}" stroke-width="${w}" fill="none"/></g>`;
};
const arc = (cx, cy, r, a0, a1, c, w = 2) => pth(`M${r1(cx + r * Math.cos(a0))} ${r1(cy + r * Math.sin(a0))} A${r} ${r} 0 0 ${a1 > a0 ? 1 : 0} ${r1(cx + r * Math.cos(a1))} ${r1(cy + r * Math.sin(a1))}`, c, w);

const FAINT = 'rgba(245,240,232,0.3)';
const circ = (cx, cy, r) => `M${r1(cx - r)} ${r1(cy)} A${r1(r)} ${r1(r)} 0 1 1 ${r1(cx + r)} ${r1(cy)} A${r1(r)} ${r1(r)} 0 1 1 ${r1(cx - r)} ${r1(cy)} Z`;
const ell = (cx, cy, a, b) => `M${r1(cx - a)} ${r1(cy)} A${r1(a)} ${r1(b)} 0 1 1 ${r1(cx + a)} ${r1(cy)} A${r1(a)} ${r1(b)} 0 1 1 ${r1(cx - a)} ${r1(cy)} Z`;
const box4 = d => { const n = d.match(/-?[\d.]+/g).map(Number); const X = n.filter((_, i) => i % 2 === 0), Y = n.filter((_, i) => i % 2); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
const blank = d => `<path d="${d}" fill="${PAPER}"/>`;
// a solid face: blank paper, one or two sets of engraved lines, an outline. d: straight-line path only (its box is read from it)
const face = (d, sets = [], w = 2.2, c = INK) => blank(d) + sets.map(o => hatch(d, o.box || box4(d), o)).join('') + (w ? pth(d, c, w) : '');
const label = (x, y, s, o = {}) => t(x, y, s, { size: 15, ...o });
const leader = (x1, y1, x2, y2, c = INK) => line(x1, y1, x2, y2, c, 1.3) + `<circle cx="${r1(x2)}" cy="${r1(y2)}" r="3" fill="${c}"/>`;
const write = (fs, path, D, note, subject = 'physics') => { const OUT = path.join(__dirname, '..', 'diagrams', subject), only = process.argv[2];
  for (const [id, [h, f]] of Object.entries(D)) { if (only && only !== id) continue; resetIds('h'); fs.writeFileSync(path.join(OUT, id + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 ${h}" role="img"><rect width="480" height="${h}" fill="${PAPER}"/>\n${f()}\n</svg>\n`); }
  console.log(Object.keys(D).length, note); };
module.exports = { INK, PAPER, MUTED, BRASS, BLUE, RED, GREY, r1, rad, esc, line, dash, pth, poly, head, arrow, both, ray, t, title, hatch, arc, resetIds, FAINT, circ, ell, box4, blank, face, label, leader, write };
