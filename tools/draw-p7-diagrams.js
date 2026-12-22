#!/usr/bin/env node
// P7 Magnetism diagrams (2026-12-22). node tools/draw-p7-diagrams.js writes diagrams/physics/p7-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies.
// Field lines are traced from the field; every force direction is worked out as current x field, and asserted below.
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, GREY, FAINT, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, ell, blank, face, label, leader, write } = require('./lib-draw.js');
const RT = 'rgba(224,82,82,0.55)', BT = 'rgba(78,207,170,0.55)', INKH = 'rgba(245,240,232,0.6)', BRH = 'rgba(232,160,64,0.75)';
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const must = (ok, s) => { if (!ok) throw new Error('physics: ' + s); };
const rect = (x, y, w, h) => `M${r1(x)} ${r1(y)} H${r1(x + w)} V${r1(y + h)} H${r1(x)} Z`, rp = (x, y, w, h) => `M${r1(x)} ${r1(y)} L${r1(x + w)} ${r1(y)} L${r1(x + w)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`;
const D = {};

// field lines of two poles, N (+) and S (-): step along the field from a start angle at N until S or the edge
const trace = (N, S, a, { step = 2, box = [0, 0, 480, 480], r0 = 9 } = {}) => {
  let p = [N[0] + r0 * Math.cos(a), N[1] + r0 * Math.sin(a)]; const pts = [p];
  const B = ([x, y]) => { const dn = [x - N[0], y - N[1]], ds = [x - S[0], y - S[1]], n = Math.hypot(...dn) ** 3, s = Math.hypot(...ds) ** 3, b = [dn[0] / n - ds[0] / s, dn[1] / n - ds[1] / s], l = Math.hypot(...b); return [b[0] / l, b[1] / l]; };
  for (let k = 0; k < 2000; k++) { const b = B(p), m = B([p[0] + b[0] * step / 2, p[1] + b[1] * step / 2]); p = [p[0] + m[0] * step, p[1] + m[1] * step]; if (Math.hypot(p[0] - S[0], p[1] - S[1]) < r0) { pts.push(p); return { pts, home: true }; } if (p[0] < box[0] || p[0] > box[2] || p[1] < box[1] || p[1] > box[3]) return { pts, home: false }; pts.push(p); }
  return { pts, home: false };
};
const flow = (f, c = INK, w = 2) => { const p = f.pts, m = f.home ? p.length >> 1 : Math.round(p.length * 0.62), a = Math.atan2(p[m + 2 < p.length ? m + 2 : m][1] - p[m - 2][1], p[m + 2 < p.length ? m + 2 : m][0] - p[m - 2][0]); return pth(poly(p.filter((_, i) => i % 3 === 0 || i === p.length - 1)), c, w) + head(p[m][0] + 6 * Math.cos(a), p[m][1] + 6 * Math.sin(a), a, c, 8); };
const mirror = (f, c = INK, w = 2) => { if (f.home) return ''; const p = f.pts.map(([x, y]) => [480 - x, y]).reverse(), m = Math.round(p.length * 0.42), a = Math.atan2(p[m + 2][1] - p[m - 2][1], p[m + 2][0] - p[m - 2][0]); return pth(poly(p.filter((_, i) => i % 3 === 0 || i === p.length - 1)), c, w) + head(p[m][0] + 6 * Math.cos(a), p[m][1] + 6 * Math.sin(a), a, c, 8); };
const compass = (x, y, a, r = 15) => blank(circ(x, y, r)) + pth(circ(x, y, r), BRASS, 3.4) + pth(circ(x, y, r - 3.2), INK, 0.9) + `<path d="M${r1(x + (r - 5) * Math.cos(a))} ${r1(y + (r - 5) * Math.sin(a))} L${r1(x + 3.4 * Math.cos(a + 1.57))} ${r1(y + 3.4 * Math.sin(a + 1.57))} L${r1(x - 3.4 * Math.cos(a + 1.57))} ${r1(y - 3.4 * Math.sin(a + 1.57))} Z" fill="${RED}"/>` + `<path d="M${r1(x - (r - 5) * Math.cos(a))} ${r1(y - (r - 5) * Math.sin(a))} L${r1(x + 3.4 * Math.cos(a + 1.57))} ${r1(y + 3.4 * Math.sin(a + 1.57))} L${r1(x - 3.4 * Math.cos(a + 1.57))} ${r1(y - 3.4 * Math.sin(a + 1.57))} Z" fill="${BLUE}"/>`;
const barMagnet = (x, y, w, h, nLeft = true, tag = 18, inset = w * 0.16) => { const L = rp(x, y, w / 2, h), R = rp(x + w / 2, y, w / 2, h); return face(L, [{ a: 45, gap: 4.5, c: nLeft ? RT : BT, w: 1.6 }]) + face(R, [{ a: -45, gap: 4.5, c: nLeft ? BT : RT, w: 1.6 }]) + t(x + inset, y + h / 2 + tag * 0.36, nLeft ? 'N' : 'S', { mid: 1, bold: 1, size: tag, halo: 1 }) + t(x + w - inset, y + h / 2 + tag * 0.36, nLeft ? 'S' : 'N', { mid: 1, bold: 1, size: tag, halo: 1 }); };

