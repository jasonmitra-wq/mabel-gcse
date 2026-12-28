#!/usr/bin/env node
// P4 Atomic structure, the pictures added on 2026-12-28. node tools/draw-p4-more-diagrams.js writes diagrams/physics/p4-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. (The other eight: draw-p4-diagrams.js.)
// Same colours as the older ones: proton red, neutron grey, electron blue; alpha red, beta brass, gamma blue.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, GREY, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, blank, face, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.45)', FNT = 'rgba(245,240,232,0.3)';
const D = {};
const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)} L${r1(x + w)} ${r1(y)} L${r1(x + w)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`;
const box = (x, y, w, h, c, o = {}) => face(rect(x, y, w, h), c ? [{ a: o.a ?? 45, gap: o.gap || 5, c, w: 1.5 }] : [], o.w ?? 2.2);
const dot = (x, y, r, c, st = 0) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"${st ? ` stroke="${PAPER}" stroke-width="1.2"` : ''}/>`;
const elec = (x, y, r = 8) => dot(x, y, r, BLUE) + line(x - r * 0.5, y, x + r * 0.5, y, PAPER, 2);
// a nucleus of balls packed in rings, protons and neutrons mixed
function nucleus(x, y, p, n, r = 8.4) {
  const N = p + n, P = []; const g = 2 * r * 0.93;
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) P.push([(i + (j & 1 ? 0.5 : 0)) * g, j * g * 0.866]);
  P.sort((a, b) => Math.hypot(a[0] - 2, a[1] - 1) - Math.hypot(b[0] - 2, b[1] - 1)); const Q = P.slice(0, N), mx = Q.reduce((s, q) => s + q[0], 0) / N, my = Q.reduce((s, q) => s + q[1], 0) / N;
  let k = 0, used = 0; return Q.map(([a, b], i) => { const want = Math.round((i + 1) * p / N), red = want > used; if (red) used++; return dot(x + a - mx, y + b - my, r, red ? RED : GREY, 1); }).join('');
}
// ²²⁶₈₈Ra: the two numbers stacked before the symbol
const nuc = (x, y, m, z, sym, c = INK, k = 1) => { const w = Math.max(String(m).length, String(z).length) * 8.6 * k; return t(x + w, y - 13 * k, m, { end: 1, size: 15 * k }) + t(x + w, y + 7 * k, z, { end: 1, size: 15 * k }) + t(x + w + 3, y, sym, { bold: 1, size: 24 * k, c }); };
const wave = (x0, y0, x1, y1, c = BLUE, n = 0, w = 2.6) => { const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), m = n || Math.round(L / 13), P = []; for (let i = 0; i <= m * 8; i++) { const u = i / (m * 8) * (L - 11), v = 4.6 * Math.sin(i / 8 * 2 * Math.PI); P.push([x0 + u * Math.cos(a) - v * Math.sin(a), y0 + u * Math.sin(a) + v * Math.cos(a)]); } return pth(poly(P), c, w) + head(x1, y1, a, c, 10); };
const trefoil = (x, y, r) => circ && blank(circ(x, y, r)) + pth(circ(x, y, r), INK, 2) + dot(x, y, r * 0.17, INK) + [-90, 30, 150].map(a => { const p = (d, q) => `${r1(x + q * r * Math.cos(rad(d)))} ${r1(y + q * r * Math.sin(rad(d)))}`; return `<path d="M${p(a - 30, 0.3)} L${p(a - 30, 0.82)} A${r1(r * 0.82)} ${r1(r * 0.82)} 0 0 1 ${p(a + 30, 0.82)} L${p(a + 30, 0.3)} A${r1(r * 0.3)} ${r1(r * 0.3)} 0 0 0 ${p(a - 30, 0.3)} Z" fill="${INK}"/>`; }).join('');
// head and shoulders to the waist, front view; feet of the shape at y + 150
const person = (x, y, k = 1) => { const q = (a, b) => `${r1(x + a * k)} ${r1(y + b * k)}`; const d = `M${q(-46, 150)} L${q(-46, 76)} C${q(-46, 56)} ${q(-30, 52)} ${q(-12, 48)} L${q(-12, 38)} L${q(12, 38)} L${q(12, 48)} C${q(30, 52)} ${q(46, 56)} ${q(46, 76)} L${q(46, 150)} Z`; return blank(d) + hatch(d, [x - 46 * k, y + 38 * k, x + 46 * k, y + 150 * k], { a: 45, gap: 9, c: INKH, w: 1.2 }) + pth(d, INK, 2.4) + blank(circ(x, y + 18 * k, 21 * k)) + pth(circ(x, y + 18 * k, 21 * k), INK, 2.4); };

