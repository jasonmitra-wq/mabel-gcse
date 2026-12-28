#!/usr/bin/env node
// P3 Particle model diagrams (2026-12-28). node tools/draw-p3-diagrams.js writes diagrams/physics/p3-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. (p3-states-particles and p3-state-changes are older.)
// Blue = cold, or water. Red = hot, energy going in, or force. Brass = particles and objects.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, blank, face, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.45)', FNT = 'rgba(245,240,232,0.3)';
const D = {};
const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)} L${r1(x + w)} ${r1(y)} L${r1(x + w)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`;
const box = (x, y, w, h, c, o = {}) => face(rect(x, y, w, h), c ? [{ a: o.a ?? 45, gap: o.gap || 5, c, w: 1.5 }] : [], o.w ?? 2.2);
const fill = (x, y, w, h, c, a = 0, gap = 5) => hatch(rect(x, y, w, h), [x, y, x + w, y + h], { a, gap, c, w: 1.5 });
const dot = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const ball = (x, y, r, c = BRH) => blank(circ(x, y, r)) + hatch(circ(x, y, r), [x - r, y - r, x + r, y + r], { a: 45, gap: 3.2, c, w: 1.4 }) + pth(circ(x, y, r), INK, 1.9);
const ground = (x0, x1, y) => line(x0, y, x1, y, INK, 2.6) + hatch(rect(x0, y, x1 - x0, 8), [x0, y, x1, y + 8], { a: 45, gap: 7, c: INKH, w: 1.3 });
const rng = q => () => (q = q * 16807 % 2147483647) / 2147483647;
// n particles in a box, none touching, each with a speed arrow of about length L that hits nothing
function gas(x, y, w, h, n, r, L, seed, tone, ac) {
  const G = rng(seed), P = []; let tries = 0;
  const seg = p => Array.from({ length: 7 }, (_, i) => [p.x + Math.cos(p.a) * (p.l + r + 5) * i / 6, p.y + Math.sin(p.a) * (p.l + r + 5) * i / 6]);
  while (P.length < n && tries++ < 40000) {
    const p = { x: x + r + 4 + G() * (w - 2 * r - 8), y: y + r + 4 + G() * (h - 2 * r - 8), a: G() * 6.283, l: L ? L * (0.65 + 0.7 * G()) : 0 }; p.s = L ? seg(p) : [[p.x, p.y]];
    if (p.s.some(([a, b]) => a < x + 5 || a > x + w - 5 || b < y + 5 || b > y + h - 5)) continue;
    if (P.some(q => p.s.some(([a, b]) => Math.hypot(a - q.x, b - q.y) < r * 2 + 3 || q.s.some(([c, d]) => Math.hypot(a - c, b - d) < 7 || Math.hypot(p.x - c, p.y - d) < r + 5)))) continue;
    P.push(p);
  }
  if (P.length < n) console.log('only', P.length, 'of', n, 'fitted');
  return P.map(p => (L ? arrow(p.x + Math.cos(p.a) * r, p.y + Math.sin(p.a) * r, p.x + Math.cos(p.a) * (r + p.l), p.y + Math.sin(p.a) * (r + p.l), ac, 2.1, 6) : '') + ball(p.x, p.y, r, tone)).join('');
}
const grid = (x, y, nx, ny, r, d, tone, wob = 0, seed = 5) => { const G = rng(seed); let s = ''; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) s += ball(x + i * d + (G() - 0.5) * wob, y + j * d + (G() - 0.5) * wob, r, tone); return s; };
const flame = (x, y, k = 1) => pth(`M${x} ${y - 26 * k} C${x + 16 * k} ${y - 8 * k} ${x + 12 * k} ${y} ${x} ${y} C${x - 12 * k} ${y} ${x - 16 * k} ${y - 8 * k} ${x} ${y - 26 * k} Z`, RED, 2.4);

// MUST SHOW: (a) faster, kinetic energy up, temperature up; (b) pulled apart, potential energy up, temperature the same.
D['p3-internal-energy'] = [440, () => {
  let s = title('Two ways to raise internal energy');
  s += t(20, 68, '(a) The temperature rises', { bold: 1, c: RED }) + box(20, 82, 128, 106, null) + gas(20, 82, 128, 106, 5, 8, 9, 11, BT, BLUE) + arrow(158, 135, 190, 135, INK, 3) + box(200, 82, 128, 106, null) + gas(200, 82, 128, 106, 5, 8, 27, 23, RT, RED);
  s += t(342, 118, 'faster: more', { size: 15 }) + t(342, 139, 'kinetic', { size: 15, bold: 1 }) + t(342, 159, 'energy', { size: 15, bold: 1 });
  s += dash(20, 212, 460, 212, FNT, 1.4) + t(20, 242, '(b) The state changes', { bold: 1, c: BRASS }) + box(20, 256, 128, 106, null) + grid(54, 279, 4, 4, 9.5, 20, BRH) + arrow(158, 309, 190, 309, INK, 3) + box(200, 256, 128, 106, null) + [[217, 273], [246, 279], [279, 271], [311, 278], [225, 298], [257, 303], [287, 296], [314, 304], [215, 323], [243, 327], [272, 322], [302, 329], [228, 347], [258, 349], [286, 346], [313, 350]].map(([x, y]) => ball(x, y, 9.5, BRH)).join('');
  s += t(342, 284, 'further apart:', { size: 15 }) + t(342, 305, 'more potential', { size: 15, bold: 1 }) + t(342, 325, 'energy. Same', { size: 15 }) + t(342, 345, 'temperature.', { size: 15 });
  return s + t(20, 398, 'Internal energy is the kinetic and potential') + t(20, 421, 'energy of all the particles added together.');
}];

// MUST SHOW: the drawing's gaps are too small; a real gas is far emptier.
D['p3-model-limits'] = [346, () => {
  let s = title('A model, not a photograph');
  s += t(20, 68, 'How we draw a gas', { bold: 1 }) + box(20, 80, 200, 150, null, { w: 2.4 }) + gas(20, 80, 200, 150, 9, 10, 0, 31, BRH);
  s += t(256, 68, 'More like a real gas', { bold: 1 }) + box(256, 80, 200, 150, null, { w: 2.4 }) + [[296, 118], [402, 104], [340, 178], [428, 206]].map(([x, y]) => dot(x, y, 2.6, BRASS)).join('');
  s += t(20, 254, 'gaps far too small', { size: 15, c: RED }) + t(256, 254, 'nearly all empty space', { size: 15, c: BLUE });
  return s + t(20, 300, 'The model also draws every particle as the same') + t(20, 323, 'solid ball. Real particles are not like that.');
}];

// MUST SHOW: the lesson's values to one scale; air too small to see.
D['p3-density-scale'] = [396, () => {
  let s = title('Mass of one cubic metre'); const x = 118, k = 338 / 19300;
  [['Air', 1.2, 'about 1.2 kg', null], ['Water', 1000, '1000 kg', BT], ['Aluminium', 2700, '2700 kg', INKH], ['Iron', 7900, '7900 kg', INKH], ['Gold', 19300, '19,300 kg', BRH]].forEach(([n, d, v, c], i) => { const y = 62 + i * 56, w = Math.max(1.6, d * k); s += t(20, y + 22, n, { bold: 1 }) + (c ? box(x, y, w, 32, c, { a: [0, 0, 45, 45, 90][i] }) : line(x, y, x, y + 32, INK, 2)) + (i < 4 ? t(x + w + 10, y + 22, v, { size: 15 }) : t(x + w - 10, y + 22, v, { size: 15, end: 1, bold: 1, halo: 1 })); });
  s += dash(x + 1000 * k, 100, x + 1000 * k, 344, BLUE, 1.6);
  return s + t(20, 366, 'Bar longer than the water line: it sinks in water.') + t(20, 387, 'Shorter: it floats.');
}];

// MUST SHOW: pine 600 floats, aluminium 2700 sinks, water 1000. The pine sits 0.6 under the surface.
D['p3-density-float'] = [354, () => {
  let s = title('Will it float? Compare with water'); const T = 142, B = 262;
  s += fill(40, T, 400, B - T, BT, 0, 9) + pth(`M40 84 V${B} H440 V84`, INK, 3) + line(40, T, 440, T, BLUE, 2.4);
  s += box(84, T - 32, 80, 80, BRH, { a: 0, gap: 6 }) + box(320, B - 62, 60, 60, INKH, { a: 45, gap: 5 });
  s += t(174, T - 26, 'pine wood', { bold: 1, size: 15 }) + t(174, T - 7, '600 kg/m³', { size: 15 }) + `<rect x="192" y="198" width="127" height="46" fill="${PAPER}"/>` + t(312, B - 40, 'aluminium', { bold: 1, size: 15, end: 1, halo: 1 }) + t(312, B - 20, '2700 kg/m³', { size: 15, end: 1, halo: 1 }) + t(434, T - 10, 'water: 1000 kg/m³', { size: 15, end: 1, c: BLUE, bold: 1 });
  return s + t(20, 306, '600 is less than 1000, so the wood floats.') + t(20, 329, '2700 is more than 1000, so the aluminium sinks.');
}];

// MUST SHOW: the three set-ups: measure and calculate; displaced water; mass of the liquid alone.
D['p3-density-practical'] = [560, () => {
  let s = title('Three ways to find density');
  const bal = (x, y, w, txt) => box(x, y, w, 22, INKH, { a: 0, gap: 6 }) + `<rect x="${x + w / 2 - 28}" y="${y + 4}" width="56" height="14" fill="${PAPER}" stroke="${INK}" stroke-width="1.4"/>` + t(x + w / 2, y + 15.5, txt, { mid: 1, size: 12 }) + line(x + 6, y - 4, x + w - 6, y - 4, INK, 3);
  const cyl = (x, y, w, h, l) => fill(x, y + h - l, w, l, BT, 0, 5) + pth(`M${x} ${y} V${y + h} H${x + w} V${y}`, INK, 2.4) + line(x, y + h - l, x + w, y + h - l, BLUE, 2) + Array.from({ length: Math.floor(h / 12) - 1 }, (_, i) => line(x, y + h - 12 * (i + 1), x + (i % 2 ? 9 : 6), y + h - 12 * (i + 1), INK, 1.4)).join('');
  // 1
  s += t(20, 66, '1. A regular solid', { bold: 1 }) + face('M40 96 L64 80 L148 80 L124 96 Z', [], 2.2) + face('M124 96 L148 80 L148 128 L124 144 Z', [{ a: 90, gap: 5, c: BRH }], 2.2) + box(40, 96, 84, 48, BRH) + box(30, 152, 128, 14, null, { w: 1.8 }) + Array.from({ length: 12 }, (_, i) => line(40 + i * 9.6, 152, 40 + i * 9.6, i % 5 ? 157 : 161, INK, 1.4)).join('');
  s += t(214, 100, 'Measure the sides with a ruler.', { size: 15 }) + t(214, 122, 'V = length × width × height', { size: 15, bold: 1 }) + t(214, 144, 'Find the mass on a balance.', { size: 15 }) + dash(20, 188, 460, 188, FNT, 1.4);
  // 2
  s += t(20, 216, '2. An irregular solid', { bold: 1 }) + fill(34, 264, 80, 84, BT, 0, 6) + pth('M34 236 V348 H114 V270 L146 284 M114 236 V258 L150 274', INK, 2.4) + line(34, 264, 114, 264, BLUE, 2) + face('M58 338 L52 318 L66 302 L88 304 L96 322 L88 340 Z', [{ a: 45, gap: 4, c: INKH, w: 1.6 }], 2.2) + line(74, 232, 74, 303, INK, 1.6) + pth('M148 280 Q158 286 158 306', BLUE, 3) + cyl(146, 296, 28, 60, 24);
  s += t(34, 372, 'eureka can', { size: 14, c: MUTED }) + t(214, 254, 'Fill the can up to the spout.', { size: 15 }) + t(214, 276, 'Lower the object in gently.', { size: 15 }) + t(214, 298, 'Water pushed out', { size: 15, bold: 1 }) + t(214, 319, '= volume of the object', { size: 15, bold: 1 }) + t(214, 341, 'Find its mass on a balance.', { size: 15 }) + dash(20, 390, 460, 390, FNT, 1.4);
  // 3
  s += t(20, 418, '3. A liquid', { bold: 1 }) + cyl(46, 440, 30, 64, 0) + bal(28, 512, 66, 'empty') + cyl(136, 440, 30, 64, 42) + bal(118, 512, 66, 'full');
  s += t(214, 456, 'Read the volume on the cylinder.', { size: 15 }) + t(214, 478, 'Full mass − empty mass', { size: 15, bold: 1 }) + t(214, 499, '= mass of the liquid', { size: 15, bold: 1 });
  return s + t(214, 534, 'Every time: density = mass ÷ volume', { size: 14, c: RED, bold: 1 });
}];

// MUST SHOW: the same volume holds many particles as a solid or liquid, very few as a gas.
D['p3-density-states'] = [318, () => {
  let s = title('Same space, different mass'); const X = [20, 174, 328], w = 132;
  X.forEach(x => { s += box(x, 60, w, 132, null, { w: 2.4 }); });
  s += grid(32.5, 72.5, 6, 6, 10, 21.4, BRH);
  { const G = rng(8), P = []; let k = 0; while (P.length < 31 && k++ < 200000) { const p = [186 + G() * 108, 72 + G() * 108]; if (P.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > 17.2)) P.push(p); } s += P.map(p => ball(p[0], p[1], 8.6, BRH)).join(''); }
  s += [[356, 96], [430, 128], [372, 166]].map(([x, y]) => ball(x, y, 9.5, BRH)).join('');
  s += [['solid', 'tightly packed'], ['liquid', 'still close'], ['gas', 'far apart']].map(([a, b], i) => t(X[i] + w / 2, 216, a, { mid: 1, bold: 1 }) + t(X[i] + w / 2, 236, b, { mid: 1, size: 14, c: MUTED })).join('');
  return s + t(20, 274, 'Fewer particles in the same volume means less mass,') + t(20, 297, 'so a lower density.');
}];

// MUST SHOW: two flat sections, at the melting and boiling points; what changes on each kind of section.
D['p3-heating-curve'] = [430, () => {
  let s = title('Heating curve for water'); const ox = 76, oy = 310, y0 = 236, y100 = 118;
  s += arrow(ox, oy, ox, 52, INK, 2.4, 9) + arrow(ox, oy, 462, oy, INK, 2.4, 9) + t(20, 54, 'temp.', { size: 15 }) + t(458, oy + 22, 'energy added', { end: 1, size: 15 });
  s += dash(ox, y0, 158, y0) + dash(ox, y100, 284, y100) + t(ox - 8, y0 + 5, '0 °C', { end: 1, size: 15 }) + t(ox - 8, y100 + 5, '100 °C', { end: 1, size: 14 });
  s += pth(`M${ox} 292 L118 ${y0}`, RED, 4) + pth(`M118 ${y0} H196`, BRASS, 5) + pth(`M196 ${y0} L276 ${y100}`, RED, 4) + pth(`M276 ${y100} H420`, BRASS, 5) + pth(`M420 ${y100} L446 72`, RED, 4);
  s += t(157, y0 + 26, 'melting', { mid: 1, bold: 1, size: 15, c: BRASS }) + t(348, y100 + 26, 'boiling', { mid: 1, bold: 1, size: 15, c: BRASS }) + t(88, 296, 'ice', { size: 14 }) + t(250, 196, 'liquid water', { size: 14 }) + t(434, 66, 'steam', { size: 14, end: 1 });
  return s + line(20, 354, 44, 354, RED, 4) + t(54, 359, 'sloping: particles speed up, temperature rises', { size: 15 }) + line(20, 382, 44, 382, BRASS, 5) + t(54, 387, 'flat: state changes, temperature stays the same', { size: 15 }) + t(54, 408, '(the energy pulls the particles apart)', { size: 14, c: MUTED });
}];

// MUST SHOW: 334 and 2260 to one scale.
D['p3-latent-compare'] = [346, () => {
  let s = title('To change the state of 1 kg of water'); const x = 20, k = 436 / 2260;
  s += t(x, 72, 'Melt it (fusion)', { bold: 1 }) + t(456, 72, '334 kJ', { end: 1, bold: 1, c: RED }) + box(x, 84, 334 * k, 36, RT, { a: -45 }) + t(x + 334 * k + 14, 100, 'the particles', { size: 14 }) + t(x + 334 * k + 14, 117, 'stay close', { size: 14 });
  s += t(x, 162, 'Boil it (vaporisation)', { bold: 1 }) + t(456, 162, '2260 kJ', { end: 1, bold: 1, c: RED }) + box(x, 174, 2260 * k, 36, RT, { a: -45 }) + t(x, 232, 'the particles are pulled completely apart', { size: 14 });
  return s + t(20, 280, 'The temperature does not change in either one.') + t(20, 303, 'Freezing and condensing give the same amounts back.') + t(20, 330, 'E = mL', { bold: 1 });
}];

// MUST SHOW: crushed ice in a funnel, heater, joulemeter, beaker on a balance.
D['p3-latent-practical'] = [452, () => {
  let s = title('Latent heat of fusion of ice'); const cx = 150;
  s += face(`M70 128 L230 128 L164 224 L164 268 L136 268 L136 224 Z`, [], 2.6);
  const G = rng(17); const P = []; let k = 0; while (P.length < 20 && k++ < 50000) { const y = 140 + G() * 66, h = (224 - y) / 96 * 66; const p = [cx + (G() - 0.5) * 2 * (h - 4), y]; if (Math.abs(p[0] - cx) > 21 - (y > 196 ? 30 : 0) && y < 186 + (Math.abs(p[0] - cx) > 12 ? 14 : 0) && P.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > 15)) P.push(p); }
  s += P.map(([x, y], i) => `<g transform="rotate(${(i * 37) % 80} ${r1(x)} ${r1(y)})">${box(x - 5.5, y - 5.5, 11, 11, BT, { gap: 4, w: 1.7 })}</g>`).join('');
  s += box(cx - 9, 92, 18, 106, null, { w: 2.2 }) + pth(poly([[cx, 96], [cx, 124], ...Array.from({ length: 9 }, (_, i) => [cx + (i % 2 ? -5 : 5), 128 + i * 7]), [cx, 194]]), RED, 2.2);
  s += pth(`M${cx - 4} 92 V66 H372 V92 M${cx + 4} 92 V76 H360 V92`, INK, 2) + box(312, 92, 118, 46, null, { w: 2.4 }) + t(371, 121, 'joulemeter', { mid: 1, bold: 1, size: 15 });
  s += [282, 298].map(y => pth(`M${cx} ${y - 6} q5 7 0 10 q-5 -3 0 -10`, BLUE, 2)).join('') + fill(102, 340, 96, 30, BT, 0, 5) + pth('M102 306 V370 H198 V306', INK, 2.6) + line(102, 340, 198, 340, BLUE, 2) + box(76, 376, 148, 24, INKH, { a: 0, gap: 6 }) + `<rect x="120" y="380" width="60" height="16" fill="${PAPER}" stroke="${INK}" stroke-width="1.4"/>` + t(150, 393, 'balance', { mid: 1, size: 13 });
  s += leader(284, 168, 206, 148) + t(290, 173, 'crushed ice at 0 °C', { size: 15, c: BLUE }) + leader(284, 200, 162, 176) + t(290, 205, 'heater', { size: 15, c: RED }) + leader(284, 248, 168, 246) + t(290, 253, 'funnel', { size: 15 }) + leader(284, 346, 186, 352) + t(290, 351, 'melted water', { size: 15 });
  s += t(290, 380, 'L = E ÷ m', { bold: 1 });
  return s + t(20, 432, 'Do it again with the heater off, then subtract.');
}];

// MUST SHOW: sweat leaving takes energy away; steam condensing gives energy to the skin.
D['p3-sweat-steam'] = [362, () => {
  let s = title('Latent heat on your skin'); const Y = 216;
  const skin = x => face(`M${x} ${Y} H${x + 204} V${Y + 34} H${x} Z`, [{ a: 45, gap: 8, c: BRH }], 2.4) + t(x + 102, Y + 23, 'skin', { mid: 1, size: 15, bold: 1, halo: 1 });
  const drop = (x, y) => face(`M${x - 15} ${y} Q${x - 13} ${y - 13} ${x} ${y - 13} Q${x + 13} ${y - 13} ${x + 15} ${y} Z`, [{ a: 0, gap: 3.6, c: BT, w: 1.6 }], 2);
  s += t(20, 68, 'Sweat evaporates', { bold: 1, c: BLUE }) + skin(20) + [54, 120, 188].map(x => drop(x, Y)).join('') + [54, 120, 188].map((x, i) => arrow(x, Y - 24, x, 126 + (i % 2) * 10, RED, 3, 9)).join('') + [[40, 104], [76, 96], [106, 112], [138, 98], [170, 110], [204, 98]].map(([x, y]) => dot(x, y, 4, BLUE)).join('');
  s += t(256, 68, 'Steam condenses', { bold: 1, c: RED }) + skin(256) + [290, 356, 424].map(x => drop(x, Y)).join('') + [290, 356, 424].map((x, i) => arrow(x, 122 + (i % 2) * 8, x, Y - 20, RED, 5, 12)).join('') + [[276, 104], [312, 94], [342, 108], [374, 96], [406, 110], [440, 98]].map(([x, y]) => dot(x, y, 4, BLUE)).join('');
  s += t(20, 276, 'Energy leaves:', { size: 15 }) + t(20, 296, 'you cool down.', { size: 15, bold: 1 }) + t(256, 276, 'Energy goes in:', { size: 15 }) + t(256, 296, 'a serious burn.', { size: 15, bold: 1 });
  return s + t(20, 340, 'Water takes in, or gives out, 2260 kJ per kilogram.');
}];

// MUST SHOW: molecules hitting every wall; the force at right angles to each wall.
D['p3-gas-pressure'] = [368, () => {
  let s = title('Pressure: molecules hitting the walls'); const x = 130, y = 92, w = 220, h = 164;
  s += box(x, y, w, h, null, { w: 3 }) + gas(x + 26, y + 26, w - 52, h - 52, 6, 8, 18, 41, BRH, INK);
  const hit = (px, py, dx, dy) => { const n = Math.hypot(dx, dy); return dash(px - dx * 24 / n - dy * 14 / n, py - dy * 24 / n - dx * 14 / n, px - dx * 10 / n, py - dy * 10 / n, MUTED, 2) + ball(px - dx * 9 / n, py - dy * 9 / n, 8, BRH); };
  s += hit(x, 150, -1, 0) + hit(x + w, 196, 1, 0) + hit(214, y, 0, -1) + hit(278, y + h, 0, 1);
  s += arrow(x - 5, 150, x - 56, 150, RED, 4.4, 12) + arrow(x + w + 5, 196, x + w + 56, 196, RED, 4.4, 12) + arrow(214, y - 5, 214, y - 42 + 6, RED, 4.4, 11) + arrow(278, y + h + 5, 278, y + h + 44, RED, 4.4, 12);
  s += t(20, 184, 'force on', { size: 15, c: RED, bold: 1 }) + t(20, 203, 'the wall', { size: 15, c: RED, bold: 1 });
  return s + t(20, 330, 'Each hit is a tiny push at right angles to the wall.') + t(20, 353, 'Huge numbers of hits make a steady pressure.');
}];

// MUST SHOW: same box, same number of molecules; hot ones faster, gauge higher.
D['p3-pressure-temperature'] = [386, () => {
  let s = title('Hotter gas, same box, more pressure');
  const gauge = (x, y, a, c) => line(x, y + 26, x, y + 44, INK, 3) + blank(circ(x, y, 26)) + pth(circ(x, y, 26), INK, 2.6) + [150, 180, 210, 240, 270, 300, 330, 360, 390].map(d => line(x + 20 * Math.cos(rad(d)), y + 20 * Math.sin(rad(d)), x + 24 * Math.cos(rad(d)), y + 24 * Math.sin(rad(d)), INK, 1.5)).join('') + line(x, y, x + 18 * Math.cos(rad(a)), y + 18 * Math.sin(rad(a)), c, 3) + dot(x, y, 3.4, INK);
  s += gauge(120, 82, 200, BLUE) + box(20, 126, 200, 138, null, { w: 3 }) + gas(20, 126, 200, 138, 8, 9, 12, 53, BT, BLUE) + t(20, 288, 'cooler', { bold: 1, c: BLUE }) + t(154, 88, 'lower', { size: 15 });
  s += gauge(356, 82, 335, RED) + box(256, 126, 200, 138, null, { w: 3 }) + gas(256, 126, 200, 138, 8, 9, 32, 71, RT, RED) + t(256, 288, 'hotter', { bold: 1, c: RED }) + t(390, 88, 'higher', { size: 15 });
  return s + t(20, 326, 'The molecules move faster, so they hit the walls') + t(20, 348, 'harder and more often. The volume has not changed.') + t(20, 372, 'Cool the gas and the pressure falls.', { size: 15, c: MUTED });
}];

// MUST SHOW: same ten molecules; half the volume; 200 → 400 kPa.
D['p3-pressure-volume'] = [382, () => {
  let s = title('Half the space, twice the pressure');
  const cyl = (y, L, seed) => pth(`M20 ${y} H330 M20 ${y + 92} H330 M20 ${y} V${y + 92}`, INK, 3) + gas(22, y + 2, L - 4, 88, 10, 7.5, 0, seed, BRH) + box(20 + L, y + 1.5, 16, 89, INKH, { a: 90, gap: 4 }) + box(36 + L, y + 39, 330 - 36 - L + 34, 14, INKH, { a: 0, gap: 5 });
  s += cyl(66, 250, 5) + t(378, 100, '3 m³', { bold: 1 }) + t(378, 124, '200 kPa', { bold: 1, c: BLUE }) + arrow(145, 170, 145, 196, INK, 3) + t(162, 189, 'push the piston in', { size: 15 });
  s += cyl(208, 125, 12) + t(378, 242, '1.5 m³', { bold: 1 }) + t(378, 266, '400 kPa', { bold: 1, c: RED });
  return s + t(20, 334, 'The same molecules hit each part of the walls twice') + t(20, 356, 'as often. 200 × 3 = 600 and 400 × 1.5 = 600.');
}];

// MUST SHOW: a force moving the piston in, energy passing to the gas, molecules faster.
D['p3-pump'] = [372, () => {
  let s = title('Pushing a pump warms the air');
  const p2 = (y, L, seed, len, tone, ac) => pth(`M60 ${y} H300 M60 ${y + 70} H300 M60 ${y} V${y + 27} H34 M60 ${y + 70} V${y + 43} H34`, INK, 3) + box(28, y + 24, 9, 22, INKH, { a: 0, gap: 4 }) + gas(62, y + 2, L - 4, 66, 6, 7, len, seed, tone, ac) + box(60 + L, y + 1.5, 14, 67, INKH, { a: 90, gap: 4 }) + box(74 + L, y + 29, 126, 12, INKH, { a: 0, gap: 5 }) + box(200 + L, y + 14, 12, 42, BRH, { a: 0, gap: 4 });
  s += t(60, 66, 'before', { bold: 1, c: BLUE }) + p2(78, 200, 19, 9, BT, BLUE);
  s += t(60, 196, 'after', { bold: 1, c: RED }) + p2(208, 122, 29, 19, RT, RED) + arrow(420, 243, 342, 243, RED, 5, 13) + t(362, 222, 'you push:', { size: 15, c: RED, bold: 1 }) + t(362, 274, 'work is done', { size: 15 });
  return s + t(20, 322, 'Your push transfers energy to the air. Its molecules') + t(20, 345, 'move faster on average, so the pump gets warm.');
}];
write(fs, path, D, 'P3 diagrams written');
