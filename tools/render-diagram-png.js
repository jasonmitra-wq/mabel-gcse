#!/usr/bin/env node
/* Renders diagrams/<subject>/<prefix>*.svg to PNG at their normal size (one pixel per
 * viewBox unit, as tools/check-diagrams.js measures them), so a person can look at
 * each one. Dev tooling only (puppeteer-core and a local Chrome or Edge).
 *
 *   node tools/render-diagram-png.js physics p5- tools/diagram-png/p5
 */
const fs = require('fs');
const path = require('path');
const [subject, prefix, outDir] = process.argv.slice(2);
if (!subject || !prefix || !outDir) { console.error('usage: render-diagram-png.js <subject> <prefix> <outDir>'); process.exit(2); }
const ROOT = path.resolve(__dirname, '..');
const browserPath = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
(async () => {
  const puppeteer = require('puppeteer-core');
  const browser = await puppeteer.launch({ executablePath: browserPath, headless: 'new' });
  const page = await browser.newPage();
  const dir = path.join(ROOT, 'diagrams', subject);
  fs.mkdirSync(path.join(ROOT, outDir), { recursive: true });
  for (const f of fs.readdirSync(dir).filter(f => f.startsWith(prefix) && f.endsWith('.svg')).sort()) {
    const svg = fs.readFileSync(path.join(dir, f), 'utf8');
    const [, , , w, h] = svg.match(/viewBox="(\S+) (\S+) (\S+) (\S+)"/).map(Number);
    await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await page.setContent(`<html><body style="margin:0;background:#0f0e0c">${svg.replace('width="100%"', `width="${w}" height="${h}"`)}</body></html>`);
    const out = path.join(outDir, f.replace(/\.svg$/, '.png'));
    await page.screenshot({ path: path.join(ROOT, out), clip: { x: 0, y: 0, width: w, height: h } });
    console.log(`${out} (${w}×${h})`);
  }
  await browser.close();
})();
