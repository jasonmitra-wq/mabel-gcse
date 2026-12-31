#!/usr/bin/env node
// P6 Waves, the pictures added on 2026-12-28. node tools/draw-p6-more-diagrams.js writes diagrams/physics/p6-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. (The older ones: draw-p6-diagrams.js.)
// Red = infrared, or the ray after the surface. Blue = the ray before it, sound or water. Brass = objects.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, GREY, r1, line, dash, pth, poly, head, arrow, both, ray, t, title, hatch, circ, blank, face, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.45)', FNT = 'rgba(245,240,232,0.3)', BLACK = '#0a0a12';
const VIS = ['#c8452f', '#d9802e', '#e3c23a', '#4f9a4a', '#3a78b5', '#3d4f9e', '#7a4a9e'];
const D = {};
const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)} L${r1(x + w)} ${r1(y)} L${r1(x + w)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`;
const box = (x, y, w, h, c, o = {}) => face(rect(x, y, w, h), c ? [{ a: o.a ?? 45, gap: o.gap || 5, c, w: 1.5 }] : [], o.w ?? 2.2);
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;
const dot = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const ground = (x0, x1, y) => line(x0, y, x1, y, INK, 2.6) + hatch(rect(x0, y, x1 - x0, 9), [x0, y, x1, y + 9], { a: 45, gap: 7, c: INKH, w: 1.4 });
const sine = (x0, x1, y, n, a, c = INK, w = 2.4, ph = 0) => pth(poly(Array.from({ length: 241 }, (_, i) => [x0 + (x1 - x0) * i / 240, y - a * Math.sin(2 * Math.PI * n * i / 240 + ph)])), c, w);
// a wavy ray from one point to another, n whole waves, then an arrowhead
const wavy = (x0, y0, x1, y1, n, a, c, w = 2.4, s = 8) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, M = L - s * 1.7;
  return pth(poly(Array.from({ length: 141 }, (_, i) => { const q = M * i / 140, h = a * Math.sin(2 * Math.PI * n * i / 140); return [x0 + ux * q - uy * h, y0 + uy * q + ux * h]; })), c, w) + line(x0 + ux * M, y0 + uy * M, x1 - ux * s, y1 - uy * s, c, w) + head(x1, y1, Math.atan2(uy, ux), c, s); };
const cross = (x, y, s = 5, c = INK, w = 2.2) => line(x - s, y - s, x + s, y + s, c, w) + line(x - s, y + s, x + s, y - s, c, w);
const sun = (x, y, r) => dot(x, y, r, BRASS) + Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return line(x + (r + 5) * Math.cos(a), y + (r + 5) * Math.sin(a), x + (r + (i % 2 ? 11 : 16)) * Math.cos(a), y + (r + (i % 2 ? 11 : 16)) * Math.sin(a), BRASS, 2); }).join('');
const man = (x, y, h, arms = []) => { const k = h / 100, L = (a, b, c, d) => line(x + a * k, y - b * k, x + c * k, y - d * k, INK, 4); return L(0, 46, -11, 0) + L(0, 46, 11, 0) + L(0, 46, 0, 80) + arms.map(q => L(0, 73, ...q)).join('') + blank(circ(x, y - 90 * k, 10 * k)) + pth(circ(x, y - 90 * k, 10 * k), INK, 2.4); };
const cap = (x, y, a, b, o = {}) => t(x, y, a, { mid: 1, size: 15, ...o }) + (b ? t(x, y + 18, b, { mid: 1, size: 15, ...o }) : '');

// MUST SHOW: a cold thing emits too; hotter = more, and shorter wavelengths. Curves worked out from Planck's law (T : 1.35 T).
D['p6-hotter-body'] = [458, () => {
  let s = title('Everything emits infrared') + ground(20, 460, 150);
  s += face('M50 150 V112 L64 100 H108 V138 L94 150 Z', [{ a: 45, gap: 7, c: BT, box: [50, 100, 108, 150] }], 2.2) + pth('M50 112 H94 V150 M94 112 L108 100', INK, 1.8) + wavy(80, 94, 80, 58, 1.5, 5, RED, 2.2) + cap(80, 180, 'ice: a little', 0);
  s += face('M208 106 H258 L252 150 H214 Z', [{ a: 45, gap: 5, c: BRH, box: [208, 106, 258, 150] }], 2.2) + pth('M256 114 q20 0 16 14 q-3 11 -18 10', INK, 2.2) + [218, 233, 248].map(x => wavy(x, 98, x, 58, 2.5, 4.5, RED, 2.2)).join('') + cap(236, 180, 'hot tea: more', 0);
  s += face('M352 150 V122 H440 V150 Z', [{ a: 45, gap: 4, c: RT, box: [352, 122, 440, 150] }, { a: -45, gap: 4, c: RT, box: [352, 122, 440, 150] }], 2.4) + [360, 374, 388, 402, 416, 430].map(x => wavy(x, 114, x, 58, 5, 4, RED, 2.2)).join('') + cap(388, 180, 'red-hot metal: most', 0);
  const X = 52, Y = 398, P = (l, T) => Math.pow(l, -5) / (Math.exp(4.965 / (l * T)) - 1), k = 138 / P(1 / 1.35, 1.35);
  const cur = (T, c) => pth(poly(Array.from({ length: 200 }, (_, i) => { const l = 0.2 + 3 * i / 199; return [X + l * 118, Y - k * P(l, T)]; })), c, 3);
  s += arrow(X, Y, X, 226, INK, 2.4) + arrow(X, Y, 458, Y, INK, 2.4) + t(20, 218, 'intensity', { size: 15 }) + t(458, 419, 'wavelength', { size: 15, end: 1 }) + cur(1.35, RED) + cur(1, BLUE);
  s += t(190, 262, 'hotter: greater intensity,', { size: 15, c: RED, bold: 1 }) + t(190, 281, 'and more at shorter wavelengths', { size: 15, c: RED, bold: 1 }) + t(142, 350, 'cooler', { size: 15, c: BLUE, bold: 1 });
  return s + t(20, 446, 'Even ice emits infrared. Hotter things emit more.');
}];

// MUST SHOW: absorbs all, reflects none, transmits none; the best emitter.
D['p6-perfect-black-body'] = [360, () => {
  let s = title('A perfect black body'); const ball = (x, y) => fill(circ(x, y, 44), BLACK) + pth(circ(x, y, 44), INK, 2.6), A = [150, 180, 210];
  s += t(20, 70, 'It absorbs all of it', { bold: 1, c: BLUE }) + ball(150, 170) + [-30, 0, 30].map(d => { const e = 150 - Math.sqrt(44 * 44 - d * d); return wavy(24, 170 + d, e, 170 + d, 3, 5, BLUE, 2.6); }).join('');
  s += dash(244, 56, 244, 268, FNT, 1.4) + t(262, 70, 'It is the best emitter', { bold: 1, c: RED }) + ball(358, 170) + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 + 0.314; return wavy(358 + 49 * Math.cos(a), 170 + 49 * Math.sin(a), 358 + 92 * Math.cos(a), 170 + 92 * Math.sin(a), 2, 4, RED, 2.4, 7); }).join('');
  s += t(20, 252, 'None bounces off.', { size: 15 }) + t(20, 272, 'None passes through.', { size: 15 });
  return s + t(20, 316, 'A good absorber is also a good emitter.', { bold: 1 }) + t(20, 340, 'So the best absorber is the best emitter.');
}];

// MUST SHOW: one cube of hot water, equal distances; matt black reads highest, shiny silver lowest.
D['p6-infrared-cube'] = [436, () => {
  let s = title('Which surface emits the most infrared?') + t(20, 58, 'The cube, seen from above', { bold: 1, size: 15 });
  s += box(190, 88, 100, 100, BT, { a: 0, gap: 9 }) + fill(rect(182, 84, 10, 108), BLACK) + pth(rect(182, 84, 10, 108), INK, 1.4) + box(288, 84, 10, 108, null, { w: 1.4 }) + line(293, 86, 293, 190, GREY, 3) + t(240, 134, 'hot', { mid: 1, bold: 1, halo: 1 }) + t(240, 153, 'water', { mid: 1, bold: 1, halo: 1 });
  s += [104, 124, 152, 172].map(y => wavy(178, y, 94, y, 3, 4.5, RED, 2.4)).join('') + wavy(302, 138, 386, 138, 3, 4.5, RED, 2.4);
  s += box(56, 116, 34, 44, BRH) + box(390, 116, 34, 44, BRH) + t(20, 184, 'detector', { size: 15 }) + t(460, 184, 'detector', { size: 15, end: 1 }) + both(92, 210, 180, 210, MUTED, 2) + both(300, 210, 388, 210, MUTED, 2) + t(240, 215, 'same distance', { mid: 1, size: 14 });
  s += t(172, 80, 'matt black', { size: 15, end: 1, bold: 1 }) + t(308, 80, 'shiny silver', { size: 15, bold: 1 }) + dash(20, 234, 460, 234, FNT, 1.4) + t(20, 260, 'The detector reading for each face', { bold: 1, size: 15 });
  const row = (y, a, w, k) => t(20, y + 17, a, { size: 15 }) + (k ? fill(rect(126, y, w, 24), BLACK) + pth(rect(126, y, w, 24), INK, 2) : box(126, y, w, 24, k === 0 ? INKH : null, { w: 2, a: 0, gap: 4 }));
  s += row(274, 'matt black', 230, 1) + t(366, 292, 'the most', { c: RED, bold: 1, size: 15 }) + row(308, 'white', 160) + row(342, 'shiny silver', 24, 0) + t(160, 360, 'the least', { c: BLUE, bold: 1, size: 15 });
  return s + t(20, 402, 'Same water, same distance, same detector:') + t(20, 424, 'only the surface changes. Bars not to scale.');
}];

// MUST SHOW: source to absorber through empty space; same speed, higher frequency = shorter wavelength.
D['p6-em-waves'] = [440, () => {
  let s = title('Energy carried by waves') + sun(72, 128, 24) + wavy(118, 128, 368, 128, 7, 11, BRASS, 2.8, 11) + ground(376, 460, 178) + man(414, 178, 96, [[-22, 58], [20, 48]]);
  s += cap(72, 196, 'source') + cap(414, 210, 'absorber') + cap(243, 98, 'empty space: no medium needed') + cap(243, 172, 'They carry energy.', 0, { c: BRASS, bold: 1 });
  s += dash(20, 228, 460, 228, FNT, 1.4) + t(20, 254, 'All of them travel at the same speed', { bold: 1 });
  s += t(20, 284, 'lower frequency, longer wavelength', { size: 15, c: RED }) + wavy(20, 308, 440, 308, 4, 13, RED, 2.6, 10) + t(20, 346, 'higher frequency, shorter wavelength', { size: 15, c: BLUE }) + wavy(20, 370, 440, 370, 16, 13, BLUE, 2.6, 10);
  return s + t(20, 408, 'About 300,000,000 m/s in empty space or air.') + t(20, 430, 'They are all transverse waves.');
}];

// MUST SHOW: one or two of the lesson's uses for each of the seven groups.
D['p6-em-uses'] = [478, () => {
  let s = title('What each wave is used for'); const R = [['Radio waves', 'television and radio'], ['Microwaves', 'satellites, cooking food'], ['Infrared', 'heaters, infrared cameras'], ['Visible light', 'sight, photos, optical fibres'], ['Ultraviolet', 'lamps, sun tanning'], ['X-rays', 'pictures of bones'], ['Gamma rays', 'killing cancer cells']];
  const I = [
    y => pth(`M36 ${y + 20} L48 ${y - 12} L60 ${y + 20} M41 ${y + 8} H55 M44.500 ${y - 2} H51.500`, INK, 2) + dot(48, y - 14, 3, INK) + pth(`M39 ${y - 20} q-6 7 0 13 M57 ${y - 20} q6 7 0 13 M33 ${y - 24} q-10 11 0 21 M63 ${y - 24} q10 11 0 21`, RED, 1.8),
    y => box(41, y - 8, 14, 16, BRH) + [[22, 41], [55, 74]].map(([a, b]) => box(a, y - 6, b - a - (a < 40 ? 2 : 0), 12, BT, { a: 90, gap: 5, w: 1.6 })).join('') + pth(`M42 ${y + 8} Q48 ${y + 16} 54 ${y + 8} M48 ${y + 12} V${y + 19}`, INK, 1.8),
    y => box(26, y - 14, 44, 28, null) + [-7, 0, 7].map(d => line(31, y + d, 65, y + d, RED, 3)).join('') + line(32, y + 14, 32, y + 20, INK, 2.4) + line(64, y + 14, 64, y + 20, INK, 2.4),
    y => pth(`M24 ${y} Q48 ${y - 26} 72 ${y} Q48 ${y + 26} 24 ${y} Z`, INK, 2.2) + pth(circ(48, y, 10), BLUE, 2.6) + dot(48, y, 5, INK),
    y => pth(`M37 ${y + 6} C24 ${y - 24} 72 ${y - 24} 59 ${y + 6} Z`, INK, 2.2) + box(41, y + 6, 14, 12, BRH, { a: 0, gap: 4, w: 1.8 }) + [[-26, -8], [26, -8], [-22, -20], [22, -20]].map(([a, b]) => line(48 + a * 0.85, y + b * 0.95, 48 + a * 1.1, y + b * 1.15, BRASS, 2)).join(''),
    y => face(`M36 ${y - 8} C26 ${y - 20} 16 ${y - 2} 30 ${y + 1} C18 ${y + 8} 30 ${y + 20} 37 ${y + 8} L59 ${y + 8} C66 ${y + 20} 78 ${y + 8} 66 ${y + 1} C80 ${y - 2} 70 ${y - 20} 60 ${y - 8} Z`, [{ a: 45, gap: 5, c: INKH, box: [20, y - 18, 76, y + 18] }], 2.2),
    y => dot(62, y, 8, RED) + [0, 1, 2].map(i => wavy(20, y - 14 + i * 14, 52, y - 4 + i * 4, 3, 3, BRASS, 1.8, 6)).join('')];
  s += arrow(462, 62, 462, 432, BRASS, 3, 10);
  R.forEach(([a, b], i) => { const y = 78 + i * 54; if (i) s += line(20, y - 27, 446, y - 27, 'rgba(245,240,232,0.12)', 1); s += I[i](y) + t(92, y - 3, a, { bold: 1 }) + t(92, y + 17, b, { size: 15 }); });
  return s + t(460, 456, 'higher frequency', { end: 1, size: 15, c: BRASS });
}];

// MUST SHOW: burns; ageing and skin cancer; ionising = electrons knocked out, mutation, cancer; 0.1 and 5.0 mSv to scale.
D['p6-em-hazards'] = [470, () => {
  let s = title('Which waves can harm you?');
  s += box(20, 50, 210, 126, null, { w: 1.6 }) + t(32, 74, 'Infrared', { bold: 1, c: RED }) + t(32, 95, 'too much burns skin', { size: 15 }) + t(32, 126, 'Ultraviolet', { bold: 1, c: BLUE }) + t(32, 147, 'ages skin, harms eyes,', { size: 15 }) + t(32, 166, 'risk of skin cancer', { size: 15 });
  s += box(244, 50, 216, 226, null, { w: 2.6 }) + t(256, 74, 'X-rays and gamma rays', { bold: 1, c: BRASS }) + t(256, 95, 'These are ionising:', { size: 15 }) + t(256, 114, 'they knock electrons', { size: 15 }) + t(256, 133, 'out of atoms.', { size: 15 });
  const x = 342, y = 194; s += pth(circ(x, y, 34), MUTED, 1.6, 'none', 'stroke-dasharray="4 4"') + dot(x, y, 9, RED) + [1.5, 2.9].map(a => dot(x + 34 * Math.cos(a), y + 34 * Math.sin(a), 5, BLUE)).join('') + pth(circ(x + 25, y - 23, 5), MUTED, 1.6) + wavy(258, 162, x + 17, y - 24, 6, 5, BRASS, 2.4) + arrow(x + 33, y - 27, 412, 151, BLUE, 2.4, 8) + dot(419, 148, 5, BLUE) + t(454, 176, 'electron', { end: 1, size: 14, c: BLUE });
  s += t(256, 248, 'They can change genes', { size: 15 }) + t(256, 267, 'and cause cancer.', { size: 15 }) + t(20, 204, 'Radio, microwaves and', { size: 15 }) + t(20, 223, 'visible light: safe at', { size: 15 }) + t(20, 242, 'normal levels.', { size: 15 });
  s += dash(20, 294, 460, 294, FNT, 1.4) + t(20, 320, 'Radiation dose: the risk of harm', { bold: 1 }) + t(20, 348, 'chest X-ray', { size: 15 }) + box(20, 356, 7.6, 20, null, { w: 1.6 }) + t(38, 371, '0.1 mSv', { size: 15, bold: 1, c: BLUE }) + t(20, 398, 'X-ray of the digestive system', { size: 15 }) + box(20, 406, 380, 20, RT) + t(408, 421, '5.0 mSv', { size: 14, bold: 1, c: RED });
  return s + t(20, 456, '50 times the dose: about 50 times the risk.');
}];

// MUST SHOW: a red object reflects red and absorbs the rest; a red filter transmits red; blue through a red filter = black.
D['p6-colour'] = [474, () => {
  let s = title('Why things look coloured'); const Y0 = y => VIS.map((_, i) => y + i * 8);
  // red object
  s += t(20, 64, 'A red object', { bold: 1 }) + fill(rect(236, 78, 24, 76), VIS[0]) + pth(rect(236, 78, 24, 76), INK, 2.2);
  s += Y0(98).map((y, i) => line(20, y, i ? 230 : 234, y, VIS[i], 3.4)).join('') + arrow(234, 98, 120, 80, VIS[0], 3.4, 11);
  s += t(276, 96, 'reflects red,', { size: 15 }) + t(276, 115, 'absorbs the rest.', { size: 15 }) + t(276, 141, 'It looks red.', { size: 15, bold: 1 }) + t(20, 170, 'white light: all the colours', { size: 14, c: MUTED });
  // filter
  s += dash(20, 184, 460, 184, FNT, 1.4) + t(20, 210, 'A red filter', { bold: 1 }) + `<path d="${rect(146, 220, 14, 72)}" fill="${VIS[0]}" opacity="0.5"/>` + pth(rect(146, 220, 14, 72), INK, 2);
  s += Y0(232).map((y, i) => line(20, y, i ? 142 : 144, y, VIS[i], 3.4)).join('') + arrow(162, 232, 256, 232, VIS[0], 3.4, 11);
  s += t(276, 236, 'lets red through,', { size: 15 }) + t(276, 255, 'absorbs the rest.', { size: 15 }) + t(276, 281, 'It adds no colour.', { size: 15, bold: 1 });
  // white and black objects (the blue object through the filter is a question in the lesson, so it is not drawn here)
  s += dash(20, 308, 460, 308, FNT, 1.4) + t(20, 334, 'A white object and a black object', { bold: 1 });
  [[96, '#fdfdf8'], [330, '#0a0a12']].forEach(([x, f]) => { s += VIS.map((c, i) => line(x - 76, 352 + i * 7, x - 2, 352 + i * 7, c, 3)).join('') + fill(rect(x, 346, 22, 56), f) + pth(rect(x, 346, 22, 56), INK, 2.2); if (x === 96) s += [0, 3, 6].map((n, k) => arrow(x - 2, 352 + n * 7, x - 62, 340 + n * 11, VIS[n], 2.4, 8)).join(''); });
  s += t(130, 372, 'reflects', { size: 15 }) + t(130, 391, 'them all', { size: 15 }) + t(364, 372, 'absorbs', { size: 15 }) + t(364, 391, 'them all', { size: 15 });
  return s + t(20, 440, 'Reflects them all: it looks white. Absorbs them') + t(20, 462, 'all: it looks black. Filters take colours away.');
}];

// MUST SHOW: ray box, normal, crosses, both angles from the normal; refraction worked out for glass (n = 1.5), 50° in.
D['p6-ray-box-practical'] = [452, () => {
  let s = title('Marking the rays'); const raybox = (x, y, a) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a * 180 / Math.PI)})">${box(-40, -13, 40, 26, BRH)}</g>`;
  // mirror
  const mx = 126, my = 238, th = 42 * Math.PI / 180, L = 106, sx = Math.sin(th), cy = Math.cos(th);
  s += t(20, 66, 'Reflection', { bold: 1 }) + ground(24, 212, my) + dash(mx, my, mx, 88) + t(mx, 82, 'normal', { mid: 1, size: 14 }) + ray(mx - L * sx, my - L * cy, mx, my, BLUE, 0.62) + ray(mx, my, mx + (L + 22) * sx, my - (L + 22) * cy, RED, 0.45) + raybox(mx - L * sx, my - L * cy, Math.PI / 2 - th);
  s += [36, 90].map(q => cross(mx - q * sx, my - q * cy)).join('') + [36, 112].map(q => cross(mx + q * sx, my - q * cy)).join('') + pth(`M${r1(mx - 58 * sx)} ${r1(my - 58 * cy)} A58 58 0 0 1 ${mx} ${my - 58}`, BLUE, 1.8) + pth(`M${mx} ${my - 58} A58 58 0 0 1 ${r1(mx + 58 * sx)} ${r1(my - 58 * cy)}`, RED, 1.8);
  s += t(20, 268, 'mirror', { size: 14, c: MUTED }) + t(20, 292, 'The angles are equal.', { size: 15, bold: 1 }) + dash(238, 54, 238, 302, FNT, 1.4);
  // block: 50 degrees in, sin r = sin 50 / 1.5
  const i = 50 * Math.PI / 180, r = Math.asin(Math.sin(i) / 1.5), bx = 336, by = 164, H = 80, ex = bx + H * Math.tan(r), ey = by + H;
  s += t(254, 66, 'Refraction', { bold: 1 }) + box(272, by, 182, H, FNT, { gap: 9 }) + dash(bx, 88, bx, by + 66) + t(bx + 4, 82, 'normal', { mid: 1, size: 14 }) + ray(bx - 60 * Math.sin(i), by - 60 * Math.cos(i), bx, by, BLUE, 0.6) + ray(bx, by, ex, ey, RED, 0.6) + ray(ex, ey, ex + 60 * Math.sin(i), ey + 60 * Math.cos(i), BLUE, 0.62) + raybox(bx - 60 * Math.sin(i), by - 60 * Math.cos(i), Math.PI / 2 - i);
  s += [[bx, by], [ex, ey], [bx - 46 * Math.sin(i), by - 46 * Math.cos(i)], [ex + 46 * Math.sin(i), ey + 46 * Math.cos(i)]].map(q => cross(...q)).join('') + pth(`M${bx} ${by + 40} A40 40 0 0 0 ${r1(bx + 40 * Math.sin(r))} ${r1(by + 40 * Math.cos(r))}`, RED, 1.8) + pth(`M${r1(bx - 32 * Math.sin(i))} ${r1(by - 32 * Math.cos(i))} A32 32 0 0 1 ${bx} ${by - 32}`, BLUE, 1.8) + t(446, by + 20, 'glass', { end: 1, size: 14, halo: 1 });
  s += t(254, 292, 'It bends toward', { size: 15, bold: 1 }) + t(254, 311, 'the normal.', { size: 15, bold: 1 });
  s += dash(20, 326, 460, 326, FNT, 1.4) + [['Shine a thin ray from the ray box.'], ['Mark it with small crosses, and join them.'], ['Measure each angle from the normal.'], ['Repeat for a range of angles.']].map(([a], n) => dot(27, 347 + n * 26, 4, BRASS) + t(40, 352 + n * 26, a)).join('');
  return s;
}];

