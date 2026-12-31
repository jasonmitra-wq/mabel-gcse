#!/usr/bin/env node
// P7 Magnetism, the pictures added on 2026-12-28. node tools/draw-p7-more-diagrams.js writes diagrams/physics/p7-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. (The older ones: draw-p7-diagrams.js.)
// Red = north, primary or current. Blue = south, secondary or field. Brass = coils, force. Force directions are current x field, asserted.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, GREY, r1, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, blank, face, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.55)', BT = 'rgba(78,207,170,0.55)', INKH = 'rgba(245,240,232,0.45)', FNT = 'rgba(245,240,232,0.3)';
const xp = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];   // x right, y up, z towards you
const must = (ok, s) => { if (!ok) throw new Error('physics: ' + s); };
const D = {};
const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)} L${r1(x + w)} ${r1(y)} L${r1(x + w)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`;
const box = (x, y, w, h, c, o = {}) => face(rect(x, y, w, h), c ? [{ a: o.a ?? 45, gap: o.gap || 5, c, w: 1.5 }] : [], o.w ?? 2.2);
const dot = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const ground = (x0, x1, y) => line(x0, y, x1, y, INK, 2.6) + hatch(rect(x0, y, x1 - x0, 9), [x0, y, x1, y + 9], { a: 45, gap: 7, c: INKH, w: 1.4 });
const pole = (x, y, w, h, p, size = 17, gap = 4.5) => face(rect(x, y, w, h), [{ a: p === 'N' ? 45 : -45, gap, c: p === 'N' ? RT : BT, w: 1.6 }]) + t(x + w / 2, y + h / 2 + size * 0.36, p, { mid: 1, bold: 1, size, halo: 1 });
const magnet = (x, y, w, h, left = 'N', gap) => pole(x, y, w / 2, h, left, 16, gap) + pole(x + w / 2, y, w / 2, h, left === 'N' ? 'S' : 'N', 16, gap);
const coilBack = (x, y, n, dx, R) => Array.from({ length: n }, (_, k) => { const X = x + k * dx; return pth(`M${r1(X)} ${y - R} C${r1(X + 7)} ${y - R} ${r1(X + 7 + dx)} ${y + R} ${r1(X + dx)} ${y + R}`, BRH, 2); }).join('');
const coilFront = (x, y, n, dx, R) => Array.from({ length: n + 1 }, (_, k) => { const X = x + k * dx, d = `M${r1(X)} ${y + R} C${r1(X - 7)} ${y + R} ${r1(X - 7)} ${y - R} ${r1(X)} ${y - R}`; return pth(d, INK, 5.6) + pth(d, BRASS, 3); }).join('');

// MUST SHOW: like repel, unlike attract; iron near a magnet: the near end is the opposite pole, so always attraction.
D['p7-permanent-induced'] = [462, () => {
  let s = title('Permanent and induced magnets');
  s += t(20, 64, 'Unlike poles attract', { bold: 1 }) + magnet(56, 78, 132, 34, 'S') + magnet(292, 78, 132, 34, 'S') + arrow(194, 95, 228, 95, BRASS, 4, 12) + arrow(286, 95, 252, 95, BRASS, 4, 12);
  s += t(20, 146, 'Like poles repel', { bold: 1 }) + magnet(56, 160, 132, 34, 'S') + magnet(292, 160, 132, 34, 'N') + arrow(50, 177, 16, 177, BRASS, 4, 12) + arrow(430, 177, 464, 177, BRASS, 4, 12);
  s += dash(20, 212, 460, 212, FNT, 1.4) + t(20, 238, 'Iron near a magnet', { bold: 1 }) + magnet(40, 254, 148, 38, 'S') + box(252, 254, 128, 38, INKH, { a: 0, gap: 6 }) + t(268, 279, 'S', { mid: 1, bold: 1, c: BLUE, halo: 1 }) + t(364, 279, 'N', { mid: 1, bold: 1, c: RED, halo: 1 }) + t(316, 279, 'iron', { mid: 1, size: 15, halo: 1 }) + arrow(246, 273, 200, 273, BRASS, 4, 12);
  s += t(20, 320, 'The iron becomes a magnet too: an induced magnet.', { size: 15 }) + t(20, 340, 'Its near end is the opposite pole, so it is', { size: 15 }) + t(20, 360, 'always pulled, never pushed.', { size: 15, bold: 1 });
  s += dash(20, 376, 460, 376, FNT, 1.4) + t(20, 402, 'Iron', { bold: 1 }) + t(100, 402, 'soon loses its magnetism', { size: 15 }) + t(20, 425, 'Steel', { bold: 1 }) + t(100, 425, 'keeps it, so it makes permanent magnets', { size: 15 });
  return s + t(20, 449, 'Magnetic: iron, steel, cobalt and nickel.', { size: 15 });
}];

// MUST SHOW: reverse the current OR the field and the force reverses; reverse both and it does not; along the field: none.
D['p7-motor-effect'] = [470, () => {
  let s = title('A force on the wire');
  const pan = (x, y, cap, I, B, ask) => { const F = xp([0, 0, I], [B, 0, 0])[1], cy = y + 62; must(Math.abs(F) === 1, 'force at right angles');
    let q = t(x, y + 6, cap, { bold: 1, size: 15 }) + pole(x, cy - 30, 34, 60, B > 0 ? 'N' : 'S') + pole(x + 172, cy - 30, 34, 60, B > 0 ? 'S' : 'N');
    q += [-20, 20].map(o => dash(x + 38, cy + o, x + 168, cy + o, BLUE, 1.8) + head(x + (B > 0 ? 74 : 58), cy + o, B > 0 ? 0 : Math.PI, BLUE, 8)).join('');
    q += ask ? t(x + 126, cy + 8, '?', { size: 24, c: BRASS, bold: 1, halo: 1 }) : arrow(x + 103, cy - 15 * F, x + 103, cy - 46 * F, BRASS, 4.6, 13) + t(x + 114, cy - 36 * F + 5, 'force', { size: 14, c: BRASS, bold: 1, halo: 1 });
    q += blank(circ(x + 103, cy, 12)) + pth(circ(x + 103, cy, 12), RED, 2.8) + (I > 0 ? dot(x + 103, cy, 4, RED) : line(x + 97, cy - 6, x + 109, cy + 6, RED, 2.6) + line(x + 97, cy + 6, x + 109, cy - 6, RED, 2.6)); return q; };
  must(xp([0, 0, 1], [1, 0, 0])[1] === 1, 'current towards you, field to the right: force up');
  s += pan(20, 60, 'To start with', 1, 1) + pan(254, 60, 'Current reversed', -1, 1) + pan(20, 196, 'Field reversed', 1, -1) + pan(254, 196, 'Both reversed: which way?', -1, -1, 1);   // a question in the lesson, so its answer is not drawn
  s += pth(circ(29, 336, 9), RED, 2.4) + dot(29, 336, 3, RED) + t(46, 341, 'current towards you', { size: 15 }) + pth(circ(263, 336, 9), RED, 2.4) + line(258, 331, 268, 341, RED, 2.2) + line(258, 341, 268, 331, RED, 2.2) + t(280, 341, 'current away from you', { size: 15 });
  s += dash(20, 358, 460, 358, FNT, 1.4) + t(20, 384, 'Current along the field: no force', { bold: 1, size: 15 }) + pole(300, 366, 28, 34, 'N', 15) + pole(432, 366, 28, 34, 'S', 15) + line(334, 383, 426, 383, RED, 4) + head(386, 383, 0, RED, 10);
  return s + t(20, 424, 'The force is at right angles to both the current') + t(20, 446, 'and the field.');
}];

// MUST SHOW: B = 0.2 T, I = 3 A, l = 0.5 m gives 0.3 N; doubling any one of the three doubles the force.
D['p7-force-bil'] = [460, () => {
  must(Math.abs(0.2 * 3 * 0.5 - 0.3) < 1e-9, 'BIl'); must(xp([1, 0, 0], [0, 0, -1])[1] === 1, 'current right, field away: force up');
  let s = title('The force on a wire: F = B I l'); const x0 = 130, x1 = 350, y = 158;
  s += pth(rect(x0, 78, x1 - x0, 130), BLUE, 1.8, 'none', 'stroke-dasharray="6 5"'); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const X = x0 + 20 + i * 36, Y = 96 + j * 32; if (j !== 2 && (Y > 150 || X < 220 || X > 300)) s += line(X - 5, Y - 5, X + 5, Y + 5, BLUE, 1.8) + line(X - 5, Y + 5, X + 5, Y - 5, BLUE, 1.8); }
  s += line(40, y, 440, y, INK, 8) + line(40, y, 440, y, BRASS, 4.6) + head(86, y, 0, PAPER, 15) + head(84, y, 0, RED, 12) + arrow(240, y - 8, 240, 92, BRASS, 5, 14) + t(254, 116, '0.3 N', { bold: 1, c: BRASS, halo: 1 });
  s += t(40, 140, '3 A', { bold: 1, c: RED }) + t(364, 96, '0.2 T, field', { size: 15, c: BLUE, bold: 1 }) + t(364, 115, 'going away', { size: 15, c: BLUE }) + t(364, 134, 'from you', { size: 15, c: BLUE });
  s += both(x0, 222, x1, 222, INK, 2) + t(240, 242, '0.5 m in the field', { mid: 1, size: 15, bold: 1 }) + t(20, 272, 'force = 0.2 × 3 × 0.5 = 0.3 N', { bold: 1 });
  s += dash(20, 290, 460, 290, FNT, 1.4) + t(20, 316, 'Double any one of them: double the force', { bold: 1 });
  [['to start with', 1], ['twice the current', 2], ['twice the field', 2], ['twice the length', 2]].forEach(([a, k], i) => { const Y = 330 + i * 27; s += t(20, Y + 15, a, { size: 15 }) + box(168, Y, 100 * k, 19, BRH) + t(178 + 100 * k, Y + 15, k === 1 ? '0.3 N' : '0.6 N', { size: 15, bold: 1, c: BRASS }); });
  return s;
}];

// MUST SHOW: twice as fast, a stronger magnet, twice the turns: each gives more; what sets the direction.
D['p7-induced-pd'] = [482, () => {
  let s = title('Getting a bigger potential difference') + t(330, 62, 'potential difference', { size: 14, end: 0, c: RED });
  const row = (y, a, v, n, strong, pd) => { let q = t(20, y - 32, a, { bold: 1, size: 15 }) + coilBack(222, y, n, 10, 25) + magnet(84, y - 13, 116, 26, 'S', strong ? 2.6 : 5.5) + coilFront(222, y, n, 10, 25);
    return q + arrow(76 - v, y, 76, y, INK, 4, 11) + box(330, y - 10, pd, 20, RT); };
  s += row(112, 'To start with', 26, 4, 0, 52) + row(192, 'Move it faster', 54, 4, 0, 104) + row(272, 'Use a stronger magnet', 26, 4, 1, 104) + row(352, 'Use more turns on the coil', 26, 8, 0, 104);
  s += dash(20, 390, 460, 390, FNT, 1.4) + t(20, 416, 'Pull it out, or turn it round: the current reverses.', { size: 15, bold: 1 }) + t(20, 440, 'The induced current makes its own field. That field', { size: 15 }) + t(20, 460, 'pushes back against the magnet going in.', { size: 15 });
  return s;
}];

// a small transformer: core, np and ns turns drawn (not the real numbers)
const trans = (x, y, a, b) => { const O = rect(x, y, 150, 104), I = rect(x + 32, y + 28, 86, 48); let s = blank(O) + hatch(O, [x, y, x + 150, y + 104], { a: 0, gap: 5, c: FNT, w: 1.2 }) + blank(I) + pth(I, INK, 2) + pth(O, INK, 2.4);
  const wind = (xa, xb, n, c, side) => { const g = 44 / Math.max(1, n - 1), y0 = y + 52 - (n > 1 ? 22 : 0), out = side < 0 ? xa - 4 : xb + 4, far = side < 0 ? xa - 34 : xb + 34, ends = `M${out} ${r1(y0 + 2)} H${far} M${out} ${r1(y0 + (n - 1) * g + 2)} H${far}`; let q = pth(ends, c, 2.6); for (let k = 0; k < n; k++) { const Y = y0 + k * g, d = `M${xa - 4} ${r1(Y + 2)} C${xa + 6} ${r1(Y + 5)} ${xb - 6} ${r1(Y + 5)} ${xb + 4} ${r1(Y + 2)}`; q += pth(d, INK, n > 8 ? 4.4 : 6) + pth(d, c, n > 8 ? 2.8 : 3.8); } return q; };
  return s + wind(x, x + 32, a, RED, -1) + wind(x + 118, x + 150, b, BLUE, 1); };

// MUST SHOW: 100 : 1000 with 230 V gives 2300 V; 500 : 25 with 4000 V gives 200 V; the same p.d. on every turn.
D['p7-transformer-turns'] = [458, () => {
  must(230 / 100 === 2300 / 1000 && 230 / 1000 === 23 / 100, 'turns ratio');
  let s = title('More turns, more potential difference');
  const row = (y, a, n1, n2, v1, v2, d1, d2, each) => t(20, y, a, { bold: 1 }) + trans(165, y + 14, d1, d2) + t(20, y + 60, `${n1} turns`, { size: 15, c: RED }) + t(20, y + 82, v1, { bold: 1, c: RED, size: 18 }) + t(460, y + 60, `${n2} turns`, { size: 15, c: BLUE, end: 1 }) + t(460, y + 82, v2, { bold: 1, c: BLUE, size: 18, end: 1 }) + t(240, y + 140, each, { mid: 1, size: 15, c: BRASS, bold: 1 });
  s += row(68, 'Step-up: more turns on the secondary', 100, 1000, '230 V', '2300 V', 2, 11, '2.3 V on every turn, both sides') + dash(20, 224, 460, 224, FNT, 1.4) + row(252, 'Step-down: fewer turns on the secondary', 1000, 100, '230 V', '23 V', 11, 2, '0.23 V on every turn, both sides');
  return s + t(20, 420, 'Red: the primary coil. Blue: the secondary coil.', { size: 15 }) + t(20, 442, 'Not every turn is drawn.', { size: 14, c: MUTED });
}];

// MUST SHOW: 230 V x 2 A = 23 V x 20 A = 460 W, as two rectangles of equal area; step-up x50 with the current ÷50.
D['p7-transformer-power'] = [452, () => {
  must(230 * 2 === 23 * 20 && 230 * 20 === 11500 * 0.4, 'power'); let s = title('Power in = power out'); const vy = 0.7, ix = 11, b = 252;   // to scale: 0.7 px a volt, 11 px an amp
  s += t(20, 64, 'Stepping down, for a heater', { bold: 1 }) + box(76, b - 230 * vy, 2 * ix, 230 * vy, RT) + t(70, b - 80, '230 V', { end: 1, size: 15, bold: 1, c: RED }) + t(87, b + 20, '2 A', { mid: 1, size: 15, bold: 1, c: RED });
  s += box(226, b - 23 * vy, 20 * ix, 23 * vy, BT) + t(220, b - 2, '23 V', { end: 1, size: 15, bold: 1, c: BLUE }) + t(336, b + 20, '20 A', { mid: 1, size: 15, bold: 1, c: BLUE });
  s += t(114, b - 128, 'primary', { size: 15, c: RED }) + t(114, b - 108, '460 W', { bold: 1 }) + t(336, b - 48, 'secondary', { mid: 1, size: 15, c: BLUE }) + t(336, b - 28, '460 W', { bold: 1, mid: 1 }) + line(66, b, 118, b, INK, 2.2) + line(216, b, 456, b, INK, 2.2);
  s += t(20, 306, 'The areas are equal: potential difference × current.', { size: 15 }) + dash(20, 322, 460, 322, FNT, 1.4) + t(20, 348, 'Stepping up', { bold: 1 });
  s += t(20, 376, '230 V', { bold: 1, c: RED }) + arrow(80, 371, 130, 371, INK, 2.4) + t(142, 376, '11,500 V', { bold: 1, c: BLUE }) + t(250, 376, '50 times bigger', { size: 15 }) + t(20, 402, '20 A', { bold: 1, c: RED }) + arrow(80, 397, 130, 397, INK, 2.4) + t(142, 402, '0.4 A', { bold: 1, c: BLUE }) + t(250, 402, '50 times smaller', { size: 15 });
  return s + t(20, 436, 'For a transformer that is 100% efficient.', { size: 15, c: MUTED });
}];

// MUST SHOW: step-up, cables at high p.d. and low current, step-down, home; half the current = a quarter of the heat lost.
D['p7-high-pd'] = [452, () => {
  let s = title('Low current, less heat lost'); const gy = 176, pyl = x => pth(`M${x - 14} ${gy} L${x} 84 L${x + 14} ${gy} M${x - 9} 146 H${x + 9} M${x - 5} 118 H${x + 5} M${x - 22} 104 H${x + 22}`, INK, 2);
  const tr = (x, a, b) => box(x, 134, 40, 42, FNT, { a: 0, gap: 5 }) + pth(circ(x + 14, 155, 9), a, 3) + pth(circ(x + 26, 155, 9), b, 3);
  s += ground(20, 460, gy) + face(`M22 ${gy} V128 L42 116 V128 L62 116 V${gy} Z`, [{ a: 90, gap: 5, c: BRH, box: [22, 116, 62, gy] }], 2.2) + face(`M46 124 L48 88 H56 L58 118 Z`, [{ a: 90, gap: 4, c: BRH, box: [46, 88, 58, 124] }], 2) + tr(84, RED, BLUE) + pyl(176) + pyl(290) + tr(342, BLUE, RED) + face(`M404 ${gy} V140 L430 116 L456 140 V${gy} Z`, [{ a: 45, gap: 6, c: BRH, box: [404, 116, 456, gy] }], 2.2) + box(424, 152, 13, 24, null, { w: 1.8 });
  s += line(62, 160, 84, 160, RED, 2.6) + line(382, 160, 404, 160, RED, 2.6) + pth(`M112 146 Q126 110 154 104 M198 104 Q233 122 268 104 M312 104 Q340 110 354 146`, BLUE, 2.6);
  s += t(104, 204, 'step-up', { mid: 1, size: 15, bold: 1 }) + t(362, 204, 'step-down', { mid: 1, size: 15, bold: 1 }) + t(233, 70, 'high potential difference, low current', { mid: 1, size: 15, bold: 1, c: BLUE }) + t(434, 204, 'homes', { mid: 1, size: 15 });
  s += dash(20, 222, 460, 222, FNT, 1.4) + t(20, 248, 'Heat lost in the cables', { bold: 1 }) + box(40, 268, 80, 80, RT) + line(80, 268, 80, 348, INK, 1.8) + line(40, 308, 120, 308, INK, 1.8) + box(264, 308, 40, 40, RT) + t(134, 304, 'current: I', { size: 15 }) + t(134, 324, 'heat lost: 4', { size: 15, bold: 1, c: RED }) + t(318, 324, 'current: ½I', { size: 15 }) + t(318, 344, 'heat lost: 1', { size: 15, bold: 1, c: RED });
  return s + t(20, 380, 'Power lost = I²R. Half the current loses only') + t(20, 402, 'a quarter as much heat.') + t(20, 434, 'Same power: higher potential difference, less current.', { bold: 1, size: 15 });
}];
write(fs, path, D, 'P7 diagrams written');