// MUST SHOW: spread-out positive charge with electrons through it; the prediction: straight through.
D['p4-plum-pudding'] = [402, () => {
  let s = title('The plum pudding model'); const x = 132, y = 154, r = 88;
  s += blank(circ(x, y, r)) + hatch(circ(x, y, r), [x - r, y - r, x + r, y + r], { a: 45, gap: 6, c: RT, w: 1.4 }) + pth(circ(x, y, r), INK, 2.6);
  s += [[96, 104], [158, 98], [188, 142], [74, 150], [126, 146], [166, 188], [104, 196], [138, 222]].map(([a, b]) => elec(a, b, 9)).join('');
  s += leader(262, 108, 208, 122) + t(268, 104, 'positive charge,', { c: RED, bold: 1, size: 15 }) + t(268, 124, 'spread all through', { size: 15 }) + leader(262, 188, 177, 189) + t(268, 184, 'electrons (negative)', { c: BLUE, bold: 1, size: 15 }) + t(268, 204, 'stuck in it, like plums', { size: 15 });
  s += t(20, 278, 'What it predicted: alpha particles go straight through', { size: 15 });
  s += blank(circ(240, 318, 24)) + hatch(circ(240, 318, 24), [216, 294, 264, 342], { a: 45, gap: 6, c: RT }) + pth(circ(240, 318, 24), INK, 2) + [306, 318, 330].map(Y => arrow(60, Y, 420, Y, RED, 2.4, 9)).join('');
  return s + t(20, 370, 'Most did. But a few bounced back,') + t(20, 392, 'so this model had to be wrong.');
}];

// MUST SHOW: 2 protons and 2 neutrons leave; 226 = 222 + 4 and 88 = 86 + 2.
D['p4-alpha-decay'] = [392, () => {
  let s = title('Alpha decay: a helium nucleus leaves');
  const big = (x, r) => blank(circ(x, 130, r)) + hatch(circ(x, 130, r), [x - r, 130 - r, x + r, 130 + r], { a: 45, gap: 5, c: BRH }) + pth(circ(x, 130, r), BRASS, 2.8);
  s += big(84, 50) + t(84, 136, 'radium', { mid: 1, bold: 1, halo: 1 }) + arrow(146, 130, 188, 130, INK, 3) + big(246, 46) + t(246, 136, 'radon', { mid: 1, bold: 1, halo: 1 });
  s += nucleus(378, 106, 2, 2, 12) + arrow(402, 96, 446, 78, RED, 3.4, 11) + t(378, 158, 'alpha particle', { mid: 1, bold: 1, c: RED, size: 15 }) + t(378, 178, '2 protons, 2 neutrons', { mid: 1, size: 14 });
  s += nuc(44, 246, 226, 88, 'Ra') + arrow(118, 238, 160, 238, INK, 2.6) + nuc(188, 246, 222, 86, 'Rn') + t(282, 246, '+', { bold: 1, size: 22, mid: 1 }) + nuc(322, 246, 4, 2, 'He', RED);
  s += t(20, 296, 'mass number:', { size: 15 }) + t(144, 296, '226 = 222 + 4', { size: 15, bold: 1 }) + t(20, 319, 'atomic number:', { size: 15 }) + t(144, 319, '88 = 86 + 2', { size: 15, bold: 1 });
  return s + t(20, 356, 'The nucleus has lost 2 protons,') + t(20, 378, 'so it is now a different element.');
}];