// MUST SHOW: lines out of N and into S, never crossing, closest at the poles; a compass lies along the line.
D['p7-bar-magnet-field'] = [390, () => {
  const cy = 196, N = [158, cy], S = [322, cy], bx = [16, 50, 464, 342]; let s = title("A bar magnet's field"), P = null;
  for (const a of [28, 52, 78, 106, 136]) for (const g of [1, -1]) { const f = trace(N, S, rad(180 - (180 - a)) * g, { box: bx }); s += flow(f) + mirror(f); if (a === 78 && g === 1) P = f; }
  s += flow(trace(N, S, Math.PI, { box: bx })); const back = trace([S[0], S[1]], [N[0], N[1]], 0, { box: bx }).pts.reverse(); s += pth(poly([back[0], back[back.length - 1]]), INK, 2) + head(388, cy, Math.PI, INK, 8);
  s += barMagnet(140, cy - 24, 200, 48);
  const m = P.pts.length >> 1, q = P.pts[Math.round(m * 0.8)], q2 = P.pts[Math.round(m * 0.8) + 3]; s += compass(q[0], q[1], Math.atan2(q2[1] - q[1], q2[0] - q[0])) + label(q[0] + 2, q[1] + 33, 'compass', { c: BRASS, mid: 1, halo: 1 });
  return s + t(20, 364, 'Arrows go from N to S. Lines closer: stronger field.');
}];

// MUST SHOW: circles round the wire, wider apart further out; current up gives anticlockwise seen from above.
D['p7-straight-wire-field'] = [420, () => {
  const x = 240, y = 236, k = 0.4; let s = title('The field around a straight wire');
  const card = `M62 ${y + 78} L130 ${y - 88} L418 ${y - 88} L350 ${y + 78} Z`; must(cross([0, 1, 0], [0, 0, 1])[0] > 0, 'current up, point in front: field to the right');
  s += hatch(card, [62, y - 88, 418, y + 78], { a: 0, gap: 7, c: 'rgba(245,240,232,0.13)', w: 1 }) + pth(card, INK, 2.2) + pth(`M62 ${y + 78} v7 H350 L418 ${y - 81} v-7`, INK, 1.6);
  s += line(x, y + 4, x, y + 122, INK, 7) + line(x, y + 4, x, y + 122, BRASS, 3.6);
  s += blank(`M62 ${y + 78} L130 ${y - 88} L418 ${y - 88} L350 ${y + 78} Z`) + hatch(card, [62, y - 88, 418, y + 78], { a: 0, gap: 7, c: 'rgba(245,240,232,0.13)', w: 1 }) + pth(card, INK, 2.2);
  [24, 52, 90, 140].forEach(r => { s += pth(ell(x, y, r, r * k), BLUE, 2.4) + head(x + 7, y + r * k, 0, BLUE, 8) + (r > 30 ? head(x - 7, y - r * k, Math.PI, BLUE, 8) : ''); });
  const cp = (a, r) => [x + r * Math.cos(a), y + r * k * Math.sin(a), Math.atan2(k * Math.cos(a) * -1, Math.sin(a))]; // direction: right at the front
  [rad(20), rad(160)].forEach(a => { const [cx, cy, d] = cp(a, 90); s += compass(cx, cy, d, 12); });
  s += line(x, y, x, 72, INK, 7) + line(x, y, x, 74, BRASS, 3.6) + arrow(x + 20, 168, x + 20, 92, RED, 3, 10) + label(x + 34, 118, 'current', { c: RED }) + label(x + 34, 140, 'upwards', { c: RED }) + label(28, y + 104, 'magnetic field', { c: BLUE, halo: 1 }) + line(84, y + 90, 120, y + 32, BLUE, 1.3);
  return s + t(20, 378, 'Right hand: thumb along the current,') + t(20, 401, 'fingers curl the way the field goes.');
}];

// MUST SHOW: a bar magnet's pattern outside, straight and even inside; the grip rule gives N at the left for current up the front.
D['p7-solenoid-field'] = [428, () => {
  const cy = 196, x0 = 142, x1 = 338, R = 38, n = 9, N = [x0 + 6, cy], S = [x1 - 6, cy], bx = [14, 50, 466, 340]; must(cross([0, 0, 1], [0, 1, 0])[0] < 0, 'current up the front: north pole at the left');
  let s = title('The field of a solenoid');
  for (const a of [40, 66, 94, 126]) for (const g of [1, -1]) { const f = trace(N, S, rad(a) * g, { box: bx, r0: 26 }); s += flow(f) + mirror(f); }
  s += arrow(x0 - 18, cy, 34, cy, INK, 2, 8) + line(x1 + 118, cy, x1 + 18, cy, INK, 2) + head(x1 + 60, cy, Math.PI, INK, 8);
  const dx = (x1 - x0) / n, body = rp(x0 - 6, cy - R - 2, x1 - x0 + 16, 2 * R + 4); s += blank(body);
  for (let k = 0; k < n; k++) { const x = x0 + k * dx; s += pth(`M${r1(x)} ${cy - R} C${r1(x + 12)} ${cy - R} ${r1(x + 12 + dx)} ${cy + R} ${r1(x + dx)} ${cy + R}`, 'rgba(232,160,64,0.75)', 2.4); }
  for (const o of [-20, 0, 20]) s += line(x1 - 2, cy + o, x0 + 4, cy + o, INK, 1.8) + head(x0 + 77, cy + o, Math.PI, INK, 8);
  for (let k = 0; k <= n; k++) { const x = x0 + k * dx, d = `M${r1(x)} ${cy + R} C${r1(x - 11)} ${cy + R} ${r1(x - 11)} ${cy - R} ${r1(x)} ${cy - R}`; s += pth(d, INK, 7) + pth(d, BRASS, 3.8); if (k % 3 === 1) s += head(x - 8.3, cy - 15, -Math.PI / 2, PAPER, 15) + head(x - 8.3, cy - 13, -Math.PI / 2, RED, 11); }
  s += pth(`M${x0} ${cy + R} V318`, INK, 7) + pth(`M${x0} ${cy + R} V318`, BRASS, 3.8) + pth(`M${x1} ${cy + R} V318`, INK, 7) + pth(`M${x1} ${cy + R} V318`, BRASS, 3.8);
  s += t(x0 - 32, cy - 14, 'N', { bold: 1, mid: 1, size: 20, c: RED, halo: 1 }) + t(x1 + 32, cy - 14, 'S', { bold: 1, mid: 1, size: 20, c: BLUE, halo: 1 });
  return s + t(20, 366, 'Red arrows: the current in the coil.', { c: RED }) + t(20, 389, 'Outside, the field is like a bar magnet\'s.') + t(20, 412, 'Inside, it is strong and the same all over.');
}];

