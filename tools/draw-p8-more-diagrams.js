#!/usr/bin/env node
// P8 Space, the pictures added on 2026-12-28. node tools/draw-p8-more-diagrams.js writes diagrams/physics/p8-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. (The older ones: draw-p8-diagrams.js.)
// Red = proton, motion or a supernova. Grey = neutron. Blue = gravity or the Earth. Brass = stars and galaxies. Not to scale, and it says so.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, GREY, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, ell, blank, face, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.6)', FNT = 'rgba(245,240,232,0.3)';
const D = {};
const pol = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// an engraved ball: fine lines all over, a second set on the shaded side
const ball = (x, y, r, c, w = 2.4) => { const d = circ(x, y, r), bx = [x - r, y - r, x + r, y + r]; const [ax, ay] = pol(x, y, r, -35), [bx1, by1] = pol(x, y, r, 125);
  const shade = `M${r1(ax)} ${r1(ay)} A${r} ${r} 0 0 1 ${r1(bx1)} ${r1(by1)} A${r1(r * 1.35)} ${r1(r * 1.35)} 0 0 0 ${r1(ax)} ${r1(ay)} Z`;
  return blank(d) + hatch(d, bx, { a: 0, gap: Math.max(3.2, r / 9), c, w: 1.3 }) + hatch(shade, bx, { a: 45, gap: Math.max(3, r / 11), c, w: 1.5 }) + pth(d, INK, w); };
const rays = (x, y, r0, r1_, n, c, w = 1.8, off = 0) => Array.from({ length: n }, (_, k) => { const a = off + k * 360 / n, k2 = k % 2 ? 0.72 : 1; const p = pol(x, y, r0, a), q = pol(x, y, r0 + (r1_ - r0) * k2, a); return line(...p, ...q, c, w); }).join('');
const dot = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const nucleus = (P, r = 9) => P.map(([x, y, k]) => dot(x, y, r, k ? RED : GREY) + pth(circ(x, y, r), INK, 1.6)).join('');
// a small spiral galaxy, seen at a slant: rx wide
const galaxy = (x, y, rx, k = 0.5, seed = 5, w = 2) => { const g = rnd(seed); let s = [0, 180].map(o => pth(poly(Array.from({ length: 34 }, (_, i) => { const a = rad(o + i * 10), r = rx * (0.14 + 0.86 * i / 33); return [x + r * Math.cos(a), y + r * k * Math.sin(a)]; })), INK, w)).join('');
  const n = Math.round(rx * 0.9); for (let i = 0; i < n; i++) { const a = 2 * Math.PI * g(), r = rx * Math.sqrt(g()); s += dot(x + r * Math.cos(a), y + r * k * Math.sin(a), r1(0.7 + 0.8 * g()), i % 3 ? INK : BRASS); } return s + dot(x, y, Math.max(2.2, rx * 0.14), BRASS); };
const burst = (x, y, r, seed, c = RT) => { const g = rnd(seed), P = Array.from({ length: 24 }, (_, k) => pol(x, y, k % 2 ? r * (0.5 + 0.1 * g()) : r * (0.85 + 0.25 * g()), k * 15)); return face(poly(P) + ' Z', [{ a: 45, gap: 4.4, c, w: 1.5 }]) + Array.from({ length: 22 }, () => { const p = pol(x, y, r * (1.04 + 0.2 * g()), 360 * g()); return dot(...p, r1(1 + g()), BRASS); }).join(''); };
const sat = (x, y, a, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${a}) scale(${k})">` + face('M-30 -7 L-11 -7 L-11 7 L-30 7 Z', [{ a: 90, gap: 4, c: BT }], 1.8) + face('M11 -7 L30 -7 L30 7 L11 7 Z', [{ a: 90, gap: 4, c: BT }], 1.8) + face('M-10 -10 L10 -10 L10 10 L-10 10 Z', [{ a: 0, gap: 4, c: BRH, w: 1.5 }], 2.2) + '</g>';