// MUST SHOW: carbon-14 (6p, 8n) → nitrogen-14 (7p, 7n) + electron; one neutron has become a proton.
D['p4-beta-decay'] = [404, () => {
  let s = title('Beta decay: neutron to proton');
  s += nucleus(78, 118, 6, 8, 11.5) + arrow(136, 118, 184, 118, INK, 3) + nucleus(246, 118, 7, 7, 11.5) + elec(348, 92, 9) + arrow(362, 86, 424, 62, BRASS, 3.4, 11) + t(348, 124, 'beta particle:', { size: 15, bold: 1, c: BRASS }) + t(348, 144, 'a fast electron', { size: 15 });
  s += t(78, 184, 'carbon-14', { mid: 1, bold: 1, size: 15 }) + t(78, 204, '6 protons', { mid: 1, size: 14, c: RED }) + t(78, 222, '8 neutrons', { mid: 1, size: 14 }) + t(246, 184, 'nitrogen-14', { mid: 1, bold: 1, size: 15 }) + t(246, 204, '7 protons', { mid: 1, size: 14, c: RED }) + t(246, 222, '7 neutrons', { mid: 1, size: 14 });
  s += nuc(54, 282, 14, 6, 'C') + arrow(112, 274, 158, 274, INK, 2.6) + nuc(196, 282, 14, 7, 'N') + t(280, 282, '+', { bold: 1, size: 22, mid: 1 }) + nuc(316, 282, '0', '−1', 'e', BRASS);
  s += dot(356, 180, 7, RED) + t(370, 185, 'proton', { size: 14 }) + dot(356, 204, 7, GREY) + t(370, 209, 'neutron', { size: 14 });
  return s + t(20, 334, 'mass number: stays at 14', { size: 15 }) + t(20, 357, 'atomic number: goes up by 1, from 6 to 7', { size: 15 }) + t(20, 388, 'One more proton means a new element.');
}];

// MUST SHOW: the lesson's sources in two groups; radon marked as the largest. No sizes: the lesson gives none.
D['p4-background-radiation'] = [440, () => {
  let s = title('Background radiation: the sources');
  s += box(20, 52, 440, 168, null, { w: 1.6 }) + t(34, 78, 'Natural', { bold: 1, c: BLUE }) + box(20, 234, 440, 148, null, { w: 1.6 }) + t(34, 260, 'Man-made', { bold: 1, c: RED });
  const cap = (x, y, a, b, big) => t(x, y, a, { mid: 1, size: 14, bold: big }) + (b ? t(x, y + 18, b, { mid: 1, size: 14, bold: big }) : '');
  s += face('M42 158 L60 134 L96 130 L112 146 L108 162 L44 162 Z', [{ a: 45, gap: 5, c: BRH }], 2.2) + [56, 76, 96].map((x, i) => pth(`M${x} ${124 - i % 2 * 4} q-6 -7 0 -14 q6 -7 0 -14`, BRASS, 2.2)).join('') + cap(78, 184, 'radon gas', 'the largest', 1);
  s += [[-20, -8], [0, 0], [20, -8]].map(([a, b]) => wave(196 + a - 16, 92 + b, 196 + a + 8, 152 + b, BLUE)).join('') + cap(190, 184, 'cosmic rays', 'from space');
  s += pth(`M272 146 q28 30 56 0 Z`, INK, 2.2) + hatch('M272 146 q28 30 56 0 Z', [272, 146, 328, 164], { a: 0, gap: 4, c: BRH }) + pth('M300 146 q-16 -8 -12 -24 q14 4 12 24 q-2 -20 14 -26 q4 18 -14 26', INK, 2.2) + cap(300, 184, 'food', 'and drink');
  s += face('M372 162 V122 L402 102 L432 122 V162 Z', [{ a: 0, gap: 6, c: INKH }], 2.2) + box(394, 140, 16, 22, null, { w: 1.8 }) + cap(402, 184, 'rocks and', 'buildings');
  s += box(74, 276, 50, 62, null, { w: 2.2 }) + line(99, 282, 99, 332, INK, 2.4) + [290, 302, 314, 326].map((y, i) => pth(`M99 ${y} q-14 -4 -17 5 M99 ${y} q14 -4 17 5`, INK, 1.8)).join('') + cap(99, 360, 'medical X-rays');
  s += face('M226 336 Q236 312 232 300 Q208 304 208 288 Q208 270 228 274 Q240 258 256 272 Q278 268 276 288 Q274 304 252 300 Q248 312 258 336 Z', [{ a: 45, gap: 6, c: RT }], 2.2) + cap(242, 360, 'weapons testing');
  s += trefoil(388, 306, 30) + cap(388, 360, 'nuclear accidents');
  return s + t(20, 408, 'It is low-level and always around us. How much you') + t(20, 430, 'get depends on where you live and on your job.');
}];