// MUST SHOW: two separate circuits; the coil pulls the iron down, the other end lifts and closes the contacts; a spring pulls it back.
D['p7-relay'] = [470, () => {
  let s = title('How a relay works'); const base = rp(30, 318, 420, 14);
  s += face(base, [{ a: 35, gap: 5, c: INKH }]);
  // electromagnet
  const core = rp(102, 204, 26, 114); s += face(core, [{ a: 90, gap: 4, c: INKH }]);
  s += face(rp(78, 206, 74, 8), [], 2) + face(rp(78, 304, 74, 8), [], 2); for (let y = 218; y <= 300; y += 7.4) { const d = `M80 ${r1(y)} C96 ${r1(y + 6)} 134 ${r1(y + 6)} 150 ${r1(y)}`; s += pth(d, INK, 7.4) + pth(d, BRASS, 4.6); }
  s += pth('M80 218 H40 V352 H84', BLUE, 2.6) + pth('M150 300 H172 V352 H120', BLUE, 2.6) + line(84, 340, 84, 364, BLUE, 2.6) + line(96, 346, 96, 358, BLUE, 5) + line(96, 352, 120, 352, BLUE, 2.6);
  // rocker, tilted: iron end up, contact end down (at rest)
  const px = 236, py = 176, a = rad(-5), P = (u, v) => [px + u * Math.cos(a) + v * Math.sin(a) * -1, py + u * Math.sin(-a) * -1 * -1 + v]; const y = u => py - u * Math.tan(a) * -1;
  const bar = `M84 ${r1(y(84 - px) - 6)} L372 ${r1(y(372 - px) - 6)} L372 ${r1(y(372 - px) + 6)} L84 ${r1(y(84 - px) + 6)} Z`;
  s += face(`M${px} ${py + 4} L${px + 20} 318 L${px - 20} 318 Z`, [{ a: 90, gap: 5, c: INKH }]) + face(bar, [{ a: -5, gap: 4, c: INKH, w: 1.2 }]) + blank(circ(px, py, 8)) + pth(circ(px, py, 8), INK, 2.4) + `<circle cx="${px}" cy="${py}" r="2.6" fill="${INK}"/>`;
  // spring from the contact end down to the base
  const sx = 296, sy = y(sx - px) + 6; let sp = `M${sx} ${r1(sy)}`; for (let k = 0; k < 11; k++) sp += ` L${sx + (k % 2 ? -9 : 9)} ${r1(sy + 10 + k * (318 - sy - 20) / 10)}`; s += pth(sp + ` L${sx} 318`, INK, 2);
  // contacts: the lower strip is lifted to the upper one
  const cy = y(352 - px); s += line(352, cy - 6, 352, cy - 20, INK, 4) + pth(`M326 ${r1(cy - 22)} H414`, INK, 4) + `<circle cx="344" cy="${r1(cy - 27)}" r="6" fill="${RED}"/>` + pth('M326 114 H414', INK, 4) + `<circle cx="344" cy="120" r="6" fill="${RED}"/>`;
  s += pth(`M414 ${r1(cy - 22)} H430 V262 M430 286 V352 H400`, RED, 3.4) + pth('M414 114 H456 V390 H372 V376', RED, 3.4) + blank(circ(430, 274, 13)) + pth(circ(430, 274, 13), RED, 2.6) + t(430, 280, 'M', { mid: 1, bold: 1, c: RED }) + line(400, 336, 400, 368, RED, 3) + line(388, 344, 388, 360, RED, 6) + pth('M388 352 H372 V376', RED, 3.4);
  s += arrow(100, 126, 100, 158, BRASS, 3.4, 10) + arrow(384, 178, 384, 146, BRASS, 3.4, 10);
  s += label(20, 66, '1. A small current flows in the coil.', { c: BLUE }) + label(20, 87, '2. The coil pulls the iron down.', { c: BRASS });
  s += label(px, 160, 'pivot', { mid: 1, halo: 1 }) + label(312, 262, 'spring') + label(338, 104, 'contacts', { halo: 1 }) + label(40, 384, 'small current', { c: BLUE }) + label(348, 412, 'large current', { c: RED });
  return s + t(20, 436, '3. The other end lifts and closes the contacts.', { c: BRASS, size: 15 }) + t(20, 458, '4. A large current flows in the second circuit.', { c: RED, size: 15 });
}];

