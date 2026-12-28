#!/usr/bin/env node
// P5 Forces, the pictures added on 2026-12-28. node tools/draw-p5-more-diagrams.js writes diagrams/physics/p5-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. (The older ones: draw-p5-diagrams.js.)
// Red = force. Blue = velocity, motion or water. Brass = objects and energy.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, GREY, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, blank, face, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.45)', FNT = 'rgba(245,240,232,0.3)';
const D = {};
const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)} L${r1(x + w)} ${r1(y)} L${r1(x + w)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`;
const box = (x, y, w, h, c, o = {}) => face(rect(x, y, w, h), c ? [{ a: o.a ?? 45, gap: o.gap || 5, c, w: 1.5 }] : [], o.w ?? 2.2);
const dot = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const ball = (x, y, r, c = BRH, w = 2.4) => blank(circ(x, y, r)) + hatch(circ(x, y, r), [x - r, y - r, x + r, y + r], { a: 45, gap: Math.max(3.2, r / 5), c, w: 1.4 }) + pth(circ(x, y, r), INK, w);
const ground = (x0, x1, y) => line(x0, y, x1, y, INK, 2.6) + hatch(rect(x0, y, x1 - x0, 9), [x0, y, x1, y + 9], { a: 45, gap: 7, c: INKH, w: 1.4 });
// the car from the Energy pictures; left = facing left
const car = (x, y, k = 1, left = 0, c = BRH) => { const p = (a, b) => [x + (left ? 126 - a : a) * k, y + b * k];
  return face(poly([[0, -12], [4, -26], [28, -30], [44, -48], [84, -48], [104, -30], [124, -25], [126, -12]].map(q => p(...q))) + ' Z', [{ a: 0, gap: 4, c, w: 1.4 }])
    + face(poly([[36, -31], [48, -44], [62, -44], [62, -31]].map(q => p(...q))) + ' Z', [], 1.6) + face(poly([[67, -31], [67, -44], [81, -44], [95, -31]].map(q => p(...q))) + ' Z', [], 1.6)
    + [28, 98].map(a => blank(circ(...p(a, -11), 11 * k)) + pth(circ(...p(a, -11), 11 * k), INK, 2.6) + pth(circ(...p(a, -11), 4.5 * k), INK, 1.8)).join(''); };
const spring = (x, y0, y1, n, a = 14) => { const lead = 8, L = (y1 - y0 - 2 * lead) / (2 * n), P = [[x, y0], [x, y0 + lead]]; for (let i = 0; i < 2 * n; i++) P.push([x + (i % 2 ? -a : a), y0 + lead + L * (i + 0.5)]); P.push([x, y1 - lead], [x, y1]); return pth(poly(P), BRASS, 2.8); };
const springH = (x0, x1, y, n, a = 13) => { const lead = 8, L = (x1 - x0 - 2 * lead) / (2 * n), P = [[x0, y], [x0 + lead, y]]; for (let i = 0; i < 2 * n; i++) P.push([x0 + lead + L * (i + 0.5), y + (i % 2 ? -a : a)]); P.push([x1 - lead, y], [x1, y]); return pth(poly(P), BRASS, 2.8); };
const trolley = (x, y, n = 1, w = 70) => { let s = ''; for (let i = 0; i < n; i++) s += box(x, y - 34 - i * 24, w, 22, BRH, { a: i % 2 ? -45 : 45 }); return s + [16, w - 16].map(a => blank(circ(x + a, y - 7, 7)) + pth(circ(x + a, y - 7, 7), INK, 2.2)).join(''); };
const sub = (x, y, a, b) => t(x, y - 7, a, { c: BLUE, bold: 1, size: 16 }) + t(x + 10, y - 2, b, { c: BLUE, bold: 1, size: 12 });
// a simple standing figure, side on: feet at y, height h, both arms out to dx
const man = (x, y, h, dx) => { const k = h / 100; const L = (a, b, c, d) => line(x + a * k, y - b * k, x + c * k, y - d * k, INK, 5); return L(0, 46, -13, 0) + L(0, 46, 11, 0) + L(0, 46, 4, 80) + line(x + 4 * k, y - 74 * k, x + dx, y - 70 * k, INK, 4.4) + blank(circ(x + 6 * k, y - 91 * k, 10 * k)) + pth(circ(x + 6 * k, y - 91 * k, 10 * k), INK, 2.6); };

// MUST SHOW: both worked examples: 0 → 10 m/s over 25 m; 20 → 0 over 40 m, with the acceleration backwards.
D['p5-suvat'] = [420, () => {
  let s = title('No time needed: v² − u² = 2as');
  s += t(20, 70, 'Speeding up', { bold: 1 }) + ground(20, 460, 138) + ball(46, 122, 15) + ball(424, 122, 15) + dash(66, 122, 330, 122) + arrow(346, 122, 402, 122, BLUE, 3.6, 12) + t(20, 96, 'u = 0', { size: 15, c: BLUE, bold: 1 }) + t(456, 96, 'v = 10 m/s', { size: 15, c: BLUE, bold: 1, end: 1 }) + arrow(196, 90, 262, 90, RED, 3) + t(188, 95, 'a = 2 m/s²', { size: 15, c: RED, bold: 1, end: 1 });
  s += both(46, 162, 424, 162, MUTED, 2) + t(235, 181, 's = 25 m', { mid: 1, size: 15, bold: 1 });
  s += t(20, 226, 'Braking', { bold: 1 }) + ground(20, 460, 304) + car(24, 304, 0.8) + car(350, 304, 0.8) + arrow(132, 282, 196, 282, BLUE, 3.6, 12) + t(20, 252, 'u = 20 m/s', { size: 15, c: BLUE, bold: 1 }) + t(456, 252, 'v = 0', { size: 15, c: BLUE, bold: 1, end: 1 }) + arrow(262, 246, 196, 246, RED, 3) + t(270, 251, 'a = −5 m/s²', { size: 15, c: RED, bold: 1 });
  s += both(76, 328, 402, 328, MUTED, 2) + t(239, 347, 's = 40 m', { mid: 1, size: 15, bold: 1 });
  return s + t(20, 386, 'The minus sign means the acceleration points') + t(20, 408, 'backwards: the car is slowing down.');
}];

// MUST SHOW: the lesson's four contact and three non-contact forces.
D['p5-contact-forces'] = [440, () => {
  let s = title('Touching, or not touching'); const cap = (x, y, a, b) => t(x, y, a, { mid: 1, size: 14 }) + (b ? t(x, y + 17, b, { mid: 1, size: 14 }) : '');
  s += box(20, 52, 440, 176, null, { w: 1.6 }) + t(34, 77, 'Contact: the objects touch', { bold: 1, c: BRASS }) + box(20, 242, 440, 152, null, { w: 1.6 }) + t(34, 267, 'Non-contact: a force across a gap', { bold: 1, c: BLUE });
  s += box(52, 136, 42, 34, BRH) + ground(30, 118, 170) + arrow(76, 164, 34, 164, RED, 3.4, 10) + cap(74, 200, 'friction');
  s += face('M148 126 Q182 84 216 126 Q205 118 199 126 Q190 118 182 126 Q174 118 165 126 Q159 118 148 126 Z', [{ a: 45, gap: 5, c: BRH }], 2) + [148, 216].map(x => line(x, 126, 182, 160, INK, 1.5)).join('') + dot(182, 164, 5, INK) + arrow(222, 160, 222, 112, RED, 3.4, 10) + cap(182, 200, 'air resistance');
  s += line(262, 94, 326, 94, INK, 3) + hatch(rect(262, 86, 64, 8), [262, 86, 326, 94], { a: 45, gap: 6, c: INKH }) + line(294, 94, 294, 142, INK, 2) + box(280, 142, 28, 26, BRH) + arrow(306, 138, 306, 102, RED, 3.4, 10) + cap(294, 200, 'tension');
  s += box(376, 132, 52, 14, BRH, { a: 0, gap: 4 }) + ground(358, 446, 147) + arrow(402, 130, 402, 90, RED, 3.4, 10) + cap(402, 184, 'normal', 'contact force');
  s += ball(94, 326, 24, BT) + ball(94, 282, 6, BRH, 1.8) + arrow(112, 280, 112, 304, RED, 3, 9) + cap(94, 374, 'gravitational');
  s += ball(212, 314, 14, RT) + ball(270, 314, 14, BT) + t(212, 320, '+', { mid: 1, bold: 1, halo: 1 }) + t(270, 320, '−', { mid: 1, bold: 1, halo: 1 }) + arrow(229, 314, 240, 314, RED, 3, 7) + arrow(253, 314, 242, 314, RED, 3, 7) + cap(241, 374, 'electrostatic');
  const mag = (x, a, b) => box(x, 302, 22, 24, a === 'N' ? RT : BT) + box(x + 22, 302, 22, 24, b === 'N' ? RT : BT) + t(x + 11, 319, a, { mid: 1, bold: 1, size: 14, halo: 1 }) + t(x + 33, 319, b, { mid: 1, bold: 1, size: 14, halo: 1 });
  s += mag(336, 'N', 'S') + mag(404, 'N', 'S') + arrow(358, 292, 380, 292, RED, 3, 8) + arrow(426, 292, 404, 292, RED, 3, 8) + cap(392, 374, 'magnetic');
  return s + t(20, 424, 'Either way, each object feels a force.');
}];

// MUST SHOW: 2F gives 2a; 2m gives half a. Arrow lengths to scale.
D['p5-force-mass-acceleration'] = [420, () => {
  let s = title('Newton’s Second Law: F = ma');
  const row = (y, a, n, f, acc, fl, al) => { s += t(20, y - 74, a, { bold: 1, size: 15 }) + ground(20, 300, y) + trolley(40, y, n) + arrow(112, y - 23, 112 + f, y - 23, RED, 4.4, 13) + t(118, y - 36, fl, { c: RED, bold: 1, size: 15 }) + arrow(330, y - 24, 330 + acc, y - 24, BLUE, 4, 12) + t(330, y - 38, al, { c: BLUE, bold: 1, size: 15 }); };
  row(142, 'To start with', 1, 56, 48, 'F', 'a'); row(252, 'Double the force', 1, 112, 96, '2F', '2a'); row(362, 'Double the mass', 2, 56, 24, 'F', '½a');
  return s + t(20, 406, 'More force: more acceleration. More mass: less.');
}];

// MUST SHOW: equal, opposite, on different objects: person and wall, engine and gas.
D['p5-third-law'] = [410, () => {
  let s = title('Two forces, on two different objects');
  s += t(20, 68, 'Pushing a wall', { bold: 1 }) + box(176, 82, 26, 166, INKH, { gap: 6 }) + ground(20, 210, 248) + man(108, 248, 132, 66) + arrow(150, 118, 196 + 26, 118, RED, 4, 12) + arrow(128, 176, 60, 176, BLUE, 4, 12);
  s += t(20, 276, 'you push the wall', { size: 15, c: RED, bold: 1 }) + t(20, 297, 'the wall pushes you', { size: 15, c: BLUE, bold: 1 }) + dash(244, 56, 244, 312, FNT, 1.4);
  s += t(262, 68, 'A rocket', { bold: 1 }) + face('M340 176 V118 Q340 92 356 78 Q372 92 372 118 V176 Z', [{ a: 90, gap: 5, c: BRH }], 2.4) + face('M340 150 L324 182 L340 176 Z', [], 2.2) + face('M372 150 L388 182 L372 176 Z', [], 2.2) + pth(circ(356, 114, 7), INK, 2.2) + [344, 356, 368].map((x, i) => pth(`M${x} 182 q${(i - 1) * 6 - 4} 16 ${(i - 1) * 6} 30 q4 14 ${(i - 1) * 6} 28`, GREY, 2.2)).join('');
  s += arrow(408, 160, 408, 98, BLUE, 4, 12) + arrow(408, 186, 408, 248, RED, 4, 12) + t(262, 276, 'engine pushes gas down', { size: 15, c: RED, bold: 1 }) + t(262, 297, 'gas pushes engine up', { size: 15, c: BLUE, bold: 1 });
  return s + t(20, 346, 'Equal in size, opposite in direction, same type.') + t(20, 368, 'They act on different objects, so they') + t(20, 390, 'cannot cancel out.');
}];

// MUST SHOW: 10 m and 16 m to scale at 20 m/s; the ruler-drop test.
D['p5-reaction-time'] = [420, () => {
  let s = title('Slower reaction, further travelled'); const k = 24, x = 20;
  s += t(20, 66, 'At 20 m/s, before the brakes even start:', { size: 15 });
  [['Alert: 0.5 s', 0.5, 10, BT], ['Tired: 0.8 s', 0.8, 16, RT]].forEach(([a, , d, c], i) => { const y = 88 + i * 66; s += t(x, y + 8, a, { bold: 1, size: 15 }) + box(x, y + 18, d * k, 24, c, { a: i ? -45 : 45 }) + t(x + d * k + 10, y + 36, `${d} m`, { bold: 1, c: i ? RED : BLUE }); });
  s += dash(20, 226, 460, 226, FNT, 1.4) + t(20, 254, 'Testing it: the ruler drop', { bold: 1 });
  s += box(66, 268, 20, 104, null, { w: 2 }) + Array.from({ length: 12 }, (_, i) => line(66, 276 + i * 8, i % 5 ? 72 : 76, 276 + i * 8, INK, 1.3)).join('') + arrow(108, 282, 108, 316, RED, 3) + pth('M20 366 H42 Q58 366 62 356 M20 386 H40 Q54 388 62 372 M126 366 H112 Q96 366 90 356 M126 386 H112 Q98 388 90 372', INK, 2.4);
  s += t(160, 292, 'Someone lets go of the ruler.', { size: 15 }) + t(160, 314, 'You catch it.', { size: 15 }) + t(160, 344, 'The further it falls, the longer', { size: 15, bold: 1 }) + t(160, 365, 'your reaction time.', { size: 15, bold: 1 });
  return s + t(160, 396, 'Repeat it and find the mean.', { size: 15 });
}];

// MUST SHOW: 14, 55 and 75 m to one scale; 30 → 60 mph is four times.
D['p5-braking-distance'] = [396, () => {
  let s = title('Braking distance grows with speed²'); const k = 4.9, x = 20;
  [['30 mph', 14], ['60 mph', 55], ['70 mph', 75]].forEach(([a, d], i) => { const y = 66 + i * 64; s += t(x, y + 6, a, { bold: 1 }) + box(x, y + 14, d * k, 24, RT, { a: -45 }) + (i < 2 ? t(x + d * k + 10, y + 32, `about ${d} m`, { bold: 1, c: RED }) : t(x + d * k - 10, y + 32, `about ${d} m`, { bold: 1, end: 1, halo: 1 })); });
  s += t(20, 268, 'Twice the speed: about four times the distance.', { bold: 1, size: 15 }) + dash(20, 284, 460, 284, FNT, 1.4) + t(20, 310, 'Longer still if:', { bold: 1, size: 15 });
  s += [['wet or icy road', 34], ['worn tyres', 188], ['worn or hot brakes', 306]].map(([a, X]) => dot(X, 331, 4, RED) + t(X + 10, 336, a, { size: 15 })).join('');
  return s + t(20, 376, 'Less grip or weaker brakes: less braking force.');
}];

// MUST SHOW: kinetic falls as thermal grows; total bar the same length (steady braking: halves at half distance).
D['p5-braking-energy'] = [392, () => {
  let s = title('Where the car’s energy goes'); const W = 192, X = 252;
  [['Brakes go on', 0, 1, 56], ['Halfway', 0.5, 0.5, 40], ['Stopped', 1, 0, 0]].forEach(([a, h, k, v], i) => { const y = 118 + i * 88; s += ground(20, 222, y) + car(28 + i * 26, y, 0.82) + (v ? arrow(136 + i * 26, y - 22, 136 + i * 26 + v, y - 22, BLUE, 3.4, 11) : '') + t(X, y - 40, a, { bold: 1, size: 15 }); let x = X; if (k) { s += box(x, y - 30, W * k, 24, RT, { a: -45 }); x += W * k; } if (h) s += box(x, y - 30, W * h, 24, BRH, { a: 90 }); });
  s += box(20, 326, 16, 14, RT, { a: -45, gap: 4, w: 1.6 }) + t(44, 338, 'kinetic energy of the car', { size: 15, c: RED }) + box(250, 326, 16, 14, BRH, { a: 90, gap: 4, w: 1.6 }) + t(274, 338, 'thermal: brakes get hot', { size: 15, c: BRASS });
  return s + t(20, 374, 'Friction does the work. Too much heat: brake fade.');
}];

// MUST SHOW: p = mv with the lesson's car; the same car the other way is negative.
D['p5-momentum'] = [346, () => {
  let s = title('Momentum has a direction');
  s += ground(20, 460, 128) + car(36, 128, 1) + arrow(176, 98, 252, 98, BLUE, 4, 13) + t(176, 82, '20 m/s', { c: BLUE, bold: 1, size: 15 }) + t(284, 92, '+30,000 kg m/s', { bold: 1 }) + t(284, 113, '1500 × 20', { size: 15, c: MUTED });
  s += ground(20, 460, 250) + car(318, 250, 1, 1) + arrow(304, 220, 228, 220, BLUE, 4, 13) + t(248, 204, '20 m/s', { c: BLUE, bold: 1, size: 15 }) + t(24, 214, '−30,000 kg m/s', { bold: 1 }) + t(24, 235, 'the other way: minus', { size: 15, c: MUTED });
  s += t(36, 70, 'mass 1500 kg', { size: 15 });
  return s + t(20, 304, 'p = mv. Going right is plus, so going left is minus.') + t(20, 328, 'Add them together: the total is zero.');
}];

// MUST SHOW: collision before and after with the same total; explosion 0 → equal and opposite.
D['p5-momentum-conserved'] = [446, () => {
  let s = title('Total before = total after');
  s += t(20, 68, 'A collision', { bold: 1 }) + t(20, 96, 'before', { size: 14, c: MUTED }) + ground(76, 460, 132) + trolley(96, 132) + trolley(300, 132, 2) + arrow(170, 109, 224, 109, BLUE, 3.8, 12) + sub(176, 98, 'u', '1') + arrow(374, 109, 398, 109, BLUE, 3.8, 10) + sub(376, 98, 'u', '2');
  s += t(20, 186, 'after', { size: 14, c: MUTED }) + ground(76, 460, 222) + trolley(170, 222) + trolley(300, 222, 2) + arrow(244, 199, 262, 199, BLUE, 3.8, 9) + sub(244, 188, 'v', '1') + arrow(374, 199, 416, 199, BLUE, 3.8, 12) + sub(376, 188, 'v', '2') + t(76, 256, 'Add up mass × velocity: the same total.', { bold: 1, size: 15 });
  s += dash(20, 272, 460, 272, FNT, 1.4) + t(20, 300, 'An explosion', { bold: 1 }) + ground(76, 460, 378) + trolley(120, 378) + trolley(320, 378) + arrow(116, 356, 62, 356, BLUE, 4, 13) + arrow(394, 356, 448, 356, BLUE, 4, 13) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => line(255 + 10 * Math.cos(rad(a)), 354 + 10 * Math.sin(rad(a)), 255 + 22 * Math.cos(rad(a)), 354 + 22 * Math.sin(rad(a)), RED, 2.8)).join('');
  s += t(155, 332, '−p', { mid: 1, bold: 1, c: BLUE }) + t(355, 332, '+p', { mid: 1, bold: 1, c: BLUE }) + t(255, 326, 'total 0', { mid: 1, bold: 1, size: 15 });
  return s + t(20, 414, 'Still at first: total 0. They fly apart with equal and') + t(20, 435, 'opposite momentum, so the total is still 0.');
}];

// MUST SHOW: two rectangles of equal area on one pair of axes: 4 × 1 and 1 × 4.
D['p5-impact-time'] = [404, () => {
  let s = title('Longer impact, smaller force'); const ox = 60, oy = 262, u = 44;
  s += box(ox, oy - 4 * u, u, 4 * u, RT, { a: -45 }) + box(ox + u + 26, oy - u, 4 * u, u, BT, { a: 45 }) + arrow(ox, oy, ox, 62, INK, 2.4, 9) + arrow(ox, oy, 462, oy, INK, 2.4, 9) + t(20, 60, 'force', { size: 15 }) + t(456, oy + 21, 'time', { end: 1, size: 15 });
  s += t(ox + u + 14, 100, 'Hard surface:', { bold: 1, c: RED, size: 15 }) + t(ox + u + 14, 121, 'big force, short time', { size: 15 }) + t(ox + u + 26, 186, 'Air bag, crash mat, crumple zone:', { bold: 1, c: BLUE, size: 15 }) + t(ox + u + 26, 207, 'small force, long time', { size: 15 });
  return s + t(20, 312, 'The areas are equal: force × time is the same.') + t(20, 334, 'So the change in momentum is the same too.') + t(20, 372, 'Make the time longer, and the force is smaller.', { bold: 1, size: 15 });
}];

// MUST SHOW: 10 kg everywhere; 98 N, 16 N, about 0.
D['p5-mass-weight'] = [364, () => {
  let s = title('Same mass, different weight');
  const spot = (cx, name, g, w, len, body) => { s += t(cx, 70, name, { mid: 1, bold: 1 }) + t(cx, 90, g, { mid: 1, size: 14, c: MUTED }) + body + box(cx - 24, 128, 48, 40, BRH) + t(cx, 154, '10 kg', { mid: 1, bold: 1, size: 14, halo: 1 }) + (len ? arrow(cx, 170, cx, 170 + len, RED, 4.4, len > 30 ? 13 : 9) : '') + t(cx, 298, w, { mid: 1, bold: 1, c: RED, size: 18 }); };
  spot(88, 'Earth', 'g = 9.8 N/kg', '98 N', 88, '') ; spot(240, 'the Moon', 'g is about 1.6 N/kg', '16 N', 15, ''); spot(392, 'deep space', 'g is about 0', 'about 0 N', 0, [[352, 112], [440, 108], [360, 196], [432, 206], [398, 232], [344, 160]].map(([x, y]) => dot(x, y, 2.4, BRASS)).join(''));
  s += ground(28, 148, 268) + ground(180, 300, 268) + dash(164, 60, 164, 304, FNT, 1.4) + dash(316, 60, 316, 304, FNT, 1.4);
  return s + t(20, 336, 'The arrows are to scale. W = mg:') + t(20, 356, 'mass stays at 10 kg, but the pull of gravity changes.', { size: 15 });
}];

// MUST SHOW: field lines pointing at the centre, closer together near the planet; the pull weaker further out.
D['p5-gravity-field'] = [410, () => {
  let s = title('A gravitational field'); const cx = 176, cy = 200;
  for (let i = 0; i < 12; i++) { const a = rad(i * 30 + 15), c = Math.cos(a), n = Math.sin(a); s += line(cx + 146 * c, cy + 146 * n, cx + 50 * c, cy + 50 * n, MUTED, 1.8) + head(cx + 92 * c, cy + 92 * n, a + Math.PI, MUTED, 9); }
  s += ball(cx, cy, 44, BT) + t(cx, cy + 6, 'Earth', { mid: 1, bold: 1, halo: 1 });
  s += box(cx + 52, cy - 9, 18, 18, BRH, { gap: 4 }) + box(cx + 126, cy - 9, 18, 18, BRH, { gap: 4 });
  s += leader(338, 120, cx + 66, cy - 12) + t(344, 116, 'near: lines close', { size: 15 }) + t(344, 136, 'together, a', { size: 15 }) + t(344, 156, 'strong pull', { size: 15, bold: 1 }) + leader(338, 230, cx + 146, cy + 4) + t(344, 228, 'far: lines spread', { size: 15 }) + t(344, 248, 'out, a weaker', { size: 15 }) + t(344, 268, 'pull', { size: 15, bold: 1 });
  return s + t(20, 376, 'Every object with mass has a field around it.') + t(20, 398, 'The arrows show which way a mass is pulled.');
}];

// MUST SHOW: velocity along the tangent, gravity to the centre, the straight path it would take without gravity.
D['p5-orbit'] = [424, () => {
  let s = title('An orbit: falling, but always missing'); const cx = 180, cy = 212, R = 124;
  s += pth(circ(cx, cy, R), MUTED, 2, 'none', 'stroke-dasharray="6 6"') + ball(cx, cy, 40, BT) + t(cx, cy + 6, 'Earth', { mid: 1, bold: 1, halo: 1 });
  const at = d => [cx + R * Math.cos(rad(d)), cy + R * Math.sin(rad(d))];
  [[-90, 1], [30, 0], [150, 0]].forEach(([d]) => { const [x, y] = at(d), c = Math.cos(rad(d)), n = Math.sin(rad(d)); s += arrow(x - 13 * c, y - 13 * n, x - 60 * c, y - 60 * n, RED, 3.6, 11) + arrow(x - 13 * n, y + 13 * c, x - 72 * n, y + 72 * c, BLUE, 3.6, 11) + box(x - 9, y - 9, 18, 18, BRH, { gap: 4 }); });
  s += dash(cx + 76, cy - R, 452, cy - R, BLUE, 1.8) + t(268, 76, 'without gravity: straight on', { size: 14, c: BLUE });
  s += t(334, 150, 'velocity: along', { c: BLUE, bold: 1, size: 15 }) + t(334, 170, 'the path', { size: 15 }) + t(334, 204, 'gravity: towards', { c: RED, bold: 1, size: 15 }) + t(334, 224, 'the centre', { size: 15 });
  return s + t(20, 390, 'Gravity keeps turning the velocity, so the') + t(20, 412, 'direction changes but the speed stays the same.');
}];

// MUST SHOW: two or more forces in each; elastic and inelastic.
D['p5-shape-change'] = [424, () => {
  let s = title('It takes more than one force');
  s += t(20, 74, 'Stretch', { bold: 1 }) + springH(186, 366, 69, 8) + arrow(182, 69, 122, 69, RED, 4, 12) + arrow(370, 69, 430, 69, RED, 4, 12);
  s += t(20, 142, 'Compress', { bold: 1 }) + springH(226, 326, 137, 8) + arrow(162, 137, 222, 137, RED, 4, 12) + arrow(390, 137, 330, 137, RED, 4, 12);
  s += t(20, 214, 'Bend', { bold: 1 }) + pth('M150 204 Q276 246 402 204', INK, 9) + pth('M150 204 Q276 246 402 204', BRASS, 4.6) + arrow(276, 172, 276, 214, RED, 4, 12) + arrow(160, 256, 160, 217, RED, 4, 12) + arrow(392, 256, 392, 217, RED, 4, 12);
  s += dash(20, 274, 460, 274, FNT, 1.4) + t(20, 302, 'Then let go:', { bold: 1 }) + t(20, 332, 'Elastic', { bold: 1, c: BLUE, size: 15 }) + springH(104, 194, 327, 8, 10) + t(214, 332, 'goes back to its first length', { size: 15 }) + t(20, 368, 'Inelastic', { bold: 1, c: RED, size: 15 }) + springH(104, 254, 363, 8, 10) + t(270, 368, 'stays stretched', { size: 15 });
  return s + t(20, 408, 'With only one force, it would just move off.');
}];

// MUST SHOW: 0, 2, 4 N → 0, 0.04, 0.08 m, to scale; k = 50 N/m.
D['p5-force-extension-springs'] = [420, () => {
  let s = title('Double the force, double the stretch'); const y0 = 78, n = 96, X = [80, 206, 346];
  s += box(36, 62, 358, 16, BRH, { gap: 5 });
  X.forEach((x, i) => { const y1 = y0 + n + i * 44; s += spring(x, y0, y1, 6) + (i ? Array.from({ length: i }, (_, k) => box(x - 20, y1 + k * 24, 40, 24, INKH) + t(x, y1 + 17 + k * 24, '2 N', { mid: 1, size: 14, bold: 1, halo: 1 })).join('') : dot(x, y1, 3.4, INK)); });
  s += dash(80, y0 + n, 424, y0 + n); s += both(252, y0 + n + 1, 252, y0 + n + 43, RED, 2.4) + dash(206, y0 + n + 44, 258, y0 + n + 44) + both(402, y0 + n + 1, 402, y0 + n + 87, RED, 2.4) + dash(346, y0 + n + 88, 408, y0 + n + 88) + t(260, y0 + n + 27, '0.04 m', { bold: 1, c: RED, size: 14 }) + t(410, y0 + n + 50, '0.08 m', { bold: 1, c: RED, size: 14 });
  s += t(80, 338, 'no force', { mid: 1, size: 15 }) + t(206, 338, '2 N', { mid: 1, bold: 1 }) + t(346, 338, '4 N', { mid: 1, bold: 1 });
  return s + t(20, 376, 'F = ke, so k = 4 ÷ 0.08 = 50 N/m.') + t(20, 399, 'True until the limit of proportionality.');
}];

// MUST SHOW: k = 50: 0.04 m → 0.04 J, 0.08 m → 0.16 J: four blocks for one.
D['p5-spring-energy'] = [372, () => {
  let s = title('Stretch it twice as far, store four times');
  const row = (y, L, a, n, e) => { s += line(20, y - 26, 20, y + 26, INK, 3) + hatch(rect(12, y - 26, 8, 52), [12, y - 26, 20, y + 26], { a: 45, gap: 6, c: INKH }) + springH(20, L, y, 7) + arrow(L + 4, y, L + 44, y, RED, 4, 12) + t(20, y + 52, a, { bold: 1, size: 15 }); for (let k = 0; k < n; k++) s += box(290 + (k % 2) * 34, y + 17 - 34 * (k >> 1) - (n > 1 ? 0 : 17), 34, 34, BRH); s += t(372, y + 6, e, { bold: 1, c: BRASS }); };
  row(94, 130, 'extension 0.04 m', 1, '0.04 J'); row(222, 194, 'extension 0.08 m', 4, '0.16 J');
  return s + t(20, 322, 'Ee = ½ke², with k = 50 N/m.') + t(20, 345, 'e is squared: twice the extension is 2 × 2 = 4 times.');
}];

// MUST SHOW: the same 600 N on 0.02 m² (30 000 Pa) and on ten times the area (3000 Pa).
D['p5-pressure-area'] = [384, () => {
  let s = title('Same force, bigger area, less pressure');
  const side = (cx, w, a, p, c, n) => { s += arrow(cx, 66, cx, 120, RED, 6, 16) + t(cx + 14, 88, '600 N', { bold: 1, c: RED }) + box(cx - 24, 122, 48, 44, BRH) + box(cx - w / 2, 166, w, 14, BRH, { a: 0, gap: 4 }) + ground(cx - 96, cx + 96, 180) + Array.from({ length: n[0] }, (_, i) => { const x = cx - w / 2 + (i + 0.5) * w / n[0]; return arrow(x, 194, x, 194 + n[1], c, n[2], n[2] * 3); }).join('') + t(cx, 276, a, { mid: 1, size: 15 }) + t(cx, 299, p, { mid: 1, bold: 1, c, size: 17 }); };
  side(122, 40, 'area 0.02 m²', '30 000 Pa', RED, [3, 54, 3.6]); side(358, 172, 'area 0.2 m²', '3000 Pa', BLUE, [9, 18, 2.4]);
  return s + t(20, 342, 'p = F ÷ A. Spread the force over ten times the') + t(20, 364, 'area, and the pressure is ten times smaller.');
}];

// MUST SHOW: air thinning with height; a taller column above the low place than above the mountain.
D['p5-atmosphere'] = [424, () => {
  let s = title('Higher up, less air above you'); const g = 316; let q = 11; const G = () => (q = q * 16807 % 2147483647) / 2147483647;
  const P = []; let n = 0; while (P.length < 190 && n++ < 90000) { const x = 24 + G() * 432, h = Math.min(258, -Math.log(1 - G()) * 88), y = g - 6 - h; if (y < 60) continue; const top = x > 236 && x < 404 ? g - (x < 320 ? (x - 236) : (404 - x)) * 1.55 : g; if (y > top - 6) continue; if (P.every(([a, b]) => Math.hypot(a - x, b - y) > 8)) P.push([x, y]); }
  s += P.map(([x, y]) => dot(x, y, 2.5, BLUE)).join('');
  s += face(`M236 ${g} L320 ${g - 130} L404 ${g} Z`, [{ a: 45, gap: 7, c: BRH }], 2.6) + ground(20, 460, g);
  const col = (x, y) => pth(`M${x - 17} ${y} V58 M${x + 17} ${y} V58`, RED, 2.6, 'none', 'stroke-dasharray="7 5"') + line(x - 17, y, x + 17, y, RED, 4);
  s += col(110, g - 2) + col(320, g - 132);
  s += t(110, g + 32, 'sea level: high pressure', { mid: 1, size: 15, bold: 1 }) + t(340, g + 32, 'mountain top: lower', { mid: 1, size: 15, bold: 1 });
  return s + t(20, 384, 'Less air above means less weight pressing down.') + t(20, 407, 'The air gets thinner (less dense) as you go up.');
}];
write(fs, path, D, 'P5 diagrams written');