// MUST SHOW: exactly 64, 32, 16, 8 left; equal times between.
D['p4-half-life-squares'] = [384, () => {
  let s = title('Half-life: half of what is left'); let q = 77; const G = () => (q = q * 16807 % 2147483647) / 2147483647;
  const O = Array.from({ length: 64 }, (_, i) => i); for (let i = 63; i > 0; i--) { const j = Math.floor(G() * (i + 1)); [O[i], O[j]] = [O[j], O[i]]; }
  const X = [20, 134, 248, 362], d = 12.4;
  X.forEach((x, k) => { const left = new Set(O.slice(0, 64 >> k)); s += box(x - 1, 66, 102, 102, null, { w: 1.8 }); for (let i = 0; i < 64; i++) { const a = x + 6.6 + (i % 8) * d, b = 73.6 + (i >> 3) * d; s += left.has(i) ? dot(a, b, 4.9, BRASS) : `<circle cx="${r1(a)}" cy="${r1(b)}" r="4.1" fill="none" stroke="${GREY}" stroke-width="1.1"/>`; }
    s += t(x + 50, 194, `${64 >> k} left`, { mid: 1, bold: 1 }) + t(x + 50, 215, ['the start', '1/2 left', '1/4 left', '1/8 left'][k], { mid: 1, size: 15 }); if (k) s += arrow(x - 64 + 14, 242, x + 50 - 4, 242, BLUE, 2.6, 9).replace('', '') ; });
  s += [1, 2, 3].map(k => t(X[k] - 7, 264, '1 half-life', { mid: 1, size: 13, c: BLUE })).join('');
  s += dot(28, 296, 5.5, BRASS) + t(42, 301, 'not decayed yet', { size: 15 }) + `<circle cx="196" cy="296" r="5" fill="none" stroke="${GREY}" stroke-width="1.4"/>` + t(210, 301, 'decayed', { size: 15 });
  return s + t(20, 340, 'You cannot tell which nucleus will decay next.') + t(20, 363, 'But each half-life, about half of them do.');
}];

// MUST SHOW: tracer inside, gamma out to a camera; radiotherapy: a gamma beam aimed at the tumour.
D['p4-medical-uses'] = [388, () => {
  let s = title('Two uses in medicine');
  s += t(20, 66, 'Seeing inside: a tracer', { bold: 1, size: 15 }) + person(86, 92) + dot(86, 176, 9, BRASS) + pth(circ(86, 176, 15), BRASS, 1.8) + wave(104, 170, 176, 150, BLUE) + wave(104, 180, 176, 192, BLUE) + box(182, 126, 28, 92, INKH, { a: 0, gap: 5 }) + t(196, 238, 'camera', { mid: 1, size: 14 });
  s += t(20, 272, 'Gamma rays get out', { size: 15 }) + t(20, 292, 'to the camera. Short', { size: 15 }) + t(20, 312, 'half-life: a low dose.', { size: 15 });
  s += dash(234, 56, 234, 320, FNT, 1.4) + t(252, 66, 'Treating: radiotherapy', { bold: 1, size: 15 }) + person(398, 92) + blank(circ(384, 172, 10)) + hatch(circ(384, 172, 10), [374, 162, 394, 182], { a: 45, gap: 3.4, c: RT, w: 1.8 }) + pth(circ(384, 172, 10), RED, 2.4) + box(252, 150, 42, 44, BRH, { a: 90, gap: 5 }) + wave(298, 164, 372, 168, BLUE) + wave(298, 180, 372, 176, BLUE) + leader(386, 256, 384, 180) + t(390, 262, 'tumour', { size: 14, c: RED, bold: 1 });
  s += t(252, 292, 'A focused gamma beam', { size: 15 }) + t(252, 312, 'kills the cancer cells.', { size: 15 });
  return s + t(20, 350, 'Both can also harm healthy cells, so doctors use') + t(20, 373, 'them when the benefit is greater than the risk.');
}];