// MUST SHOW: cone, compressions and rarefactions, particles moving parallel; none in a vacuum.
D['p6-sound-wave'] = [420, () => {
  let s = title('Sound is made of pushes'); const cone = y => face(`M30 ${y - 14} H46 L66 ${y - 38} V${y + 38} L46 ${y + 14} H30 Z`, [{ a: 45, gap: 5, c: BRH }], 2.4), ear = (x, y) => pth(`M${x} ${y + 26} C${x - 12} ${y + 14} ${x - 18} ${y - 4} ${x - 14} ${y - 16} C${x - 8} ${y - 34} ${x + 18} ${y - 32} ${x + 18} ${y - 10} C${x + 18} ${y + 4} ${x + 6} ${y + 8} ${x + 8} ${y + 20} C${x + 9} ${y + 28} ${x + 2} ${y + 32} ${x} ${y + 26} M${x - 5} ${y - 8} C${x - 4} ${y - 22} ${x + 10} ${y - 20} ${x + 8} ${y - 8} C${x + 7} ${y} ${x - 2} ${y} ${x + 1} ${y + 8}`, INK, 2.4);
  const X0 = 78, W = 324, lam = 108; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  s += cone(134) + both(36, 184, 66, 184, RED, 2.4, 7) + t(20, 206, 'vibrates', { size: 14, c: RED });
  for (let r = 0; r < 8; r++) for (let i = 0; i < 36; i++) { const x = X0 + (i + 0.2 + 0.6 * rnd()) * W / 36, u = x + 14 * Math.sin(2 * Math.PI * (x - X0) / lam); s += dot(Math.min(404, Math.max(74, u)), 99 + r * 10 + 4 * rnd(), 2.3, BLUE); }
  // bunched where the shift falls fastest: half a wavelength along
  [0.5, 1.5, 2.5].forEach(n => { s += line(X0 + n * lam, 80, X0 + n * lam, 90, INK, 1.6); }); s += cap(X0 + 1.5 * lam, 74, 'compressions: pushed together', 0, { bold: 1 });
  [1, 2].forEach(n => { s += line(X0 + n * lam, 184, X0 + n * lam, 194, INK, 1.6); }); s += cap(X0 + 1.5 * lam, 212, 'rarefactions: spread apart', 0, { bold: 1 }) + ear(432, 134);
  s += arrow(160, 238, 320, 238, BRASS, 3.4, 11) + t(332, 243, 'the wave travels', { size: 15, c: BRASS }) + both(60, 238, 104, 238, BLUE, 3, 9) + t(20, 264, 'each particle goes to and fro', { size: 15, c: BLUE });
  s += dash(20, 282, 460, 282, FNT, 1.4) + cone(334) + pth(rect(78, 300, 324, 68), INK, 2, 'none', 'stroke-dasharray="6 5"') + cap(240, 340, 'a vacuum: no particles, so no sound', 0) + ear(432, 334);
  return s + t(20, 402, 'To and fro along the travel: a longitudinal wave.');
}];