// MUST SHOW: light nuclei join into a heavier one (2 protons and 2 neutrons before and after); up to iron in stars, heavier than iron in a supernova, which spreads them.
D['p8-making-elements'] = [470, () => {
  const A = [[52, 96, 1], [68, 106, 0]], B = [[52, 152, 0], [68, 142, 1]], C = [[252, 116, 1], [269, 117, 0], [251, 133, 0], [268, 134, 1]];
  const n = (q, k) => q.filter(p => p[2] === k).length; if (n([...A, ...B], 1) !== n(C, 1) || n([...A, ...B], 0) !== n(C, 0)) throw new Error('particles lost');
  let s = title('Stars make the elements') + t(20, 66, 'Fusion: light nuclei join', { bold: 1 }) + nucleus(A) + nucleus(B) + arrow(88, 106, 130, 118, INK, 2.4, 9) + arrow(88, 142, 130, 130, INK, 2.4, 9) + rays(156, 124, 8, 18, 12, BRASS, 2) + arrow(184, 124, 232, 124, INK, 2.4, 9) + nucleus(C);
  s += t(296, 120, 'one heavier nucleus:', { size: 15 }) + t(296, 139, 'a new element', { size: 15, bold: 1 }) + dot(27, 183, 6, RED) + t(40, 188, 'proton', { size: 14 }) + dot(103, 183, 6, GREY) + t(116, 188, 'neutron', { size: 14 });
  s += dash(20, 206, 460, 206, FNT, 1.4) + rays(86, 290, 45, 55, 28, BRASS, 1.7) + ball(86, 290, 40, BRH) + arrow(152, 290, 186, 290, INK, 2.6, 10) + burst(240, 290, 46, 23) + arrow(306, 290, 340, 290, INK, 2.6, 10);
  const g = rnd(41); s += Array.from({ length: 34 }, (_, i) => dot(352 + 104 * g(), 246 + 88 * g(), r1(1.6 + 2 * g()), [BRASS, RED, BLUE, INK][i % 4])).join('');
  const cap = (x, a, b, c) => t(x, 366, a, { mid: 1, bold: 1, size: 15 }) + t(x, 386, b, { mid: 1, size: 14 }) + t(x, 404, c, { mid: 1, size: 14 });
  s += cap(86, 'a star', 'makes elements', 'up to iron') + cap(240, 'a supernova', 'makes elements', 'heavier than iron') + cap(400, 'spread out', 'through the', 'universe');
  return s + t(20, 440, 'All the natural elements came from fusion in stars.', { size: 15 }) + t(20, 460, 'Not to scale.', { size: 14, c: MUTED });
}];

// MUST SHOW: twice as far, twice as fast (arrow lengths in proportion); the same galaxies closer together in the past.
D['p8-expanding-universe'] = [478, () => {
  let s = title('The universe is expanding') + t(20, 64, 'Further away, moving faster', { bold: 1 }) + galaxy(240, 116, 24, 0.5, 5);
  [[-76, 9], [-150, 13], [76, 17], [150, 21]].forEach(([d, q]) => { const x = 240 + d, v = Math.abs(d) * 0.36, u = Math.sign(d); s += galaxy(x, 116, 17, 0.5, q, 1.6) + arrow(x + u * 2, 90, x + u * (2 + v), 90, RED, 3.6, 10); });
  s += t(240, 152, 'our galaxy', { mid: 1, size: 14 }) + t(316, 152, 'slower', { mid: 1, size: 14, c: RED }) + t(390, 152, 'faster', { mid: 1, size: 14, c: RED }) + t(164, 152, 'slower', { mid: 1, size: 14, c: RED }) + t(90, 152, 'faster', { mid: 1, size: 14, c: RED });
  s += dash(20, 172, 460, 172, FNT, 1.4) + t(20, 198, 'So it was smaller in the past', { bold: 1 });
  const G = [[0, -0.05], [-0.62, -0.42], [0.5, -0.6], [-0.45, 0.55], [0.62, 0.42]], area = (x, R) => blank(circ(x, 292, R)) + pth(circ(x, 292, R), MUTED, 1.8, 'none', 'stroke-dasharray="6 5"') + G.map(([a, b], i) => galaxy(x + a * R, 292 + b * R, 12, 0.5, 5 + i * 4, 1.4)).join('');
  s += rays(48, 292, 9, 24, 16, RED, 2) + dot(48, 292, 6, RED) + arrow(84, 292, 116, 292, INK, 2.6, 10) + area(172, 44) + arrow(228, 292, 260, 292, INK, 2.6, 10) + area(362, 80);
  s += t(20, 392, 'the start: very', { size: 14 }) + t(20, 410, 'small, hot, dense', { size: 14 }) + t(172, 392, 'later', { mid: 1, size: 14 }) + t(362, 392, 'now', { mid: 1, size: 14 });
  return s + t(20, 444, 'This is the Big Bang theory. Red-shift is evidence for it.', { size: 15, bold: 1 }) + t(20, 467, 'Space itself stretches. Not to scale.', { size: 14, c: MUTED });
}];

