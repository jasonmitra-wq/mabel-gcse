#!/usr/bin/env node
/* Home School look (2026-12-22): every colour and font that was written straight into the
 * code is wrapped as var(--k-<name>, <the old value>). The names are only defined under
 * html.hs (css/home-school-tokens.css), so with the look switched off the browser uses the
 * old value, unchanged.
 *
 *   node tools/skin-tokens.js --write        wrap any unwrapped literal, and write the token file
 *   node tools/skin-tokens.js --check        fail if a literal is not wrapped or a token is missing
 *   node tools/skin-tokens.js --prove <ref>  unwrap every file and compare with <ref>, ignoring lines
 *                                            the other Home School edits changed (it lists them)
 */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const FILES = ['css/style.css', 'css/maths.css', 'settings.html', 'index.html', 'js/app.js', 'js/cards.js', 'js/glossary.js', 'js/icons.js',
  'js/lesson-extras.js', 'js/lessons.js', 'js/maths-warmup.js', 'js/maths.js', 'js/personality.js', 'js/questions.js', 'js/teach.js',
  'js/pilot/pilot.js', 'js/widgets/widgets.js'];
const OUT = 'css/home-school-tokens.css';
const LIT = /(--[\w-]+\s*:\s*)?(?<!var\(--k-[\w-]+, )(?<![\w&])(#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\))/g;
const FONT = /(font-family:\s*)(["']?)(Playfair Display|Inter)\2/g;
const hex2 = h => (h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h).toLowerCase();
function parse(l) {
  if (l[0] === '#') { const h = hex2(l); return { rgb: [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), a: null }; }
  const n = l.match(/[\d.]+/g).map(Number); return { rgb: n.slice(0, 3), a: n.length > 3 ? n[3] : null };
}
const hx = rgb => rgb.map(v => v.toString(16).padStart(2, '0')).join('');
const nameOf = l => { const { rgb, a } = parse(l); return `--k-${hx(rgb)}${a === null ? '' : '-' + String(Math.round(a * 100)).padStart(2, '0')}`; };
// Old colour -> its job in the new palette.
const JOB = {
  brass: 'e8a040 d48e30 f0aa50 e4a020 e8a838 f59e0b f5c842 f5b800 ffd93d ff9f43 ffd600 ffb400 e8c890',
  green: '4ecfaa 4ecdc4 6bcb77 52c97a 2a7a52 3dba7a',
  blue: '4d96ff 6bbde3 3a8fc4 c77dff ccaaff',
  red: 'ff6b6b e05252 e8705a ff4646 c0392b ff3232 dc3545 ffaaaa',
  ink: 'f5f0e8 f0ead6 d4c5a9', muted: '8a8070 a0a0b4 888888',
  paper: '0f0e0c 181510 1a1408 1a1200 07201a 1a1814 221f1a 2a261f 342f26',
};
const jobOf = {}; for (const [j, s] of Object.entries(JOB)) s.split(' ').forEach(c => { jobOf[c] = j; });
function value(name) {
  const [, h, a] = name.match(/^--k-([0-9a-f]{6})(?:-(\d+))?$/);
  if (h === '000000') return null;                                  // shadows and backdrops stay black
  if (h === 'ffffff') return a === undefined ? 'var(--hs-paper)' : `rgb(var(--hs-ink-rgb) / ${a / 100})`;
  const j = jobOf[h]; if (!j) return undefined;
  return a === undefined ? `var(--hs-${j})` : `rgb(var(--hs-${j}-rgb) / ${a / 100})`;
}
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
function wrap(t) {
  const names = new Set();
  t = t.split('\n').map(line => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return line;
    line = line.replace(LIT, (m, def, lit) => {
      if (def && !/^--accent/.test(def)) return m;                  // the :root names are redefined in home-school.css
      const n = nameOf(lit); if (value(n) === null) return m;
      return `${def || ''}var(${n}, ${lit})`;
    });
    return line.replace(FONT, (m, p, q, fam) => `${p}var(--hs-${fam === 'Inter' ? 'text' : 'display'}, ${q}${fam}${q})`);
  }).join('\n');
  return t;
}
const unwrap = t => t.replace(/var\(--k-[0-9a-f]{6}(?:-\d+)?, (#[0-9a-fA-F]{3,6}|rgba?\([^)]*\))\)/g, '$1')
  .replace(/var\(--hs-(?:text|display), (["']?(?:Inter|Playfair Display)["']?)\)/g, '$1');
const used = () => { const s = new Set(); for (const f of FILES) for (const m of read(f).matchAll(/var\((--k-[\w-]+),/g)) s.add(m[1]); return [...s].sort(); };
const mode = process.argv[2];
if (mode === '--write') {
  for (const f of FILES) { const a = read(f), b = wrap(a); if (a !== b) fs.writeFileSync(path.join(ROOT, f), b); }
  const u = used(), bad = u.filter(n => value(n) === undefined);
  if (bad.length) { console.error('No job for: ' + bad.join(' ')); process.exit(1); }
  fs.writeFileSync(path.join(ROOT, OUT), `/* Written by tools/skin-tokens.js --write. Do not edit by hand. */\nhtml.hs {\n${u.map(n => `  ${n}: ${value(n)};`).join('\n')}\n}\n`);
  console.log(`${u.length} tokens written`);
} else if (mode === '--check') {
  let bad = 0; const def = read(OUT);
  for (const f of FILES) read(f).split('\n').forEach((l, i) => { if (wrap(l) !== l) { bad++; console.log(`${f}:${i + 1} not wrapped: ${l.trim().slice(0, 110)}`); } });
  for (const n of used()) if (!def.includes(`${n}:`)) { bad++; console.log('missing token ' + n); }
  console.log(bad ? `FAIL  ${bad}` : `ok    skin tokens: ${used().length} names, every literal wrapped`); process.exit(bad ? 1 : 0);
} else if (mode === '--prove') {
  const ref = process.argv[3] || 'HEAD'; let other = 0, same = 0;
  for (const f of FILES) {
    const old = cp.execFileSync('git', ['show', `${ref}:${f}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 }).replace(/\r/g, '');
    const now = unwrap(read(f)).replace(/\r/g, '');
    if (old === now) { same++; continue; }
    const tmp = path.join(require('os').tmpdir(), 'skin-prove'); fs.mkdirSync(tmp, { recursive: true });
    fs.writeFileSync(path.join(tmp, 'a'), old); fs.writeFileSync(path.join(tmp, 'b'), now);
    const d = cp.spawnSync('git', ['diff', '--no-index', '-U0', path.join(tmp, 'a'), path.join(tmp, 'b')], { encoding: 'utf8' }).stdout.split('\n').filter(l => /^[+-](?![+-])/.test(l));
    other += d.length; console.log(`${f}: ${d.length} changed lines besides the wrapping`); d.forEach(l => console.log('   ' + l.slice(0, 170)));
  }
  console.log(`${same} of ${FILES.length} files are identical to ${ref} once unwrapped; ${other} other changed lines, listed above`);
} else { console.error('Use --write, --check or --prove <ref>'); process.exit(2); }
