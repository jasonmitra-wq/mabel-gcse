/* ============================================================
   HOME-SCHOOL.JS — the Victorian look and its home screen (2026-12-22)
   HOME_SCHOOL = false brings back the old look and the old home screen
   on every page. Loaded in <head>, before anything is drawn.
   ============================================================ */
const HOME_SCHOOL = true;
// SIMPLE_HOME (2026-12-22): home is a greeting and the subjects; a subject is its topics; a topic is its
// lessons and how far she has got. Everything else is behind one Menu button. false = the first home screen.
const SIMPLE_HOME = true;

const HS = (() => {
  const TONE_KEY = 'mabel_hs_tone';          // 'day' | 'evening'; nothing stored = follow the device
  const root = document.documentElement;
  const SIMPLE = HOME_SCHOOL && SIMPLE_HOME;
  const ART = { G1: 'hazards', G2: 'living', G3: 'landscapes', G4: 'urban', G5: 'economy', G6: 'resources', G7: 'skills', M1: 'maths', M2: 'algebra', M3: 'ratio', M4: 'geometry', M5: 'probability', M6: 'statistics',
    P1: 'energy', P2: 'electricity', P3: 'particles', P4: 'atoms', P5: 'forces', P6: 'waves', P7: 'magnetism', P8: 'space' };
  let _subject = null;                        // the subject the home screen is showing

  const _esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const _cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function _stored() { try { return localStorage.getItem(TONE_KEY); } catch (e) { return null; } }
  function tone() {
    const t = _stored();
    if (t === 'day' || t === 'evening') return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'evening' : 'day';
  }
  function _apply() {
    root.dataset.tone = tone();
    const b = document.getElementById('hsTone');
    if (b) b.innerHTML = tone() === 'evening' ? 'Daytime<span> look</span>' : 'Evening<span> look</span>';
    document.querySelectorAll('.hs-pic[data-art], .teach-plate[data-art]').forEach(_paint);
    _swapDiagrams(document);
  }
  // The diagrams in this look (stage 2): tools/art/diagrams.py draws a day and an evening copy of each
  // original into diagrams/home-school/. A subject not listed keeps its originals, in the brass frame.
  const DIAGRAM_SUBJECTS = ['physics', 'geography'];
  const DIAGRAM = new RegExp(`^diagrams/(?:home-school/)?(${DIAGRAM_SUBJECTS.join('|')})/([\\w-]+?)(?:_n)?\\.svg$`);
  function _swapDiagram(img) {
    const src = img.getAttribute('src') || '', m = DIAGRAM.exec(src);
    if (!m) return;
    const to = `diagrams/home-school/${m[1]}/${m[2]}${tone() === 'evening' ? '_n' : ''}.svg`;
    if (to !== src) img.setAttribute('src', to);
  }
  function _swapDiagrams(node) {
    if (node.nodeType !== 1 && node.nodeType !== 9) return;
    if (node.tagName === 'IMG') _swapDiagram(node);
    node.querySelectorAll('img[src^="diagrams/"]').forEach(_swapDiagram);
  }
  function _paint(el) { el.style.backgroundImage = `url(img/home-school/${el.dataset.art}${tone() === 'evening' ? '_n' : ''}.png)`; }
  function toggleTone() {
    try { localStorage.setItem(TONE_KEY, tone() === 'evening' ? 'day' : 'evening'); } catch (e) { root.dataset.tone = tone() === 'evening' ? 'day' : 'evening'; return; }
    _apply();
  }

  if (HOME_SCHOOL) {
    root.classList.add('hs');
    root.dataset.tone = tone();
    if (SIMPLE) root.classList.add('hs-simple');
    new MutationObserver(list => list.forEach(m => {
      if (m.type === 'attributes') _swapDiagrams(m.target); else m.addedNodes.forEach(_swapDiagrams);
    })).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
    try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', _apply); } catch (e) { /* old browser: stays as loaded */ }
    document.addEventListener('DOMContentLoaded', () => {
      const right = document.querySelector('.hdr-right');
      if (right && !document.getElementById('hsTone')) {
        const b = document.createElement('button');
        b.id = 'hsTone'; b.type = 'button'; b.className = 'hdr-btn hs-tone';
        b.addEventListener('click', toggleTone);
        right.prepend(b);
      }
      if (SIMPLE && typeof showHome === 'function') _frame();
      _apply();
    });
  }

  const _pic = (art, cls, alt) => `<div class="hs-pic${cls ? ' ' + cls : ''}" data-art="${art}"${alt ? ` role="img" aria-label="${_esc(alt)}"` : ' aria-hidden="true"'}></div>`;
  // "Stopping distance — thinking and braking" → its name, and the rest as a line under it.
  function _split(name) { const [a, ...b] = String(name).split(' — '); return { title: a, sub: b.length ? _cap(b.join(' — ')) + '.' : '' }; }

  function _dial(done, total) {
    const at = (i, r) => { const a = (140 + 260 * i / total) * Math.PI / 180; return [120 + r * Math.cos(a), 116 + r * Math.sin(a)]; };
    let marks = '';
    for (let i = 0; i <= total; i++) {
      const [x, y] = at(i, 54), [x1, y1] = at(i, 68), [x2, y2] = at(i, 80);
      marks += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="var(--hs-ink)" stroke-width="2.5"/><text x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle" font-size="17" fill="var(--hs-ink)">${i}</text>`;
    }
    const [nx, ny] = at(done, 38), [bx, by] = at(done, -14);
    return `<div class="hs-dial"><svg viewBox="0 0 240 240" role="img" aria-label="${done} of ${total} lessons finished">${marks}<path d="M${bx.toFixed(1)} ${by.toFixed(1)}L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="var(--hs-ink)" stroke-width="4"/><circle cx="120" cy="116" r="8" fill="var(--hs-gilt)" stroke="var(--hs-ink)" stroke-width="2.5"/></svg></div>`;
  }

  // What to put in front of her: the lesson she left part-way; else the next one she
  // hasn't finished in that topic; else the first unfinished open lesson in the subject.
  function _next(subject, last) {
    const topics = Object.entries(Ready._topics[subject] || {}).filter(([, t]) => t.available !== false && Ready.topic(t, subject));
    const find = (code, id) => { const t = (topics.find(([c]) => c === code) || [])[1]; const st = t && t.subtopics.find(s => s.id === id); return st ? { code, topic: t, st } : null; };
    if (last && last.subject === subject) {
      const here = topics.map(([code]) => find(code, last.subtopicId)).find(Boolean);
      if (here) {
        if (!Store.hasFinished(here.st.id)) return { ...here, resume: true };
        const k = here.topic.subtopics.indexOf(here.st);
        const st = [...here.topic.subtopics.slice(k + 1), ...here.topic.subtopics.slice(0, k)].find(s => !Store.hasFinished(s.id));
        if (st) return { code: here.code, topic: here.topic, st };
        const from = topics.findIndex(([c]) => c === here.code);
        topics.push(...topics.splice(0, from + 1));
      }
    }
    for (const [code, topic] of topics) { const st = topic.subtopics.find(s => !Store.hasFinished(s.id)); if (st) return { code, topic, st }; }
    return null;
  }

  // d: what showHome already worked out (greeting, counts, the maths test left part-way).
  function home(d) {
    if (SIMPLE && Ready.loaded) { _simpleHome(d); return; }
    if (!Ready.loaded) { Ready.load().then(() => { if (document.querySelector('.hs-wait')) home(d); }); document.getElementById('main').innerHTML = '<div class="hs-home hs-wait"></div>'; return; }
    const last = d.last;
    const open = HOME_SUBJECTS.filter(([id]) => id !== 'maths' && Ready.subject(id));
    if (!_subject || !open.some(([id]) => id === _subject)) _subject = (last && open.some(([id]) => id === last.subject)) ? last.subject : (open.find(([id]) => id === 'physics') || open[0] || ['physics'])[0];
    const subject = _subject, label = (HOME_SUBJECTS.find(([id]) => id === subject) || [])[1] || '';
    const n = _next(subject, last);
    const topics = Object.entries(Ready._topics[subject] || {}).filter(([, t]) => t.available !== false);
    const art = subject === 'physics' && n ? ART[n.code] : null;
    const act = [];                           // click handlers, by number: no names in the markup
    const on = fn => `data-hs="${act.push(fn) - 1}"`;
    const openLesson = (code, topic, st) => { App.setTopicChip(`${topic.name}`); _activeSubject = subject; Lessons.open(st.id, st.name, code, subject); };
    const openTopic = async (code, topic) => { _activeSubject = subject; _syllabus = { topics: Ready._topics[subject] }; showSubtopics(code, topic, { arrived: true }); };

    let next = `<section class="hs-next">${_pic('car', 'wide', 'A cat in goggles driving a steam carriage')}<div><h2>All finished</h2><p>You have finished every open lesson in ${_esc(label)}.</p><button type="button" class="hs-go" ${on(showSubjectPicker)}>Choose what to do</button></div></section>`;
    let topicHtml = '';
    if (n) {
      const s = _split(n.st.name), subs = n.topic.subtopics, k = subs.indexOf(n.st) + 1, done = subs.filter(x => Store.hasFinished(x.id)).length;
      const useCar = !art || n.code === 'P5';
      next = `<section class="hs-next">${useCar ? _pic('car', 'wide', 'A cat in goggles driving a steam carriage') : _pic(art)}<div><h2>${_esc(s.title)}</h2><p>${s.sub ? _esc(s.sub) + ' ' : ''}This is lesson ${k} in ${_esc(n.topic.name)}.</p>
        <button type="button" class="hs-go" ${on(() => openLesson(n.code, n.topic, n.st))}>${n.resume ? `Carry on with lesson ${k}` : `Begin lesson ${k}`}</button>
        <button type="button" class="hs-link" ${on(showSubjectPicker)}>Pick something else</button></div></section>`;
      topicHtml = `<section class="hs-topic"><figure>${_dial(done, subs.length)}<figcaption>Lessons finished in ${_esc(n.topic.name)}</figcaption></figure><ol class="hs-toc">${subs.map((x, i) => {
        const fin = Store.hasFinished(x.id), nx = x === n.st;
        return `<li><button type="button"${nx ? ' class="next"' : ''} ${on(() => openLesson(n.code, n.topic, x))}><span>${_esc(_split(x.name).title)}</span><i aria-hidden="true"></i><em>${nx ? 'next' : fin ? 'finished' : i + 1}</em></button></li>`;
      }).join('')}</ol></section>`;
    }
    const shelf = topics.map(([code, t]) => {
      const ok = Ready.topic(t, subject), subs = t.subtopics || [], f = subs.filter(x => Store.hasFinished(x.id)).length;
      const line = !ok ? 'Coming soon' : f === subs.length ? 'finished' : f ? `${f} of ${subs.length} finished` : `${subs.length} lesson${subs.length === 1 ? '' : 's'}`;
      return `<li${n && code === n.code ? ' class="here"' : ''}><button type="button"${ok ? ' ' + on(() => openTopic(code, t)) : ' disabled'}>${subject === 'physics' && ART[code] ? _pic(ART[code]) : ''}<strong>${_esc(t.name)}</strong><span>${line}</span></button></li>`;
    }).join('');
    const tabs = open.map(([id, l]) => `<button type="button" aria-pressed="${id === subject}" ${on(() => { _subject = id; home({ ...d, keep: true }); })}>${_esc(l)}</button>`).join('')
      + `<button type="button" ${on(() => Maths.open())}>Maths</button><button type="button" ${on(showSubjectPicker)}>All subjects</button>`;
    const test = d.mathsTest ? `<section class="hs-next"><div><h2>Your maths test</h2><p>You stopped at question ${d.mathsTest.question} of ${d.mathsTest.total}${d.mathsTest.topicName ? ', ' + _esc(d.mathsTest.topicName) : ''}.</p><button type="button" class="hs-go" ${on(() => Maths.resumeTestFromHome())}>Carry on with the test</button></div></section>` : '';
    const more = [['Got a test coming up?', showTestPrep], [d.dueCount ? `Your cards (${d.dueCount} to go over)` : 'Your cards', showCardDeck], [d.errorCount ? `Questions to try again (${d.errorCount})` : 'Questions to try again', showErrorLog]];
    if (typeof Glossary !== 'undefined' && Glossary.GLOSSARY_V3) more.push(["Words you've learned", showWordsLearned]);
    more.push(["How it's going", showDashboard], ['Past sessions', showSessionHistory]);

    const main = document.getElementById('main');
    main.innerHTML = `<div class="hs-home">
      <header class="hs-mast"><nav class="hs-tabs" aria-label="Subjects">${tabs}</nav><div class="hs-rule"></div>
        <div class="hs-name">${_pic('house', '', 'A small brick house with a cog in its roof and a cat at the window')}<h1>Home School</h1></div><div class="hs-rule"></div></header>
      <p class="hs-greet">${_esc(d.greeting)}${d.streak >= 2 ? ` That's ${d.streak} days running.` : ''}</p>
      ${test}${next}${topicHtml}
      <section class="hs-chapters"><div class="hs-rule"></div><h2>${_esc(label)}, chapter by chapter</h2><ol class="hs-shelf">${shelf}</ol></section>
      <div id="upcomingSection"></div>
      <nav class="hs-more" aria-label="Everything else">${more.map(([l, fn]) => `<button type="button" class="hs-link" ${on(fn)}>${_esc(l)}</button>`).join('')}</nav></div>`;
    main.querySelectorAll('[data-hs]').forEach(el => el.addEventListener('click', () => act[+el.dataset.hs]()));
    main.querySelectorAll('.hs-pic[data-art], .teach-plate[data-art]').forEach(_paint);
    _renderUpcomingTests();
  }

  // ── The simple pages ────────────────────────────────────────
  const SUBJECT_ART = { biology: 'house', chemistry: 'house', physics: 'magnetism', geography: 'geography', maths: 'maths' };
  let _view = null;                          // what is on screen: { v: 'home' } | { v: 'subject', s } | { v: 'topic', s, c }
  let _back = false;                         // true while the browser's own Back button is being answered

  // The browser's Back button goes back one page instead of leaving the site.
  function _mark(view) {
    const same = JSON.stringify(view) === JSON.stringify(_view);
    _view = view;
    if (_back) return;
    try { if (same || !history.state || !history.state.hs) history.replaceState({ hs: view }, ''); else history.pushState({ hs: view }, ''); } catch (e) { /* no history: the page's own buttons still work */ }
  }
  // A page from the Menu (cards, past sessions): Back returns to the page she was on.
  function _otherMark() { try { history.pushState({ hs: { ..._view, other: true } }, ''); } catch (e) { /* as above */ } }
  function _lessonMark() { if (_back) return; try { history.pushState({ hs: { ..._view, lesson: true } }, ''); } catch (e) { /* as above */ } }
  window.addEventListener('popstate', e => {
    const view = SIMPLE && e.state && e.state.hs;
    if (!view || typeof showHome !== 'function') return;
    _back = true;
    try {
      _closePanels();
      if (view.v === 'topic') _toTopic(view.s, view.c); else if (view.v === 'subject') _toSubject(view.s); else showHome();
    } finally { _back = false; }
  });

  function _closePanels() {
    const lp = document.getElementById('lessonPanel');
    if (lp) { lp.style.cssText = ''; lp.classList.remove('open'); }
    const qp = document.getElementById('qPanel'); if (qp) qp.classList.remove('open');
    const wu = document.getElementById('maths-warmup'); if (wu) wu.remove();
    const sc = document.getElementById('hdrScore'); if (sc) sc.style.display = 'none';
  }

  // Draws a page and joins each button to what it does. acts: functions, by number.
  function _page(html, acts) {
    const main = document.getElementById('main');
    main.innerHTML = `<div class="hs-page">${html}</div>`;
    main.querySelectorAll('[data-hs]').forEach(el => el.addEventListener('click', () => acts[+el.dataset.hs]()));
    main.querySelectorAll('.hs-pic[data-art], .teach-plate[data-art]').forEach(_paint);
    window.scrollTo(0, 0);
  }
  const _on = (acts, fn) => `data-hs="${acts.push(fn) - 1}"`;
  const _backBtn = (acts, label, fn) => `<button type="button" class="hs-back" ${_on(acts, fn)}>← ${_esc(label)}</button>`;
  // items: { name, art, note, fn }; no fn = not open yet.
  const _grid = (acts, items, cls) => `<ul class="hs-grid ${cls}">${items.map(x => `<li><button type="button"${x.fn ? ' ' + _on(acts, x.fn) : ' disabled'}>${_pic(x.art)}<span><strong>${_esc(x.name)}</strong>${x.note ? `<em>${_esc(x.note)}</em>` : ''}</span></button></li>`).join('')}</ul>`;
  const _progress = (done, total, words) => `<div class="hs-far"><p>${_esc(words)}</p><div class="hs-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}" aria-label="${_esc(words)}"><i style="width:${total ? 100 * done / total : 0}%"></i></div></div>`;
  // rows: { name, sub, state, done, fn }; no fn = not open yet.
  const _rows = (acts, rows) => `<ol class="hs-rows">${rows.map((x, i) => `<li><button type="button"${x.done ? ' class="done"' : ''}${x.fn ? ' ' + _on(acts, x.fn) : ' disabled'}><b>${i + 1}</b><span><strong>${_esc(x.name)}</strong>${x.sub ? `<small>${_esc(x.sub)}</small>` : ''}</span><em>${_esc(x.state || '')}</em></button></li>`).join('')}</ol>`;
  const _name = n => String(n).replace(/ & /g, ' and ');

  function _greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning.' : h < 18 ? 'Good afternoon.' : 'Good evening.'; }

  function _simpleHome(d) {
    _last = d;
    _closePanels();   // Home pressed inside a lesson: showHome() leaves the closing to this page
    App.setStage('Home');
    const acts = [];
    const subjects = HOME_SUBJECTS.filter(([id]) => id === 'maths' || Ready.subject(id));
    _mark({ v: 'home' });
    _page(`<div class="hs-hello">${_pic('house', '', 'A small brick house with a cog in its roof and a cat at the window')}<h1>${_greeting()}</h1><p>What would you like to learn today?</p></div>
      ${_grid(acts, subjects.map(([id, l]) => ({ name: l, art: SUBJECT_ART[id], fn: () => _toSubject(id) })), 'subjects')}`, acts);
  }
  let _last = {};

  function _toSubject(id) {
    if (id === 'maths') { Maths.open(); return; }
    _activeSubject = id;
    topics();
  }
  // A subject: its topics. Called wherever the app goes back to "the topics".
  function topics() {
    const id = _activeSubject;
    if (!Ready.loaded) { Ready.load().then(topics); return; }
    if (!Ready.subject(id) || id === 'maths') { showHome(); return; }
    _syllabus = { topics: Ready._topics[id] };
    App.setStage('Topics');
    const acts = [], label = (HOME_SUBJECTS.find(([x]) => x === id) || [])[1] || '';
    const items = Object.entries(Ready._topics[id]).map(([code, t]) => {
      const open = t.available !== false && Ready.topic(t, id), subs = t.subtopics || [], f = subs.filter(x => Store.hasFinished(x.id)).length;
      return { name: _name(t.name), art: ART[code] || SUBJECT_ART[id], note: !open ? 'Coming soon' : !f ? '' : f === subs.length ? 'Finished' : `${f} of ${subs.length} finished`, fn: open ? () => showSubtopics(code, t, { arrived: true }) : null };
    });
    _mark({ v: 'subject', s: id });
    _page(`${_backBtn(acts, 'All subjects', showHome)}<h1>${_esc(label)}</h1>${_grid(acts, items, 'topics')}`, acts);
  }
  function _toTopic(s, c) {
    if (s === 'maths') { Maths._showTopic(c); return; }
    _activeSubject = s;
    const go = () => { const t = Ready._topics[s][c]; _syllabus = { topics: Ready._topics[s] }; topic(c, t); };
    if (Ready.loaded) go(); else Ready.load().then(go);
  }
  // A topic: how far she has got, and its lessons.
  function topic(code, t) {
    const s = _activeSubject, acts = [], subs = t.subtopics || [], label = (HOME_SUBJECTS.find(([x]) => x === s) || [])[1] || '';
    App.setStage('Topics');
    const done = subs.filter(x => Store.hasFinished(x.id)).length;
    const rows = subs.map(x => {
      const { title, sub } = _split(x.name), open = x.available !== false && Ready.lesson(x.id, s), fin = Store.hasFinished(x.id);
      return { name: title, sub: sub.replace(/\.$/, ''), done: fin, state: !open ? 'Coming soon' : fin ? '✓ Finished' : Store.hasOpened(x.id) ? 'Started' : '', fn: open ? () => { App.setTopicChip(t.name); Lessons.open(x.id, x.name, code, s); } : null };
    });
    _mark({ v: 'topic', s, c: code });
    _page(`${_backBtn(acts, label, topics)}<h1>${_esc(_name(t.name))}</h1>
      ${_progress(done, subs.length, `${done} of ${subs.length} lessons finished`)}
      <div id="hsBefore"></div>${_rows(acts, rows)}`, acts);
    if (typeof Pilot !== 'undefined') Pilot.topicCards(document.getElementById('hsBefore'), code, s);
  }
  // Back from a lesson: the page under it is drawn again, so a lesson just finished shows as finished.
  function lessonClosed() {
    if (!SIMPLE) return;
    try { if (!_back && history.state && history.state.hs && history.state.hs.lesson) { history.back(); return; } } catch (e) { /* drawn below instead */ }
    if (_view && _view.v === 'topic' && _view.s !== 'maths' && document.querySelector('.hs-page .hs-rows')) {
      const b = _back; _back = true; try { _toTopic(_view.s, _view.c); } finally { _back = b; }
    }
  }

  // Maths keeps its own questions and tests (js/maths.js); these are its two pages in the same shape.
  function mathsTopics(list) {
    const acts = [];
    _mark({ v: 'subject', s: 'maths' });
    _page(`${_backBtn(acts, 'All subjects', showHome)}<h1>Maths</h1>${MathsWarmup.needsWarmup() ? `<p class="hs-extra"><button type="button" ${_on(acts, () => MathsWarmup.start(() => Maths._showHome()))}>Warm up first: five quick questions</button></p>` : ''}${_grid(acts, list.map(x => ({ name: _name(x.name).replace(/, /g, ', '), art: ART[x.code], note: x.done ? (x.done === x.total ? 'All tried' : `${x.done} of ${x.total} tried`) : '', fn: () => Maths._showTopic(x.code) })), 'topics three')}`, acts);
  }
  function mathsTopic(t) {
    const acts = [], done = t.rows.filter(x => x.done).length;
    _mark({ v: 'topic', s: 'maths', c: t.code });
    _page(`${_backBtn(acts, 'Maths', () => Maths._showHome())}<h1>${_esc(_name(t.name))}</h1>${_progress(done, t.rows.length, `${done} of ${t.rows.length} tried`)}${_rows(acts, t.rows.map(x => { const n = _split(x.name); return { ...x, name: n.title, sub: x.sub || n.sub.replace(/\.$/, '') }; }))}
      <section class="hs-test"><h2>Topic test</h2>${t.test}</section>`, acts);
  }

  // ── The header: the name goes home, and one Menu holds the rest ──
  function _menuItems() {
    const items = [], last = Store.getProgress().lastPosition;
    if (Ready.loaded && last && last.subtopicId && last.subject && last.subject !== 'maths' && Ready.lesson(last.subtopicId, last.subject)) {
      const n = _next(last.subject, last);
      if (n) items.push([`Carry on with ${_split(n.st.name).title}`, () => { _toTopic(last.subject, n.code); App.setTopicChip(n.topic.name); Lessons.open(n.st.id, n.st.name, n.code, last.subject); }]);
    }
    const test = typeof Maths !== 'undefined' && Maths.savedTestSummary ? Maths.savedTestSummary() : null;
    if (test) items.push(['Carry on your maths test', () => Maths.resumeTestFromHome()]);
    items.push(['Home', showHome], ['Your cards', showCardDeck], ['Get ready for a test', () => { showTestPrep(); _addUpcoming(); }], ['Questions to try again', showErrorLog]);
    if (typeof Glossary !== 'undefined' && Glossary.GLOSSARY_V3) items.push(["Words you've learned", showWordsLearned]);
    items.push(["How it's going", showDashboard], ['Past sessions', showSessionHistory]);
    items.push([tone() === 'evening' ? 'Daytime look' : 'Evening look', toggleTone, true], ['Settings', () => { location.href = 'settings.html'; }]);
    return items;
  }
  // Tests she has already entered used to be listed on the home screen; now they sit under the test form.
  function _addUpcoming() {
    const put = () => { const box = document.querySelector('#main > div'); if (!box || document.getElementById('upcomingSection')) return; box.insertAdjacentHTML('beforeend', '<div id="upcomingSection"></div>'); _renderUpcomingTests(); };
    if (Ready.loaded) put(); else Ready.load().then(() => setTimeout(put, 0));
  }
  function _closeMenu(focus) {
    const m = document.getElementById('hsMenu'), b = document.getElementById('hsMenuBtn');
    if (m) m.remove();
    if (b) { b.setAttribute('aria-expanded', 'false'); if (focus) b.focus(); }
  }
  function _openMenu() {
    const items = _menuItems(), b = document.getElementById('hsMenuBtn'), m = document.createElement('nav');
    m.id = 'hsMenu'; m.setAttribute('aria-label', 'Menu');
    items.forEach(([label, fn, stay]) => {
      const x = document.createElement('button');
      x.type = 'button'; x.textContent = label;
      x.addEventListener('click', () => { _closeMenu(stay); if (!stay) { _closePanels(); if (fn !== showHome) _otherMark(); } fn(); if (!stay && fn !== showHome) window.scrollTo(0, 0); });
      m.appendChild(x);
    });
    b.after(m); b.setAttribute('aria-expanded', 'true');
    m.querySelector('button').focus({ preventScroll: true });
  }
  function _frame() {
    const hdr = document.getElementById('hdr'), right = document.querySelector('.hdr-right');
    const home = document.createElement('button');
    home.type = 'button'; home.id = 'hsHome'; home.textContent = 'Home School'; home.setAttribute('aria-label', 'Home School: go to the home page');
    home.addEventListener('click', () => { _closeMenu(); showHome(); });
    hdr.prepend(home);
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'hsMenuBtn'; b.textContent = 'Menu'; b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', () => (document.getElementById('hsMenu') ? _closeMenu() : _openMenu()));
    right.appendChild(b);
    document.addEventListener('click', e => { if (document.getElementById('hsMenu') && !e.target.closest('#hsMenu, #hsMenuBtn')) _closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('hsMenu')) _closeMenu(true); });
  }

  // The topic's engraving, for the borders of an AI lesson (js/teach.js MARGIN_PICTURES); '' when the look is off.
  const plate = (code, subject) => (HOME_SCHOOL ? `<div class="teach-plate" data-art="${ART[code] || SUBJECT_ART[subject] || 'house'}" aria-hidden="true"></div>` : '');
  return { plate, paint: _paint, on: HOME_SCHOOL, simple: SIMPLE, NAME: 'Home School', home, tone, toggleTone, topics, topic, lessonOpened: _lessonMark, lessonClosed, mathsTopics, mathsTopic };
})();
