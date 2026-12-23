#!/usr/bin/env node
// G1 natural hazards diagrams (2026-12-23). node tools/draw-g1-diagrams.js writes diagrams/geography/g1-*.svg;
// then python3 tools/art/diagrams.py --write draws the Home School copies. Maps: tools/geo-map-data.json (sources named there).
const fs = require('fs'), path = require('path');
const { INK, PAPER, MUTED, BRASS, BLUE, RED, r1, rad, line, dash, pth, poly, head, arrow, both, t, title, hatch, circ, ell, blank, face, label, leader, write } = require('./lib-draw.js');
const BRH = 'rgba(232,160,64,0.75)', RT = 'rgba(224,82,82,0.7)', BT = 'rgba(78,207,170,0.7)', INKH = 'rgba(245,240,232,0.5)';
const M = require('./geo-map-data.json'), D = {};
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const cap = (y, a, b) => t(20, y, a, { size: 15 }) + (b ? t(20, y + 20, b, { size: 15 }) : '');
const mid = (x, y, s, o = {}) => t(x, y, s, { mid: 1, size: 15, ...o });
const rect = (x, y, w, h) => `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
const sea = (x, y, w, h) => blank(rect(x, y, w, h)) + hatch(rect(x, y, w, h), [x, y, x + w, y + h], { a: 0, gap: 5, c: BT, w: 1.2 });
const fill = (d, b, o) => blank(d) + hatch(d, b, o) + pth(d, INK, 2.2);
const cloud = (x, y, w, h) => { const d = `M${r1(x - w / 2)} ${y + h * .3} a${r1(w * .16)} ${r1(h * .34)} 0 0 1 ${r1(w * .1)} ${r1(-h * .5)} a${r1(w * .2)} ${r1(h * .42)} 0 0 1 ${r1(w * .36)} ${r1(-h * .12)} a${r1(w * .19)} ${r1(h * .38)} 0 0 1 ${r1(w * .36)} ${r1(h * .16)} a${r1(w * .14)} ${r1(h * .3)} 0 0 1 ${r1(w * .18)} ${r1(h * .46)} Z`; return blank(d) + hatch(d, [x - w * .7, y - h, x + w * .7, y + h], { a: 0, gap: 4.5, c: INKH }) + pth(d, INK, 2.2); };
const rain = (x0, x1, y0, y1, n, k = 0) => Array.from({ length: n }, (_, i) => { const x = x0 + (x1 - x0) * i / (n - 1); return line(x, y0 + (i % 2) * 5, x + k, y1 - (i % 2) * 6, BLUE, 1.9); }).join('');
const house = (x, y, w, h, tilt = 0) => `<g transform="rotate(${tilt} ${x + w / 2} ${y})">` + face(`M${x} ${y} V${y - h} H${x + w} V${y} Z`, [{ a: 90, gap: 5, c: INKH }], 2) + face(`M${x - 4} ${y - h} L${x + w / 2} ${y - h - w * .5} L${x + w + 4} ${y - h} Z`, [{ a: 45, gap: 4, c: RT, w: 1.4 }], 2) + '</g>';
const tower = (x, y, w, h) => { let s = face(rect(x, y - h, w, h), [{ a: 0, gap: 9, c: INKH }], 2.2); for (let j = y - h + 7; j < y - 10; j += 14) for (let i = x + 6; i < x + w - 6; i += 11) s += `<rect x="${i}" y="${j}" width="5" height="7" fill="${BRASS}"/>`; return s; };
const waves = (x, y, rs, c = RED, a0 = 205, a1 = 335) => rs.map(r => { const p = a => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))], [ax, ay] = p(a0), [bx, by] = p(a1); return pth(`M${r1(ax)} ${r1(ay)} A${r} ${r} 0 0 1 ${r1(bx)} ${r1(by)}`, c, 2.4); }).join('') + `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`;

// MUST SHOW: the same earthquake twice; people and property only on one side.
D['g1-hazard-or-event'] = [330, () => {
  let s = title('The same earthquake, two places');
  for (const x of [20, 250]) s += blank(rect(x, 190, 210, 62)) + hatch(rect(x, 190, 210, 62), [x, 190, x + 210, 252], { a: 45, gap: 6, c: BRH }) + line(x, 190, x + 210, 190, INK, 2.6) + waves(x + 105, 238, [16, 28, 40]);
  s += pth('M30 189 Q62 150 98 189', INK, 2) + pth('M80 170 Q124 128 176 189', INK, 2) + pth('M160 178 Q188 156 222 189', INK, 2) + `<circle cx="192" cy="96" r="15" fill="none" stroke="${BRASS}" stroke-width="2.4"/>`;
  s += tower(262, 189, 34, 92) + tower(304, 189, 40, 66) + tower(352, 189, 34, 108) + house(396, 189, 24, 20) + house(430, 189, 22, 18);
  s += mid(125, 72, 'Empty desert', { bold: 1 }) + mid(355, 68, 'Crowded city', { bold: 1 });
  return s + mid(125, 276, 'a natural event', { c: BLUE, bold: 1 }) + mid(355, 276, 'a natural hazard', { c: RED, bold: 1 }) + cap(312, 'It is a hazard when people or property are in danger.');
}];

const land = (c = BRH) => M.land.map(r => { const d = poly(r) + ' Z'; return `<path d="${d}" fill="${PAPER}"/><path d="${d}" fill="${c}" stroke="${INK}" stroke-width="0.8" stroke-linejoin="round"/>`; }).join('');
const X = l => (l + 180) * 4 / 3, Y = a => (80 - a) * 4 / 3, OY = 54;
const mapBox = inner => `<svg x="0" y="${OY}" width="480" height="188" viewBox="0 0 480 188">${inner}</svg>` + line(0, OY, 480, OY, MUTED, 1.2) + line(0, OY + 188, 480, OY + 188, MUTED, 1.2);
const pin = (lo, la, s, dx, dy, o = {}) => { const x = X(lo), y = Y(la) + OY; return `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.5" fill="${INK}" stroke="${PAPER}" stroke-width="1.5"/>` + t(x + dx, y + dy, s, { size: 14, bold: 1, halo: 1, ...o }); };
// MUST SHOW: the margins in their true places; most earthquakes and volcanoes along them; Hawaii away from them.
D['g1-plate-map'] = [336, () => {
  let s = title('Plate margins of the world') + mapBox(land('rgba(232,160,64,0.35)') + M.margins.map(r => pth(poly(r), RED, 2.4)).join(''));
  s += pin(138, 37, 'Japan', -8, -9, { end: 1 }) + pin(122, 13, 'Philippines', -8, 5, { end: 1 }) + pin(-71, -30, 'Chile', 9, 5) + pin(-19, 65, 'Iceland', 9, -4) + pin(-155.5, 19.5, 'Hawaii', 8, 5);
  s += line(20, 268, 48, 268, RED, 3.2) + t(58, 273, 'plate margin: most earthquakes and volcanoes', { size: 15 });
  return s + cap(300, 'The band around the Pacific Ocean is the Ring of Fire.', 'Hawaii is an exception: it is over a hot spot.');
}];
// MUST SHOW: the seas where storms form, both sides of the Equator but not on it; the three names; moving west.
D['g1-storm-map'] = [372, () => {
  const Z = [[-96, -22, 9, 29], [-138, -97, 9, 22], [112, 172, 7, 29], [58, 96, 7, 22], [42, 112, -8, -26], [116, 178, -8, -26]];
  const zone = Z.map(([a, b, c, d]) => { const x0 = X(a), x1 = X(b), y0 = Math.min(Y(c), Y(d)), y1 = Math.max(Y(c), Y(d)), k = `M${r1(x0 + 9)} ${r1(y0)} H${r1(x1 - 9)} Q${r1(x1)} ${r1(y0)} ${r1(x1)} ${r1((y0 + y1) / 2)} Q${r1(x1)} ${r1(y1)} ${r1(x1 - 9)} ${r1(y1)} H${r1(x0 + 9)} Q${r1(x0)} ${r1(y1)} ${r1(x0)} ${r1((y0 + y1) / 2)} Q${r1(x0)} ${r1(y0)} ${r1(x0 + 9)} ${r1(y0)} Z`; return `<path d="${k}" fill="rgba(224,82,82,0.3)"/>` + hatch(k, [x0, y0, x1, y1], { a: 45, gap: 4, c: RED, w: 1.2 }) + pth(k, RED, 1.6); }).join('');
  let s = title('Where tropical storms form') + mapBox(zone + land('rgba(232,160,64,0.3)') + line(0, Y(0), 480, Y(0), INK, 1.6) + dash(0, Y(30), 480, Y(30), MUTED, 1.2) + dash(0, Y(-30), 480, Y(-30), MUTED, 1.2));
  const ar = (a, b, l) => arrow(X(a), Y(l) + OY, X(b), Y(l) + OY, INK, 2.8, 9);
  s += ar(-30, -56, 15) + ar(168, 142, 16) + ar(100, 76, -17) + ar(172, 152, -17);
  s += t(X(-58), Y(39) + OY, 'hurricane', { size: 14, bold: 1, halo: 1 }) + t(476, Y(37) + OY, 'typhoon', { size: 14, bold: 1, end: 1, halo: 1 }) + mid(X(76), Y(-38) + OY, 'cyclone', { size: 14, bold: 1, halo: 1 }) + t(6, Y(0) + OY - 5, 'Equator', { size: 13, halo: 1 }) + t(6, Y(30) + OY - 5, '30° N', { size: 13, halo: 1 }) + t(6, Y(-30) + OY + 15, '30° S', { size: 13, halo: 1 });
  s += face(rect(20, 260, 24, 14), [{ a: 45, gap: 4, c: RED, w: 1.2 }], 1.6, RED) + t(54, 273, 'warm sea where storms form', { size: 15 }) + arrow(45, 290, 19, 290, INK, 2.8, 9) + t(54, 295, 'the way they mostly move', { size: 15 });
  return s + cap(326, 'Three names, one kind of storm. They need warm water', 'and some spin, so none form right on the Equator.');
}];