// MUST SHOW: observation, theory that explains it, new observation since 1998 that can change ideas, and what is not understood.
D['p8-how-science-works'] = [470, () => {
  let s = title('From observation to theory'); const bx = (y, h) => face(`M20 ${y} L460 ${y} L460 ${y + h} L20 ${y + h} Z`, [], 1.8), txt = (y, a, L) => t(124, y + 25, a, { bold: 1 }) + L.map((q, i) => t(124, y + 46 + i * 19, q, { size: 15 })).join('');
  s += bx(52, 92) + face('M42 90 L82 82 L82 106 L42 98 Z', [{ a: 90, gap: 4, c: BRH }], 2) + face('M82 78 L92 76 L92 112 L82 110 Z', [], 2) + pth('M62 102 L50 132 M62 102 V132 M62 102 L74 132', INK, 2.2) + txt(52, 'Observe', ['The further away a galaxy is,', 'the faster it is moving away.']);
  s += arrow(66, 146, 66, 168, INK, 2.6, 10) + bx(170, 92) + rays(66, 216, 9, 28, 16, RED, 2.2) + dot(66, 216, 6, RED) + txt(170, 'Explain', ['The Big Bang theory explains this,', 'so scientists accept it.']);
  s += arrow(66, 264, 66, 286, INK, 2.6, 10) + bx(288, 92) + burst(66, 334, 24, 31) + txt(288, 'Observe again', ['Since 1998, supernovae suggest distant', 'galaxies are receding ever faster.']);
  s += t(20, 408, 'New observations can change our ideas.', { bold: 1, size: 15 }) + dot(27, 432, 4, BRASS) + t(40, 437, 'Still not understood: dark mass and dark energy.', { size: 15 }) + t(40, 457, 'Nobody knows yet what they are.', { size: 15 });
  return s;
}];

// MUST SHOW: one star, eight planets in order, a dwarf planet, a moon; the Milky Way much bigger, with the solar system a small part of it.
D['p8-solar-system'] = [478, () => {
  let s = title('Our solar system'); const y = 142, P = [['Mercury', 82, 4], ['Venus', 112, 7], ['Earth', 148, 8], ['Mars', 186, 5], ['Jupiter', 236, 22], ['Saturn', 306, 15], ['Uranus', 368, 11], ['Neptune', 412, 11]];
  if (P.length !== 8) throw new Error('eight planets');
  s += `<g>${blank(circ(8, y, 52)) + hatch(circ(8, y, 52), [-44, y - 52, 60, y + 52], { a: 0, gap: 5, c: BRH, w: 1.5 }) + pth(circ(8, y, 52), INK, 2.4)}</g>` + t(24, y + 5, 'Sun', { mid: 1, bold: 1, size: 15, halo: 1 }) + dash(62, y, 470, y, FNT, 1.4);
  P.forEach(([a, x, r], i) => { const up = i % 2; s += (i === 5 ? pth(ell(x, y, 30, 8), INK, 2) + pth(ell(x, y, 25, 6), MUTED, 1.4) : '') + ball(x, y, r, i === 2 ? BT : i === 3 ? RT : BRH, r > 9 ? 2.2 : 1.8) + (i === 5 ? pth(`M${x - 30} ${y} A30 8 0 0 0 ${x + 30} ${y}`, INK, 2.2) + pth(`M${x - 25} ${y} A25 6 0 0 0 ${x + 25} ${y}`, MUTED, 1.4) : '') + line(x, up ? y - r - 4 : y + r + 4, x, up ? y - 44 : y + 44, MUTED, 1.2) + t(x, up ? y - 50 : y + 58, a, { mid: 1, size: 14 }); });
  s += dot(161, y - 9, 2.6, INK) + line(162, y - 12, 164, y - 62, MUTED, 1.2) + t(172, y - 68, 'the Moon', { mid: 1, size: 14, c: BLUE }) + dot(452, y, 3, INK) + line(452, y - 6, 452, y - 26, MUTED, 1.2) + t(462, y - 32, 'Pluto', { end: 1, size: 14, c: RED }) ;
  s += t(20, 232, 'One star, eight planets, dwarf planets like Pluto,', { size: 15 }) + t(20, 252, 'and the moons that orbit planets.', { size: 15 }) + dash(20, 270, 460, 270, FNT, 1.4);
  s += t(20, 296, 'A small part of the Milky Way', { bold: 1 }) + galaxy(170, 372, 140, 0.4, 77, 3) + dot(236, 392, 5, RED) + line(330, 352, 242, 389, RED, 1.4) + t(336, 344, 'our solar system', { size: 15, bold: 1, c: RED }) + t(336, 364, 'is about here', { size: 15 });
  return s + t(20, 464, 'Not to scale.', { size: 14, c: MUTED });
}];