// MUST SHOW: irradiation: source outside, stops when you move away; contamination: atoms on you, go with you.
D['p4-irradiation-contamination'] = [402, () => {
  let s = title('Irradiated or contaminated?');
  s += t(20, 66, 'Irradiation', { bold: 1, c: BLUE }) + face('M26 236 L34 210 L58 202 L78 214 L84 236 Z', [{ a: 45, gap: 5, c: BRH }], 2.2) + person(168, 86) + wave(74, 204, 122, 168, BLUE) + wave(86, 218, 122, 204, BLUE) + wave(60, 196, 118, 138, BLUE) + t(54, 256, 'source', { mid: 1, size: 14 });
  s += t(20, 284, 'The source is outside you.', { size: 15 }) + t(20, 304, 'Move away and it stops.', { size: 15 }) + t(20, 324, 'You are not radioactive.', { size: 15, bold: 1 });
  s += dash(238, 56, 238, 330, FNT, 1.4) + t(256, 66, 'Contamination', { bold: 1, c: RED }) + person(346, 86) + [[318, 150], [330, 178], [352, 160], [368, 186], [376, 150], [340, 210], [364, 216], [322, 204]].map(([x, y]) => dot(x, y, 4.6, RED) + [30, 150, 270].map(a => line(x + 7.5 * Math.cos(rad(a)), y + 7.5 * Math.sin(rad(a)), x + 11.5 * Math.cos(rad(a)), y + 11.5 * Math.sin(rad(a)), RED, 1.8)).join('')).join('');
  s += t(256, 284, 'Radioactive atoms are on', { size: 15 }) + t(256, 304, 'you, or inside you.', { size: 15 }) + t(256, 324, 'They go where you go.', { size: 15, bold: 1 });
  return s + t(20, 364, 'Alpha emitters inside the body are the worst:') + t(20, 387, 'alpha is the most ionising.');
}];

// MUST SHOW: one large splits, two light join; both release energy; where each is used.
D['p4-fission-fusion'] = [392, () => {
  let s = title('Fission splits, fusion joins');
  const N = (x, y, r, tone = BRH) => blank(circ(x, y, r)) + hatch(circ(x, y, r), [x - r, y - r, x + r, y + r], { a: 45, gap: 5, c: tone }) + pth(circ(x, y, r), BRASS, 2.8);
  const flash = (x, y) => [0, 45, 90, 135, 180, 225, 270, 315].map(a => line(x + 9 * Math.cos(rad(a)), y + 9 * Math.sin(rad(a)), x + 18 * Math.cos(rad(a)), y + 18 * Math.sin(rad(a)), RED, 2.8)).join('');
  s += t(20, 68, 'Fission', { bold: 1 }) + dot(34, 128, 7, GREY) + arrow(46, 128, 74, 128, GREY, 2.4, 8) + N(118, 128, 38) + arrow(164, 112, 210, 92, INK, 3) + arrow(164, 144, 210, 164, INK, 3) + N(238, 84, 23) + N(238, 172, 23) + flash(192, 128) + t(214, 133, 'energy', { size: 14, c: RED, bold: 1 });
  s += t(286, 104, 'One large, unstable', { size: 15 }) + t(286, 124, 'nucleus splits in two.', { size: 15 }) + t(286, 150, 'Used now in nuclear', { size: 15, bold: 1 }) + t(286, 170, 'power stations.', { size: 15, bold: 1 }) + t(46, 154, 'neutron', { mid: 1, size: 13 });
  s += dash(20, 210, 460, 210, FNT, 1.4) + t(20, 240, 'Fusion', { bold: 1 }) + N(48, 262 + 4, 12) + N(48, 322, 12) + arrow(68, 272, 112, 286, INK, 3) + arrow(68, 316, 112, 302, INK, 3) + N(140, 294, 18) + flash(192, 294) + t(216, 299, 'energy', { size: 14, c: RED, bold: 1 });
  s += t(286, 266, 'Two light nuclei join', { size: 15 }) + t(286, 286, 'to make a heavier one.', { size: 15 }) + t(286, 312, 'Powers the Sun', { size: 15, bold: 1 }) + t(286, 332, 'and other stars.', { size: 15, bold: 1 });
  return s + t(20, 376, 'Both change nuclei, and both release a lot of energy.');
}];
write(fs, path, D, 'P4 diagrams written');