// MUST SHOW: solid fastest, liquid slower, gas slowest, with how close the particles are; 330 m/s in air. No other figures (none in the lesson).
D['p6-speed-of-sound'] = [452, () => {
  let s = title('Closer together, faster sound'); let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pack = (n, min, y) => { const P = []; let g = 0; while (P.length < n && g++ < 60000) { const p = [34 + rnd() * 132, y + 14 + rnd() * 54]; if (P.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > min)) P.push(p); } return P; };
  const rows = [['Solid', 'fastest', 220, y => { const P = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) P.push([33 + c * 16.7, y + 15 + r * 17]); return P; }], ['Liquid', 'slower', 120, y => pack(26, 15.4, y)], ['Gas', 'slowest', 46, y => pack(6, 40, y)]];
  rows.forEach(([a, b, w, f], i) => { const y = 54 + i * 98; s += box(20, y, 160, 82, null) + f(y).map(p => dot(...p, 7, BRASS)).join('') + t(200, y + 24, a, { bold: 1 }) + t(200, y + 44, b, { size: 15 }) + arrow(200, y + 64, 200 + w, y + 64, BLUE, 4.4, 13); });
  s += t(262, 332 - 8, 'about 330 m/s in air', { size: 15, bold: 1, c: BLUE });
  return s + t(20, 368, 'Particles pass the vibration on to the next ones.') + t(20, 390, 'Light is far faster than sound, so you see') + t(20, 412, 'lightning before you hear the thunder.') + t(20, 436, 'Arrows not to scale.', { size: 14, c: MUTED });
}];