// MUST SHOW: planet round the Sun, moon round a planet, artificial satellite round the Earth; gravity pulls each to the body it orbits.
D['p8-planets-moons-satellites'] = [474, () => {
  let s = title('What orbits what?'); const S = [58, 162], E = [296, 162], M = [E[0] + 92 * Math.cos(rad(-38)), E[1] + 92 * Math.sin(rad(-38))], T = [E[0] + 50 * Math.cos(rad(125)), E[1] + 50 * Math.sin(rad(125))];
  s += rays(...S, 35, 46, 24, BRASS, 1.8) + ball(...S, 30, BRH) + pth(`M${r1(S[0] + 238 * Math.cos(rad(-26)))} ${r1(S[1] + 238 * Math.sin(rad(-26)))} A238 238 0 0 1 ${r1(S[0] + 238 * Math.cos(rad(26)))} ${r1(S[1] + 238 * Math.sin(rad(26)))}`, BRASS, 2, 'none', 'stroke-dasharray="6 6"');
  s += pth(circ(...E, 92), MUTED, 1.8, 'none', 'stroke-dasharray="6 6"') + pth(circ(...E, 50), RED, 1.6, 'none', 'stroke-dasharray="4 5"') + ball(...E, 22, BT) + ball(...M, 8, INKH, 2) + sat(...T, 35, 0.52);
  s += arrow(E[0] - 58, E[1], E[0] - 118, E[1], BLUE, 4, 12) + arrow(M[0] - 13 * Math.cos(rad(-38)), M[1] - 13 * Math.sin(rad(-38)), E[0] + 56 * Math.cos(rad(-38)), E[1] + 56 * Math.sin(rad(-38)), BLUE, 4, 10) + arrow(E[0] + 41 * Math.cos(rad(125)), E[1] + 41 * Math.sin(rad(125)), E[0] + 24 * Math.cos(rad(125)), E[1] + 24 * Math.sin(rad(125)), BLUE, 3, 7);
  s += t(58, 226, 'the Sun', { mid: 1, size: 15, bold: 1 }) + t(150, 146, 'gravity', { size: 15, c: BLUE, bold: 1, halo: 1 }) + t(402, 98, 'Moon', { size: 15, bold: 1 }) + leader(396, 236, E[0] + 14, E[1] + 12) + t(402, 241, 'Earth', { size: 15, bold: 1 }) + line(T[0] - 8, T[1] + 10, 214, 254, INK, 1.3) + t(208, 268, 'satellite', { mid: 1, size: 15, bold: 1 });
  s += dash(20, 284, 460, 284, FNT, 1.4) + [['Planet', 'orbits the Sun, which is a star'], ['Moon', 'a natural satellite: it orbits a planet'], ['Artificial satellite', 'made by people, mostly round the Earth']].map(([a, b], i) => t(20, 310 + i * 26, a, { bold: 1, size: 15 }) + t(172, 310 + i * 26, b, { size: 15 })).join('');
  s += dash(20, 376, 460, 376, FNT, 1.4) + t(20, 402, 'The same for all three:', { bold: 1, size: 15 }) + t(20, 423, 'gravity keeps them in orbit round something bigger,', { size: 15 }) + t(20, 443, 'and the orbits are close to circles.', { size: 15 });
  return s + t(20, 465, 'Not to scale.', { size: 14, c: MUTED });
}];
write(fs, path, D, 'P8 diagrams written');
