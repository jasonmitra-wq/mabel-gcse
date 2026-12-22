#!/usr/bin/env node
// P8 Space physics diagrams (2026-12-22). node tools/draw-p8-diagrams.js writes diagrams/physics/p8-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. Stars are not drawn to scale, and say so.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, ell, blank, face, label, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.6)', BLACK = '#0a0a12', DARK = '#6a6e78';
const D = {};
const pol = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// an engraved ball: fine lines all over, a second set on the shaded side
const ball = (x, y, r, c, w = 2.4) => { const d = circ(x, y, r), bx = [x - r, y - r, x + r, y + r]; const [ax, ay] = pol(x, y, r, -35), [bx1, by1] = pol(x, y, r, 125);
  const shade = `M${r1(ax)} ${r1(ay)} A${r} ${r} 0 0 1 ${r1(bx1)} ${r1(by1)} A${r1(r * 1.35)} ${r1(r * 1.35)} 0 0 0 ${r1(ax)} ${r1(ay)} Z`;
  return blank(d) + hatch(d, bx, { a: 0, gap: Math.max(3.2, r / 9), c, w: 1.3 }) + hatch(shade, bx, { a: 45, gap: Math.max(3, r / 11), c, w: 1.5 }) + pth(d, INK, w); };
const rays = (x, y, r0, r1_, n, c, w = 1.8, off = 0) => Array.from({ length: n }, (_, k) => { const a = off + k * 360 / n, k2 = k % 2 ? 0.72 : 1; const p = pol(x, y, r0, a), q = pol(x, y, r0 + (r1_ - r0) * k2, a); return line(...p, ...q, c, w); }).join('');
const cloud = (x, y, rx, ry, seed) => { const g = rnd(seed), n = 11; let d = ''; const P = Array.from({ length: n }, (_, k) => { const a = k * 2 * Math.PI / n, f = 0.86 + 0.2 * g(); return [x + rx * f * Math.cos(a), y + ry * f * Math.sin(a)]; });
  P.forEach((p, k) => { const q = P[(k + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) * 0.56; d += `${k ? '' : `M${r1(p[0])} ${r1(p[1])} `}A${r1(l)} ${r1(l)} 0 0 1 ${r1(q[0])} ${r1(q[1])} `; });
  let s = blank(d + 'Z') + pth(d + 'Z', INK, 2.2); for (let k = 0; k < 75; k++) { const a = 2 * Math.PI * g(), f = Math.sqrt(g()) * 0.82; s += `<circle cx="${r1(x + rx * f * Math.cos(a))}" cy="${r1(y + ry * f * Math.sin(a))}" r="${r1(0.9 + 1.1 * g())}" fill="${k % 3 ? INK : BRASS}"/>`; } return s; };
const name = (x, y, a, b) => t(x, y, a, { mid: 1, bold: 1, size: 15 }) + (b ? t(x, y + 19, b, { mid: 1, bold: 1, size: 15 }) : '');

// MUST SHOW: the same light, wavelength longer from the galaxy; the galaxy moving away. The light is not drawn red: the galaxies do not turn red.
D['p8-red-shift'] = [432, () => {
  let s = title('Red-shift'); const wv = (x0, x1, y, L, A = 17) => pth(poly(Array.from({ length: Math.round((x1 - x0) / 2) + 1 }, (_, i) => [x0 + 2 * i, y - A * Math.cos(2 * Math.PI * (2 * i) / L)])), BLUE, 2.8);
  const mark = (x0, L, y, s1) => line(x0, y - 22, x0, y - 40, RED, 1.4) + line(x0 + L, y - 22, x0 + L, y - 40, RED, 1.4) + both(x0 + 1, y - 34, x0 + L - 1, y - 34, RED, 2.2, 6) + label(x0 + L + 9, y - 29, s1, { c: RED, size: 14 });
  const scope = y => face(`M404 ${y - 15} L448 ${y - 10} L448 ${y + 10} L404 ${y + 15} Z`, [{ a: 90, gap: 4, c: BRH, w: 1.5 }]) + face(`M448 ${y - 6} L464 ${y - 6} L464 ${y + 6} L448 ${y + 6} Z`, [{ a: 90, gap: 3.4, c: BRH, w: 1.5 }]) + pth(`M430 ${y + 13} L418 ${y + 40} M430 ${y + 13} V${y + 40} M430 ${y + 13} L442 ${y + 40}`, INK, 2.4);
  const LA = 34, LB = 50;
  // a glowing gas tube on a brass stand
  s += t(20, 72, 'Light from atoms on Earth', { bold: 1, size: 15 }); { const y = 150; s += pth(`M56 ${y - 34} h22 q6 0 6 6 v56 q0 6 -6 6 h-22 q-6 0 -6 -6 v-56 q0 -6 6 -6 Z`, INK, 2.2) + hatch(`M50 ${y - 34} H84 V${y + 34} H50 Z`, [50, y - 34, 84, y + 34], { a: 90, gap: 5, c: BT, w: 1.5 }) + face(`M54 ${y - 42} L80 ${y - 42} L80 ${y - 34} L54 ${y - 34} Z`, [{ a: 90, gap: 3.4, c: BRH }]) + face(`M46 ${y + 34} L88 ${y + 34} L94 ${y + 44} L40 ${y + 44} Z`, [{ a: 90, gap: 3.4, c: BRH }]) + rays(67, y, 26, 34, 0, BRASS);
    s += wv(112, 112 + LA * 8, y, LA) + head(398, y - 17, 0, BLUE, 9) + scope(y) + mark(112 + LA * 2, LA, y, 'shorter wavelength'); }
  s += t(20, 236, 'The same light from a distant galaxy', { bold: 1, size: 15 }); { const y = 316, gx = 72; let g = ''; const q = rnd(11);
    for (const o of [0, 180]) g += pth(poly(Array.from({ length: 40 }, (_, i) => { const a = rad(o + i * 9), r = 6 + i * 0.95; return [gx + r * Math.cos(a), y + r * 0.5 * Math.sin(a)]; })), INK, 2.4);
    for (let k = 0; k < 60; k++) { const a = 2 * Math.PI * q(), r = 44 * Math.sqrt(q()); g += `<circle cx="${r1(gx + r * Math.cos(a))}" cy="${r1(y + r * 0.5 * Math.sin(a))}" r="${r1(0.8 + q())}" fill="${k % 3 ? INK : BRASS}"/>`; }
    s += g + `<circle cx="${gx}" cy="${y}" r="6" fill="${BRASS}"/>` + arrow(100, y + 40, 40, y + 40, BRASS, 4, 11) + label(20, y + 64, 'galaxy moving away', { c: BRASS });
    s += wv(130, 130 + LB * 5, y, LB) + head(394, y - 17, 0, BLUE, 9) + scope(y) + mark(130 + LB, LB, y, 'longer wavelength'); }
  return s + t(20, 412, 'As the galaxy moves away, its light waves are stretched.', { size: 15 });
}];

// MUST SHOW: the inward and outward effects equal, all the way round.
D['p8-stable-star'] = [424, () => {
  const x = 240, y = 206, R = 92; let s = title('Why a star stays the same size'); s += rays(x, y, R + 6, R + 16, 48, BRASS, 1.6) + ball(x, y, R, BRH, 2.8) + blank(circ(x, y, 31)) + hatch(circ(x, y, 31), [x - 31, y - 31, x + 31, y + 31], { a: 45, gap: 4, c: RT, w: 1.5 }) + pth(circ(x, y, 31), RED, 2.2);
  for (let k = 0; k < 6; k++) { const a = 30 + k * 60, p = pol(x, y, 146, a - 7), q = pol(x, y, R + 2, a - 11.2), u = pol(x, y, 37, a + 18), v = pol(x, y, 85, a + 8);
    const w = [q[0] + (p[0] - x) / 146 * 54, q[1] + (p[1] - y) / 146 * 54]; s += arrow(...w, ...q, BLUE, 5, 13) + arrow(...u, u[0] + 48 * Math.cos(rad(a + 5)), u[1] + 48 * Math.sin(rad(a + 5)), RED, 5, 13); }
  s += t(x, y + 5, 'fusion', { mid: 1, bold: 1, size: 14, halo: 1 });
  s += t(20, 72, 'blue: gravity', { c: BLUE, bold: 1, size: 15 }) + t(20, 91, 'pulls inwards', { c: BLUE, size: 15 }) + t(460, 72, 'red: fusion energy', { c: RED, bold: 1, end: 1, size: 15 }) + t(460, 91, 'pushes outwards', { c: RED, end: 1, size: 15 });
  return s + t(20, 388, 'The two effects are equal: they are in equilibrium.', { size: 15 }) + t(20, 409, 'So the star is stable.', { size: 15 });
}];

const first3 = (massive) => { const y = 134; let s = cloud(82, y, 54, 40, 7) + arrow(142, y, 172, y, INK, 2.6, 10);
  s += Array.from({ length: 8 }, (_, k) => { const p = pol(240, y, 52, k * 45 + 22), q = pol(240, y, 33, k * 45 + 22); return arrow(...p, ...q, MUTED, 1.8, 7); }).join('') + ball(240, y, 24, RT) + arrow(306, y, 336, y, INK, 2.6, 10);
  const r = massive ? 33 : 24; s += rays(398, y, r + 5, r + 14, 24, massive ? BLUE : BRASS, 1.8) + ball(398, y, r, massive ? BT : BRH);
  s += name(82, y + 66, '1. nebula') + name(240, y + 72, '2. protostar') + name(398, y + 66, '3. main', 'sequence star');
  return s + pth('M398 226 V244 H82 V258', INK, 2.6) + head(82, 266, Math.PI / 2, INK, 10); };
// MUST SHOW: the six stages in order for a star about the size of the Sun.
D['p8-sun-size-star'] = [500, () => {
  const y = 334; let s = title('The life of a star like the Sun') + first3(false);
  s += ball(82, y, 54, RT) + arrow(148, y, 196, y, INK, 2.6, 10) + rays(240, y, 17, 28, 16, INK, 1.6) + blank(circ(240, y, 13)) + pth(circ(240, y, 13), INK, 2.6) + arrow(284, y, 344, y, INK, 2.6, 10);
  s += `<path d="${circ(398, y, 13)}" fill="${DARK}"/>` + hatch(circ(398, y, 13), [385, y - 13, 411, y + 13], { a: 45, gap: 3, c: BLACK, w: 1.5 }) + pth(circ(398, y, 13), INK, 2);
  s += name(82, y + 78, '4. red giant') + name(240, y + 78, '5. white dwarf') + name(398, y + 78, '6. black dwarf');
  return s + t(20, 456, 'It swells up, shrinks to a small, hot core, then cools.', { size: 15 }) + t(20, 480, 'Not to scale.', { size: 14, c: MUTED });
}];
// MUST SHOW: red super giant, supernova, then either a neutron star or a black hole.
D['p8-massive-star'] = [536, () => {
  const y = 346; let s = title('The life of a massive star') + first3(true); const g = rnd(23);
  s += ball(82, y, 66, RT) + arrow(156, y, 180, y, INK, 2.6, 10);
  const burst = Array.from({ length: 28 }, (_, k) => pol(246, y, k % 2 ? 24 + 5 * g() : 42 + 13 * g(), k * 360 / 28)); s += face(poly(burst) + ' Z', [{ a: 45, gap: 4.4, c: RT, w: 1.5 }]) + blank(circ(246, y, 13)) + rays(246, y, 3, 12, 12, BRASS, 1.8) + Array.from({ length: 26 }, () => { const p = pol(246, y, 48 + 14 * g(), 360 * g()); return `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(1 + g())}" fill="${BRASS}"/>`; }).join('');
  s += arrow(306, y - 26, 346, y - 54, INK, 2.6, 10) + arrow(306, y + 22, 346, y + 46, INK, 2.6, 10);
  s += rays(398, y - 56, 11, 20, 12, BLUE, 1.8) + ball(398, y - 56, 7, BT, 2);
  s += pth(ell(398, y + 50, 40, 11), BRASS, 3) + pth(ell(398, y + 50, 31, 7.5), BRH, 1.8) + `<path d="${circ(398, y + 50, 18)}" fill="${BLACK}"/>` + pth(circ(398, y + 50, 18), INK, 1.6) + pth(`M358 ${y + 50} A40 11 0 0 0 438 ${y + 50}`, BRASS, 3);
  s += name(82, y + 90, '4. red super', 'giant') + name(246, y + 90, '5. supernova') + t(404, y - 18, '6. neutron star', { mid: 1, bold: 1, size: 15 }) + t(398, y + 8, 'or', { mid: 1, size: 15 }) + t(398, y + 90, '6. black hole', { mid: 1, bold: 1, size: 15 });
  return s + t(20, 492, 'It swells up, then explodes. What is left depends on the mass.', { size: 15 }) + t(20, 516, 'Not to scale.', { size: 14, c: MUTED });
}];

// MUST SHOW: gravity towards the centre, motion along the circle, at right angles; the same speed (arrow length) everywhere.
D['p8-orbit'] = [456, () => {
  const x = 240, y = 226, R = 122, L = 62; let s = title('A satellite in a circular orbit') + pth(circ(x, y, R), MUTED, 1.8, 'none', 'stroke-dasharray="6 6"');
  s += ball(x, y, 36, BT) + pth(ell(x, y, 14, 36), INKH, 1.2) + pth(ell(x, y, 36, 12), INKH, 1.2) + t(x, y + 5, 'Earth', { mid: 1, bold: 1, size: 15, halo: 1 });
  const sat = (px, py, a, main) => `<g transform="translate(${r1(px)} ${r1(py)}) rotate(${a})">` + face('M-30 -7 L-11 -7 L-11 7 L-30 7 Z', [{ a: 90, gap: 4, c: BT }], 1.8) + face('M11 -7 L30 -7 L30 7 L11 7 Z', [{ a: 90, gap: 4, c: BT }], 1.8) + face('M-10 -10 L10 -10 L10 10 L-10 10 Z', [{ a: 0, gap: 4, c: BRH, w: 1.5 }], 2.2) + '</g>';
  for (const a of [-90, 30, 150]) { const p = pol(x, y, R, a), u = [Math.sin(rad(a)), -Math.cos(rad(a))], n = [-Math.cos(rad(a)), -Math.sin(rad(a))];
    if (Math.abs(u[0] * n[0] + u[1] * n[1]) > 1e-9) throw new Error('not at right angles');
    s += arrow(p[0] + n[0] * 14, p[1] + n[1] * 14, p[0] + n[0] * 66, p[1] + n[1] * 66, BLUE, 4.4, 12) + arrow(p[0] + u[0] * 30, p[1] + u[1] * 30, p[0] + u[0] * (30 + L), p[1] + u[1] * (30 + L), RED, 4.4, 12) + sat(...p, a + 90); }
  s += t(x + 12, y - 72, 'gravity', { c: BLUE, bold: 1, size: 15, halo: 1 }) + t(x - 90, y - R - 14, 'motion', { c: RED, bold: 1, size: 15 });
  return s + t(20, 398, 'Gravity pulls towards the centre, at right angles to', { size: 15, c: BLUE }) + t(20, 418, 'the motion. It changes the direction, not the speed.', { size: 15, c: BLUE }) + t(20, 442, 'Red arrows the same length: the same speed.', { size: 15, c: RED });
}];

write(fs, path, D, 'P8 diagrams');