// MUST SHOW: pitch changes only the frequency; loudness changes only the amplitude; hearing 20 Hz to 20 kHz.
D['p6-pitch-loudness'] = [430, () => {
  let s = title('Pitch and loudness'); const pan = (x, y, a, b, n, h, c) => box(x, y, 212, 84, null, { w: 1.6 }) + dash(x + 8, y + 42, x + 204, y + 42, FNT, 1.2) + sine(x + 8, x + 204, y + 42, n, h, c, 2.6) + t(x, y + 104, a, { bold: 1, size: 15 }) + t(x, y + 123, b, { size: 15 });
  s += pan(20, 50, 'Low pitch', 'lower frequency', 2, 22, BLUE) + pan(248, 50, 'High pitch', 'higher frequency', 7, 22, BLUE) + pan(20, 192, 'Quiet', 'smaller amplitude', 3, 9, RED) + pan(248, 192, 'Loud', 'larger amplitude', 3, 34, RED);
  const y = 366; s += box(70, y, 270, 22, BT) + box(340, y, 120, 22, BRH, { a: -45 }) + line(20, y + 22, 70, y + 22, INK, 2.2) + t(205, y - 9, 'what humans can hear', { mid: 1, size: 15, c: BLUE, bold: 1 }) + t(400, y - 9, 'ultrasound', { mid: 1, size: 15, c: BRASS, bold: 1 }) + t(70, y + 42, '20 Hz', { mid: 1, size: 15 }) + t(340, y + 42, '20 kHz', { mid: 1, size: 15 });
  return s;
}];

