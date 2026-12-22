/* ============================================================
   HOME-SCHOOL.JS — the Victorian look and its home screen (2026-12-22)
   HOME_SCHOOL = false brings back the old look and the old home screen
   on every page. Loaded in <head>, before anything is drawn.
   ============================================================ */
const HOME_SCHOOL = true;

const HS = (() => {
  const TONE_KEY = 'mabel_hs_tone';          // 'day' | 'evening'; nothing stored = follow the device
  const root = document.documentElement;
  const ART = { P1: 'energy', P2: 'electricity', P3: 'particles', P4: 'atoms', P5: 'forces', P6: 'waves', P7: 'magnetism', P8: 'space' };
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
    document.querySelectorAll('.hs-pic[data-art]').forEach(_paint);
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
    main.querySelectorAll('.hs-pic[data-art]').forEach(_paint);
    _renderUpcomingTests();
  }

  return { on: HOME_SCHOOL, NAME: 'Home School', home, tone, toggleTone };
})();
