#!/usr/bin/env node
// P6 Waves diagrams (2026-12-22). node tools/draw-p6-diagrams.js writes diagrams/physics/p6-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies.
// Rays, wave fronts and images are worked out below, not placed by eye. Numbers and words come from the lessons.
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'diagrams', 'physics');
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
let _id = 0;
// engraver's shading: parallel lines inside a shape
const hatch = (d, box, { a = 45, gap = 5, c = 'rgba(245,240,232,0.3)', w = 1 } = {}) => {
  const id = 'h' + (++_id), [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + 4, k = rad(a); let L = '';
  for (let o = -R; o <= R; o += gap) L += `M${r1(cx + o * -Math.sin(k) - R * Math.cos(k))} ${r1(cy + o * Math.cos(k) - R * Math.sin(k))} L${r1(cx + o * -Math.sin(k) + R * Math.cos(k))} ${r1(cy + o * Math.cos(k) + R * Math.sin(k))} `;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${L.trim()}" stroke="${c}" stroke-width="${w}" fill="none"/></g>`;
};
const arc = (cx, cy, r, a0, a1, c, w = 2) => pth(`M${r1(cx + r * Math.cos(a0))} ${r1(cy + r * Math.sin(a0))} A${r} ${r} 0 0 ${a1 > a0 ? 1 : 0} ${r1(cx + r * Math.cos(a1))} ${r1(cy + r * Math.sin(a1))}`, c, w);
const D = {};

// MUST SHOW: transverse = movement at right angles to travel; longitudinal = movement along the line of travel, with compressions and rarefactions.
D['p6-two-kinds-of-wave'] = [430, () => {
  let s = title('Two kinds of wave'), y = 128, A = 34, lam = 140, x0 = 30, x1 = 380; const f = x => y - A * Math.sin(2 * Math.PI * (x - x0) / lam);
  s += t(20, 66, 'Transverse', { bold: 1, size: 17 }) + dash(x0, y, x1, y);
  s += pth(poly(Array.from({ length: 176 }, (_, i) => [x0 + i * 2, f(x0 + i * 2)])), INK, 2.5);
  for (let x = x0; x <= x1; x += 17.5) s += `<circle cx="${r1(x)}" cy="${r1(f(x))}" r="4.5" fill="${INK}"/>`;
  const px = x0 + lam * 1.25; s += both(px, y - A - 16, px, y + A + 16, RED, 2.6, 8) + `<circle cx="${px}" cy="${r1(f(px))}" r="6" fill="${RED}"/>`;
  s += arrow(396, y, 460, y, BRASS, 3.2, 10) + t(428, y - 14, 'travels', { c: BRASS, mid: 1, size: 15 });
  s += t(20, 206, 'Each point moves at right angles to the travel.', { c: RED });
  // longitudinal: a spring. A coil's place is its rest place plus a sine shift, so the bunches are true.
  const Y = 310, L = 150, a = 14, coils = []; for (let u = 22; u <= 392; u += 7) coils.push(u + a * Math.sin(2 * Math.PI * (u - 22) / L));
  s += t(20, 246, 'Longitudinal', { bold: 1, size: 17 });
  coils.forEach(x => { s += pth(`M${r1(x)} ${Y - 24} C${r1(x + 9)} ${Y - 24} ${r1(x + 9)} ${Y + 24} ${r1(x)} ${Y + 24}`, INK, 2.2) + pth(`M${r1(x)} ${Y + 24} C${r1(x - 7)} ${Y + 24} ${r1(x - 7)} ${Y - 24} ${r1(x + 2)} ${Y - 24}`, 'rgba(245,240,232,0.3)', 1.2); });
  const comp = 22 + L * 0.5, rare = 22 + L; // the shift falls fastest half a wavelength on (bunched), rises fastest at a whole one (spread)
  s += t(comp, Y - 36, 'compression', { mid: 1, size: 15 }) + t(rare, Y + 46, 'rarefaction', { mid: 1, size: 15 }) + t(comp + L, Y - 36, 'compression', { mid: 1, size: 15 }) + t(rare + L, Y + 46, 'rarefaction', { mid: 1, size: 15 });
  s += both(comp - 30, Y + 42, comp + 30, Y + 42, RED, 2.6, 8);
  s += arrow(410, Y, 466, Y, BRASS, 3.2, 10) + t(438, Y - 14, 'travels', { c: BRASS, mid: 1, size: 15 });
  return s + t(20, 388, 'Each point moves to and fro along the travel.', { c: RED }) + t(20, 413, 'Sound is longitudinal. Light is transverse.', { c: MUTED });
}];

// MUST SHOW: amplitude from the undisturbed position to a crest (not trough to crest); wavelength crest to the next crest.
D['p6-wave-labels'] = [330, () => {
  const y = 180, A = 62, lam = 190, x0 = 40, x1 = 440, f = x => y - A * Math.sin(2 * Math.PI * (x - x0) / lam), c1 = x0 + lam / 4, c2 = c1 + lam, tr = x0 + lam * 0.75;
  let s = title('Measuring a wave') + dash(20, y, 460, y) + pth(poly(Array.from({ length: 201 }, (_, i) => [x0 + i * 2, f(x0 + i * 2)])), INK, 3.2);
  s += line(c1, y - A - 8, c1, y - A - 42, MUTED, 1.4) + line(c2, y - A - 8, c2, y - A - 42, MUTED, 1.4) + both(c1, y - A - 32, c2, y - A - 32, BLUE, 2.6, 9) + t((c1 + c2) / 2, y - A - 42, 'wavelength', { c: BLUE, mid: 1, bold: 1, size: 17 });
  s += both(c2, y, c2, y - A, RED, 2.6, 9) + t(c2 + 12, y - 22, 'amplitude', { c: RED, bold: 1, size: 17, halo: 1 });
  s += t(c1, y - A + 24, 'crest', { mid: 1, c: MUTED }) + t(tr, y + A + 24, 'trough', { mid: 1, c: MUTED }) + t(42, y + 22, 'undisturbed', { c: MUTED, size: 15 }) + t(42, y + 43, 'position', { c: MUTED, size: 15 });
  return s + t(20, 294, 'Amplitude: from the middle line up to a crest.') + t(20, 317, 'Wavelength: from one crest to the next.');
}];

// MUST SHOW: the seven groups in order, radio (longest wavelength, lowest frequency) to gamma (shortest, highest).
D['p6-em-spectrum'] = [470, () => {
  const rows = [['Radio waves', 1], ['Microwaves', 2], ['Infrared', 4], ['Visible light', 7], ['Ultraviolet', 12], ['X-rays', 20], ['Gamma rays', 32]], W = 236, X = 212;
  const vis = ['#c8452f', '#d9802e', '#e3c23a', '#4f9a4a', '#3a78b5', '#3d4f9e', '#7a4a9e'];
  let s = title('The electromagnetic spectrum') + t(58, 66, 'longest wavelength, lowest frequency', { c: MUTED, size: 15 });
  rows.forEach(([n, k], i) => {
    const y = 100 + i * 46; if (i) s += line(50, y - 23, 460, y - 23, 'rgba(245,240,232,0.12)', 1);
    if (i === 3) vis.forEach((c, j) => { s += `<rect x="${r1(X + j * W / 7)}" y="${y - 18}" width="${r1(W / 7 + 0.5)}" height="36" fill="${c}" opacity="0.55"/>`; });
    s += t(58, y + 6, n, { size: 17, bold: i === 3 }) + pth(poly(Array.from({ length: 473 }, (_, j) => [X + j / 2, y - 12 * Math.sin(2 * Math.PI * k * j / 472)])), INK, k > 15 ? 1.3 : 2);
  });
  s += arrow(30, 80, 30, 398, BRASS, 3.4, 11);
  return s + t(58, 418, 'shortest wavelength, highest frequency', { c: MUTED, size: 15 }) + t(20, 452, 'All travel at the same speed in a vacuum. Not to scale.', { size: 15 });
}];

// MUST SHOW: both angles measured from the normal, and equal.
D['p6-reflection'] = [350, () => {
  const x = 240, y = 250, a = rad(48), L = 215, dx = L * Math.sin(a), dy = L * Math.cos(a), m = `M50 ${y} H430 V${y + 22} H50 Z`;
  let s = title('Reflection') + hatch(m, [50, y, 430, y + 22], { a: 60, gap: 6, c: INK, w: 1.2 }) + line(50, y, 430, y, INK, 4);
  s += dash(x, y, x, 62, INK, 2) + t(x, 54, 'normal', { mid: 1 });
  s += ray(x - dx, y - dy, x, y, BLUE, 0.45, 3.2) + ray(x, y, x + dx, y - dy, RED, 0.62, 3.2);
  s += arc(x, y, 58, -Math.PI / 2 - a, -Math.PI / 2, BLUE) + arc(x, y, 58, -Math.PI / 2, -Math.PI / 2 + a, RED);
  s += t(x - 10, 123, 'angle of', { end: 1, c: BLUE, size: 15 }) + t(x - 10, 144, 'incidence', { end: 1, c: BLUE, size: 15 }) + t(x + 10, 123, 'angle of', { c: RED, size: 15 }) + t(x + 10, 144, 'reflection', { c: RED, size: 15 });
  s += t(28, y - 62, 'incident ray', { c: BLUE }) + t(452, y - 62, 'reflected ray', { c: RED, end: 1 }) + t(x, y + 42, 'mirror', { mid: 1, c: MUTED });
  return s + t(20, 330, 'The two angles are equal. Measure from the normal.');
}];

// MUST SHOW: toward the normal going in, away from it coming out; the ray leaves parallel to the way it came in (Snell, n = 1.5).
D['p6-refraction'] = [440, () => {
  const i = rad(50), r = Math.asin(Math.sin(i) / 1.5), y1 = 158, y2 = 288, xa = 190, xb = xa + (y2 - y1) * Math.tan(r), L = 128, g = `M60 ${y1} H420 V${y2} H60 Z`;
  let s = title('Refraction through a glass block') + hatch(g, [60, y1, 420, y2], { a: -45, gap: 9, c: 'rgba(78,207,170,0.22)', w: 1.2 }) + pth(g, INK, 2.6);
  s += dash(xa, y1 - 86, xa, y1 + 84, INK, 1.8) + dash(xb, y2 - 62, xb, y2 + 84, INK, 1.8);
  s += ray(xa - L * Math.sin(i), y1 - L * Math.cos(i), xa, y1, BLUE, 0.5, 3.2) + ray(xa, y1, xb, y2, RED, 0.6, 3.2) + ray(xb, y2, xb + L * Math.sin(i), y2 + L * Math.cos(i), BLUE, 0.6, 3.2);
  s += arc(xa, y1, 40, -Math.PI / 2 - i, -Math.PI / 2, BLUE) + arc(xa, y1, 52, Math.PI / 2, Math.PI / 2 - r, RED);
  s += t(xa + 8, y1 - 74, 'normal', { size: 15 }) + t(xb - 8, y2 + 80, 'normal', { size: 15, end: 1 });
  s += t(xa + 12, y1 - 32, 'angle of incidence', { c: BLUE, size: 15 }) + line(xa + 8, y1 - 37, xa - 14, y1 - 32, BLUE, 1.2);
  s += t(xa - 24, y1 + 74, 'angle of', { c: RED, size: 15, end: 1, halo: 1 }) + t(xa - 24, y1 + 95, 'refraction', { c: RED, size: 15, end: 1, halo: 1 }) + line(xa - 20, y1 + 69, xa + 10, y1 + 47, RED, 1.2);
  s += t(412, y1 - 12, 'air', { end: 1, c: MUTED }) + t(412, y1 + 24, 'glass', { end: 1, c: MUTED, halo: 1 }) + t(412, y2 + 24, 'air', { end: 1, c: MUTED });
  s += t(xb + 8, y1 + 74, 'refracted ray', { c: RED, size: 15, halo: 1 }) + t(20, y1 - 96, 'incident ray', { c: BLUE, size: 15 });
  return s + t(20, 402, 'Going in, it slows down and bends toward the normal.') + t(20, 425, 'Coming out, it speeds up and bends away from it.');
}];

// MUST SHOW: fronts join up at the boundary, are closer together in the glass, and turn (45 degrees in, 28 in the glass, n = 1.5).
D['p6-wave-fronts'] = [430, () => {
  const i = rad(45), r = Math.asin(Math.sin(i) / 1.5), y = 206, x0 = 150, x1 = 330, up = 128, dn = 122, gap = 45, d1 = [Math.sin(i), Math.cos(i)], d2 = [Math.sin(r), Math.cos(r)];
  const A = [[x0, y], [x1, y], [x1 - up * Math.tan(i), y - up], [x0 - up * Math.tan(i), y - up]], G = [[x0, y], [x1, y], [x1 + dn * Math.tan(r), y + dn], [x0 + dn * Math.tan(r), y + dn]];
  let s = title('Why light bends: wave fronts'); const g = `M20 ${y} H460 V${y + dn + 4} H20 Z`;
  s += hatch(g, [20, y, 460, y + dn + 4], { a: -45, gap: 9, c: 'rgba(78,207,170,0.22)', w: 1.2 }) + line(20, y, 460, y, INK, 2.6);
  let a = '', b = ''; for (let k = -5; k <= 9; k++) { const x = x0 + 22 + k * gap; a += `M${r1(x)} ${y} L${r1(x + 300 * d1[1])} ${r1(y - 300 * d1[0])} `; b += `M${r1(x)} ${y} L${r1(x - 300 * d2[1])} ${r1(y + 300 * d2[0])} `; }
  s += `<clipPath id="wa"><path d="${poly(A)} Z"/></clipPath><clipPath id="wg"><path d="${poly(G)} Z"/></clipPath><g clip-path="url(#wa)">${pth(a.trim(), BLUE, 2.8)}</g><g clip-path="url(#wg)">${pth(b.trim(), RED, 2.8)}</g>`;
  const c = (x0 + x1) / 2; s += arrow(c - 150 * d1[0], y - 150 * d1[1], c - 6 * d1[0], y - 6 * d1[1], INK, 3, 10) + arrow(c, y, c + 128 * d2[0], y + 128 * d2[1], INK, 3, 10);
  s += t(456, y - 78, 'air: the light', { end: 1, c: BLUE }) + t(456, y - 58, 'is faster', { end: 1, c: BLUE }) + t(30, y + 62, 'glass: the light', { c: RED, halo: 1 }) + t(30, y + 82, 'is slower', { c: RED, halo: 1 });
  s += t(456, y + 62, 'fronts closer', { end: 1, c: RED, halo: 1 }) + t(456, y + 82, 'together', { end: 1, c: RED, halo: 1 });
  return s + t(20, 366, 'One end of each front reaches the glass first') + t(20, 388, 'and slows down first. So the front turns,') + t(20, 410, 'and the light changes direction.');
}];

const lens = (x, y, h, w, concave) => {
  const d = concave ? `M${x - w} ${y - h} H${x + w} C${x + w * 0.2} ${y - h * 0.4} ${x + w * 0.2} ${y + h * 0.4} ${x + w} ${y + h} H${x - w} C${x - w * 0.2} ${y + h * 0.4} ${x - w * 0.2} ${y - h * 0.4} ${x - w} ${y - h} Z` : `M${x} ${y - h} C${x + w * 1.33} ${y - h * 0.4} ${x + w * 1.33} ${y + h * 0.4} ${x} ${y + h} C${x - w * 1.33} ${y + h * 0.4} ${x - w * 1.33} ${y - h * 0.4} ${x} ${y - h} Z`;
  return hatch(d, [x - w * 1.4, y - h, x + w * 1.4, y + h], { a: 0, gap: 5, c: 'rgba(78,207,170,0.4)', w: 1.2 }) + pth(d, INK, 2);
};
// MUST SHOW: three standard rays meeting at one point: a real, upside-down image (object beyond F; 1/f = 1/u + 1/v).
D['p6-convex-lens'] = [400, () => {
  const x = 236, y = 178, f = 74, u = 156, h = 62, v = 1 / (1 / f - 1 / u), H = h * v / u, ox = x - u, ix = x + v, ex = 466; const at = (x1, y1, x2, y2, X) => y1 + (y2 - y1) * (X - x1) / (x2 - x1);
  let s = title('A convex lens makes a real image') + line(14, y, 466, y, MUTED, 1.6) + lens(x, y, 104, 17, false);
  s += ray(ox, y - h, x, y - h, BLUE, 0.6) + ray(x, y - h, ex, at(x, y - h, ix, y + H, ex), BLUE, 0.2);
  s += ray(ox, y - h, x, y, BRASS, 0.35) + ray(x, y, ex, at(x, y, ix, y + H, ex), BRASS, 0.36);
  s += ray(ox, y - h, x, y + H, RED, 0.72) + ray(x, y + H, ex, y + H, RED, 0.3);
  s += arrow(ox, y, ox, y - h, INK, 4.5, 10) + arrow(ix, y, ix, y + H, INK, 4.5, 10);
  [x - f, x + f].forEach(q => { s += `<circle cx="${q}" cy="${y}" r="5" fill="${INK}"/>`; }); s += t(x - f, y + 25, 'F', { mid: 1, bold: 1, halo: 1 }) + t(x + f + 2, y - 13, 'F', { mid: 1, bold: 1, halo: 1 });
  s += t(ox, y + 22, 'object', { mid: 1 }) + t(ix + 8, y - 12, 'image', { mid: 1, halo: 1 }) + both(x, y + 116, x + f, y + 116, MUTED, 1.8, 6) + line(x + f, y + 8, x + f, y + 122, MUTED, 1) + t(x + f + 10, y + 121, 'focal length', { c: MUTED, size: 15 });
  return s + t(20, 330, 'Parallel to the axis, then through F.', { c: BLUE }) + t(20, 353, 'Through the centre, straight on.', { c: BRASS }) + t(20, 376, 'Through F, then parallel to the axis.', { c: RED });
}];
// MUST SHOW: rays spread out; traced back (dashed) they meet at a virtual image: upright, smaller, same side as the object.
D['p6-concave-lens'] = [404, () => {
  const x = 262, y = 202, f = 104, u = 196, h = 92, v = 1 / (1 / f + 1 / u), H = h * v / u, ox = x - u, ix = x - v, ex = 462;
  let s = title('A concave lens makes a virtual image') + line(14, y, 466, y, MUTED, 1.6) + lens(x, y, 112, 17, true);
  s += ray(ox, y - h, x, y - h, BLUE, 0.4) + ray(x, y - h, x + 62, y - h - 62 * h / f, BLUE, 0.75) + dash(x - f, y, x, y - h, BLUE, 2);
  s += ray(ox, y - h, ex, y - h + (ex - ox) * h / u, BRASS, 0.8);
  s += arrow(ox, y, ox, y - h, INK, 4.5, 10) + arrow(ix, y, ix, y - H, INK, 4.5, 9);
  [x - f, x + f].forEach(q => { s += `<circle cx="${q}" cy="${y}" r="5" fill="${INK}"/>`; }); s += t(x - f - 6, y + 24, 'F', { mid: 1, bold: 1 }) + t(x + f, y - 12, 'F', { mid: 1, bold: 1 });
  s += t(ox, y + 22, 'object', { mid: 1 }) + t(ix, y + 22, 'image', { mid: 1, halo: 1 });
  return s + t(20, 336, 'Parallel to the axis, then spreads out as if from F.', { c: BLUE }) + t(20, 359, 'Through the centre, straight on.', { c: BRASS }) + t(20, 384, 'Dashed: where the ray only seems to come from.', { c: MUTED });
}];

// MUST SHOW: the pulse goes down and the echo comes back, so the sound covers the depth twice.
D['p6-echo-sounding'] = [440, () => {
  const w = 132, bed = 318; let s = title('Echo sounding');
  const hull = 'M112 104 L366 104 C360 128 346 150 330 158 L146 158 C128 148 116 126 112 104 Z';
  s += hatch(hull, [112, 104, 366, 158], { a: 0, gap: 4.5, c: 'rgba(245,240,232,0.75)', w: 1.1 }) + hatch(hull, [112, 128, 366, 158], { a: 62, gap: 6, c: 'rgba(245,240,232,0.35)', w: 1 }) + pth(hull, INK, 2.6);
  const cab = 'M170 104 V86 H300 V104 Z', br = 'M196 86 V72 H250 V86 Z'; s += `<path d="${cab}" fill="${PAPER}"/><path d="${br}" fill="${PAPER}"/>` + pth(cab, INK, 2.2) + pth(br, INK, 2.2);
  for (let q = 182; q < 296; q += 16) s += `<circle cx="${q}" cy="95" r="3.4" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  const fun = 'M262 86 L265 50 H285 L288 86 Z'; s += `<path d="${fun}" fill="${PAPER}"/>` + hatch(fun, [262, 50, 288, 86], { a: 90, gap: 3.4, c: RED, w: 1.7 }) + pth(fun, INK, 2.2) + line(263, 60, 287, 60, INK, 3);
  s += line(140, 104, 140, 56, INK, 2.4) + line(140, 58, 112, 104, MUTED, 1.2) + line(140, 58, 196, 84, MUTED, 1.2);
  [[300, 44, 9], [317, 38, 11], [337, 34, 12], [358, 34, 10]].forEach(([a, b, c]) => { s += pth(`M${a - c} ${b + 4} A${c} ${c} 0 1 1 ${a + c} ${b + 3}`, MUTED, 1.7) + pth(`M${a - c * 0.4} ${b + 3} A${c * 0.5} ${c * 0.5} 0 1 1 ${a + c * 0.5} ${b + 2}`, MUTED, 1.2); });
  const wave = (y, k, c, sw) => { let d = `M14 ${y}`; for (let q = 14; q < 460; q += 24) d += ` q6 ${-k} 12 0 t12 0`; return pth(d, c, sw); };
  s += wave(w + 2, 5, BLUE, 2.4); for (const [yy, xs] of [[166, [24, 392]], [186, [52, 420]], [214, [30, 380]], [246, [60, 408]], [280, [28, 388]]]) xs.forEach(q => { s += pth(`M${q} ${yy} q8 -4 16 0 t16 0`, 'rgba(78,207,170,0.45)', 1.6); });
  const sea = `M14 ${bed + 6} C70 ${bed - 6} 110 ${bed + 8} 170 ${bed} C230 ${bed - 6} 290 ${bed + 6} 340 ${bed} C390 ${bed - 8} 430 ${bed + 4} 466 ${bed - 2} V${bed + 34} H14 Z`;
  s += hatch(sea, [14, bed - 10, 466, bed + 34], { a: 28, gap: 5, c: INK, w: 1.2 }) + pth(sea.replace(/ V.*$/, ''), INK, 2.8);
  const pdn = 206, pup = 274; s += arrow(pdn, 162, pdn, bed - 4, RED, 3.2, 11) + arrow(pup, bed - 4, pup, 162, BLUE, 3.2, 11);
  [186, 210, 234].forEach((q, k) => { s += pth(`M${pdn - 14 - k * 4} ${q} Q${pdn} ${q + 12 + k * 2} ${pdn + 14 + k * 4} ${q}`, RED, 1.8); }); [292, 268, 244].forEach((q, k) => { s += pth(`M${pup - 14 - k * 4} ${q} Q${pup} ${q - 12 - k * 2} ${pup + 14 + k * 4} ${q}`, BLUE, 1.8); });
  s += t(pdn - 32, 250, 'sound pulse', { c: RED, end: 1, halo: 1 }) + t(pup + 32, 226, 'echo', { c: BLUE, halo: 1 }) + t(240, bed + 24, 'seabed', { mid: 1, halo: 1 });
  return s + t(20, 384, 'The sound goes down and back up, so halve it:') + t(20, 410, 'depth = (speed × time) ÷ 2', { bold: 1, size: 17 });
}];

// MUST SHOW: S-waves stop at the liquid outer core; P-waves go through and bend. The core is drawn at its true share of the Earth's radius.
D['p6-seismic-waves'] = [470, () => {
  const cx = 240, cy = 226, R = 158, C = R * 0.546, I = R * 0.191, q = [cx, cy - R], on = (a, k = R) => [cx + k * Math.sin(rad(a)), cy - k * Math.cos(rad(a))];
  let s = title('Earthquake waves inside the Earth'); const cir = (r, x = cx, y = cy) => `M${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} Z`;
  s += hatch(cir(C), [cx - C, cy - C, cx + C, cy + C], { a: 0, gap: 6, c: 'rgba(232,160,64,0.6)', w: 1.6 }) + `<path d="${cir(I)}" fill="${PAPER}"/>` + hatch(cir(I), [cx - I, cy - I, cx + I, cy + I], { a: 45, gap: 4, c: 'rgba(245,240,232,0.55)', w: 1.2 });
  s += pth(cir(R), INK, 3) + pth(cir(C), INK, 2.2) + pth(cir(I), INK, 1.6);
  for (let a = 0; a < 360; a += 3) { const p = on(a, R + 1.5), z = on(a, R + (a % 9 ? 5 : 8)); s += line(p[0], p[1], z[0], z[1], MUTED, 1); }
  // waves that miss the core curve back to the surface
  const bow = (a, c, sw = 2.8) => { const e = on(a), m = on(a / 2, Math.cos(rad(a / 2)) * R - 26); return pth(`M${r1(q[0])} ${r1(q[1])} Q${r1(m[0])} ${r1(m[1])} ${r1(e[0])} ${r1(e[1])}`, c, sw) + head(e[0], e[1], Math.atan2(e[1] - m[1], e[0] - m[0]), c, 9); };
  s += bow(-52, BLUE) + bow(-88, BLUE) + bow(52, RED) + bow(88, RED);
  [-12, -40].forEach(a => { const p = on(a, C); s += line(q[0], q[1], p[0], p[1], BLUE, 2.8) + line(p[0] - 6, p[1] - 6, p[0] + 6, p[1] + 6, INK, 3.4) + line(p[0] - 6, p[1] + 6, p[0] + 6, p[1] - 6, INK, 3.4); });
  // P-waves: slower in the outer core (about 13 to 8 km/s), so bent by Snell at each crossing
  const go = a => { const p = on(a, C), d = [p[0] - q[0], p[1] - q[1]], l = Math.hypot(...d), n = [(cx - p[0]) / C, (cy - p[1]) / C], bend = (d, n, k) => { const c = d[0] * n[0] + d[1] * n[1], tt = Math.sqrt(1 - k * k * (1 - c * c)); return [k * d[0] + (tt - k * c) * n[0], k * d[1] + (tt - k * c) * n[1]]; };
    const d1 = bend([d[0] / l, d[1] / l], n, 8 / 13), hit = (p, d, r) => { const x = p[0] - cx, y = p[1] - cy, b = x * d[0] + y * d[1], g = b * b - (x * x + y * y - r * r); return -b + Math.sqrt(g); }, k1 = hit(p, d1, C), e = [p[0] + d1[0] * k1, p[1] + d1[1] * k1], n2 = [(e[0] - cx) / C, (e[1] - cy) / C], d2 = bend(d1, n2, 13 / 8), k2 = hit(e, d2, R), z = [e[0] + d2[0] * k2, e[1] + d2[1] * k2];
    return pth(poly([q, p, e, z]), RED, 2.8) + head(z[0], z[1], Math.atan2(d2[1], d2[0]), RED, 9); };
  s += go(6) + go(33);
  s += `<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="${BRASS}"/>` + t(cx + 16, 64, 'earthquake', { c: BRASS, halo: 1 });
  s += t(24, 100, 'S-waves', { c: BLUE, bold: 1, size: 17 }) + t(456, 100, 'P-waves', { c: RED, bold: 1, size: 17, end: 1 });
  s += line(112, 376, cx - 52, cy + 44, INK, 1.4) + `<circle cx="${cx - 52}" cy="${cy + 44}" r="3.5" fill="${INK}"/>` + t(20, 374, 'liquid', { size: 15 }) + t(20, 395, 'outer core', { size: 15 });
  return s + t(20, 432, 'S-waves cannot pass through liquid, so they stop.', { c: BLUE }) + t(20, 455, 'P-waves pass through, and bend.', { c: RED });
}];

// MUST SHOW: in from the Sun; some reflected by clouds and ground; the rest absorbed; infrared emitted, some of it to space. Equal rates = constant temperature.
D['p6-earth-radiation'] = [450, () => {
  let s = title("The Earth's balance of radiation"); const g = 'M0 356 V312 Q240 258 480 312 V356 Z', sx = 62, sy = 92;
  s += hatch(g, [0, 258, 480, 356], { a: 0, gap: 5, c: 'rgba(245,240,232,0.75)', w: 1.2 }) + hatch(g, [0, 300, 480, 356], { a: 55, gap: 7, c: 'rgba(245,240,232,0.35)', w: 1.1 }) + pth('M0 312 Q240 258 480 312', INK, 3) + pth('M0 214 Q240 160 480 214', MUTED, 1.4, 'none', 'stroke-dasharray="3 6"');
  for (let a = 0; a < 360; a += 15) { const L = a % 30 ? 38 : 46; s += line(sx + 29 * Math.cos(rad(a)), sy + 29 * Math.sin(rad(a)), sx + L * Math.cos(rad(a)), sy + L * Math.sin(rad(a)), BRASS, 2.2); }
  s += `<circle cx="${sx}" cy="${sy}" r="24" fill="${BRASS}"/>` + t(sx, sy + 66, 'Sun', { mid: 1 });
  const cl = 'M182 188 a17 17 0 0 1 6 -33 a24 24 0 0 1 45 -9 a19 19 0 0 1 29 13 a15 15 0 0 1 -1 29 Z'; 
  s += arrow(112, 104, 176, 144, BRASS, 4, 12) + arrow(212, 138, 238, 62, BLUE, 3.2, 11) + arrow(104, 124, 190, 280, BRASS, 5, 13) + arrow(200, 278, 322, 128, BLUE, 3.2, 11);
  s += `<path d="${cl}" fill="${PAPER}"/>` + hatch(cl, [166, 132, 280, 188], { a: 0, gap: 5, c: 'rgba(245,240,232,0.5)', w: 1.2 }) + pth(cl, INK, 2.2);
  const wig = (x, y0, y1, c, w) => { const n = 5, p = []; for (let k = 0; k <= 60; k++) p.push([x + 5 * Math.sin(2 * Math.PI * n * k / 60), y0 + (y1 + 14 - y0) * k / 60]); return pth(poly(p), c, w) + head(x, y1, -Math.PI / 2, c, 11); };
  s += wig(384, 280, 88, RED, 3.4) + wig(430, 288, 88, RED, 3.4);
  s += t(252, 88, 'reflected', { c: BLUE }) + t(252, 107, 'to space', { c: BLUE, size: 15 }) + t(408, 55, 'infrared', { c: RED, mid: 1 }) + t(408, 76, 'emitted', { c: RED, mid: 1 }) + t(186, 308, 'absorbed', { c: BRASS, mid: 1, halo: 1 }) + t(12, 236, 'atmosphere', { c: MUTED, size: 15 });
  return s + t(20, 388, 'Absorbs faster than it emits: it warms up.', { c: BRASS }) + t(20, 411, 'Emits faster than it absorbs: it cools down.', { c: RED }) + t(20, 434, 'Equal rates: its temperature stays the same.');
}];

const only = process.argv[2];
for (const [id, [h, f]] of Object.entries(D)) { if (only && only !== id) continue; _id = 0; fs.writeFileSync(path.join(OUT, id + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 ${h}" role="img"><rect width="480" height="${h}" fill="${PAPER}"/>\n${f()}\n</svg>\n`); }
console.log(Object.keys(D).length, 'P6 diagrams');