// MUST SHOW: 4 waves a second, each 2 m = 8 m every second (to scale); the two-person method.
D['p6-wave-equation'] = [462, () => {
  let s = title('Speed = frequency × wavelength'); const x0 = 24, w = 104;
  s += t(20, 66, 'What passes in one second', { bold: 1 }) + sine(x0, x0 + 4 * w, 118, 4, 24, BLUE, 3) + [0, 1, 2, 3, 4].map(i => line(x0 + i * w, 150, x0 + i * w, 162, MUTED, 1.6)).join('') + [0, 1, 2, 3].map(i => both(x0 + i * w + 2, 156, x0 + (i + 1) * w - 2, 156, INK, 1.8, 6) + t(x0 + (i + 0.5) * w, 178, '2 m', { mid: 1, size: 15 })).join('');
  s += both(x0, 192, x0 + 4 * w, 192, RED, 2.4, 9) + t(x0 + 2 * w, 213, '8 m in one second', { mid: 1, c: RED, bold: 1 }) + t(20, 240, '4 waves a second × 2 m each = 8 m/s', { bold: 1 });
  s += dash(20, 258, 460, 258, FNT, 1.4) + t(20, 284, 'Measuring the speed of sound', { bold: 1 }) + ground(20, 460, 382) + man(62, 382, 78, [[14, 60], [24, 74]]) + box(76, 316, 7, 18, BRH, { gap: 4, w: 1.6 }) + box(87, 316, 7, 18, BRH, { gap: 4, w: 1.6 });
  s += [14, 24, 34].map(r => pth(`M${r1(98 + r * 0.7)} ${r1(325 - r * 0.8)} Q${r1(98 + r * 1.35)} 325 ${r1(98 + r * 0.7)} ${r1(325 + r * 0.8)}`, BLUE, 2.4)).join('') + man(416, 382, 78, [[-14, 62], [18, 48]]) + pth(circ(400, 330, 8), INK, 2.2) + line(400, 330, 400, 325, INK, 1.8) + line(400, 322, 400, 318, INK, 2.4);
  s += t(242, 316, 'See the bang: start.', { mid: 1, size: 15 }) + t(242, 336, 'Hear the bang: stop.', { mid: 1, size: 15 }) + both(70, 404, 408, 404, MUTED, 2) + t(240, 422, 'a long, measured distance', { mid: 1, size: 15 });
  return s + t(20, 450, 'speed = distance ÷ time', { bold: 1 });
}];

