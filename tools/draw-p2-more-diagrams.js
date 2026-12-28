#!/usr/bin/env node
// P2 Electricity, the pictures added on 2026-12-28. node tools/draw-p2-more-diagrams.js writes diagrams/physics/p2-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. (The older ones: draw-p1-p2-diagrams.js.)
// Circuits: blue = current (as in the older pictures), red = potential difference, brass = energy. Static: red = positive, blue = negative.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, blank, face, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.45)', FNT = 'rgba(245,240,232,0.3)';
const D = {};
const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)} L${r1(x + w)} ${r1(y)} L${r1(x + w)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`;
const box = (x, y, w, h, c, o = {}) => face(rect(x, y, w, h), c ? [{ a: o.a ?? 45, gap: o.gap || 5, c, w: 1.5 }] : [], o.w ?? 2.2);
const dot = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const wire = p => pth(poly(p), INK, 2.4);
// symbols, each blanking the wire under it
const gap = (x, y, w, h) => `<rect x="${r1(x - w / 2)}" y="${r1(y - h / 2)}" width="${w}" height="${h}" fill="${PAPER}"/>`;
const cell = (x, y) => gap(x, y, 12, 12) + line(x - 6, y - 17, x - 6, y + 17, INK, 2.4) + line(x + 6, y - 9, x + 6, y + 9, INK, 5.5);
const battery = (x, y) => gap(x, y, 50, 12) + [-13, 19].map(o => line(x + o + 6, y - 17, x + o + 6, y + 17, INK, 2.4) + line(x + o - 6, y - 9, x + o - 6, y + 9, INK, 5.5)).join('') + dash(x - 7, y, x + 13, y, INK, 2);   // long line = positive, on the right: current leaves that end
const lamp = (x, y, r = 15, lit = 1) => blank(circ(x, y, r)) + (lit ? hatch(circ(x, y, r), [x - r, y - r, x + r, y + r], { a: 0, gap: 3.4, c: BRH, w: 1.6 }) : '') + pth(circ(x, y, r), INK, 2.4) + line(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, INK, 2) + line(x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7, INK, 2);
const glow = (x, y, r = 15) => [0, 60, 120, 180, 240, 300].map(a => line(x + (r + 6) * Math.cos(rad(a + 30)), y + (r + 6) * Math.sin(rad(a + 30)), x + (r + 14) * Math.cos(rad(a + 30)), y + (r + 14) * Math.sin(rad(a + 30)), BRASS, 2.4)).join('');
const res = (x, y, w = 58, h = 22) => box(x - w / 2, y - h / 2, w, h, null, { w: 2.4 });
const meter = (x, y, s, c) => blank(circ(x, y, 17)) + pth(circ(x, y, 17), c, 2.8) + t(x, y + 6, s, { mid: 1, bold: 1, size: 18, c });
const plus = (x, y, r = 7) => dot(x, y, r, RED) + line(x - r * 0.55, y, x + r * 0.55, y, PAPER, 1.8) + line(x, y - r * 0.55, x, y + r * 0.55, PAPER, 1.8);
const minus = (x, y, r = 7) => dot(x, y, r, BLUE) + line(x - r * 0.55, y, x + r * 0.55, y, PAPER, 1.8);

// MUST SHOW: 12 V means 12 J handed over by each coulomb; the charge itself comes out the other side.
D['p2-energy-per-coulomb'] = [362, () => {
  let s = title('12 V: 12 joules for every coulomb'); const L = 60, R = 420, T = 96, B = 226;
  s += wire([[L, T], [R, T], [R, B], [L, B], [L, T]]) + battery(240, T) + t(240, T - 26, '12 V', { mid: 1, bold: 1, c: RED });
  s += lamp(240, B, 24) + glow(240, B, 24) + arrow(R, 146, R, 178, BLUE, 3) + arrow(L, 178, L, 146, BLUE, 3);
  const c = (x, y, full) => blank(circ(x, y, 19)) + pth(circ(x, y, 19), BLUE, 2.6) + t(x, y + 5, '1 C', { mid: 1, bold: 1, size: 14 }) + box(x - 24, y + 26, 48, 13, null, { w: 1.8 }) + (full ? hatch(rect(x - 24, y + 26, 48, 13), [x - 24, y + 26, x + 24, y + 39], { a: 45, gap: 3.4, c: BRASS, w: 1.8 }) : '');
  s += c(346, B, 1) + c(134, B, 0) + t(346, B + 60, 'carrying 12 J', { mid: 1, size: 15, c: BRASS, bold: 1 }) + t(134, B + 60, 'handed over', { mid: 1, size: 15 }) + t(240, B + 60, 'lamp', { mid: 1, size: 15 });
  return s + t(20, 326, 'The charge is not used up. It gives its energy') + t(20, 348, 'to the lamp and goes round again.');
}];

// MUST SHOW: one bulb blown in each: series all out, parallel only that one.
D['p2-lights-wiring'] = [432, () => {
  let s = title('One bulb blows: what happens?'); const X = [120, 190, 260, 330];
  const blown = (x, y) => lamp(x, y, 15, 0) + line(x - 22, y - 22, x + 22, y + 22, RED, 3) + line(x - 22, y + 22, x + 22, y - 22, RED, 3);
  s += t(20, 66, 'In series: all go out', { bold: 1 }) + wire([[70, 104], [400, 104], [400, 172], [70, 172], [70, 104]]) + X.map((x, i) => (i === 1 ? blown(x, 104) : lamp(x, 104, 15, 0))).join('') + cell(235, 172);
  s += dash(20, 206, 460, 206, FNT, 1.4) + t(20, 236, 'In parallel: the others stay on', { bold: 1 });
  s += wire([[70, 268], [330, 268]]) + wire([[70, 372], [330, 372]]) + X.map(x => wire([[x, 268], [x, 372]])).join('') + wire([[70, 268], [70, 372]]) + X.map((x, i) => (i === 1 ? blown(x, 320) : lamp(x, 320) + glow(x, 320))).join('');
  s += gap(70, 320, 12, 12) + line(53, 314, 87, 314, INK, 2.4) + line(61, 326, 79, 326, INK, 5.5) + X.map(x => dot(x, 268, 3.4, INK) + dot(x, 372, 3.4, INK)).join('');
  s += t(364, 312, 'each has', { size: 15 }) + t(364, 332, 'its own', { size: 15 }) + t(364, 352, 'branch', { size: 15 });
  return s + t(20, 414, 'Homes are wired in parallel for the same reason.');
}];

// MUST SHOW: the worked example's numbers in place: 4 Ω and 2 Ω, 12 V, 2 A, 8 V + 4 V.
D['p2-series-worked'] = [342, () => {
  let s = title('Series circuit: share out the 12 V'); const L = 70, R = 410, T = 98, B = 214;
  s += wire([[L, T], [R, T], [R, B], [L, B], [L, T]]) + battery(240, T) + t(240, T - 26, '12 V', { mid: 1, bold: 1, c: RED });
  s += res(150, B) + res(330, B) + t(150, B - 22, '4 Ω', { mid: 1, bold: 1 }) + t(330, B - 22, '2 Ω', { mid: 1, bold: 1 });
  s += arrow(R, 140, R, 176, BLUE, 3.2) + t(R + 10, 164, '2 A', { bold: 1, c: BLUE }) + arrow(L, 176, L, 140, BLUE, 3.2) + t(L - 10, 164, '2 A', { bold: 1, c: BLUE, end: 1 });
  s += both(112, B + 28, 188, B + 28, RED, 2.2) + t(150, B + 50, '8 V', { mid: 1, bold: 1, c: RED }) + both(292, B + 28, 368, B + 28, RED, 2.2) + t(330, B + 50, '4 V', { mid: 1, bold: 1, c: RED });
  return s + t(20, 302, 'The current is the same all the way round.') + t(20, 325, '8 V + 4 V = 12 V. The bigger resistor gets more.');
}];

// MUST SHOW: A in the loop, V across; the variable resistor in the loop.
D['p2-meters-placement'] = [372, () => {
  let s = title('Where the meters go'); const L = 64, R = 330, T = 88, B = 216;
  s += wire([[L, T], [R, T], [R, B], [L, B], [L, T]]) + wire([[130, B], [130, 290], [264, 290], [264, B]]) + dot(130, B, 4, INK) + dot(264, B, 4, INK);
  s += cell(150, T) + t(150, T + 38, 'cell', { mid: 1, size: 15 }) + res(256, T) + arrow(232, T + 24, 282, T - 24, INK, 2.2, 8) + t(262, T + 42, 'variable resistor', { mid: 1, size: 15 });
  s += meter(R, 152, 'A', BLUE) + res(197, B) + t(197, B - 20, 'component', { mid: 1, size: 15 }) + meter(197, 290, 'V', RED);
  s += t(356, 146, 'ammeter:', { bold: 1, c: BLUE, size: 15 }) + t(356, 166, 'in series', { size: 15 }) + t(278, 272, 'voltmeter:', { bold: 1, c: RED, size: 15 }) + t(278, 292, 'in parallel, across', { size: 15 }) + t(278, 312, 'the component', { size: 15 });
  return s + t(20, 354, 'All the current you measure goes through the ammeter.');
}];

// MUST SHOW: live wire touching the metal casing; the earth wire connecting the casing to earth at 0 V.
D['p2-earthing'] = [404, () => {
  let s = title('How the earth wire keeps you safe');
  s += box(210, 84, 190, 168, INKH, { gap: 7, w: 3 }) + box(222, 96, 166, 144, null, { w: 1.6 }) + pth(poly([[262, 214], ...Array.from({ length: 11 }, (_, i) => [268 + i * 10, i % 2 ? 206 : 222]), [374, 214]]), INK, 2.4) + t(318, 190, 'heater', { mid: 1, size: 14 });
  s += pth('M20 128 H250 Q268 128 268 112 V98', '#a8693a', 4) + pth('M20 214 H262', BLUE, 3.4) + dot(268, 97, 5.5, RED) + [-1, 0, 1].map(k => line(268 + k * 9, 80, 268 + k * 15, 66, RED, 2.4)).join('');
  s += t(20, 118, 'live wire (230 V)', { bold: 1, c: '#a8693a', size: 15 }) + t(20, 204, 'neutral wire', { bold: 1, c: BLUE, size: 15 }) + leader(330, 62, 276, 92) + t(334, 60, 'fault: it touches', { size: 15 }) + t(334, 79, 'the metal', { size: 15 });
  s += pth('M210 246 H140 V312', '#3fae5a', 7) + pth('M210 246 H140 V308', '#e8d040', 7, 'none', 'stroke-dasharray="11 11"') + arrow(156, 262, 156, 300, RED, 3) + t(168, 300, 'fault current', { size: 14, c: RED }) + [[34, 312], [22, 320], [10, 328]].map(([w, y]) => line(140 - w, y, 140 + w, y, INK, 2.8)).join('');
  s += t(20, 262, 'earth wire', { bold: 1, size: 15 }) + t(20, 281, 'green and', { size: 14 }) + t(20, 299, 'yellow', { size: 14 }) + t(186, 326, 'earth, 0 V', { bold: 1, size: 15 }) + t(222, 276, 'metal casing', { size: 15 });
  return s + t(20, 366, 'The casing is joined to earth, so a fault') + t(20, 389, 'cannot leave the casing live.');
}];

// MUST SHOW: the three worked examples to one scale: 5, 180 and 2300 joules each second.
D['p2-power-compare'] = [342, () => {
  let s = title('Joules transferred each second'); const x = 24, k = 0.186;
  [['Phone charger', 5, '1 A × 5 V = 5 W'], ['Resistor', 180, '3² × 20 Ω = 180 W'], ['Kettle', 2300, '10 A × 230 V = 2300 W']].forEach(([n, w, c], i) => { const y = 76 + i * 76; s += t(x, y, n, { bold: 1, size: 15 }) + t(456, y, c, { size: 15, end: 1 }) + box(x, y + 10, Math.max(2, w * k), 28, w > 20 ? BRH : null, { a: 90, w: w > 20 ? 2.2 : 1.4 }); });
  return s + t(20, 310, 'The bars are to scale. Power is energy per second,') + t(20, 332, 'so the kettle heats its water quickly.');
}];

// MUST SHOW: to scale on one pair of axes: 2000 W for 180 s and 60 W for 3600 s; area = energy.
D['p2-power-time'] = [388, () => {
  let s = title('Energy = power × time'); const ox = 74, oy = 280, kx = 370 / 3600, ky = 190 / 2000;
  s += box(ox, oy - 60 * ky, 3600 * kx, 60 * ky, BT, { gap: 4, w: 1.8 }) + box(ox, oy - 2000 * ky, 180 * kx, 2000 * ky, RT, { a: -45, gap: 4 });
  s += arrow(ox, oy, ox, 62, INK, 2.4, 9) + arrow(ox, oy, 462, oy, INK, 2.4, 9) + t(20, 66, 'power', { size: 15 }) + t(68, oy - 185, '2000 W', { end: 1, size: 13 }) + t(68, oy - 3, '60 W', { end: 1, size: 13 });
  s += t(ox + 34, 122, 'Kettle: 2000 W for 3 minutes', { bold: 1, c: RED, size: 15 }) + t(ox + 34, 143, '2000 × 180 s = 360 kJ', { size: 15 }) + t(ox + 110, 232, 'Bulb: 60 W for 1 hour', { bold: 1, c: BLUE, size: 15 }) + t(ox + 110, 253, '60 × 3600 s = 216 kJ', { size: 15 });
  s += t(ox + 6, oy + 20, '3 min', { size: 14 }) + t(ox + 370, oy + 20, '1 hour', { size: 14, end: 1 }) + t(262, oy + 20, 'time', { mid: 1, size: 15 });
  return s + t(20, 340, 'The two shapes are to scale. A bigger area') + t(20, 362, 'means more energy transferred.');
}];

// MUST SHOW: the multi-step example as a chain: each answer feeds the next equation.
D['p2-equation-chain'] = [430, () => {
  let s = title('Each answer feeds the next step'); const x = 126, w = 200;
  const step = (y, n, eq, sum, c) => box(x, y, w, 62, null, { w: 2.2 }) + t(x + 14, y + 26, eq, { bold: 1, size: 17, c }) + t(x + 14, y + 49, sum, { size: 15 }) + t(20, y + 36, 'Step ' + n, { bold: 1 });
  s += t(20, 68, 'You know: R = 50 Ω, V = 10 V, time = 120 s');
  s += step(90, 1, 'I = V ÷ R', '10 ÷ 50 = 0.2 A', BLUE) + step(200, 2, 'P = I × V', '0.2 × 10 = 2 W', BRASS) + step(310, 3, 'E = P × t', '2 × 120 = 240 J', RED);
  s += arrow(x + 60, 154, x + 60, 197, BLUE, 3) + t(x + 74, 181, 'use the current', { size: 15, c: BLUE }) + arrow(x + 60, 264, x + 60, 307, BRASS, 3) + t(x + 74, 291, 'use the power', { size: 15, c: BRASS });
  s += t(340, 116, 'V and R', { size: 15 }) + t(340, 136, 'give you I', { size: 15 }) + t(340, 226, 'I and V', { size: 15 }) + t(340, 246, 'give you P', { size: 15 }) + t(340, 336, 'P and t', { size: 15 }) + t(340, 356, 'give you E', { size: 15 });
  return s + t(20, 410, 'Ask: what do I know, and what does it unlock?');
}];

// MUST SHOW: only electrons move; polythene gains (negative), acetate loses (positive); equal and opposite.
D['p2-charging-rubbing'] = [436, () => {
  let s = title('Rubbing moves electrons');
  const rod = (y, sign) => box(170, y, 280, 28, INKH, { a: 0, gap: 7 }) + [300, 332, 364, 396, 428].map(x => sign(x, y + 14)).join('');
  const cloth = (y, sign) => { const d = `M28 ${y - 8} C40 ${y - 20} 52 ${y - 14} 62 ${y - 12} C84 ${y - 20} 108 ${y - 18} 124 ${y - 10} C142 ${y} 128 ${y + 16} 134 ${y + 24} C140 ${y + 42} 124 ${y + 46} 112 ${y + 46} C92 ${y + 52} 70 ${y + 50} 58 ${y + 46} C34 ${y + 50} 24 ${y + 42} 26 ${y + 32} C18 ${y + 18} 20 ${y + 4} 28 ${y - 8} Z`; return blank(d) + hatch(d, [18, y - 22, 144, y + 52], { a: 45, gap: 6, c: BRH, w: 1.4 }) + pth(d, INK, 2.2) + [[52, 8], [84, 2], [112, 12], [62, 32], [98, 34]].map(([a, b]) => sign(a, y + b)).join(''); };
  s += t(170, 74, 'Polythene rod', { bold: 1 }) + t(28, 74, 'cloth', { bold: 1 }) + cloth(102, plus) + rod(102, minus) + arrow(150, 148, 226, 148, BLUE, 3) + t(236, 153, 'electrons move to the rod', { size: 15, c: BLUE });
  s += t(170, 180, 'rod: negative', { size: 15 }) + t(28, 180, 'cloth: positive', { size: 15 }) + dash(20, 202, 460, 202, FNT, 1.4);
  s += t(170, 234, 'Acetate rod', { bold: 1 }) + t(28, 234, 'cloth', { bold: 1 }) + cloth(262, minus) + rod(262, plus) + arrow(226, 308, 150, 308, BLUE, 3) + t(236, 313, 'electrons move to the cloth', { size: 15, c: BLUE });
  s += t(170, 340, 'rod: positive', { size: 15 }) + t(28, 340, 'cloth: negative', { size: 15 });
  return s + t(20, 388, 'Only electrons move. One gains exactly as much') + t(20, 411, 'negative charge as the other loses.');
}];

// MUST SHOW: rods on threads: like charges swing apart, unlike swing together.
D['p2-attract-repel'] = [352, () => {
  let s = title('Same charge repels, different attracts');
  const rod = (x, y, a, sign) => `<g transform="rotate(${a} ${x} ${y})">${box(x - 10, y, 20, 104, INKH, { a: 90, gap: 6 })}${[18, 42, 66, 90].map(d => sign(x, y + d)).join('')}</g>`;
  const pair = (cx, a, s1, s2, d) => { const y0 = 76, l = 62; let o = box(cx - 82, 64, 164, 12, BRH, { gap: 5 }); [[-1, s1], [1, s2]].forEach(([k, sg]) => { const x = cx + k * d, an = -k * a, x1 = x - l * Math.sin(rad(an)), y1 = y0 + l * Math.cos(rad(an)); o += line(x, y0, x1, y1, INK, 1.8) + rod(x1, y1, an, sg); }); return o; };
  s += pair(122, 15, minus, minus, 24) + pair(358, -11, minus, plus, 56);
  s += arrow(112, 270, 62, 270, INK, 3) + arrow(132, 270, 182, 270, INK, 3) + arrow(296, 270, 334, 270, INK, 3) + arrow(420, 270, 382, 270, INK, 3);
  s += t(122, 300, 'same: repel', { mid: 1, bold: 1 }) + t(358, 300, 'different: attract', { mid: 1, bold: 1 });
  return s + t(20, 336, 'The force gets weaker as they move apart.');
}];

// MUST SHOW: extra electrons on the hand, a strong field in the small gap, electrons jumping to the metal.
D['p2-spark'] = [350, () => {
  let s = title('A spark: charge jumping through air'); const y = 150;
  s += face(`M20 ${y - 46} H120 Q142 ${y - 46} 152 ${y - 30} L214 ${y - 24} Q232 ${y - 14} 214 ${y - 2} L158 ${y - 4} Q176 ${y + 6} 160 ${y + 16} Q172 ${y + 28} 152 ${y + 36} Q150 ${y + 52} 122 ${y + 50} H20 Z`, [{ a: 45, gap: 9, c: INKH, w: 1.2 }], 2.4);
  s += [[44, -24], [74, -28], [104, -22], [134, -18], [166, -17], [196, -13], [56, 4], [88, 2], [120, 6], [70, 30], [104, 30]].map(([a, b]) => minus(a, y + b)).join('');
  s += box(402, 72, 34, 172, BRH, { a: 90, gap: 6 }) + blank(circ(340, y - 13, 32)) + hatch(circ(340, y - 13, 32), [308, y - 45, 372, y + 19], { a: 45, gap: 6, c: BRH }) + pth(circ(340, y - 13, 32), INK, 2.4) + box(372, y - 21, 30, 16, BRH, { a: 0, gap: 5 });
  s += pth(poly([[228, y - 13], [244, y - 24], [254, y - 6], [270, y - 22], [282, y - 4], [306, y - 13]]), BRASS, 3.4) + arrow(236, y + 22, 298, y + 22, BLUE, 3);
  s += t(267, y + 46, 'electrons jump', { mid: 1, size: 15, c: BLUE, bold: 1 }) + t(267, y - 44, 'spark', { mid: 1, size: 15, c: BRASS, bold: 1 }) + t(20, 232, 'you: extra electrons', { size: 15 }) + t(392, 268, 'metal handle', { mid: 1, size: 15 });
  return s + t(20, 308, 'Close up, the electric field is strong enough') + t(20, 331, 'for electrons to jump the gap.');
}];
write(fs, path, D, 'P2 diagrams written');