// MUST SHOW: thumb = force, first finger = field, second finger = current, all at right angles, and it must be a left hand.
D['p7-left-hand-rule'] = [420, () => {
  must(cross([0, 0, 1], [1, 0, 0])[1] > 0, 'current towards you, field to the right: force up');
  let s = title("Fleming's left-hand rule"); const kx = 236, ky = 232;
  // a jointed hand: each part is a thick round-ended line; ink first, paper on top, so the parts join into one outline
  const parts = [['M96 262 L178 254', 74], ['M150 246 L206 240', 84], [`M208 214 L${kx + 6} 208 L318 206 L356 205`, 27], ['M168 214 L176 172 L186 130 L188 112', 31], ['M212 268 L244 272 L238 284 L208 286', 24], ['M206 288 L232 292 L226 302 L200 304', 22]];
  const mid = 'M214 242 L250 252 L282 280 L304 302'; const lay = (d, w) => pth(d, INK, w + 5) , fill = (d, w) => pth(d, PAPER, w);
  s += parts.map(p => lay(...p)).join('') + parts.map(p => fill(...p)).join('');
  for (const [d, w] of [['M212 268 L244 272 L238 284 L208 286', 24], ['M206 288 L232 292 L226 302 L200 304', 22]]) s += lay(d, w) + fill(d, w);
  s += lay(mid, 27) + fill(mid, 27);
  // engraving: short curved strokes on the shaded side, knuckle rings, a riveted brass cuff
  const st = (x1, y1, x2, y2, b) => pth(`M${x1} ${y1} Q${(x1 + x2) / 2 + b} ${(y1 + y2) / 2 + b} ${x2} ${y2}`, INKH, 1.3);
  for (let x = 252; x < 352; x += 6) s += st(x, 217, x - 4, 209, 1.5); for (let y = 118; y < 206; y += 6) s += st(r1(186 - (y - 118) * 0.16) - 11, y, r1(186 - (y - 118) * 0.16) - 3, y + 3, 1);
  for (let k = 0; k < 12; k++) s += st(238 + k * 5.4, 262 + k * 3.9, 244 + k * 5.4, 254 + k * 3.9, 1); for (let k = 0; k < 13; k++) s += st(132 + k * 6, 288 - k * 0.6, 126 + k * 6, 268 - k * 0.6, -2);
  s += pth('M286 194 q5 12 0 24 M326 193 q5 12 0 24', INK, 1.5) + pth('M171 166 q12 6 26 6 M176 138 q13 5 26 4', INK, 1.5) + pth('M250 268 q12 -4 16 -16 M274 290 q12 -4 17 -16', INK, 1.5);
  const cuff = 'M66 216 L112 212 L120 306 L74 312 Z'; s += face(cuff, [{ a: 85, gap: 5, c: BRH, w: 1.6 }], 2.6) + [[74, 224], [104, 221], [82, 303], [111, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${BRASS}"/>`).join('');
  s += arrow(188, 92, 188, 56, RED, 5, 14) + arrow(374, 204, 424, 204, BLUE, 5, 14) + arrow(318, 316, 350, 347, BRASS, 5, 14);
  s += t(208, 70, 'thumb:', { c: RED, bold: 1 }) + t(208, 90, 'force', { c: RED }) + t(462, 162, 'first finger:', { c: BLUE, bold: 1, end: 1 }) + t(462, 182, 'field, N to S', { c: BLUE, end: 1 }) + t(362, 324, 'second finger:', { c: BRASS, bold: 1, size: 15 }) + t(362, 344, 'current, + to −', { c: BRASS, size: 15 });
  return s + t(20, 382, 'Left hand. All three at right angles.') + t(20, 405, 'Here the current comes towards you.', { c: MUTED });
}];

// ---- the turning-coil machines, drawn in 3D: x right (the field, N to S), y up, z towards you
const V = (x, y, z) => [240 + x + 0.3 * z, 196 - y + 0.5 * z], pp = (...q) => poly(q.map(a => V(...a))) + ' Z';
const block = (x0, x1, y0, y1, z0, z1, c, a) => face(pp([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]), [{ a: 0, gap: 6, c, w: 1.1 }]) + face(pp([x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]), [{ a: 58, gap: 3.6, c, w: 1.5 }]) + face(pp([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]), [{ a, gap: 4.8, c, w: 1.5 }]);
const wire = (q, w = 4.4) => { const d = poly(q.map(a => V(...a))); return pth(d, INK, w + 3.4) + pth(d, BRASS, w); };
const machine = (kind) => {
  const W = 66, zb = -84, zf = 50, zr = 118; let s = block(-200, -104, -36, 36, -74, 48, RT, 45);
  // field lines across the gap
  for (const z of [-56, -14, 28]) { const a = V(-100, 0, z), b = V(100, 0, z); s += dash(a[0], a[1], b[0], b[1], BLUE, 1.6); }
  s += block(104, 200, -36, 36, -74, 48, BT, -45);
  const n = V(-152, 0, 48), so = V(152, 0, 48); s += t(n[0], n[1] + 8, 'N', { bold: 1, size: 24, mid: 1, halo: 1 }) + t(so[0], so[1] + 8, 'S', { bold: 1, size: 24, mid: 1, halo: 1 });
  s += wire([[-9, 0, zr], [-9, 0, zf], [-W, 0, zf], [-W, 0, zb], [W, 0, zb], [W, 0, zf], [9, 0, zf], [9, 0, zr]]);
  return s;
};
const ring = (z, r, split) => { const [x, y] = V(0, 0, z); return blank(circ(x, y, r)) + hatch(circ(x, y, r), [x - r, y - r, x + r, y + r], { a: 90, gap: 3.4, c: BRH, w: 1.5 }) + pth(circ(x, y, r), INK, 2.4) + (split ? pth(`M${r1(x)} ${r1(y - r - 1)} V${r1(y + r + 1)}`, PAPER, 7) + line(x - 3.5, y - r + 0.5, x - 3.5, y + r - 0.5, INK, 2) + line(x + 3.5, y - r + 0.5, x + 3.5, y + r - 0.5, INK, 2) : '') + blank(circ(x, y, 4)) + pth(circ(x, y, 4), INK, 1.6); };
const brush = (x, y, w = 24, h = 14) => face(rp(x, y - h / 2, w, h), [{ a: 0, gap: 3.4, c: INKH }], 2);
const turn = (x, y, r, c = MUTED) => pth(`M${r1(x - r)} ${y} A${r} ${r * 0.62} 0 0 1 ${r1(x + r * 0.92)} ${r1(y - r * 0.24)}`, c, 2.6) + head(x + r * 1.0, y + 2, 1.25, c, 9);

// MUST SHOW: opposite currents on the two sides, so opposite forces (left up, right down); a split ring with a brush on each half.
D['p7-motor'] = [472, () => {
  const B = [1, 0, 0]; must(cross([0, 0, 1], B)[1] > 0, 'left side: current towards you, force up'); must(cross([0, 0, -1], B)[1] < 0, 'right side: current away, force down');
  let s = title('A simple electric motor') + machine(); const c = V(0, 0, 124);
  // current: + of the cell to the right brush, away up the right side, across the back, towards you down the left side
  const a1 = V(-66, 0, 10), b1 = V(-66, 0, 40), a2 = V(66, 0, 30), b2 = V(66, 0, -2), k1 = V(24, 0, -84), k2 = V(-10, 0, -84); s += head(b1[0], b1[1], Math.atan2(b1[1] - a1[1], b1[0] - a1[0]), RED, 11) + head(b2[0], b2[1], Math.atan2(b2[1] - a2[1], b2[0] - a2[0]), RED, 11) + head(k2[0], k2[1], Math.PI, RED, 11);
  const f1 = V(-66, 0, -30), f2 = V(66, 0, -40); s += arrow(f1[0], f1[1] - 6, f1[0], f1[1] - 74, BRASS, 5, 13) + arrow(f2[0], f2[1] + 8, f2[0], f2[1] + 66, BRASS, 5, 13);
  s += ring(124, 20, true) + brush(c[0] - 46, c[1]) + brush(c[0] + 22, c[1]);
  s += pth(`M${c[0] - 46} ${c[1]} H${c[0] - 78} V338 H${c[0] - 14}`, INK, 2.6) + pth(`M${c[0] + 46} ${c[1]} H${c[0] + 78} V338 H${c[0] + 6}`, INK, 2.6) + line(c[0] - 14, 330, c[0] - 14, 346, INK, 5.5) + line(c[0] + 6, 322, c[0] + 6, 354, INK, 2.6) + label(c[0] + 14, 330, '+', { bold: 1 }) + label(c[0] - 30, 330, '−', { bold: 1 }) + head(c[0] + 78, 290, -Math.PI / 2, RED, 10) + head(c[0] - 78, 304, Math.PI / 2, RED, 10);
  s += t(f1[0] - 10, f1[1] - 60, 'force', { c: BRASS, bold: 1, end: 1, halo: 1 }) + t(f2[0] - 9, f2[1] + 31, 'force', { c: BRASS, bold: 1, end: 1, halo: 1 }) + label(20, 312, 'split ring') + leader(88, 307, c[0] - 12, c[1] + 6) + label(410, 300, 'brush') + leader(406, 295, c[0] + 38, c[1] + 2);
  return s + t(20, 384, 'Red: the current. It goes opposite ways on the', { size: 15, c: RED }) + t(20, 405, 'two sides, so the forces turn the coil.', { size: 15, c: RED }) + t(20, 432, 'Every half turn, the split-ring commutator swaps', { size: 15 }) + t(20, 453, 'the current over, so the coil keeps turning.', { size: 15 });
}];

// the coil is drawn with its face parallel to the field lines, where the potential difference is greatest: the dot marks that moment
const graph = (y, f, note) => { const x0 = 62, x1 = 440, A = 34; let s = arrow(x0, y + (f(0.75) < 0 ? 46 : 12), x0, y - 50, INK, 2.2, 8) + arrow(x0, y, 462, y, INK, 2.2, 8); const p = Array.from({ length: 361 }, (_, i) => [x0 + i, y - A * f(i / 180)]); return s + pth(poly(p), RED, 3) + `<circle cx="${x0 + 225}" cy="${r1(y - A)}" r="5" fill="${BRASS}"/>` + label(x0 + 236, y - A - 6, 'coil as drawn', { size: 14, c: BRASS }) + label(x0 + 8, y - 44, 'potential difference', { size: 14 }) + label(462, y + 18, 'time', { end: 1, size: 14 }); };
// MUST SHOW: two whole slip rings, one brush on each; the output goes above and below zero, one cycle a turn.
D['p7-alternator'] = [506, () => {
  let s = title('An alternator makes AC') + machine(); const a = V(0, 0, 92), b = V(0, 0, 146);
  s += ring(92, 17, false) + pth(`M${a[0] + 4} ${a[1] + 4} L${b[0]} ${b[1]}`, INK, 6) + ring(146, 17, false) + brush(a[0] + 20, a[1] - 2, 24, 12) + brush(b[0] - 44, b[1] + 2, 24, 12);
  s += pth(`M${a[0] + 44} ${a[1] - 2} H${a[0] + 66} V316`, INK, 2.6) + pth(`M${b[0] - 44} ${b[1] + 2} H140 V316`, INK, 2.6) + turn(V(0, 0, -84)[0], V(0, 0, -84)[1] - 26, 34, BRASS) + label(V(0, 0, -84)[0] + 46, V(0, 0, -84)[1] - 36, 'turned', { c: BRASS });
  s += label(20, 316, 'slip rings') + leader(90, 311, b[0] - 8, b[1] + 8) + leader(90, 311, a[0] - 8, a[1] + 8) + label(410, 300, 'brush') + leader(406, 295, a[0] + 36, a[1] + 2);
  return s + graph(394, x => Math.sin(2 * Math.PI * x)) + t(20, 470, 'The slip rings pass on the coil’s output as it is,'.replace('’', "'"), { size: 15 }) + t(20, 491, 'so the potential difference reverses every half turn.', { size: 15 });
}];
// MUST SHOW: a split ring; the output stays on one side of zero.
D['p7-dynamo'] = [490, () => {
  let s = title('A dynamo makes DC') + machine(); const c = V(0, 0, 124);
  s += ring(124, 20, true) + brush(c[0] - 46, c[1]) + brush(c[0] + 22, c[1]) + pth(`M${c[0] - 46} ${c[1]} H${c[0] - 66} V316`, INK, 2.6) + pth(`M${c[0] + 46} ${c[1]} H${c[0] + 66} V316`, INK, 2.6) + turn(V(0, 0, -84)[0], V(0, 0, -84)[1] - 26, 34, BRASS) + label(V(0, 0, -84)[0] + 46, V(0, 0, -84)[1] - 36, 'turned', { c: BRASS });
  s += label(20, 312, 'split ring') + leader(88, 307, c[0] - 12, c[1] + 6) + label(410, 300, 'brush') + leader(406, 295, c[0] + 38, c[1] + 2);
  return s + graph(396, x => Math.abs(Math.sin(2 * Math.PI * x))) + t(20, 450, 'The split ring swaps the connections every half', { size: 15 }) + t(20, 471, 'turn, so the potential difference stays one way.', { size: 15 });
}];

// ---- moving-coil devices, cut in half: a pot magnet with a centre pole, a coil in the gap
const pot = (x, y, flip) => { const m = u => x + u * flip, P = q => poly(q.map(([a, b]) => [m(a), y + b])) + ' Z', H = c => [{ a: 45 * flip, gap: 5, c, w: 1.4 }];
  return face(P([[-88, -86], [-66, -86], [-66, 86], [-88, 86]]), H(INKH)) + face(P([[-66, -86], [0, -86], [0, -46], [-66, -46]]), H(BT)) + face(P([[-66, 46], [0, 46], [0, 86], [-66, 86]]), H(BT)) + face(P([[-66, -24], [4, -24], [4, 24], [-66, 24]]), H(RT)) + t(m(-32), y + 6, 'N', { mid: 1, bold: 1, size: 18, halo: 1 }) + t(m(-33), y - 60, 'S', { mid: 1, bold: 1, size: 18, halo: 1 }) + t(m(-33), y + 72, 'S', { mid: 1, bold: 1, size: 18, halo: 1 }); };
const coilCut = (x, y, flip) => { let s = pth(`M${x - 40 * flip} ${y - 33} H${x + 22 * flip} M${x - 40 * flip} ${y + 33} H${x + 22 * flip}`, INK, 2.2); for (let k = 0; k < 5; k++) for (const v of [-38, 38]) s += `<circle cx="${r1(x + (-36 + k * 9) * flip)}" cy="${y + v}" r="4.4" fill="${BRASS}"/>` + pth(circ(x + (-36 + k * 9) * flip, y + v, 4.4), INK, 1.3); return s; };
const waves = (x, y, flip, c) => [0, 20, 40].map((d, i) => pth(`M${x + d * flip} ${y - 46 - i * 9} Q${x + (d + 22 + i * 3) * flip} ${y} ${x + d * flip} ${y + 46 + i * 9}`, c, 2.6)).join('');
const wiggle = (x0, x1, y, c) => pth(poly(Array.from({ length: 61 }, (_, i) => [x0 + (x1 - x0) * i / 60, y - 9 * Math.sin(2 * Math.PI * 2.5 * i / 60) * (0.55 + 0.45 * Math.sin(i / 9))])), c, 2.4);
// MUST SHOW: varying current in, coil in the magnet's gap fixed to the cone, cone moves, sound out.
D['p7-loudspeaker'] = [418, () => {
  const x = 170, y = 196; let s = title('A moving-coil loudspeaker, cut in half');
  const up = `M${x + 22} ${y - 34} L${x + 130} ${y - 116} L${x + 138} ${y - 108} L${x + 30} ${y - 24} Z`, dn = `M${x + 22} ${y + 34} L${x + 130} ${y + 116} L${x + 138} ${y + 108} L${x + 30} ${y + 24} Z`;
  s += pot(x, y, 1) + coilCut(x, y, 1) + face(up, [{ a: 90, gap: 4, c: INKH, w: 1.2 }]) + face(dn, [{ a: 90, gap: 4, c: INKH, w: 1.2 }]) + pth(`M${x + 26} ${y - 29} Q${x + 58} ${y} ${x + 26} ${y + 29}`, INK, 2.2);
  s += pth(`M${x} ${y - 86} L${x + 130} ${y - 124} V${y - 112}`, MUTED, 1.8) + pth(`M${x} ${y + 86} L${x + 130} ${y + 124} V${y + 112}`, MUTED, 1.8);
  s += both(x + 62, y, x + 118, y, BRASS, 4, 11) + waves(x + 172, y, 1, BLUE) + label(456, y - 76, 'sound', { c: BLUE, end: 1, bold: 1 });
  s += pth(`M${x - 18} ${y + 42} V322 H122 M${x - 9} ${y + 42} V340 H122`, RED, 2.2) + wiggle(26, 116, 331, RED) + label(26, 364, 'varying current in', { c: RED });
  s += label(20, 72, 'permanent magnet') + leader(84, 78, 122, y - 77) + label(196, 72, 'coil') + leader(208, 78, x - 9, y - 40) + label(270, 340, 'cone') + leader(284, 326, x + 100, y + 88);
  return s + t(20, 402, 'The force on the coil keeps reversing, so the cone vibrates.', { size: 15 });
}];
// MUST SHOW: sound in, diaphragm and coil move in the field, varying current out: a loudspeaker the other way round.
D['p7-microphone'] = [404, () => {
  const x = 318, y = 192; let s = title('A moving-coil microphone, cut in half');
  s += pot(x, y, -1) + coilCut(x, y, -1) + pth(`M${x - 22} ${y - 34} Q${x - 34} ${y} ${x - 22} ${y + 34}`, INK, 3.4) + pth(`M${x - 22} ${y - 34} L${x - 26} ${y - 78} M${x - 22} ${y + 34} L${x - 26} ${y + 78}`, INK, 3.4) + pth(`M${x - 34} ${y - 84} H${x} M${x - 34} ${y + 84} H${x}`, INK, 5);
  s += waves(96, y, 1, BLUE).replace(/$/, '') + label(40, y - 78, 'sound', { c: BLUE, bold: 1 }) + both(x - 100, y, x - 48, y, BRASS, 4, 11);
  s += pth(`M${x + 18} ${y + 42} V318 H352 M${x + 9} ${y + 42} V336 H352`, RED, 2.2) + wiggle(358, 454, 327, RED) + label(456, 360, 'varying current out', { c: RED, end: 1 });
  s += label(456, 70, 'permanent magnet', { end: 1 }) + leader(400, 76, 368, y - 77) + label(214, 78, 'coil') + leader(238, 84, x + 6, y - 40) + label(150, 312, 'diaphragm') + leader(206, 298, x - 24, y + 50);
  return s + t(20, 388, 'Sound moves the coil, and that induces the current.', { size: 15 });
}];

// MUST SHOW: moving magnet, needle moves; still magnet, needle at zero.
D['p7-magnet-into-coil'] = [452, () => {
  let s = title('Moving a magnet into a coil');
  const row = (y, moving) => { const x0 = 218, n = 6, dx = 13, R = 32; let q = '';
    for (let k = 0; k < n; k++) { const x = x0 + k * dx; q += pth(`M${x} ${y - R} C${x + 10} ${y - R} ${x + 10 + dx} ${y + R} ${x + dx} ${y + R}`, 'rgba(232,160,64,0.75)', 2.2); }
    q += barMagnet(moving ? 34 : 150, y - 15, 172, 30, false, 16, 14);
    for (let k = 0; k <= n; k++) { const x = x0 + k * dx, d = `M${x} ${y + R} C${x - 10} ${y + R} ${x - 10} ${y - R} ${x} ${y - R}`; q += pth(d, INK, 6.6) + pth(d, BRASS, 3.6); }
    if (moving) q += arrow(76, y - 32, 156, y - 32, RED, 4, 12);
    const mx = 404, my = y - 6; q += pth(`M${x0} ${y + R} V${y + 52} H${mx - 18} V${y + 32} M${x0 + n * dx} ${y + R} V${y + 42} H${mx + 18} V${y + 32}`, INK, 2.2);
    q += blank(circ(mx, my, 42)) + pth(circ(mx, my, 42), INK, 8) + pth(circ(mx, my, 42), BRASS, 4.6) + pth(circ(mx, my, 34), INK, 1);
    for (let a = -60; a <= 60; a += 15) { const c = Math.sin(rad(a)), d = Math.cos(rad(a)); q += line(mx + 24 * c, my + 14 - 36 * d, mx + 29 * c, my + 14 - 42 * d, INK, a ? 1.2 : 2.4); }
    const a = rad(moving ? 42 : 0); q += line(mx, my + 16, mx + 38 * Math.sin(a), my + 16 - 38 * Math.cos(a), RED, 3) + `<circle cx="${mx}" cy="${my + 16}" r="4.5" fill="${INK}"/>`; return q; };
  s += t(20, 66, 'Magnet moving:', { bold: 1 }) + t(152, 66, 'a current flows', { c: RED }) + row(134, true) + t(20, 236, 'Magnet still:', { bold: 1 }) + t(130, 236, 'no current') + row(304, false);
  return s + label(404, 207, 'ammeter', { mid: 1 }) + t(20, 402, 'While the coil and the field move past', { size: 15 }) + t(20, 423, 'each other, a potential difference is induced.', { size: 15 });
}];

// MUST SHOW: two separate coils on one iron core; the changing field goes round the core.
D['p7-transformer'] = [378, () => {
  let s = title('A transformer'); const O = [122, 82, 358, 290], I = [172, 130, 308, 242], d = 16;
  const outer = `M${O[0]} ${O[1]} L${O[2]} ${O[1]} L${O[2]} ${O[3]} L${O[0]} ${O[3]} Z`;
  s += face(`M${O[0]} ${O[1]} L${O[0] + d} ${O[1] - d} L${O[2] + d} ${O[1] - d} L${O[2]} ${O[1]} Z`, [{ a: 0, gap: 4, c: INKH }]) + face(`M${O[2]} ${O[1]} L${O[2] + d} ${O[1] - d} L${O[2] + d} ${O[3] - d} L${O[2]} ${O[3]} Z`, [{ a: 90, gap: 3.4, c: INKH }]);
  // laminations: the front is ruled along each arm
  s += blank(outer); const arm = (q, a) => hatch(q, [122, 82, 358, 290], { a, gap: 5, c: FAINT, w: 1.2 });
  s += arm(`M${O[0]} ${O[1]} L${O[2]} ${O[1]} L${I[2]} ${I[1]} L${I[0]} ${I[1]} Z`, 0) + arm(`M${O[0]} ${O[3]} L${O[2]} ${O[3]} L${I[2]} ${I[3]} L${I[0]} ${I[3]} Z`, 0) + arm(`M${O[0]} ${O[1]} L${I[0]} ${I[1]} L${I[0]} ${I[3]} L${O[0]} ${O[3]} Z`, 90) + arm(`M${O[2]} ${O[1]} L${I[2]} ${I[1]} L${I[2]} ${I[3]} L${O[2]} ${O[3]} Z`, 90);
  const hole = `M${I[0]} ${I[1]} L${I[2]} ${I[1]} L${I[2]} ${I[3]} L${I[0]} ${I[3]} Z`; s += blank(hole) + pth(hole, INK, 2.4) + pth(outer, INK, 2.8);
  s += pth('M147 106 H333 V266 H147 Z', BRASS, 2.4, 'none', 'stroke-dasharray="7 6"') + head(282, 106, 0, BRASS, 10) + head(198, 106, Math.PI, BRASS, 10) + head(282, 266, 0, BRASS, 10) + head(198, 266, Math.PI, BRASS, 10);
  const wind = (xa, xb, y0, y1, n, c, side) => { let q = '', g = (y1 - y0) / (n - 1); for (let k = 0; k < n; k++) { const y = y0 + k * g, e = `M${xa - 5} ${r1(y + 4)} C${xa + 6} ${r1(y + 9)} ${xb - 6} ${r1(y + 5)} ${xb + 5} ${r1(y - 3)}`; q += pth(e, INK, 7.4) + pth(e, c, 4.4); }
    const o = side < 0 ? xa - 5 : xb + 5, ya = y0 + (side < 0 ? 4 : -3), yb = y1 + (side < 0 ? 4 : -3), far = side < 0 ? 44 : 436; return pth(`M${o} ${r1(ya)} H${far} M${o} ${r1(yb)} H${far}`, INK, 5.4) + pth(`M${o} ${r1(ya)} H${far} M${o} ${r1(yb)} H${far}`, c, 2.8) + q; };
  s += wind(122, 172, 152, 220, 5, RED, -1) + wind(308, 358, 142, 230, 10, BLUE, 1);
  s += blank(circ(44, 188, 17)) + pth(circ(44, 188, 17), RED, 2.6) + pth('M34 188 q5 -11 10 0 t10 0', RED, 2.4) + pth('M44 156 V171 M44 205 V224', RED, 2.8) + pth('M436 139 V172 M436 204 V227', BLUE, 2.8) + blank(rp(427, 172, 18, 32)) + pth(rp(427, 172, 18, 32), BLUE, 2.6);
  s += label(20, 254, 'AC in', { c: RED }) + label(462, 254, 'AC out', { c: BLUE, end: 1 }) + label(240, 178, 'iron core', { mid: 1 }) + label(240, 200, 'changing field', { mid: 1, c: BRASS, size: 14 });
  s += t(20, 322, 'primary coil', { c: RED, bold: 1 }) + t(460, 322, 'secondary coil', { c: BLUE, bold: 1, end: 1 });
  return s + t(20, 356, 'No wire joins the two coils: the field links them.', { size: 15 });
}];

write(fs, path, D, 'P7 diagrams');