// MUST SHOW: the same wave, three things; widths show how much goes each way.
D['p6-boundary'] = [420, () => {
  let s = title('Three things a wave can do'); const mid = 270;
  const row = (y, name, body, out, words) => { s += body + arrow(150, y - 34, mid, y, BLUE, 6, 15); out.forEach(o => { s += o; }); s += words; };
  [0, 1, 2].forEach(i => { const y = 104 + i * 112; if (i) s += dash(20, y - 58, 460, y - 58, FNT, 1.4);
    if (i === 0) s += face(rect(mid, y - 44, 26, 88), [{ a: 0, gap: 6, c: BRH }], 2.4) + arrow(150, y - 34, mid - 2, y, BLUE, 6, 15) + arrow(mid - 2, y + 2, 156, y + 35, RED, 5, 14) + t(20, y - 10, 'Reflection', { bold: 1 }) + t(20, y + 9, 'it bounces back', { size: 14 }) + t(312, y - 8, 'a hard, smooth wall', { size: 15 }) + t(312, y + 11, 'and sound: an echo', { size: 15 });
    if (i === 1) s += arrow(150, y, mid - 2, y, BLUE, 6, 15) + face(`M${mid} ${y - 44} q10 11 0 22 q-10 11 0 22 q10 11 0 22 q-10 11 0 22 H${mid + 26} q-10 -11 0 -22 q10 -11 0 -22 q-10 -11 0 -22 q10 -11 0 -22 Z`, [{ a: 45, gap: 4, c: INKH, box: [mid - 10, y - 44, mid + 36, y + 44] }, { a: -45, gap: 4, c: INKH, box: [mid - 10, y - 44, mid + 36, y + 44] }], 2.4) + t(20, y - 10, 'Absorption', { bold: 1 }) + t(20, y + 9, 'its energy stays', { size: 14 }) + t(312, y - 8, 'a dark cloth takes in', { size: 15 }) + t(312, y + 11, 'most of the light', { size: 15 });
    if (i === 2) s += box(mid, y - 44, 14, 88, FNT, { gap: 7 }) + line(150, y, mid - 2, y, BLUE, 6) + arrow(mid + 16, y, mid + 178, y, BLUE, 5, 14) + line(mid + 2, y, mid + 12, y, BLUE, 5) + arrow(mid - 4, y + 12, 206, y + 12, RED, 2, 8) + t(20, y - 10, 'Transmission', { bold: 1 }) + t(20, y + 9, 'it passes through', { size: 14 }) + t(302, y - 28, 'a window lets most', { size: 15 }) + t(302, y - 11, 'light through', { size: 15 }) + t(302, y + 30, 'and reflects a little', { size: 15, c: RED }); });
  return s + t(20, 408, 'Often more than one happens at once.', { bold: 1 });
}];

