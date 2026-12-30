#!/usr/bin/env node
/* Draws the P5 Forces diagrams for the AI lessons (physics diagram pass,
 * brief docs/briefs/2026-12-17-p5-diagrams.md) as plain
 * SVG files in diagrams/physics/. Same style and helpers as
 * tools/draw-p1-p2-diagrams.js: 480 units wide, labels of 17 units or more.
 * Nothing here runs in the browser, and no image comes from the internet.
 *
 *   node tools/draw-p5-diagrams.js            # writes every diagram
 *   node tools/draw-p5-diagrams.js p5-vel     # only ids starting with p5-vel
 *
 * Then run: node tools/check-diagrams.js physics
 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'diagrams', 'physics');
const FONT = `Inter, 'Helvetica Neue', Arial, sans-serif`;
const C = {
  bg: '#0f0e0c', text: '#f5f0e8', muted: 'rgba(245,240,232,0.68)', wire: 'rgba(245,240,232,0.85)',
  amber: '#e8a040', teal: '#4ecfaa', red: '#e8705a', blue: '#5b9cf0', grey: '#9a948a',
  grid: 'rgba(245,240,232,0.12)',
};

// ── helpers (as in draw-p1-p2-diagrams.js) ──────────────────────
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function text(x, y, s, o = {}) {
  return `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${o.size || 20}"${o.weight ? ` font-weight="${o.weight}"` : ''}${o.anchor ? ` text-anchor="${o.anchor}"` : ''} fill="${o.fill || C.text}">${esc(s)}</text>`;
}
const line = (x1, y1, x2, y2, o = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke || C.wire}" stroke-width="${o.w || 3}"${o.marker ? ` marker-end="url(#${o.marker})"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round"/>`;
const pathD = (d, o = {}) =>
  `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.stroke || C.wire}" stroke-width="${o.w || 3}"${o.marker ? ` marker-end="url(#${o.marker})"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
const rect = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${o.rx ? ` rx="${o.rx}"` : ''} fill="${o.fill || C.bg}" stroke="${o.stroke || 'none'}" stroke-width="${o.w || 3}"/>`;
const circle = (cx, cy, r, o = {}) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || C.bg}" stroke="${o.stroke || C.amber}" stroke-width="${o.w || 3}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;

function markers() {
  const m = (id, col, size = 7) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="${size}" markerHeight="${size}" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${col}"/></marker>`;
  return `<defs>${m('aw', C.wire, 6)}${m('aa', C.amber)}${m('at', C.teal)}${m('ar', C.red)}${m('am', C.muted, 6)}${m('ab', C.blue)}</defs>`;
}
function svg(w, h, body, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(title)}">\n${markers()}\n${rect(0, 0, w, h, { fill: C.bg })}\n${body.filter(Boolean).join('\n')}\n</svg>\n`;
}



const legendRow = (y, col, marker, s) => line(24, y - 6, 64, y - 6, { stroke: col, w: 3, marker }) + text(76, y, s, { size: 17 });

// graph axes: origin (x0, y0), to x1 along and y1 up; labels at the ends
function axes(x0, y0, x1, y1, xLabel, yLabel) {
  return [
    line(x0, y0, x1, y0, { stroke: C.wire, w: 2.5, marker: 'aw' }),
    line(x0, y0, x0, y1, { stroke: C.wire, w: 2.5, marker: 'aw' }),
    text(x1, y0 + 30, xLabel, { size: 17, anchor: 'end', fill: C.muted }),
    text(x0 - 8, y1 - 12, yLabel, { size: 17, fill: C.muted }),
  ];
}
const dot = (x, y, col = C.amber) => circle(x, y, 6, { fill: col, stroke: col, w: 1 });
// a two-headed dimension line with a label under or beside it
const dim = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { stroke: C.muted, w: 2, marker: 'am' }) + line(x2, y2, x1, y1, { stroke: C.muted, w: 2, marker: 'am' });

const D = {};

// ── p5-forces-motion ────────────────────────────────────────────
// must show: walk 300 m east then 400 m north (distance 700 m, scalar); one straight arrow
// from start to finish, the displacement, 500 m (vector); arrow length = size, arrow points the way.
D['p5-displacement'] = () => {
  const sx = 90, sy = 300, k = 0.5;           // 1 m = 0.5 units, to scale
  const ex = sx + 300 * k, ny = sy - 400 * k;
  return svg(480, 400, [
    text(20, 36, 'Distance and displacement', { size: 22, weight: 600 }),
    line(sx, sy, ex, sy, { stroke: C.teal, w: 3, marker: 'at' }),
    line(ex, sy, ex, ny, { stroke: C.teal, w: 3, marker: 'at' }),
    line(sx, sy, ex - 3, ny + 5, { stroke: C.amber, w: 4, marker: 'aa' }),
    dot(sx, sy, C.text),
    text(sx, sy + 28, 'start', { size: 17, anchor: 'middle' }),
    text(ex + 12, ny + 4, 'finish', { size: 17 }),
    text((sx + ex) / 2, sy + 28, '300 m east', { size: 17, anchor: 'middle', fill: C.teal }),
    text(ex + 14, (sy + ny) / 2 + 6, '400 m north', { size: 17, fill: C.teal }),
    text(150, 168, 'displacement', { size: 17, anchor: 'end', fill: C.amber }),
    text(150, 190, '500 m', { size: 17, anchor: 'end', fill: C.amber, weight: 600 }),
    line(420, 130, 420, 70, { stroke: C.muted, w: 2, marker: 'am' }),
    text(420, 150, 'N', { size: 17, anchor: 'middle', fill: C.muted }),
    text(20, 358, 'Distance along the path: 300 m + 400 m = 700 m.', { size: 17 }),
    text(20, 382, 'The arrow\'s length shows the size; it points the way.', { size: 17, fill: C.muted }),
  ], 'A walk of 300 m east then 400 m north: distance 700 m; the displacement arrow from start to finish is 500 m');
};

// must show: d-t graph; flat line = stationary; straight sloping line = constant speed;
// steeper line = faster; curve flattening = slowing down; gradient = speed. No numbers.
D['p5-distance-time'] = () => svg(480, 400, [
  text(20, 30, 'A distance-time graph', { size: 22, weight: 600 }),
  ...axes(70, 320, 455, 62, 'time', 'distance'),
  line(70, 320, 170, 230, { stroke: C.teal, w: 3.5 }),
  line(170, 230, 250, 230, { stroke: C.blue, w: 3.5 }),
  line(250, 230, 320, 110, { stroke: C.amber, w: 3.5 }),
  pathD('M320 110 Q370 84 440 80', { stroke: C.red, w: 3.5 }),
  text(122, 304, 'steady speed', { size: 17, fill: C.teal }),
  text(176, 256, 'stationary', { size: 17, fill: C.blue }),
  text(296, 196, 'faster: steeper', { size: 17, fill: C.amber }),
  text(330, 134, 'slowing down', { size: 17, fill: C.red }),
  text(20, 364, 'Gradient (steepness) = speed.', { size: 17 }),
  text(20, 388, 'Flat line: not moving. Steeper line: faster.', { size: 17, fill: C.muted }),
], 'Distance-time graph: a straight sloping line is a steady speed, a flat line is stationary, a steeper line is faster, a flattening curve is slowing down');

// must show: v-t graph; straight line up = accelerating; flat = constant velocity;
// line down = decelerating; gradient = acceleration; area under the line = distance travelled.
D['p5-velocity-time'] = () => svg(480, 410, [
  text(20, 30, 'A velocity-time graph', { size: 22, weight: 600 }),
  pathD('M70 320 L170 160 L330 160 L430 320 Z', { fill: 'rgba(78,207,170,0.16)', stroke: 'none', w: 0 }),
  ...axes(70, 320, 455, 62, 'time', 'velocity'),
  line(70, 320, 170, 160, { stroke: C.amber, w: 3.5 }),
  line(170, 160, 330, 160, { stroke: C.blue, w: 3.5 }),
  line(330, 160, 430, 320, { stroke: C.red, w: 3.5 }),
  text(146, 228, 'accelerating', { size: 17, fill: C.amber }),
  text(250, 146, 'constant velocity', { size: 17, anchor: 'middle', fill: C.blue }),
  text(345, 124, 'decelerating', { size: 17, fill: C.red }),
  text(262, 274, 'area under the line', { size: 17, anchor: 'middle', fill: C.teal }),
  text(262, 296, '= distance travelled', { size: 17, anchor: 'middle', fill: C.teal }),
  text(20, 368, 'Gradient (steepness) = acceleration.', { size: 17 }),
  text(20, 392, 'Flat line: steady velocity, no acceleration.', { size: 17, fill: C.muted }),
], 'Velocity-time graph: a line sloping up is accelerating, a flat line is constant velocity, a line sloping down is decelerating; the area under the line is the distance travelled');

// must show: skydiver v-t graph; curve that levels off at terminal velocity (about 55 m/s);
// sharp drop when the parachute opens; levels off again at a lower terminal velocity (about 5 m/s).
D['p5-terminal-velocity'] = () => svg(480, 410, [
  text(20, 30, 'A skydiver\'s velocity-time graph', { size: 22, weight: 600 }),
  ...axes(70, 330, 455, 62, 'time', 'velocity'),
  pathD('M70 330 Q120 120 200 112 L262 112 Q282 112 290 200 Q298 286 320 290 L440 290', { stroke: C.amber, w: 3.5 }),
  text(90, 96, 'terminal velocity, about 55 m/s', { size: 17, fill: C.amber }),
  text(302, 206, 'parachute opens', { size: 17 }),
  text(440, 276, 'about 5 m/s', { size: 17, anchor: 'end', fill: C.teal }),
  text(440, 318, 'lower terminal velocity', { size: 17, anchor: 'end', fill: C.teal }),
  text(20, 370, 'When air resistance equals weight, the resultant', { size: 17 }),
  text(20, 394, 'force is zero, so the velocity stays constant.', { size: 17 }),
], 'Skydiver velocity-time graph: the curve levels off at terminal velocity, drops sharply when the parachute opens, then levels off at a lower terminal velocity');

// ── p5-newtons-laws ─────────────────────────────────────────────
// must show: free body diagram of one object (a book on a table): weight down, normal reaction up,
// arrows the same length; the forces are balanced, so the resultant force is zero.
D['p5-balanced-forces'] = () => svg(480, 410, [
  text(20, 36, 'Balanced forces on a book', { size: 22, weight: 600 }),
  rect(180, 170, 120, 64, { fill: 'rgba(91,156,240,0.25)', stroke: C.blue, rx: 4 }),
  text(240, 208, 'book', { size: 18, anchor: 'middle', weight: 600 }),
  line(240, 170, 240, 76, { stroke: C.teal, w: 4, marker: 'at' }),
  line(240, 234, 240, 328, { stroke: C.amber, w: 4, marker: 'aa' }),
  text(256, 112, 'normal reaction', { size: 17, fill: C.teal }),
  text(256, 134, '(the table pushing up)', { size: 17, fill: C.muted }),
  text(256, 298, 'weight', { size: 17, fill: C.amber }),
  text(256, 320, '(gravity pulling down)', { size: 17, fill: C.muted }),
  text(20, 370, 'The arrows are the same length: the forces balance.', { size: 17 }),
  text(20, 394, 'Resultant force = 0, so the book stays still.', { size: 17, fill: C.muted }),
], 'Free body diagram of a book on a table: weight down and the normal reaction up, the same size, so the resultant force is zero');

// must show (Higher): two forces not in a line drawn to scale, tip to tail; the resultant is the
// arrow from the start of the first to the end of the second; measure its length and angle. No numbers.
D['p5-scale-resultant'] = () => svg(480, 410, [
  text(20, 36, 'Finding a resultant by scale drawing', { size: 22, weight: 600 }),
  line(70, 300, 286, 300, { stroke: C.teal, w: 4, marker: 'at' }),
  line(290, 300, 368, 136, { stroke: C.blue, w: 4, marker: 'ab' }),
  line(70, 300, 364, 138, { stroke: C.amber, w: 4, marker: 'aa' }),
  pathD('M130 300 A60 60 0 0 0 122 271', { stroke: C.muted, w: 2 }),
  text(140, 290, 'angle', { size: 17, fill: C.muted }),
  text(180, 328, 'force 1', { size: 17, anchor: 'middle', fill: C.teal }),
  text(340, 236, 'force 2', { size: 17, fill: C.blue }),
  text(200, 196, 'resultant', { size: 17, anchor: 'end', fill: C.amber, weight: 600 }),
  text(20, 368, 'Draw each force to scale, tip to tail.', { size: 17 }),
  text(20, 392, 'Measure the resultant\'s length and its angle.', { size: 17, fill: C.muted }),
], 'Scale drawing: force 1 and force 2 drawn tip to tail; the resultant runs from the start of force 1 to the end of force 2');

// must show: trolley practical result; acceleration against force is a straight line through the
// origin (acceleration directly proportional to force, total mass the same). No numbers.
D['p5-acceleration-force'] = () => {
  const pts = [0.2, 0.4, 0.6, 0.8, 1].map(f => [80 + f * 340, 320 - f * 220]);
  return svg(480, 410, [
    text(20, 30, 'Trolley practical: results', { size: 22, weight: 600 }),
    ...axes(80, 320, 455, 62, 'force', 'acceleration'),
    line(80, 320, 430, 94, { stroke: C.amber, w: 3 }),
    ...pts.map(([x, y]) => dot(x, y, C.teal)),
    text(260, 254, 'straight line through', { size: 17, fill: C.amber }),
    text(260, 276, 'the origin', { size: 17, fill: C.amber }),
    text(20, 368, 'Acceleration is directly proportional to force.', { size: 17 }),
    text(20, 392, 'The total mass is kept the same.', { size: 17, fill: C.muted }),
  ], 'Graph of acceleration against force: the results lie on a straight line through the origin');
};

// ── p5-stopping-distance ────────────────────────────────────────
// must show: stopping distance against speed for more than one vehicle; distance grows faster
// than speed; the car's values from the lesson: about 23 m at 30 mph and about 96 m at 70 mph;
// read across from a speed to each line to compare. No other numbers.
D['p5-stopping-graph'] = () => {
  const X = s => 80 + s * 4.5, Y = d => 320 - d * 2.1667;
  const car = s => 0.313 * s + 0.01512 * s * s;     // through (30, 23) and (70, 96)
  const curve = (f, sMax) => 'M' + Array.from({ length: 31 }, (_, i) => { const s = sMax * i / 30; return `${X(s).toFixed(1)} ${Y(f(s)).toFixed(1)}`; }).join(' L');
  const other = s => 1.35 * car(s);
  return svg(480, 428, [
    text(20, 30, 'Stopping distance and speed', { size: 22, weight: 600 }),
    ...axes(80, 320, 460, 62, '', 'stopping distance (m)'),
    text(460, 366, 'speed (mph)', { size: 17, anchor: 'end', fill: C.muted }),
    pathD(curve(other, 62), { stroke: C.red, w: 3 }),
    pathD(curve(car, 75), { stroke: C.amber, w: 3.5 }),
    line(X(30), 320, X(30), Y(23), { stroke: C.muted, w: 1.5, dash: '5 5' }),
    line(X(30), Y(23), 80, Y(23), { stroke: C.muted, w: 1.5, dash: '5 5' }),
    line(X(70), 320, X(70), Y(96), { stroke: C.muted, w: 1.5, dash: '5 5' }),
    line(X(70), Y(96), 80, Y(96), { stroke: C.muted, w: 1.5, dash: '5 5' }),
    dot(X(30), Y(23)), dot(X(70), Y(96)),
    text(72, Y(23) + 6, '23', { size: 17, anchor: 'end' }),
    text(72, Y(96) + 6, '96', { size: 17, anchor: 'end' }),
    text(X(30), 342, '30', { size: 17, anchor: 'middle' }),
    text(X(70), 342, '70', { size: 17, anchor: 'middle' }),
    text(X(75) - 4, Y(car(75)) - 10, 'car', { size: 17, anchor: 'end', fill: C.amber }),
    text(X(62) - 12, Y(other(62)) - 2, 'another vehicle', { size: 17, anchor: 'end', fill: C.red }),
    text(20, 392, 'Read up from a speed to each vehicle\'s line.', { size: 17 }),
    text(20, 414, 'At 70 mph the car needs about 96 m to stop.', { size: 17, fill: C.muted }),
  ], 'Graph of stopping distance against speed for a car and another vehicle: about 23 m at 30 mph and about 96 m at 70 mph for the car');
};

// ── p5-elasticity ───────────────────────────────────────────────
// must show: force (up the side) against extension (along the bottom); straight line through the
// origin = linear, force and extension directly proportional; curve after the limit of
// proportionality = non-linear; gradient of the straight part = spring constant. No numbers.
D['p5-force-extension'] = () => {
  const yl = x => 320 - (180 / 220) * (x - 80);
  return svg(480, 410, [
    text(20, 30, 'A force-extension graph', { size: 22, weight: 600 }),
    ...axes(80, 320, 460, 62, 'extension', 'force'),
    line(80, 320, 300, 140, { stroke: C.amber, w: 3.5 }),
    pathD('M300 140 Q360 100 440 92', { stroke: C.red, w: 3.5 }),
    dot(300, 140, C.text),
    text(290, 120, 'limit of proportionality', { size: 17, anchor: 'end' }),
    line(150, yl(150), 220, yl(150), { stroke: C.teal, w: 2, dash: '5 4' }),
    line(220, yl(150), 220, yl(220), { stroke: C.teal, w: 2, dash: '5 4' }),
    text(232, 236, 'gradient =', { size: 17, fill: C.teal }),
    text(232, 258, 'spring constant', { size: 17, fill: C.teal }),
    text(150, 222, 'linear', { size: 17, anchor: 'end', fill: C.amber }),
    text(350, 150, 'non-linear', { size: 17, fill: C.red }),
    text(20, 368, 'Straight line through the origin: force and', { size: 17 }),
    text(20, 392, 'extension are directly proportional.', { size: 17 }),
  ], 'Force-extension graph: a straight line through the origin up to the limit of proportionality, then a curve; the gradient of the straight part is the spring constant');
};

// ── p5-moments ──────────────────────────────────────────────────
// must show: a door seen from above, turning about the hinge (pivot); a 20 N push at right angles,
// 0.8 m from the hinge; d is the perpendicular distance from the pivot; M = F d = 16 Nm.
D['p5-moment'] = () => svg(480, 370, [
  text(20, 36, 'The moment of a force', { size: 22, weight: 600 }),
  rect(80, 194, 330, 12, { fill: 'rgba(91,156,240,0.3)', stroke: C.blue, w: 2, rx: 3 }),
  circle(80, 200, 9, { fill: C.text, stroke: C.text, w: 1 }),
  text(30, 172, 'hinge (pivot)', { size: 17 }),
  text(220, 184, 'door, seen from above', { size: 17, anchor: 'middle', fill: C.muted }),
  line(336, 92, 336, 188, { stroke: C.amber, w: 4, marker: 'aa' }),
  text(348, 112, '20 N', { size: 18, fill: C.amber, weight: 600 }),
  dim(84, 236, 332, 236),
  text(208, 262, 'd = 0.8 m', { size: 17, anchor: 'middle', fill: C.muted }),
  text(20, 318, 'M = F × d = 20 N × 0.8 m = 16 Nm', { size: 17 }),
  text(20, 342, 'd: from the pivot, at right angles to the force.', { size: 17, fill: C.muted }),
], 'A door seen from above: a 20 N push at right angles, 0.8 m from the hinge, gives a moment of 16 Nm');

// must show: a balanced see-saw; 400 N, 1.5 m left of the pivot (anticlockwise 600 Nm);
// 600 N, 1.0 m right of the pivot (clockwise 600 Nm); the heavier person sits closer.
D['p5-balanced-seesaw'] = () => {
  const P = 240, k = 110;   // 1 m = 110 units
  const L = P - 1.5 * k, R = P + 1.0 * k;
  return svg(480, 400, [
    text(20, 36, 'A balanced see-saw', { size: 22, weight: 600 }),
    rect(50, 224, 400, 12, { fill: 'rgba(91,156,240,0.3)', stroke: C.blue, w: 2, rx: 3 }),
    pathD(`M${P} 236 L${P - 20} 270 L${P + 20} 270 Z`, { fill: C.grey, stroke: C.grey, w: 2 }),
    line(L, 118, L, 218, { stroke: C.amber, w: 4, marker: 'aa' }),
    line(R, 118, R, 218, { stroke: C.amber, w: 4, marker: 'aa' }),
    text(L, 84, 'child', { size: 17, anchor: 'middle', fill: C.muted }),
    text(L, 106, '400 N', { size: 18, anchor: 'middle', fill: C.amber, weight: 600 }),
    text(R, 84, 'adult', { size: 17, anchor: 'middle', fill: C.muted }),
    text(R, 106, '600 N', { size: 18, anchor: 'middle', fill: C.amber, weight: 600 }),
    text(P, 210, 'pivot', { size: 17, anchor: 'middle', fill: C.muted }),
    dim(L + 4, 290, P - 4, 290), dim(P + 4, 290, R - 4, 290),
    text((L + P) / 2, 314, '1.5 m', { size: 17, anchor: 'middle', fill: C.muted }),
    text((P + R) / 2, 314, '1.0 m', { size: 17, anchor: 'middle', fill: C.muted }),
    text(20, 354, 'Anticlockwise: 400 N × 1.5 m = 600 Nm', { size: 17 }),
    text(20, 378, 'Clockwise: 600 N × 1.0 m = 600 Nm. Balanced.', { size: 17 }),
  ], 'A balanced see-saw: 400 N at 1.5 m left of the pivot and 600 N at 1.0 m right of it; both moments are 600 Nm');
};

// must show: a lever (small force far from the pivot, large force on the load close to it);
// a small gear driving a larger gear: the larger turns the other way, more slowly, with a bigger moment.
D['p5-lever-gears'] = () => {
  const gear = (cx, cy, r, n, col) => {
    const teeth = Array.from({ length: n }, (_, i) => {
      const a = 2 * Math.PI * i / n, c = Math.cos(a), s = Math.sin(a);
      return line(cx + r * c, cy + r * s, cx + (r + 9) * c, cy + (r + 9) * s, { stroke: col, w: 5 });
    });
    return [circle(cx, cy, r, { fill: 'rgba(245,240,232,0.06)', stroke: col, w: 3 }), ...teeth, circle(cx, cy, 5, { fill: col, stroke: col, w: 1 })];
  };
  return svg(480, 470, [
    text(20, 34, 'Levers and gears', { size: 22, weight: 600 }),
    rect(40, 134, 400, 10, { fill: 'rgba(91,156,240,0.3)', stroke: C.blue, w: 2, rx: 3 }),
    pathD('M110 144 L94 172 L126 172 Z', { fill: C.grey, stroke: C.grey, w: 2 }),
    text(136, 168, 'pivot (near the load)', { size: 17, fill: C.muted }),
    line(420, 70, 420, 128, { stroke: C.teal, w: 3, marker: 'at' }),
    text(408, 80, 'small force, far from the pivot', { size: 17, anchor: 'end', fill: C.teal }),
    line(60, 130, 60, 62, { stroke: C.amber, w: 5, marker: 'aa' }),
    text(76, 112, 'large force on the load', { size: 17, fill: C.amber }),
    ...gear(150, 330, 40, 10, C.teal),
    ...gear(269, 330, 70, 18, C.amber),
    pathD('M118 274 A62 62 0 0 1 182 274', { stroke: C.teal, w: 2.5, marker: 'at' }),
    pathD('M318 254 A92 92 0 0 0 220 254', { stroke: C.amber, w: 2.5, marker: 'aa' }),
    text(150, 402, 'small gear', { size: 17, anchor: 'middle', fill: C.teal }),
    text(269, 432, 'larger gear', { size: 17, anchor: 'middle', fill: C.amber }),
    text(20, 458, 'The larger gear turns the other way, more slowly.', { size: 17, fill: C.muted }),
  ], 'A lever: a small force far from the pivot gives a large force on the load near it. A small gear turns a larger gear the other way, more slowly');
};

// ── p5-fluid-pressure ───────────────────────────────────────────
// must show (Higher): a column of water; a point 2 m deep (19 600 Pa) and a point 5 m deep
// (49 000 Pa); the deeper point has a taller column of liquid above it, so greater pressure; p = hρg.
D['p5-liquid-pressure'] = () => {
  const top = 90, k = 50;   // 1 m = 50 units
  return svg(480, 450, [
    text(20, 36, 'Pressure increases with depth', { size: 22, weight: 600 }),
    rect(60, top, 200, 5.6 * k, { fill: 'rgba(91,156,240,0.22)', stroke: 'none' }),
    pathD(`M60 70 L60 ${top + 5.6 * k} L260 ${top + 5.6 * k} L260 70`, { stroke: C.wire, w: 3 }),
    line(60, top, 260, top, { stroke: C.blue, w: 2.5 }),
    text(276, top + 6, 'surface', { size: 17, fill: C.blue }),
    dim(100, top + 4, 100, top + 2 * k - 4), text(108, top + k + 6, '2 m', { size: 17 }),
    dim(160, top + 4, 160, top + 5 * k - 4), text(168, top + 3.5 * k + 6, '5 m', { size: 17 }),
    dot(210, top + 2 * k), dot(210, top + 5 * k),
    line(218, top + 2 * k, 270, top + 2 * k, { stroke: C.muted, w: 1.5, dash: '4 4' }),
    line(218, top + 5 * k, 270, top + 5 * k, { stroke: C.muted, w: 1.5, dash: '4 4' }),
    text(276, top + 2 * k + 6, '19 600 Pa', { size: 17, fill: C.amber, weight: 600 }),
    text(276, top + 5 * k + 6, 'more pressure', { size: 17, fill: C.amber, weight: 600 }),
    text(20, 408, 'Deeper: a taller column of water above,', { size: 17 }),
    text(20, 432, 'so more weight and more pressure. p = hρg', { size: 17 }),
  ], 'Water in a tank: the pressure 2 m deep is 19 600 Pa, and it is more at 5 m deep; deeper means a taller column above and more pressure');
};

// must show (Higher): an object under the surface; the pressure on its bottom (deeper) is greater
// than on its top; this gives a resultant force upwards, the upthrust.
D['p5-upthrust'] = () => svg(480, 460, [
  text(20, 36, 'Upthrust', { size: 22, weight: 600 }),
  rect(40, 130, 400, 260, { fill: 'rgba(91,156,240,0.22)', stroke: 'none' }),
  line(40, 130, 440, 130, { stroke: C.blue, w: 2.5 }),
  text(240, 112, 'smaller push down on the top', { size: 17, anchor: 'middle', fill: C.teal }),
  rect(170, 190, 140, 90, { fill: C.grey, stroke: C.wire, w: 2, rx: 3 }),
  ...[195, 240, 285].map(x => line(x, 150, x, 184, { stroke: C.teal, w: 3, marker: 'at' })),
  ...[195, 240, 285].map(x => line(x, 350, x, 288, { stroke: C.amber, w: 4, marker: 'aa' })),
  text(240, 378, 'greater push up on the bottom', { size: 17, anchor: 'middle', fill: C.amber }),
  line(400, 300, 400, 192, { stroke: C.amber, w: 6, marker: 'aa' }),
  text(392, 250, 'upthrust', { size: 18, anchor: 'end', fill: C.amber, weight: 600 }),
  text(20, 420, 'The bottom is deeper, so the pressure there is', { size: 17 }),
  text(20, 444, 'greater: the resultant force is upwards.', { size: 17 }),
], 'An object under water: the push up on its deeper bottom is greater than the push down on its top, giving a resultant upward force, the upthrust');

// ── main ────────────────────────────────────────────────────────
const only = process.argv.slice(2);
for (const [id, draw] of Object.entries(D)) {
  if (only.length && !only.some(p => id.startsWith(p))) continue;
  fs.writeFileSync(path.join(OUT, `${id}.svg`), draw());
  console.log(`diagrams/physics/${id}.svg`);
}
