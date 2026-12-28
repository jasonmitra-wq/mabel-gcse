#!/usr/bin/env node
// P1 Energy diagrams (2026-12-24). node tools/draw-p1-diagrams.js writes diagrams/physics/p1-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. (p1-torch, sankey and national-grid are older: draw-p1-p2-diagrams.js.)
// One colour, one store: blue = gravitational potential, red = kinetic, brass = thermal. Where a picture is about useful and wasted energy, BLUE turns green (useful).
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, blank, face, label, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.45)';
const D = {};
const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)} L${r1(x + w)} ${r1(y)} L${r1(x + w)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`;
const box = (x, y, w, h, c, o = {}) => face(rect(x, y, w, h), c ? [{ a: o.a ?? 45, gap: o.gap || 5, c, w: 1.5 }] : [], o.w ?? 2.2);
const TONE = { b: BT, r: RT, a: BRH };
// a bar made of parts: [[tone, length], …]
const bar = (x, y, h, parts) => { let s = ''; parts.forEach(([c, w]) => { if (w > 0) { s += box(x, y, w, h, TONE[c], { a: { b: 45, r: -45, a: 90 }[c] }); x += w; } }); return s; };
const ball = (x, y, r, c = BRH, w = 2.4) => blank(circ(x, y, r)) + hatch(circ(x, y, r), [x - r, y - r, x + r, y + r], { a: 45, gap: Math.max(3.2, r / 5), c, w: 1.4 }) + pth(circ(x, y, r), INK, w);
const dot = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const ground = (x0, x1, y) => line(x0, y, x1, y, INK, 2.6) + hatch(rect(x0, y, x1 - x0, 9), [x0, y, x1, y + 9], { a: 45, gap: 7, c: INKH, w: 1.4 });
const car = (x, y, k = 1, c = BRH) => { const p = (a, b) => [x + a * k, y + b * k];
  return face(poly([[0, -12], [4, -26], [28, -30], [44, -48], [84, -48], [104, -30], [124, -25], [126, -12]].map(q => p(...q))) + ' Z', [{ a: 0, gap: 4, c, w: 1.4 }])
    + face(poly([[36, -31], [48, -44], [62, -44], [62, -31]].map(q => p(...q))) + ' Z', [], 1.6) + face(poly([[67, -31], [67, -44], [81, -44], [95, -31]].map(q => p(...q))) + ' Z', [], 1.6)
    + [28, 98].map(a => blank(circ(...p(a, -11), 11 * k)) + pth(circ(...p(a, -11), 11 * k), INK, 2.6) + pth(circ(...p(a, -11), 4.5 * k), INK, 1.8)).join(''); };
const spring = (x, y0, y1, n, a = 15, c = BRASS) => { const lead = 9, L = (y1 - y0 - 2 * lead) / (2 * n), P = [[x, y0], [x, y0 + lead]]; for (let i = 0; i < 2 * n; i++) P.push([x + (i % 2 ? -a : a), y0 + lead + L * (i + 0.5)]); P.push([x, y1 - lead], [x, y1]); return pth(poly(P), c, 2.8); };
const book = (x, y, w = 46, h = 13) => box(x, y, w, h, BT, { a: 0, gap: 3.6 }) + line(x + w - 6, y, x + w - 6, y + h, INK, 1.6);
const therm = (x, y0, y1) => pth(`M${x - 4} ${y0} V${y1 - 8} M${x + 4} ${y0} V${y1 - 8} M${x - 4} ${y0} A4 4 0 0 1 ${x + 4} ${y0}`, INK, 1.8) + line(x, y1 - 6, x, y0 + (y1 - y0) * 0.42, RED, 3) + `<circle cx="${x}" cy="${y1 - 3}" r="6.5" fill="${RED}" stroke="${INK}" stroke-width="1.6"/>`;

// MUST SHOW: all eight stores, each with an example the lesson gives.
D['p1-eight-stores'] = [474, () => {
  let s = title('The eight energy stores'); const X = [20, 250], Y = [54, 158, 262, 366];
  const cell = (i, a, b, ex, f) => { const x = X[i % 2], y = Y[i >> 1]; s += box(x, y, 210, 92, null, { w: 1.4 }) + f(x + 44, y + 46) + t(x + 88, y + (b ? 29 : 40), a, { bold: 1, size: 15 }) + (b ? t(x + 88, y + 49, b, { bold: 1, size: 15 }) : '') + t(x + 88, y + (b ? 74 : 62), ex, { size: 14, c: MUTED }); };
  cell(0, 'Kinetic', '', 'a kicked ball', (x, y) => [-11, 0, 11].map((o, k) => line(x - 34 + (k % 2 ? 0 : 6), y + o, x - 12, y + o, RED, 2)).join('') + ball(x + 10, y, 17, RT));
  cell(1, 'Gravitational', 'potential', 'a book on a shelf', (x, y) => book(x - 23, y - 15) + box(x - 34, y - 2, 68, 7, BRH, { gap: 4 }) + pth(`M${x - 24} ${y + 5} V${y + 26} L${x - 6} ${y + 5}`, INK, 2));
  cell(2, 'Elastic', 'potential', 'stretched spring', (x, y) => { const P = [[x - 34, y], [x - 26, y]]; for (let i = 0; i < 9; i++) P.push([x - 23 + i * 5.8, y + (i % 2 ? 13 : -13)]); P.push([x + 27, y], [x + 34, y]); return pth(poly(P), BRASS, 2.6) + dot(x - 34, y, 3.5, INK) + dot(x + 34, y, 3.5, INK); });
  cell(3, 'Thermal', '', 'a hot cup of tea', (x, y) => face(`M${x - 22} ${y - 4} L${x + 18} ${y - 4} L${x + 13} ${y + 28} L${x - 17} ${y + 28} Z`, [{ a: 90, gap: 4, c: BRH, w: 1.4 }]) + pth(`M${x + 17} ${y + 2} q14 0 12 10 q-2 9 -14 8`, INK, 2.2) + [-12, -2, 8].map(o => pth(`M${x + o} ${y - 10} q-5 -6 0 -12 q5 -6 0 -12`, RED, 2)).join(''));
  cell(4, 'Chemical', '', 'food, fuels', (x, y) => box(x - 30, y - 14, 54, 28, BRH, { a: 0, gap: 4 }) + box(x + 24, y - 6, 7, 12, null) + t(x - 21, y + 6, '−', { bold: 1, size: 17, halo: 1 }) + t(x + 8, y + 6, '+', { bold: 1, size: 17, halo: 1 }));
  cell(5, 'Nuclear', '', 'uranium, the Sun', (x, y) => [[-10, -14], [8, -16], [-20, 2], [18, 0], [-10, 17], [9, 17], [0, 1]].map((p, k) => ball(x + p[0], y + p[1], 11, k % 2 ? RT : INKH, 2)).join(''));
  cell(6, 'Electrostatic', '', 'charged objects', (x, y) => ball(x - 18, y, 15, RT) + ball(x + 20, y, 15, BT) + t(x - 18, y + 6, '+', { mid: 1, bold: 1, size: 19, halo: 1 }) + t(x + 20, y + 6, '−', { mid: 1, bold: 1, size: 19, halo: 1 }));
  cell(7, 'Magnetic', '', 'two magnets', (x, y) => [[-40, 'N', 'S'], [-1, 'N', 'S']].map(([o, a, b]) => box(x + o, y - 12, 17, 24, RT) + box(x + o + 17, y - 12, 17, 24, BT) + t(x + o + 8.5, y + 5, a, { mid: 1, bold: 1, size: 14, halo: 1 }) + t(x + o + 25.5, y + 5, b, { mid: 1, bold: 1, size: 14, halo: 1 })).join(''));
  return s;
}];

// MUST SHOW: three moments, bars of equal length: the total never changes.
D['p1-falling-book'] = [404, () => {
  let s = title('A falling book: the same total'); const W = 210, x = 246, Y = [84, 186, 288];
  s += box(20, 118, 126, 11, BRH, { a: 0, gap: 4 }) + box(34, 129, 11, 193, BRH, { a: 90, gap: 4 }) + ground(20, 228, 322) + book(118, 104);
  s += dash(190, 112, 190, 206) + `<g transform="rotate(24 190 220)">${book(167, 213)}</g>` + arrow(190, 242, 190, 288, RED, 2.8) + book(167, 309);
  s += [-1, 1].map(k => pth(`M${190 + k * 32} 306 q${k * 7} 6 0 13`, BRASS, 2)).join('');
  const row = (i, a, parts, b) => { s += t(x, Y[i], a, { bold: 1, size: 15 }) + bar(x, Y[i] + 10, 26, parts) + b; };
  row(0, 'On the table', [['b', W]], t(x, Y[0] + 56, 'gravitational potential', { c: BLUE, size: 14 }));
  row(1, 'Falling', [['b', W / 2], ['r', W / 2]], t(x, Y[1] + 56, 'gravitational', { c: BLUE, size: 14 }) + t(x + W / 2 + 4, Y[1] + 56, 'kinetic', { c: RED, size: 14 }));
  row(2, 'After it lands', [['a', W]], t(x, Y[2] + 56, 'thermal: floor and surroundings', { c: BRASS, size: 14 }));
  return s + t(20, 388, 'Energy moves between stores. The total stays the same.');
}];

// MUST SHOW: twice the speed, four equal blocks of energy.
D['p1-ke-speed'] = [382, () => {
  let s = title('Twice the speed, four times the energy'); const b = 36;
  const row = (y, v, n, arr, cap) => { s += car(28, y, 1.05) + ground(20, 236, y) + arrow(172, y - 26, 172 + arr, y - 26, RED, 3) + t(28, y + 34, v, { bold: 1 }); for (let k = 0; k < n; k++) s += box(272 + (k % 2) * b, y - b - (k >> 1) * b, b, b, RT, { a: -45 }); s += t(272, y + 26, cap, { c: RED, bold: 1, size: 15 }); };
  row(138, '30 mph', 1, 28, 'kinetic energy'); row(284, '60 mph', 4, 56, '4 × the kinetic energy');
  return s + t(20, 360, 'Ek = ½mv². The speed is squared: 2 × 2 = 4.');
}];

// MUST SHOW: height measured from the ground; twice the height, twice the energy.
D['p1-gpe-height'] = [396, () => {
  let s = title('Lift it higher, store more energy'); const g = 318, h = 92, w = 44;
  s += ground(20, 460, g);
  [[78, 1], [270, 2]].forEach(([x, n]) => { s += box(x, g - n * h - w, w, w, BRH) + t(x + w / 2, g - n * h - w / 2 + 6, 'm', { mid: 1, bold: 1, size: 18, halo: 1 }) + dash(x, g - n * h, x - 34, g - n * h) + both(x - 24, g - 2, x - 24, g - n * h, MUTED, 2) + t(x - 32, g - n * h / 2 + 5, n === 1 ? 'h' : '2h', { end: 1, bold: 1 });
    for (let k = 0; k < n; k++) s += box(x + 74, g - 40 * (k + 1), 40, 40, BT); s += t(x + 122, g - 40 * n / 2 + 6, n === 1 ? 'Ep' : '2 × Ep', { c: BLUE, bold: 1 }); });
  return s + t(20, 356, 'Ep = mgh. Twice the height, twice the') + t(20, 378, 'gravitational potential energy.');
}];

// MUST SHOW: all GPE at the top, half and half halfway down, all KE at the bottom (no air resistance).
D['p1-gpe-to-ke'] = [420, () => {
  let s = title('Falling: one store fills the other'); const X = 84, Y = [92, 195, 297], bx = 196, W = 250;
  s += ground(20, 150, 322) + dash(X, 110, X, 286) + arrow(44, 120, 44, 180, MUTED, 2.2, 8);
  [['At the top', [['b', W]], 0], ['Halfway down', [['b', W / 2], ['r', W / 2]], 1], ['Just before it lands', [['r', W]], 2]].forEach(([a, p, i]) => { s += ball(X, Y[i], 17, BRH) + (i ? arrow(X + 28, Y[i] - (i === 1 ? 10 : 24), X + 28, Y[i] + (i === 1 ? 12 : 18), RED, 2.8, 8) : '') + t(bx, Y[i] - 20, a, { bold: 1, size: 15 }) + bar(bx, Y[i] - 10, 28, p); });
  s += t(bx, Y[0] + 38, 'gravitational potential', { c: BLUE, size: 15 }) + t(bx, Y[1] + 38, 'half', { c: BLUE, size: 15 }) + t(bx + W / 2 + 4, Y[1] + 38, 'half', { c: RED, size: 15 }) + t(bx, Y[2] + 38, 'kinetic', { c: RED, size: 15 });
  return s + t(20, 380, 'With no air resistance, all of it is transferred:') + t(20, 403, 'mgh at the top = ½mv² at the bottom.');
}];

// MUST SHOW: e is the extra length, not the whole length.
D['p1-spring-extension'] = [398, () => {
  let s = title('Extension: how far it has stretched'); const y0 = 78, n = 208, e = 78;
  s += box(60, 62, 290, 16, BRH, { gap: 5 }) + spring(120, y0, n, 7) + spring(270, y0, n + e, 7) + box(248, n + e, 44, 38, INKH) + t(270, n + e + 25, 'mass', { mid: 1, size: 14, halo: 1 });
  s += dash(120, n, 392, n) + dash(270, n + e, 392, n + e) + both(384, n + 1, 384, n + e - 1, RED, 2.6) + t(396, n + e / 2 - 4, 'e, the', { c: RED, bold: 1, size: 15 }) + t(396, n + e / 2 + 15, 'extension', { c: RED, bold: 1, size: 15 });
  s += both(62, y0 + 1, 62, n - 1, MUTED, 2) + dash(56, n, 120, n) + t(20, 238, 'natural length', { c: MUTED, size: 15 });
  return s + t(20, 358, 'Ee = ½ke². e is only the extra length.') + t(20, 381, 'Twice the extension stores four times the energy.');
}];

// MUST SHOW: each bounce lower; the missing height is energy in the thermal store.
D['p1-bouncing-ball'] = [420, () => {
  let s = title('Why each bounce is lower'); const g = 268, H = [176, 122, 82, 52], w = [0, 128, 104, 82], r = 12; let x = 74, d = `M44 ${g - r - H[0]} `; const P = [];
  s += ground(20, 460, g); const tops = [[44, g - r - H[0]]];
  { const N = 14; for (let k = 1; k <= N; k++) { const u = k / N; P.push([44 + 30 * u, g - r - H[0] * (1 - u * u)]); } }
  for (let i = 1; i < 4; i++) { const N = 24; for (let k = 1; k <= N; k++) { const u = k / N; P.push([x + w[i] * u, g - r - 4 * H[i] * u * (1 - u)]); } tops.push([x + w[i] / 2, g - r - H[i]]); x += w[i]; }
  s += pth(d + poly(P).replace('M', 'L'), MUTED, 2, 'none', 'stroke-dasharray="5 5"');
  tops.forEach(([a, b]) => { s += ball(a, b, r, BT); }); s += dash(60, tops[0][1], 440, tops[0][1], FAINTC(), 1.4);
  s += arrow(tops[2][0] + 34, tops[2][1] - 6, tops[2][0] + 34, tops[0][1] + 6, BRASS, 2.4, 8).replace(/$/, '') + t(tops[2][0] + 46, 128, 'dissipated', { c: BRASS, bold: 1, size: 15 });
  [74, 202, 306].forEach(a => { s += [-1, 1].map(k => line(a + k * 16, g - 6, a + k * 27, g - 15, BRASS, 2.2)).join(''); });
  s += t(20, 312, 'Going down:', { bold: 1, size: 15 }) + t(116, 312, 'gravitational potential → kinetic', { size: 15 });
  s += t(20, 336, 'Hitting:', { bold: 1, size: 15 }) + t(116, 336, 'briefly elastic potential', { size: 15 }) + t(20, 360, 'Going up:', { bold: 1, size: 15 }) + t(116, 360, 'kinetic → gravitational potential', { size: 15 });
  return s + t(20, 392, 'Each hit heats the ball and floor a little.', { c: BRASS });
}];
function FAINTC() { return 'rgba(245,240,232,0.3)'; }

// MUST SHOW: one input, a useful part and a wasted part; no sizes given (the lesson gives none here).
D['p1-useful-wasted'] = [420, () => {
  let s = title('Useful and wasted energy');
  const fork = (y, inn, u1, u2, w1, w2, icon) => { s += icon(y) + t(20, y - 58, inn, { size: 15, bold: 1 }); s += arrow(170, y - 12, 262, y - 34, BLUE, 4, 11) + arrow(170, y + 12, 262, y + 34, RED, 4, 11);
    s += t(274, y - 42, 'Useful', { c: BLUE, bold: 1 }) + t(274, y - 22, u1, { size: 15 }) + (u2 ? t(274, y - 2, u2, { size: 15 }) : '') + t(274, y + 28, 'Wasted', { c: RED, bold: 1 }) + t(274, y + 48, w1, { size: 15 }) + (w2 ? t(274, y + 68, w2, { size: 15 }) : ''); };
  fork(138, 'Light bulb', 'transferred by light', '', 'heats the', 'surroundings', y => { const x = 92; return blank(circ(x, y - 10, 28)) + pth(circ(x, y - 10, 28), INK, 2.4) + pth(`M${x - 10} ${y + 16} L${x - 8} ${y - 8} L${x - 3} ${y - 16} L${x + 3} ${y - 8} L${x + 8} ${y - 16} L${x + 8} ${y + 16}`, BRASS, 2.4) + box(x - 12, y + 16, 24, 20, BRH, { a: 0, gap: 4 }); });
  s += dash(20, 222, 460, 222, FAINTC(), 1.4);
  fork(302, 'Car engine', 'kinetic energy', 'of the car', 'heats the engine and', 'exhaust; some sound', y => car(20, y + 38, 1.08));
  return s + t(20, 408, 'Wasted energy is not lost. It is dissipated.');
}];

// MUST SHOW: energy concentrated in one place, then spread thinly.
D['p1-dissipation'] = [372, () => {
  let s = title('Dissipation: energy spreading out'); const cx = 128, cy = 176, r = 74;
  s += pth(circ(cx, cy, r), INK, 2.6) + hatch(circ(cx, cy, r), [cx - r, cy - r, cx + r, cy + r], { a: 90, gap: 8, c: INKH, w: 1.2 }) + blank(circ(cx, cy, 22)) + pth(circ(cx, cy, 22), INK, 2.2) + dot(cx, cy, 5, INK);
  s += box(cx + 44, cy - 34, 34, 68, BRH, { a: 0, gap: 5 }) + pth(`M${cx - 56} ${cy - 74} A92 92 0 0 1 ${cx + 6} ${cy - 92}`, RED, 2.8) + head(cx + 10, cy - 92, 0.05, RED, 9);
  const G = (() => { let q = 7; return () => (q = q * 16807 % 2147483647) / 2147483647; })();
  for (let k = 0; k < 90; k++) { const u = Math.pow(G(), 0.62), a = (G() - 0.5) * 2.2, R = 30 + 226 * u, x = cx + 78 + R * Math.cos(a * 0.62), y = cy + R * Math.sin(a * 0.62); if (x < 456 && y > 58 && y < 286) s += dot(x, y, r1(3.6 - 1.9 * u), BRASS); }
  s += t(20, 288, 'wheel: kinetic store', { c: RED, size: 15 }) + t(20, 308, 'brake pad gets hot', { size: 15 }) + t(456, 308, 'surroundings warm up a tiny bit', { end: 1, c: BRASS, size: 15 });
  return s + t(20, 354, 'The energy is all still there, but too spread out to use.');
}];

// MUST SHOW: the three kinds of insulation the lesson names, where they go.
D['p1-house-insulation'] = [420, () => {
  let s = title('Slowing down the energy a house loses'); const g = 356;
  s += ground(20, 460, g) + face(`M96 186 L236 78 L376 186 Z`, [], 2.8) + box(118, 186, 236, g - 186, null, { w: 2.8 });
  s += pth(poly(Array.from({ length: 37 }, (_, i) => [132 + i * 5.8, i % 2 ? 162 : 182])), BRASS, 2.4) + box(118, 186, 9, 170, INKH, { gap: 4 }) + box(127, 186, 13, 170, BRH, { a: -45, gap: 4 }) + box(140, 186, 9, 170, INKH, { gap: 4 });
  s += box(214, 226, 74, 66, null, { w: 2.6 }) + box(221, 233, 60, 52, null, { w: 1.6 }) + line(251, 226, 251, 292, INK, 2) + box(300, 268, 38, 88, BT, { a: 90, gap: 5 }) + dot(331, 314, 2.6, INK);
  s += leader(120, 72, 206, 166) + t(20, 66, 'loft insulation', { bold: 1, size: 15 }) + leader(82, 246, 133, 256) + t(20, 219, 'cavity', { bold: 1, size: 15 }) + t(20, 240, 'wall', { bold: 1, size: 15 }) + leader(392, 224, 276, 244) + t(382, 197, 'double', { bold: 1, size: 15 }) + t(382, 218, 'glazing', { bold: 1, size: 15 });
  [[290, 104, -0.9], [372, 270, 0]].forEach(([x, y, a]) => { s += arrow(x, y, x + 34 * Math.cos(a), y + 34 * Math.sin(a), RED, 2.4, 8); }); s += t(332, 92, 'warm to cold', { c: RED, size: 15 });
  return s + t(20, 396, 'Trapped air has a low thermal conductivity.');
}];

// MUST SHOW: 0.75 = 75 out of every 100 joules.
D['p1-efficiency-bar'] = [330, () => {
  let s = title('Efficiency 0.75, or 75%'); const x = 20, W = 436;
  s += t(x, 74, 'Total input energy: 100%', { bold: 1, size: 15 }) + bar(x, 84, 38, [['a', W]]) + arrow(238, 130, 238, 160, INK, 2.8, 9);
  s += bar(x, 170, 38, [['b', W * 0.75], ['r', W * 0.25]]) + t(x, 230, 'Useful output: 75%', { c: BLUE, bold: 1, size: 15 }) + t(456, 230, 'Wasted: 25%', { c: RED, bold: 1, size: 15, end: 1 });
  return s + t(20, 276, 'Efficiency = useful output ÷ total input.') + t(20, 299, 'It can never be more than 1, or 100%.');
}];

// MUST SHOW: the three worked examples on one scale: 90%, 75%, 25%.
D['p1-efficiency-three'] = [350, () => {
  let s = title('How much of the input is useful?'); const x = 134, W = 322;
  [['Lamp', 0.9, '9 ÷ 10 = 0.90'], ['Motor', 0.75, '375 ÷ 500 = 0.75'], ['Petrol engine', 0.25, '25 ÷ 100 = 0.25']].forEach(([n, e, c], i) => { const y = 84 + i * 78; s += t(20, y + 21, n, { bold: 1, size: 15 }) + bar(x, y, 30, [['b', W * e], ['r', W * (1 - e)]]) + t(x, y + 50, c, { size: 15 }); });
  return s + dot(26, 326, 6, BLUE) + t(40, 332, 'useful', { c: BLUE, bold: 1 }) + dot(116, 326, 6, RED) + t(130, 332, 'wasted', { c: RED, bold: 1 }) + t(x, 66, 'total input, 100%', { c: MUTED, size: 14 });
}];

// MUST SHOW: bars to one scale (1 W = 0.72); B gives more useful power but wastes a bigger share.
D['p1-motor-compare'] = [366, () => {
  let s = title('Which motor is more efficient?'); const k = 0.86;
  [['Motor A', 200, 150, '150 ÷ 200 = 0.75'], ['Motor B', 500, 300, '300 ÷ 500 = 0.60']].forEach(([n, i, u, c], j) => { const y = 80 + j * 122; s += t(20, y, n, { bold: 1 }) + t(104, y, `${i} W in`, { c: MUTED, size: 15 }) + bar(20, y + 12, 36, [['b', u * k], ['r', (i - u) * k]]) + t(20, y + 70, `${u} W useful`, { c: BLUE, bold: 1, size: 15 }) + t(20 + 132, y + 70, `${i - u} W wasted`, { c: RED, bold: 1, size: 15 }) + t(20 + 262, y + 70, c, { size: 15 }); });
  return s + t(20, 318, 'Motor B is more powerful. Motor A is more efficient:') + t(20, 341, 'a bigger share of its input is useful.');
}];

// MUST SHOW: same car, same height, same work; time differs.
D['p1-crane-power'] = [400, () => {
  let s = title('Same work, less time, more power'); const g = 292;
  s += ground(20, 460, g);
  [[24, '5 seconds', '4 × the power'], [250, '20 seconds', 'a quarter of the power']].forEach(([x, a, b], i) => {
    s += box(x + 8, 92, 14, g - 92, BRH, { a: 45, gap: 7 }) + box(x, 80, 150, 12, BRH, { a: 45, gap: 7 }) + line(x + 120, 92, x + 120, 128, INK, 2) + pth(`M${x + 82} 150 L${x + 120} 128 L${x + 158} 150`, INK, 1.8) + car(x + 76, 184, 0.72);
    s += dash(x + 60, 184, x + 190, 184) + both(x + 48, g - 2, x + 48, 185, MUTED, 2) + arrow(x + 120, 272, x + 120, 206, RED, i ? 2.4 : 4.6, i ? 8 : 12) + t(x + 8, g + 34, a, { bold: 1 }) + t(x + 8, g + 55, b, { c: RED, bold: 1, size: 15 }); });
  return s + t(20, 380, 'Both transfer the same energy to the car.');
}];

// MUST SHOW: values from the lesson on a ×10 scale, said to be so.
D['p1-power-scale'] = [394, () => {
  let s = title('How big is that power?'); const x0 = 40, k = 62, X = w => x0 + k * (Math.log10(w) - 3), yb = 322; const T = ['1 kW', '10 kW', '100 kW', '1 MW', '10 MW', '100 MW', '1 GW'];
  s += line(x0, yb, X(3e9), yb, INK, 2.4); T.forEach((a, i) => { s += line(x0 + k * i, yb - 6, x0 + k * i, yb + 6, INK, 2) + t(x0 + k * i, yb + 24, a, { mid: 1, size: 13 }); });
  const row = (y, a, b, w0, w1, c) => { s += dash(X(w0), y + 6, X(w0), yb, FAINTC(), 1.4) + (w1 ? box(X(w0), y - 6, X(w1) - X(w0), 14, TONE[c]) : dot(X(w0), y + 1, 7, BRASS)); const e = X(w1 || w0) + 12, right = e < 330; s += t(right ? e : X(w0) - 10, y - 2, a, { bold: 1, size: 15, end: !right }) + t(right ? e : X(w0) - 10, y + 16, b, { size: 14, c: MUTED, end: !right }); };
  row(80, 'Hairdryer', 'about 2 kW', 2e3, 0, 'a'); row(136, 'Electric kettle', 'about 2 to 3 kW', 2e3, 3e3, 'a'); row(192, 'Electric car motor', '100 to 300 kW', 1e5, 3e5, 'a'); row(248, 'Large power station', 'about 1 to 2 GW', 1e9, 2e9, 'a');
  return s + t(20, 376, 'Each step along the scale is 10 times more power.');
}];

// MUST SHOW: force and distance along the same line; the worked example's numbers.
D['p1-work-done'] = [322, () => {
  let s = title('Work done = force × distance'); const g = 184;
  s += ground(20, 460, g) + `<g opacity="0.45">${car(76, g, 0.9)}</g>` + car(332, g, 0.9) + arrow(20, g - 24, 70, g - 24, RED, 4.4, 12) + t(20, g - 60, 'force', { c: RED, bold: 1, size: 15 }) + t(20, g - 40, '3000 N', { c: RED, bold: 1, size: 15 });
  s += line(76, g + 14, 76, g + 40, MUTED, 1.6) + line(332, g + 14, 332, g + 40, MUTED, 1.6) + both(77, g + 32, 331, g + 32, BLUE, 2.6) + t(204, g + 54, 'distance moved: 20 m', { mid: 1, c: BLUE, bold: 1, size: 15 });
  return s + t(20, 276, 'W = F × s = 3000 × 20 = 60,000 J', { bold: 1 }) + t(20, 301, 'The distance is along the line of the force.');
}];

// MUST SHOW: energy to warm 1 kg by 1 °C, to scale: 4200 J and 900 J.
D['p1-shc-compare'] = [352, () => {
  let s = title('To warm 1 kg by 1°C'); const k = 0.074, x = 130;
  s += face('M34 82 L104 82 L98 150 L40 150 Z', [], 2.4) + hatch('M37 100 L101 100 L97 150 L41 150 Z', [37, 100, 101, 150], { a: 0, gap: 5, c: BT, w: 1.6 }) + t(69, 172, 'water', { mid: 1, bold: 1, size: 15 }) + bar(x, 98, 36, [['r', 4200 * k]]) + t(x, 154, '4200 J', { c: RED, bold: 1 });
  s += box(42, 206, 54, 54, INKH, { gap: 5 }) + t(69, 282, 'aluminium', { mid: 1, bold: 1, size: 15 }) + bar(x, 214, 36, [['r', 900 * k]]) + t(x, 270, '900 J', { c: RED, bold: 1 });
  return s + t(20, 318, 'Water needs far more energy for the same rise,') + t(20, 340, 'so it can store a lot of energy.');
}];

// MUST SHOW: two holes (heater, thermometer), insulation, joulemeter, power supply, one circuit.
D['p1-shc-practical'] = [412, () => {
  let s = title('Measuring specific heat capacity'); const bx = 58, by = 196, bw = 150, bh = 130;
  s += box(bx - 17, by - 8, bw + 34, bh + 25, BRH, { a: -45, gap: 6, w: 2 }) + box(bx, by, bw, bh, INKH, { gap: 7 });
  s += box(bx + 34, by - 26, 18, 116, null, { w: 2.2 }) + pth(poly([[bx + 43, by - 26], [bx + 43, by + 18], ...Array.from({ length: 9 }, (_, i) => [bx + 43 + (i % 2 ? -5 : 5), by + 22 + i * 7]), [bx + 43, by + 82]]), RED, 2.2);
  s += box(bx + 100, by, 14, 84, null, { w: 1.8 }) + therm(bx + 107, 92, by + 78);
  s += box(326, 98, 116, 52, null, { w: 2.4 }) + t(384, 130, 'joulemeter', { mid: 1, bold: 1, size: 15 }) + box(326, 208, 116, 52, null, { w: 2.4 }) + t(384, 229, 'power', { mid: 1, bold: 1, size: 15 }) + t(384, 249, 'supply', { mid: 1, bold: 1, size: 15 });
  s += pth(`M${bx + 38} ${by - 26} V72 H350 V98 M${bx + 48} ${by - 26} V84 H338 V98 M350 150 V208 M418 150 V208`, INK, 2);
  s += leader(292, 312, bx + 130, 288) + t(298, 317, 'metal block', { size: 15 }) + leader(64, 150, bx + 38, by - 16) + t(20, 146, 'heater', { size: 15, c: RED }) + leader(212, 128, bx + 113, 140) + t(216, 133, 'thermometer', { size: 15 }) + leader(292, 340, bx + bw + 9, 330) + t(298, 345, 'insulation', { size: 15, c: BRASS });
  return s + t(20, 380, 'Measure the energy in, the mass and the rise') + t(20, 402, 'in temperature. Then work out c.');
}];

// MUST SHOW: same particles; hotter = faster on average (longer arrows), all speeds mixed.
D['p1-particles-temperature'] = [330, () => {
  let s = title('Hotter means faster particles');
  [[20, 'cooler', BLUE, BT, 13], [250, 'hotter', RED, RT, 34]].forEach(([x, a, c, h, L], j) => { s += box(x, 56, 210, 190, null, { w: 2.4 }) + t(x, 272, a, { c, bold: 1 }); const P = [[44, 46], [108, 36], [172, 58], [58, 100], [122, 96], [176, 124], [38, 156], [102, 152]], A = [0.21, 1.68, 1.85, -0.29, 2.41, 2.93, -1.62, 0.43], F = [1, 0.7, 1.25, 0.8, 1.2, 0.95, 1.1, 0.75];
    P.forEach(([px, py], i) => { const X = x + px, Y = 56 + py, l = L * F[i]; s += arrow(X + 9 * Math.cos(A[i]), Y + 9 * Math.sin(A[i]), X + (13 + l) * Math.cos(A[i]), Y + (13 + l) * Math.sin(A[i]), c, 2.4, 7) + ball(X, Y, 10, h, 2); }); });
  return s + t(20, 302, 'Temperature is related to the average kinetic') + t(20, 323, 'energy of the particles.');
}];

// MUST SHOW: only what the lesson says about each resource's reliability.
D['p1-energy-resources'] = [448, () => {
  let s = title('Which resources can you rely on?'); const panel = (y, h, a, c) => { s += box(20, y, 440, h, null, { w: 1.6 }) + t(34, y + 26, a, { bold: 1, c }); };
  panel(54, 106, 'Non-renewable: reliable', BRASS);
  const ic = { coal: (x, y) => face(poly([[x - 16, y + 10], [x - 18, y - 4], [x - 4, y - 14], [x + 14, y - 8], [x + 17, y + 8], [x + 2, y + 14]]) + ' Z', [{ a: 45, gap: 3, c: INKH, w: 1.6 }]),
    oil: (x, y) => box(x - 11, y - 15, 22, 30, BRH, { a: 0, gap: 5 }), gas: (x, y) => pth(`M${x} ${y - 17} C${x + 20} ${y} ${x + 12} ${y + 14} ${x} ${y + 14} C${x - 12} ${y + 14} ${x - 18} ${y + 2} ${x - 6} ${y - 6} C${x - 4} ${y - 2} ${x} ${y - 6} ${x} ${y - 17} Z`, BLUE, 2.4),
    nuc: (x, y) => [0, 60, 120].map(a => `<ellipse cx="${x}" cy="${y}" rx="18" ry="7" transform="rotate(${a} ${x} ${y})" fill="none" stroke="${INK}" stroke-width="1.8"/>`).join('') + dot(x, y, 4, RED),
    hyd: (x, y) => face(poly([[x - 16, y - 14], [x - 6, y - 14], [x + 8, y + 14], [x - 16, y + 14]]) + ' Z', [{ a: 45, gap: 4, c: INKH }]) + pth(`M${x - 4} ${y - 10} Q${x + 14} ${y - 6} ${x + 16} ${y + 14}`, BLUE, 3), geo: (x, y) => ground(x - 18, x + 18, y + 2) + [-9, 0, 9].map(o => arrow(x + o, y - 1, x + o, y - 17, RED, 2, 5)).join(''),
    tide: (x, y) => both(x + 13, y - 15, x + 13, y + 13, INK, 2, 6) + [-8, 2, 12].map(o => pth(`M${x - 20} ${y + o} q6 -7 12 0 t12 0`, BLUE, 2.4)).join(''), sun: (x, y) => Array.from({ length: 8 }, (_, i) => line(x + 12 * Math.cos(i * Math.PI / 4), y + 12 * Math.sin(i * Math.PI / 4), x + 18 * Math.cos(i * Math.PI / 4), y + 18 * Math.sin(i * Math.PI / 4), BRASS, 2.2)).join('') + ball(x, y, 9, BRH, 2),
    wind: (x, y) => line(x, y - 2, x, y + 17, INK, 2.6) + [-90, 30, 150].map(a => line(x, y - 2, x + 17 * Math.cos(rad(a)), y - 2 + 17 * Math.sin(rad(a)), BRASS, 3.4)).join('') + dot(x, y - 2, 3, INK), wave: (x, y) => [-4, 8].map(o => pth(`M${x - 20} ${y + o} q5 -14 10 0 t10 0 t10 0 t10 0`, BLUE, 2.4)).join('') };
  const it = (x, y, k, a) => { s += ic[k](x, y) + t(x, y + 34, a, { mid: 1, size: 14 }); };
  it(74, 106, 'coal', 'coal'); it(178, 106, 'oil', 'oil'); it(284, 106, 'gas', 'natural gas'); it(396, 106, 'nuc', 'nuclear fuel');
  panel(172, 106, 'Renewable: reliable or predictable', BLUE); it(92, 224, 'hyd', 'hydro-electricity'); it(238, 224, 'geo', 'geothermal'); it(386, 224, 'tide', 'the tides');
  panel(290, 106, 'Renewable: depends on the weather', RED); it(86, 342, 'sun', 'the Sun'); it(238, 342, 'wind', 'wind'); it(386, 342, 'wave', 'water waves');
  return s + t(20, 428, 'Bio-fuel is renewable too: new crops can be grown.');
}];
write(fs, path, D, 'P1 diagrams written');