const mantle = (y, h) => hatch(rect(20, y, 440, h), [20, y, 460, y + h], { a: 0, gap: 7, c: 'rgba(224,82,82,0.45)', w: 1.3 });
const magma = d => blank(d) + `<path d="${d}" fill="rgba(224,82,82,0.45)"/>` + pth(d, RED, 2);
const quake = (x, y, r = 11) => pth(poly(Array.from({ length: 16 }, (_, k) => { const a = rad(k * 22.5), q = k % 2 ? r * .45 : r; return [x + q * Math.cos(a), y + q * Math.sin(a)]; })) + ' Z', INK, 1.6, BRASS);
const quakeKey = y => quake(31, y - 5, 9) + t(48, y, 'earthquake', { size: 15 });
// MUST SHOW: slab pull and ridge push acting the same way on one plate; the flow beneath it.
D['g1-plates-move'] = [368, () => {
  let s = title('Why plates move') + mantle(150, 142);
  s += sea(20, 96, 330, 26);
  const plate = 'M96 104 L128 122 H330 Q360 124 378 150 L428 236 L400 252 L352 170 Q340 152 320 152 H128 L96 146 Z';
  s += fill(plate, [90, 100, 430, 254], { a: 45, gap: 6, c: BRH, w: 1.4 }) + fill('M20 122 H62 L88 104 V146 L62 152 H20 Z', [20, 100, 90, 154], { a: 45, gap: 6, c: BRH, w: 1.4 }) + fill('M352 118 L380 96 H460 V150 H384 Q372 128 352 118 Z', [350, 90, 462, 152], { a: 90, gap: 7, c: INKH });
  s += magma('M88 104 H96 V148 L122 206 H62 L88 148 Z') + t(20, 74, 'high ridge under the sea', { size: 14 }) + line(92, 79, 92, 98, INK, 1.4);
  s += arrow(136, 137, 212, 137, INK, 4, 11) + t(222, 142, 'ridge push', { size: 15, bold: 1, halo: 1 }) + arrow(372, 176, 404, 232, INK, 4, 11) + t(352, 214, 'slab pull', { size: 15, bold: 1, end: 1, halo: 1 });
  s += pth('M152 186 H268 Q288 186 288 206 V250 Q288 270 268 270 H152 Q132 270 132 250 V206 Q132 186 152 186', RED, 2.6) + head(222, 186, 0, RED, 9) + head(198, 270, Math.PI, RED, 9) + mid(208, 226, 'convection', { size: 14, bold: 1, halo: 1 }) + mid(208, 243, 'currents', { size: 14, bold: 1, halo: 1 });
  return s + cap(320, 'New rock pushes the plate from the ridge. The sinking', 'edge pulls it down. The flow of hot rock also helps.');
}];
// MUST SHOW: plates apart, magma rising between them, new crust, a gentle-sided volcano.
D['g1-constructive'] = [372, () => {
  let s = title('Constructive margin: plates move apart') + mantle(196, 78);
  s += magma('M218 262 Q226 200 231 160 L235 112 H245 L249 160 Q254 200 262 262 Z');
  s += fill('M20 152 H120 Q190 146 232 114 L232 196 H20 Z', [20, 110, 234, 198], { a: 45, gap: 6, c: BRH, w: 1.4 }) + fill('M460 152 H360 Q290 146 248 114 L248 196 H460 Z', [246, 110, 460, 198], { a: 135, gap: 6, c: BRH, w: 1.4 });
  s += magma('M232 112 H248 V200 H232 Z') + quake(216, 172) + quake(266, 178);
  s += arrow(160, 176, 64, 176, INK, 5, 13) + arrow(320, 176, 416, 176, INK, 5, 13);
  s += mid(240, 74, 'shield volcano: gentle sides', { bold: 1 }) + line(240, 80, 240, 106, INK, 1.4) + leader(330, 122, 288, 146) + t(334, 120, 'new crust', { size: 15 }) + t(300, 240, 'magma rises', { size: 15, halo: 1 }) + line(296, 235, 260, 232, INK, 1.4) + t(28, 142, 'plate', { size: 15 }) + t(452, 142, 'plate', { size: 15, end: 1 });
  return s + quakeKey(300) + cap(328, 'Magma fills the space and hardens into new crust.', 'Earthquakes here are usually weak. Example: Iceland.');
}];
// MUST SHOW: the oceanic plate goes under; where it sticks; water let out; the MANTLE melts, not the plate; steep volcano inland of the trench.
D['g1-destructive'] = [416, () => {
  let s = title('Destructive margin: one plate sinks') + mantle(182, 134);
  s += sea(20, 116, 186, 24);
  s += fill('M204 138 L236 118 H300 L334 66 L342 66 L378 118 H460 V182 H262 Q240 158 204 138 Z', [200, 60, 462, 184], { a: 90, gap: 8, c: INKH });
  s += fill('M20 140 H176 Q206 142 236 176 L330 302 L300 316 L206 198 Q188 174 168 172 H20 Z', [18, 138, 332, 318], { a: 45, gap: 6, c: BRH, w: 1.4 });
  s += magma('M334 68 H342 L344 180 Q366 196 362 220 Q352 240 326 230 Q312 214 330 184 Z');
  for (const [x, y] of [[276, 214], [292, 236], [306, 258]]) s += arrow(x, y, x + 22, y - 12, BLUE, 2.2, 7);
  s += cloud(338, 48, 58, 18) + quake(222, 160) + quake(252, 196) + quake(288, 288);
  s += arrow(48, 156, 136, 156, INK, 5, 13) + arrow(446, 160, 396, 160, INK, 5, 13);
  s += t(20, 82, 'oceanic plate', { bold: 1, size: 15 }) + t(20, 100, 'thin, denser', { size: 14 }) + t(460, 82, 'continental', { bold: 1, size: 15, end: 1 }) + t(460, 100, 'plate', { bold: 1, size: 15, end: 1 }) + t(376, 214, 'part of the', { size: 14, halo: 1 }) + t(376, 231, 'mantle melts', { size: 14, halo: 1 }) + t(330, 262, 'water let out', { size: 14, c: BLUE, halo: 1 }) + t(152, 258, 'plate sinks', { size: 15, bold: 1, end: 1, halo: 1 }) + leader(156, 253, 232, 240);
  return s + quakeKey(340) + cap(368, 'The plates stick, pressure builds, then they slip.', 'Magma rises to make a steep composite volcano.');
}];
// MUST SHOW: seen from above; opposite ways; the locked part; no magma.
D['g1-conservative'] = [330, () => {
  let s = title('Conservative margin: plates slide past'); const e = 'L216 88 L246 120 L230 150 L250 184 L236 214 L248 244';
  s += fill('M40 64 H230 ' + e + ' H40 Z', [40, 64, 252, 246], { a: 45, gap: 9, c: BRH }) + fill('M440 64 H230 ' + e + ' H440 Z', [214, 64, 442, 246], { a: 135, gap: 9, c: INKH });
  s += pth('M230 64 ' + e, RED, 4) + quake(240, 150, 15);
  s += arrow(110, 214, 110, 100, INK, 6, 15) + arrow(370, 100, 370, 214, INK, 6, 15) + mid(160, 90, 'plate', { bold: 1, halo: 1 }) + mid(310, 90, 'plate', { bold: 1, halo: 1 });
  s += t(300, 236, 'rough edges stick', { size: 14, halo: 1 }) + line(296, 231, 252, 226, INK, 1.4);
  return s + quake(31, 266, 9) + t(48, 271, 'earthquake, seen from above', { size: 15 }) + cap(298, 'Pressure builds until the plates slip suddenly.', 'No volcanoes. Example: San Andreas Fault.');
}];
// MUST SHOW: magnitude and deaths go opposite ways; bars to scale.
D['g1-haiti-japan'] = [336, () => {
  let s = title('Two earthquakes compared'); const row = (y, h, a, b, la, lb, k) => t(20, y, h, { bold: 1, size: 15 }) + t(20, y + 27, 'Haiti', { size: 15 }) + face(rect(74, y + 12, r1(a * k), 20), [{ a: 45, gap: 5, c: RT, w: 1.5 }], 2, RED) + t(74 + a * k + 9, y + 27, la, { size: 15 }) + t(20, y + 55, 'Japan', { size: 15 }) + face(rect(74, y + 40, r1(b * k), 20), [{ a: 135, gap: 5, c: BT, w: 1.5 }], 2, BLUE) + t(74 + b * k + 9, y + 55, lb, { size: 15 });
  s += row(72, 'Magnitude: how powerful', 7, 9, '7.0', '9.0', 34) + row(172, 'People killed', 220, 15.9, 'about 220,000', 'about 15,900', 1.28);
  return s + cap(268, 'The weaker earthquake killed far more people.', 'In Japan, most of those who died were') + t(20, 308, 'caught by the tsunami.', { size: 15 });
}];
// MUST SHOW: four signs, each with the thing that measures it.
D['g1-volcano-monitoring'] = [404, () => {
  let s = title('Watching a volcano for signs'); const g = 296, V = `M70 ${g} Q170 262 222 140 H258 Q310 262 410 ${g} Z`;
  s += fill(V, [70, 138, 412, g + 2], { a: 45, gap: 9, c: INKH }) + line(20, g, 460, g, INK, 2.6) + magma(`M232 140 H248 L250 236 Q286 250 278 280 Q240 296 202 280 Q194 250 230 236 Z`);
  s += pth('M118 246 Q168 214 200 144', BRASS, 2.2, 'none', 'stroke-dasharray="6 5"') + pth('M362 246 Q312 214 280 144', BRASS, 2.2, 'none', 'stroke-dasharray="6 5"') + arrow(168, 226, 146, 208, BRASS, 3, 9) + arrow(312, 226, 334, 208, BRASS, 3, 9);
  s += pth('M232 132 q-10 -14 0 -26 q10 -12 0 -26', MUTED, 2.4) + pth('M250 132 q-10 -14 0 -26 q10 -12 0 -26', MUTED, 2.4) + quake(198, 268, 9) + quake(284, 252, 9);
  s += face('M352 66 h22 v16 h-22 Z', [{ a: 0, gap: 4, c: INKH }], 2) + face('M326 68 h20 v12 h-20 Z', [{ a: 90, gap: 4, c: BT }], 2) + face('M380 68 h20 v12 h-20 Z', [{ a: 90, gap: 4, c: BT }], 2) + pth('M358 88 L276 134', RED, 1.8, 'none', 'stroke-dasharray="3 5"');
  const n = (x, y, k) => `<circle cx="${x}" cy="${y}" r="11" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>` + mid(x, y + 5, k, { bold: 1, size: 14 });
  s += n(108, 278, '1') + n(128, 196, '2') + n(206, 92, '3') + n(424, 74, '4');
  return s + t(20, 326, '1  small earthquakes: a seismometer', { size: 15 }) + t(20, 346, '2  the ground swells: a tiltmeter', { size: 15 }) + t(20, 366, '3  more gas escapes: gas is tested', { size: 15 }) + t(20, 386, '4  the ground heats up: a satellite', { size: 15 });
}];
// MUST SHOW: frame, shock absorbers in the base, strong joints.
D['g1-safer-building'] = [368, () => {
  let s = title('A building made for earthquakes'); const g = 282;
  s += blank(rect(20, g, 440, 34)) + hatch(rect(20, g, 440, 34), [20, g, 460, g + 34], { a: 45, gap: 6, c: BRH }) + line(20, g, 460, g, INK, 2.6);
  s += face(rect(160, 72, 140, 178), [{ a: 0, gap: 12, c: 'rgba(245,240,232,0.25)' }], 2.6);
  for (let k = 0; k < 3; k++) { const y = 72 + k * 59.3; s += line(160, y, 300, y, INK, 3.4) + line(160, y, 300, y + 59.3, BRASS, 3) + line(300, y, 160, y + 59.3, BRASS, 3); }
  for (let k = 0; k < 4; k++) for (const x of [160, 300]) s += `<circle cx="${x}" cy="${r1(72 + k * 59.3)}" r="6" fill="${RED}"/>`;
  s += face(rect(150, 250, 160, 10), [{ a: 90, gap: 4, c: INKH }], 2.2);
  for (const x of [164, 212, 260]) for (let k = 0; k < 3; k++) s += pth(ell(x + 18, 264 + k * 6.5, 17, 4), BLUE, 2.6);
  s += both(64, 300, 130, 300, RED, 3.4, 9) + both(334, 300, 400, 300, RED, 3.4, 9);
  s += t(322, 100, 'steel frame: bends', { size: 15, bold: 1 }) + t(322, 118, 'but does not break', { size: 15 }) + line(318, 104, 262, 116, INK, 1.4) + t(322, 176, 'strong joints hold it', { size: 15, bold: 1 }) + t(322, 194, 'together', { size: 15 }) + line(318, 180, 306, 188, INK, 1.4) + t(20, 226, 'shock', { size: 15, bold: 1 }) + t(20, 244, 'absorbers take', { size: 15 }) + t(20, 262, 'in movement', { size: 15 }) + line(118, 256, 160, 270, INK, 1.4);
  return s + cap(340, 'The ground moves, but the building shakes less.');
}];
// MUST SHOW: air up at 0 and 60, down at 30 and the poles; L and H; trades toward the Equator bending west.
D['g1-pressure-belts'] = [470, () => {
  const x = 190, y = 226, R = 132, la = a => y - R * Math.sin(rad(a)), hw = a => R * Math.cos(rad(a)); let s = title('Pressure belts and surface winds');
  s += blank(circ(x, y, R)) + pth(circ(x, y, R), INK, 2.6); for (const a of [60, 30, 0, -30, -60]) s += line(x - hw(a), la(a), x + hw(a), la(a), a ? MUTED : INK, a ? 1.6 : 2.4);
  const band = (a, h) => { const d = `M${r1(x - hw(a))} ${r1(la(a) - h)} H${r1(x + hw(a))} V${r1(la(a) + h)} H${r1(x - hw(a))} Z`; return hatch(d, [x - R, la(a) - h, x + R, la(a) + h], { a: 45, gap: 5, c: [0, 60, -60].includes(a) ? BT : BRH, w: 1.4 }); };
  for (const a of [60, 30, 0, -30, -60]) s += band(a, 6);
  // winds: trades from the east; the next belt from the west; polar from the east
  const w = (x0, y0, x1, y1) => arrow(x0, y0, x1, y1, INK, 3, 9);
  for (const k of [-60, 0, 60]) s += w(x + k + 26, la(27), x + k - 14, la(4)) + w(x + k + 26, la(-27), x + k - 14, la(-4)) ;
  for (const k of [-52, 8, 60]) s += w(x + k - 24, la(34), x + k + 8, la(55)) + w(x + k - 24, la(-34), x + k + 8, la(-55));
  s += w(x + 24, la(80), x - 4, la(65)) + w(x + 24, la(-80), x - 4, la(-65));
  // air rising and sinking, and the names, on the right
  const row = (a, nm, up, p) => { const X0 = x + hw(a), Y0 = la(a), c = up ? BLUE : BRASS; return (up ? arrow(X0 + 6, Y0, X0 + 36, Y0, c, 4, 10) : arrow(X0 + 36, Y0, X0 + 6, Y0, c, 4, 10)) + t(X0 + 44, Y0 - 1, nm, { size: 14, bold: 1 }) + t(X0 + 44, Y0 + 15, p, { size: 14, c }); };
  s += row(60, '60° N', 1, 'low pressure') + row(30, '30° N', 0, 'high pressure') + row(0, 'Equator', 1, 'low, wet') + row(-30, '30° S', 0, 'high pressure') + row(-60, '60° S', 1, 'low pressure');
  s += arrow(x, y - R - 30, x, y - R - 5, BRASS, 4, 10) + t(x + 12, y - R - 14, 'pole: high pressure', { size: 14, c: BRASS }) + arrow(x, y + R + 30, x, y + R + 5, BRASS, 4, 10) + t(x + 12, y + R + 24, 'pole: high pressure', { size: 14, c: BRASS });
  s += t(8, la(14), 'trade', { size: 14, bold: 1 }) + t(8, la(14) + 16, 'winds', { size: 14, bold: 1 }) + line(48, la(12), 92, la(13), INK, 1.4);
  return s + arrow(24, 414, 48, 414, BLUE, 4, 10) + t(56, 419, 'air rises: low pressure, rain', { size: 15 }) + arrow(48, 436, 24, 436, BRASS, 4, 10) + t(56, 441, 'air sinks: high pressure, dry', { size: 15 }) + t(20, 463, 'Wind blows from high to low pressure.', { size: 15 });
}];
// MUST SHOW: eye calm with air sinking; tallest cloud and strongest wind beside it; warm sea feeding it.
D['g1-storm-structure'] = [404, () => {
  let s = title('Inside a tropical storm'); const y = 288;
  s += sea(20, y, 440, 36) + line(20, y, 460, y, INK, 2.2);
  const wall = (m) => { const f = x => m ? 480 - x : x, p = (...q) => q.map((v, i) => i % 2 ? v : f(v)); const [a, b, c, d, e, g, h, i, j, k, l, n] = p(214, 262, 206, 150, 196, 108, 132, 112, 128, 134, 170, 146);
    const dd = `M${a} ${b} Q${c} ${d} ${f(210)} ${g} Q${f(170)} 92 ${h} ${i} Q${f(116)} 128 ${f(150)} 140 Q${f(168)} 146 ${f(172)} 190 L${f(176)} ${b} Z`; return blank(dd) + hatch(dd, [Math.min(f(110), f(216)), 90, Math.max(f(110), f(216)), 264], { a: 0, gap: 5, c: INKH }) + pth(dd, INK, 2.4); };
  s += wall(0) + wall(1) + cloud(124, 206, 72, 46) + cloud(58, 222, 60, 36) + cloud(356, 206, 72, 46) + cloud(422, 222, 60, 36);
  s += rain(180, 210, 264, 286, 7, -4) + rain(270, 300, 264, 286, 7, 4) + rain(102, 146, 222, 284, 6, -4) + rain(334, 378, 222, 284, 6, 4) + rain(40, 76, 236, 284, 5, -4) + rain(404, 440, 236, 284, 5, 4);
  s += arrow(196, 252, 192, 158, RED, 4, 11) + arrow(284, 252, 288, 158, RED, 4, 11) + arrow(240, 128, 240, 214, BLUE, 4, 11);
  s += mid(240, 78, 'eye: calm, air sinks', { bold: 1 }) + line(240, 84, 240, 118, INK, 1.4) + t(20, 116, 'eye wall:', { bold: 1, size: 15 }) + t(20, 134, 'strongest', { size: 15 }) + t(20, 152, 'winds', { size: 15 }) + line(92, 124, 134, 124, INK, 1.4) + t(460, 146, 'bands of', { size: 15, end: 1, bold: 1 }) + t(460, 164, 'cloud, rain', { size: 15, end: 1, bold: 1 }) + line(414, 170, 402, 190, INK, 1.4);
  s += mid(240, y + 24, 'warm sea, about 27°C or more', { bold: 1, halo: 1 });
  return s + arrow(30, 354, 30, 334, RED, 3.6, 9) + t(44, 350, 'warm, wet air rises', { size: 15 }) + arrow(240, 336, 240, 356, BLUE, 3.6, 9) + t(254, 350, 'air sinks in the eye', { size: 15 }) + cap(384, 'The whole storm spins around the eye.');
}];
// MUST SHOW: wind pushing the water; the normal level; the raised water inland.
D['g1-storm-surge'] = [324, () => {
  let s = title('How a storm surge floods the coast');
  const w = 'M20 178 Q140 172 210 152 Q270 138 330 142 L372 150 L340 172 L262 204 L200 250 H20 Z', gd = 'M20 256 L200 250 L262 204 L340 172 L400 138 H460 V264 H20 Z';
  s += blank(w) + hatch(w, [20, 136, 374, 256], { a: 0, gap: 5, c: BT, w: 1.3 }) + pth('M20 178 Q140 172 210 152 Q270 138 330 142 L372 152', BLUE, 3) + fill(gd, [20, 136, 462, 266], { a: 45, gap: 7, c: BRH });
  s += house(290, 192, 28, 26) + house(334, 172, 26, 24) + hatch('M286 142 H366 V190 H286 Z', [286, 142, 366, 190], { a: 0, gap: 5, c: BLUE, w: 1.6 }) + house(414, 138, 28, 26);
  s += line(20, 204, 262, 204, INK, 1.8, 'stroke-dasharray="7 5"') + t(24, 222, 'normal sea level', { size: 14, halo: 1 }) + both(150, 206, 150, 170, RED, 2.8, 8) + t(140, 160, 'surge', { size: 15, bold: 1, c: RED, end: 1, halo: 1 });
  s += [84, 104, 124].map((y, k) => arrow(30 + k * 16, y, 170 + k * 16, y, INK, 3.6, 11)).join('') + t(214, 82, 'strong winds from the storm', { size: 15, bold: 1 });
  return s + cap(290, 'Low land by the sea is flooded first and deepest.', 'At Tacloban the surge was up to about 6 metres.');
}];
// MUST SHOW: rain above, sea level from the right, water with nowhere to go, narrow river.
D['g1-somerset-flood'] = [352, () => {
  let s = title('Why the Somerset Levels flooded'); s += cloud(110, 84, 120, 40) + cloud(236, 78, 110, 38) + rain(62, 156, 100, 168, 11, -7) + rain(192, 282, 96, 168, 10, -7);
  const gd = 'M20 150 L56 196 H150 L160 218 H184 L194 196 H352 L366 214 H460 V262 H20 Z', fl = 'M41 176 H352 V196 H194 L184 218 H160 L150 196 H56 Z', sw = 'M344 158 H460 V214 H366 L352 196 Z';
  s += blank(fl) + hatch(fl, [40, 176, 354, 220], { a: 0, gap: 4.5, c: BT, w: 1.4 }) + line(41, 176, 350, 176, BLUE, 2.6) + blank(sw) + hatch(sw, [342, 158, 462, 216], { a: 0, gap: 4.5, c: BLUE, w: 1.6 }) + line(346, 158, 460, 158, BLUE, 2.8);
  s += fill(gd, [20, 150, 462, 264], { a: 45, gap: 7, c: BRH }) + house(86, 194, 30, 24) + house(262, 194, 30, 24) + arrow(440, 172, 332, 172, INK, 4.6, 12);
  const n = (x, y, k) => `<circle cx="${x}" cy="${y}" r="11" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>` + mid(x, y + 5, k, { bold: 1, size: 14 });
  s += n(174, 112, '1') + n(230, 222, '2') + n(410, 138, '3') + n(172, 240, '4') + t(456, 128, 'sea', { size: 15, bold: 1, end: 1 });
  return s + t(20, 286, '1  record rain on ground already full of water', { size: 15 }) + t(20, 305, '2  low, flat land, so water drains away slowly', { size: 15 }) + t(20, 324, '3  high tides push in and hold the river back', { size: 15 }) + t(20, 343, '4  mud in the river leaves less room for water', { size: 15 });
}];
// MUST SHOW: light in through the gases, heat out from the ground, some trapped, some lost; sources of extra gas.
D['g1-greenhouse-effect'] = [424, () => {
  let s = title('The greenhouse effect'); const g = 300; s += `<circle cx="64" cy="92" r="22" fill="none" stroke="${BRASS}" stroke-width="2.6"/>` + Array.from({ length: 12 }, (_, k) => line(64 + 28 * Math.cos(rad(k * 30)), 92 + 28 * Math.sin(rad(k * 30)), 64 + 38 * Math.cos(rad(k * 30)), 92 + 38 * Math.sin(rad(k * 30)), BRASS, 2.2)).join('');
  const lay = rect(20, 158, 440, 34); s += blank(lay) + hatch(lay, [20, 158, 460, 192], { a: 0, gap: 6, c: INKH }); const q = rnd(5); for (let k = 0; k < 70; k++) s += `<circle cx="${r1(24 + 432 * q())}" cy="${r1(162 + 26 * q())}" r="${r1(1.5 + 1.3 * q())}" fill="${MUTED}"/>`;
  s += fill(rect(20, g, 440, 26), [20, g, 460, g + 26], { a: 45, gap: 6, c: BRH });
  s += arrow(90, 118, 178, 292, BRASS, 5, 13) + arrow(250, 294, 250, 100, RED, 3, 10) + pth('M300 294 V204 Q300 186 318 186 Q336 186 336 204 V280', RED, 5) + head(336, 292, Math.PI / 2, RED, 13);
  s += t(20, 226, '1  sunlight', { size: 15, bold: 1 }) + t(20, 244, 'comes in', { size: 15 }) + t(262, 86, '2  some heat escapes', { size: 15, bold: 1 }) + t(350, 232, '3  gases trap', { size: 15, bold: 1 }) + t(350, 250, 'some heat', { size: 15 });
  s += t(300, 146, 'greenhouse gases', { size: 15, bold: 1 }) + t(158, 318, 'the warm ground gives off heat', { size: 14, halo: 1 });
  return s + cap(354, 'People add more gases by burning fossil fuels, by', 'farming and by cutting down forests.') + t(20, 400, 'More gas traps more heat, so the Earth warms.', { size: 15, bold: 1 });
}];
write(fs, path, D, 'G1 diagrams written', 'geography');