// MUST SHOW: measure across several waves, then divide; one wavelength = two loops.
D['p6-measuring-waves'] = [496, () => {
  let s = title('Measure many waves, then divide') + t(20, 66, 'Ripple tank', { bold: 1 });
  s += pth('M196 66 a13 13 0 1 1 20 0 v7 h-20 Z', INK, 2.2) + [[-36, 104], [0, 110], [36, 104]].map(([a, y]) => dash(206 + a * 0.35, 82, 206 + a, y, BRASS, 1.8)).join('') + t(230, 66, 'lamp', { size: 14 });
  s += pth('M60 106 V136 H360 V106', INK, 2.6) + hatch('M60 122 H360 V136 H60 Z', [60, 122, 360, 136], { a: 0, gap: 4, c: BT }) + sine(92, 360, 119, 8, 4, BLUE, 2.4) + line(82, 96, 82, 128, INK, 4) + box(68, 80, 28, 17, BRH) + t(20, 156, 'paddle', { size: 14 }) + line(76, 131, 64, 145, INK, 1.2) + t(372, 126, 'water', { size: 14, c: BLUE });
  s += line(60, 194, 360, 194, INK, 2.2) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => line(100.4 + i * 33.5, 191, 111.4 + i * 33.5, 191, INK, 6)).join('') + t(372, 190, 'shadows', { size: 14 }) + t(372, 206, 'on paper', { size: 14 }) + both(105.9, 212, 105.9 + 5 * 33.5, 212, RED, 2.2, 8) + t(190, 231, '5 waves: divide by 5', { mid: 1, size: 15, c: RED, bold: 1 });
  s += dash(20, 246, 460, 246, FNT, 1.4) + t(20, 272, 'Stretched string', { bold: 1 }); const x0 = 82, x1 = 382, y = 322, n = 3, lp = sg => pth(poly(Array.from({ length: 181 }, (_, i) => [x0 + (x1 - x0) * i / 180, y - sg * 22 * Math.sin(Math.PI * n * i / 180)])), BLUE, sg > 0 ? 2.8 : 1.6, 'none', sg > 0 ? '' : 'stroke-dasharray="5 4"');
  s += lp(1) + lp(-1) + box(24, 308, 54, 32, BRH) + line(78, y, x0, y, INK, 3) + blank(circ(x1 + 2, y + 13, 13)) + pth(circ(x1 + 2, y + 13, 13), INK, 2.4) + dot(x1 + 2, y + 13, 3, INK) + line(x1 + 15, y + 13, x1 + 15, 362, INK, 2) + box(x1 + 2, 362, 26, 26, BRH) + t(x1 + 38, 380, 'mass', { size: 14 }) + t(20, 358, 'vibration', { size: 14 }) + t(20, 374, 'generator', { size: 14 }) + t(x1 + 24, 330, 'pulley', { size: 14 });
  s += both(x0, 390, x0 + 200, 390, RED, 2.2, 8) + dash(x0 + 200, 350, x0 + 200, 384, MUTED, 1.4) + t(x0 + 100, 409, 'one wavelength: two loops', { mid: 1, size: 15, c: RED, bold: 1 });
  return s + t(20, 440, 'Frequency: count the ripples in 10 seconds, or') + t(20, 460, 'read it from the signal generator.') + t(20, 484, 'speed = frequency × wavelength', { bold: 1 });
}];
write(fs, path, D, 'P6 diagrams written');
