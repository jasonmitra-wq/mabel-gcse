#!/usr/bin/env node
/* check-script-marking: the three marking calls of js/teach-script.js (mark, matchOption, ownPoints) run live on a fixed
 * labelled set, data/marking-set.json (brief docs/briefs/2026-12-13-mark-route-fix.md). A standing check: run it after
 * any change to js/teach-script.js, js/teach-core.js or a model name (docs/RUNBOOK.md). The brief names it
 * tools/check-marking.js; that name is taken by the MARK_FIX check of the live tutor's marking (js/teach-core.js), kept as it was.
 *
 *   node tools/check-script-marking.js [--runs 3] [--only own|tap|mark] [--max-usd 1] [--out <file.md>]
 *     env CHECK_ENGINE=<path>  a different teach-script.js to test (for comparing fixes)
 *     env MARK_ROUTE_FIX=0     the engine's flag off (as for the site with the flag off)
 *
 * The engine's own functions are called (engine._marking), with the site's two model routes: env.call = the tutor model
 * (js/teach-core.js tutorParams()), env.classify = the sorting model (classifierParams()), each with the engine's own
 * token cap. Every item runs --runs times (default 3). Reported:
 *   parse failures  a reply with no usable answer: neither a final "ANSWER: …" line nor a first line that is only the
 *                   answer (numbers for matchOption and ownPoints, one label for mark). A number read out of prose is a
 *                   parse failure here, even where the engine found one.
 *                   Since b0b418c a parse failure is safe for ownPoints (null: the model line, no verdict).
 *   from prose      a verdict given (the function returned an answer, not its failure value) from a reply that does
 *                   not start with the answer: a number or label read out of prose. Must be 0.
 *   cut-off         the reply stopped at max_tokens.
 *   agreement       labelled items only: what the engine returned (the option's text; the points made) against the
 *                   label. An item disagrees when 2 or more of its runs differ from the label.
 * Exit 1 if any verdict is read from prose, any labelled item disagrees in 2 of 3 runs, any call errors, or parse
 * failures pass 10% of a call's runs (brief docs/briefs/2026-12-13-mark-route-own.md: at most 15 of 150 for ownPoints).
 * Key: SPEC_CHECK_API_KEY (tools/lib-key.js). Cost reported from the usage the API returns.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const { apiKey } = require('./lib-key.js');
const TS = require(process.env.CHECK_ENGINE ? path.resolve(process.env.CHECK_ENGINE) : path.join(ROOT, 'js', 'teach-script.js'));
const TC = require(path.join(ROOT, 'js', 'teach-core.js'));
const MIS = require(path.join(ROOT, 'js', 'pilot', 'misconceptions.js'));
const SET = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'marking-set.json'), 'utf8'));

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const RUNS = Number(arg('--runs', 3));
const ONLY = arg('--only', null);
const MAX_USD = Number(arg('--max-usd', 1));
const OUT = arg('--out', null);
const RATES = { 'claude-haiku-5-5': [0.1, 0.5], 'claude-sonnet-5-5': [2, 10], 'claude-opus-5-5': [4, 20], 'claude-haiku-4-5-20251001': [1, 5] };
let usd = 0, stopped = false;

async function api(params, sys, user, tokens, log) {
  if (usd > MAX_USD) { stopped = true; throw new Error('max-usd reached'); }
  const body = { model: 'claude-haiku-4-5-20251001', ...params, max_tokens: tokens || 2000, system: sys, messages: [{ role: 'user', content: user }] };
  let resp, d;
  for (let a = 0; a < 5; a++) {
    resp = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey(), 'anthropic-version': '2023-06-01' }, body: JSON.stringify(body) });
    if (resp.status !== 429 && resp.status !== 529) break;
    await new Promise(r => setTimeout(r, 4000 * 2 ** a));
  }
  d = await resp.json();
  if (!resp.ok) { log.push({ model: body.model, error: `${resp.status} ${d.error && d.error.type}` }); throw new Error(String(resp.status)); }
  const text = (d.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  const r = RATES[body.model] || [0, 0];
  usd += (d.usage.input_tokens * r[0] + d.usage.output_tokens * r[1]) / 1e6;
  log.push({ model: body.model, text, stop: d.stop_reason, tokens });
  return text;
}

function engine(id, log) {
  const subj = fs.existsSync(path.join(ROOT, 'lessons', 'physics', `${id}.json`)) ? 'physics' : 'geography';
  const lesson = JSON.parse(fs.readFileSync(path.join(ROOT, 'lessons', subj, `${id}.json`), 'utf8'));
  const script = JSON.parse(fs.readFileSync(path.join(ROOT, 'lessons', subj, `${id}.script.json`), 'utf8'));
  const eng = TS.create({
    call: (s, u, t) => api(TC.tutorParams(), s, u, t, log.current),
    classify: (s, u, t) => api(TC.classifierParams(), s, u, t, log.current),
    lesson, script, misconceptions: MIS,
  });
  const steps = script.keyPoints.flatMap((kp, k) => kp.steps.map(s => ({ s, kp: k })));
  return { eng, steps };
}
// A usable answer: a final "ANSWER: …" line, or a first line that is only the answer.
const NUMS = /^\s*\d+(\s*(,|and|&)\s*\d+)*\s*\.?\s*$/i;
function usable(fn, raw) {
  const m = String(raw || '').match(/^\s*ANSWER:\s*(.+?)\s*$/im);
  const first = m ? m[1] : String(raw || '').trim().split('\n')[0];
  return fn === 'mark' ? /^\s*[A-Z][A-Z0-9]*\s*\.?\s*$/.test(first) : NUMS.test(first);
}

(async () => {
  const jobs = [];
  for (const it of ONLY && ONLY !== 'own' ? [] : SET.own) jobs.push({ fn: 'ownPoints', it });
  for (const it of ONLY && ONLY !== 'tap' ? [] : SET.tap) jobs.push({ fn: 'matchOption', it });
  for (const it of ONLY && ONLY !== 'mark' ? [] : SET.mark) jobs.push({ fn: 'mark', it });
  const res = [];
  async function one(j) {
    const id = j.it.lesson;
    const log = { current: [] };
    const { eng, steps } = engine(id, log);   // one engine per item, so its log is its own (items run 6 at a time)
    const hit = steps.find(x => x.s.id === j.it.step);
    if (!hit) { console.log(`FAIL  ${id} ${j.it.step}: step not in the script`); process.exitCode = 1; return; }
    const q = j.it.idkLevel !== undefined ? hit.s.idk[j.it.idkLevel].ask : hit.s;
    const out = { ...j, runs: [] };
    for (let n = 0; n < RUNS && !stopped; n++) {
      log.current = [];
      let got, err = null;
      try {
        if (j.fn === 'ownPoints') { const g = await eng._marking.ownPoints(q, j.it.her); got = g === null ? null : g.map(k => k + 1).sort((a, b) => a - b); }
        else if (j.fn === 'matchOption') { const o = await eng._marking.matchOption(q, j.it.her); got = o ? o.text : null; }
        else got = await eng._marking.mark({ kp: hit.kp }, q, j.it.her);
      } catch (e) { err = String(e.message || e); }
      const call = log.current[log.current.length - 1] || {};
      out.runs.push({ got, err: err || call.error || null, raw: call.text, stop: call.stop, model: call.model,
        parse: !call.error && !err && call.text !== undefined ? usable(j.fn === 'mark' ? 'mark' : 'num', call.text) : false,
        prose: got !== null && got !== undefined && !err && !(j.fn === 'mark' ? /^\s*[A-Z][A-Z0-9]*\b/ : /^\s*\d/).test(String(call.text || '').trim()) });
    }
    if (stopped) return;
    const lab = j.it.label;
    if (lab !== null && lab !== undefined) {
      const same = r => (Array.isArray(lab) ? JSON.stringify(r.got || []) === JSON.stringify(lab) && r.got !== null : j.fn === 'mark' ? r.got === lab : r.got === lab);
      out.agree = out.runs.filter(same).length;
      out.disagree = out.runs.length - out.agree >= 2;
    }
    res.push(out);
    process.stdout.write('.');
  }
  let next = 0;
  await Promise.all(Array.from({ length: 6 }, async () => { while (next < jobs.length && !stopped) await one(jobs[next++]); }));
  res.sort((a, b) => jobs.indexOf(jobs.find(j => j.it === a.it)) - jobs.indexOf(jobs.find(j => j.it === b.it)));
  console.log('');
  // Tables
  const fns = ['ownPoints', 'matchOption', 'mark'];
  const rows = fns.map(fn => {
    const rs = res.filter(r => r.fn === fn), all = rs.flatMap(r => r.runs), lab = rs.filter(r => r.agree !== undefined);
    return { fn, items: rs.length, calls: all.length, models: [...new Set(all.map(r => r.model).filter(Boolean))].join(', ') || '-',
      parseFail: all.filter(r => !r.parse).length, prose: all.filter(r => r.prose).length, cutOff: all.filter(r => r.stop === 'max_tokens').length, errors: all.filter(r => r.err).length,
      labelled: lab.length, agreeItems: lab.filter(r => !r.disagree).length, agreeRuns: lab.reduce((t, r) => t + r.agree, 0), labelledRuns: lab.reduce((t, r) => t + r.runs.length, 0) };
  });
  const md = [`# check-script-marking ${new Date().toISOString().slice(0, 10)}`, '',
    `Engine: ${process.env.CHECK_ENGINE || 'js/teach-script.js'}${process.env.MARK_ROUTE_FIX ? ` (MARK_ROUTE_FIX=${process.env.MARK_ROUTE_FIX})` : ''}; runs per item ${RUNS}; cost $${usd.toFixed(4)}${stopped ? ' (STOPPED at --max-usd)' : ''}.`, '',
    '| Call | Model | Items | Calls | Parse failures | Verdicts from prose | Cut off | Errors | Labelled items agreeing (2 of 3) | Labelled runs agreeing |', '|---|---|---|---|---|---|---|---|---|---|',
    ...rows.map(r => `| ${r.fn} | ${r.models} | ${r.items} | ${r.calls} | ${r.parseFail} | ${r.prose} | ${r.cutOff} | ${r.errors} | ${r.agreeItems} of ${r.labelled} | ${r.agreeRuns} of ${r.labelledRuns} |`), ''];
  const show = r => r.runs.map(x => x.err ? `ERROR ${x.err}` : `${JSON.stringify(x.got)} ← ${JSON.stringify(x.raw)}${x.stop === 'max_tokens' ? ' (cut off)' : ''}${x.parse ? '' : ' (no usable answer)'}${x.prose ? ' (VERDICT FROM PROSE)' : ''}`).join('; ');
  const bad = res.filter(r => r.disagree);
  md.push(`## Labelled items that disagree (${bad.length})`, '', ...bad.map(r => `- ${r.fn} ${r.it.lesson} ${r.it.step}: her "${r.it.her}", label ${JSON.stringify(r.it.label)}: ${show(r)}`), '');
  const pf = res.filter(r => r.runs.some(x => !x.parse));
  md.push(`## Items with a parse failure (${pf.length})`, '', ...pf.map(r => `- ${r.fn} ${r.it.lesson} ${r.it.step}: her "${r.it.her}": ${show(r)}`), '');
  md.push('## Every item', '', '| Call | Lesson | Step | Her text | Label | Runs (returned ← raw reply) |', '|---|---|---|---|---|---|',
    ...res.map(r => `| ${r.fn} | ${r.it.lesson} | ${r.it.step} | ${r.it.her.replace(/\|/g, '/')} | ${r.it.label === null || r.it.label === undefined ? 'unlabelled' : JSON.stringify(r.it.label).replace(/\|/g, '/')} | ${show(r).replace(/\|/g, '/').replace(/\n/g, '\\n')} |`), '');
  if (OUT) fs.writeFileSync(OUT, md.join('\n'));
  for (const r of rows) console.log(`${r.fn}: model ${r.models}; items ${r.items}, calls ${r.calls}; parse failures ${r.parseFail}; verdicts from prose ${r.prose}; cut off ${r.cutOff}; errors ${r.errors}; labelled items agreeing ${r.agreeItems} of ${r.labelled} (runs ${r.agreeRuns} of ${r.labelledRuns})`);
  console.log(`cost $${usd.toFixed(4)}${stopped ? ' STOPPED at --max-usd' : ''}${OUT ? `; report ${OUT}` : ''}`);
  const fail = rows.some(r => r.prose || r.errors || r.agreeItems < r.labelled || r.parseFail > 0.1 * r.calls) || stopped;
  console.log(fail ? 'FAIL  check-script-marking' : 'ok    check-script-marking');
  process.exitCode = fail ? 1 : (process.exitCode || 0);
})();
