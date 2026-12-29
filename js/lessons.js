/* ============================================================
   LESSONS.JS — Step-by-step lesson renderer
   One sub-topic at a time. Predict → learn → question → notes → next.
   ============================================================ */

// 2026-12-23: she can move on from a notes page without ticking a box. true brings the tick back.
const NOTES_TICK = false;
// 2026-12-23: a teaching page shows a few sentences at a time, picture beside them; Next moves through the parts.
// false shows the whole page at once, as before.
const PAGE_PARTS = true, PART_WORDS = 45;
// 2026-12-23: the same for the other long pages (first page, notes, mistakes, exam tips, cards, newer Electricity pages).
const ALL_PARTS = true;
// 2026-12-24: a paragraph that starts "Worked example" is set out one step to a line. false: as ordinary text.
const WORKED_LINES = true;
const Lessons = (() => {
  let _current            = null;
  let _subtopicId         = '';
  let _subtopicName       = '';
  let _cpScores           = {};
  let _cpHintLevels       = {};
  let _usedJokeIds        = [];
  let _steps              = [];
  let _stepIdx            = 0;
  let _stepCpDone         = false; // checkpoint answered this step

  // Lessons that open in conversational Teach mode instead of the slide view.
  const TEACH_ENABLED_ALL = ['b3-defences', 'g5-development', 'g5-nigeria', 'g5-uk-economy', 'p3-particle-model',
    'p1-energy-stores', 'p1-kinetic-potential', 'p1-conservation', 'p1-efficiency', 'p1-power', 'p1-heating', 'p1-national-grid',
    'p2-current-voltage', 'p2-series-parallel', 'p2-components', 'p2-domestic', 'p2-power-energy', 'p2-static',
    'p3-density', 'p3-changes-of-state', 'p3-pressure',
    'p4-nuclear-model', 'p4-radioactivity', 'p4-half-life', 'p4-nuclear-fission',
    'p5-forces-motion', 'p5-newtons-laws', 'p5-stopping-distance', 'p5-momentum', 'p5-gravity', 'p5-elasticity', 'p5-moments', 'p5-fluid-pressure',
    'p6-wave-properties', 'p6-em-spectrum', 'p6-light', 'p6-sound', 'p6-black-body',
    'p7-magnets', 'p7-motor-effect', 'p7-induction', 'p7-transformers',
    'p8-solar-system', 'p8-life-cycle-of-a-star', 'p8-red-shift'];
  // Bored-student testers (2026-10-17): true takes these four off the AI lesson
  // (they failed the text tester). Off since 2026-10-17 (planning chat): a
  // tester FAIL is a measure to improve, never a reason to remove a lesson.
  const TEACH_OFF_UNTIL_TESTED = false;
  const TESTER_FAILED = ['b3-defences', 'g5-development', 'g5-nigeria', 'g5-uk-economy'];
  const TEACH_ENABLED = TEACH_OFF_UNTIL_TESTED
    ? TEACH_ENABLED_ALL.filter(id => !TESTER_FAILED.includes(id))
    : TEACH_ENABLED_ALL;
  // Task 2.5a (runbook v2): the AI lesson is the default for a TEACH_ENABLED
  // lesson when a key is present; the slides are one tap away in its header.
  // false: open the slides first, with a link to the AI lesson in their header.
  const TEACH_FIRST = true;
  // Runbook v3 task A3: a lesson written to tools/lesson-shape-v3.md (its key
  // points have an examBox) shows each key point as one slide: the diagram,
  // the exam box, at most three bullets to write down, and the worked example
  // revealed step by step; the full teaching text is behind "Read the full
  // explanation". false, or a lesson without examBox, keeps the old slides.
  const SLIDES_V3 = true;
  const _isV3 = data => SLIDES_V3 && (data.keyPoints || []).some(kp => kp.examBox);
  // Brief v3.1 (docs/briefs/2026-10-19-pilot-feedback-v3-1.md, step 1g): a
  // lesson with the v3.1 fields also shows its picture sequence, worked
  // examples with "Try another", its widget, readiness questions before a
  // practical, her own-words check and two mixed questions after each key
  // point, the end quiz, and three recall questions on the lesson before.
  // false keeps the v3 slides.
  const SLIDES_V31 = true;
  const _isV31 = data => SLIDES_V31 && typeof LessonExtras !== 'undefined' && (data.keyPoints || []).some(kp => kp.ownWords || kp.pictures);
  // Brief 2026-11-26: the slide checkpoint shows its options in a fixed
  // shuffled order seeded by the question (lesson-extras.js's method, high bits), so
  // the right answer is not always first. Each button keeps its stored index in
  // its id, data-idx and data-correct. false shows the stored order.
  const CP_SHUFFLE = true;
  let _recall = null;

  // The recall questions: three multiple-choice questions from the end quiz of
  // the lesson before in this topic, if she finished it. Null otherwise.
  async function _recallFor(subject, topicCode, subtopicId) {
    if (!Store.hasFinished) return null;
    try {
      const syl = await (await fetch(`data/${subject}-syllabus.json`)).json();
      const subs = ((syl.topics || {})[topicCode] || {}).subtopics || [];
      const i = subs.findIndex(s => s.id === subtopicId);
      // The latest earlier lesson in the topic that she finished and that has an end quiz.
      for (let k = i - 1; k >= 0; k--) {
        const prev = subs[k];
        if (!Store.hasFinished(prev.id)) continue;
        const L = await (await fetch(`lessons/${subject}/${prev.id}.json`)).json();
        const mc = (L.endQuiz || []).filter(q => q && Array.isArray(q.options));
        if (mc.length < 3) continue;
        const pick = mc.slice().sort(() => Math.random() - 0.5).slice(0, 3);
        return { lesson: prev.id, lessonName: L.title || prev.name || prev.id, questions: pick };
      }
      return null;
    } catch { return null; }
  }

  // ── Open a lesson ─────────────────────────────────────────
  async function open(subtopicId, subtopicName, topicCode, subject = 'biology') {
    const panel = document.getElementById('lessonPanel');
    const inner = document.getElementById('lessonInner');
    // Brief 2026-11-26 Part C (flag SHADE_UNREADY in js/app.js): a lesson that isn't ready shows a
    // short "Coming soon" card instead, whatever route it was opened from.
    if (!_ready(subtopicId, subject)) {
      inner.innerHTML = `
        <div style="padding-top:0.75rem"><button class="back-btn" onclick="Lessons.close()">← ${typeof HS !== 'undefined' && HS.simple ? 'Lessons' : 'Topics'}</button></div>
        <div style="text-align:center;padding:3rem 1rem">
          <div style="font-size:2.5rem;margin-bottom:1rem">🚧</div>
          <h3 style="margin:0 0 0.5rem">Coming soon</h3>
          <p style="color:var(--muted)">This lesson is still being written.</p>
        </div>`;
      panel.style.cssText = 'position:fixed;top:56px;left:0;right:0;bottom:0;width:auto;max-width:none;z-index:100;background:var(--bg);overflow-y:auto;overflow-x:hidden;transform:translateX(0)';
      panel.classList.add('open');
      return;
    }

    inner.innerHTML = `
      <div style="text-align:center;padding:4rem 1rem">
        <div style="font-size:2.5rem;margin-bottom:1rem">📖</div>
        <p style="color:var(--muted)">Loading <strong style="color:var(--text)">${subtopicName}</strong>…</p>
      </div>`;
    // Force full-screen geometry inline so stale cached CSS can't override
    panel.style.cssText = 'position:fixed;top:56px;left:0;right:0;bottom:0;width:auto;max-width:none;z-index:100;background:var(--bg);overflow-y:auto;overflow-x:hidden;transform:translateX(0)';
    panel.classList.add('open');

    Store.setLastPosition({ subtopicId, subtopicName, topicCode, subject });
    if (typeof HS !== 'undefined' && HS.simple) HS.lessonOpened();

    let data;
    try {
      const res = await fetch(`lessons/${subject}/${subtopicId}.json`);
      if (!res.ok) throw new Error(res.status);
      data = await res.json();
    } catch {
      inner.innerHTML = `
        <div style="text-align:center;padding:4rem 1rem">
          <p style="color:var(--muted)">This lesson is being prepared — check back soon.</p>
          <button class="btn" style="margin-top:1rem" onclick="Lessons.close()">← Back</button>
        </div>`;
      return;
    }

    _recall = _isV31(data) ? await _recallFor(subject, topicCode, subtopicId) : null;
    const open = () => {
      if (typeof Store.markOpened === 'function') Store.markOpened(subtopicId);
      if (TEACH_FIRST && TEACH_ENABLED.includes(subtopicId) && AI.hasKey()) {
        if (typeof Record !== 'undefined') Record.lesson(subtopicId, 'ai');
        Teach.open(data, subtopicId, subtopicName, subject, { recall: _recall });
        return;
      }
      if (typeof Record !== 'undefined') Record.lesson(subtopicId, 'slides');
      _openSlideView(data, subtopicId, subtopicName, subject);
    };
    // Evidence layer: before a pilot lesson, the quick check (if not done), then what it showed.
    const go = () => { if (typeof Pilot !== 'undefined' && Pilot.gate(subtopicId, open)) return; open(); };

    // Runbook v3 A4: the subject glossary, and a card for words this lesson
    // takes from earlier lessons she has not opened yet.
    _openingId = subtopicId;
    if (typeof Glossary !== 'undefined' && Glossary.GLOSSARY_V3) {
      await Glossary.load(subject);
      if (_prereqCard(data, subtopicId, subject, go)) return;
    }
    go();
  }

  // Part C: the rule lives in js/app.js (Ready); without app.js (Node tools) every lesson is ready.
  function _ready(id, subject) { return typeof Ready === 'undefined' || Ready.lesson(id, subject); }

  let _openingId = '';
  let _prereqGo = null;
  // The card: each term with a one-line meaning, a button per earlier lesson,
  // and "Carry on". Returns false (no card) when every lesson is opened.
  function _prereqCard(data, subtopicId, subject, go) {
    const missing = (data.prerequisites || []).filter(p => p && p.lesson && p.lesson !== subtopicId && !Store.hasOpened(p.lesson));
    if (!missing.length) return false;
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const q = s => esc(String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
    const lessons = [];
    const items = missing.map(p => {
      const e = Glossary.entry(subject, p.term);
      if (!lessons.some(l => l.id === p.lesson)) lessons.push({ id: p.lesson, name: e ? e.lessonName : p.lesson, topic: e ? e.topic : '' });
      return `<li><strong>${esc(p.term)}</strong>${e ? ` — ${esc(Glossary.oneLine(e.def))}` : ''}</li>`;
    });
    _prereqGo = go;
    document.getElementById('lessonInner').innerHTML = `
      <div style="padding-top:0.75rem"><button class="back-btn" onclick="Lessons.close()">← ${typeof HS !== 'undefined' && HS.simple ? 'Lessons' : 'Topics'}</button></div>
      <div class="prereq-card">
        <h3>Words from earlier lessons</h3>
        <p style="color:var(--muted);margin:0 0 0.75rem">This lesson uses words from an earlier lesson. Go there first, or carry on: their meanings are below.</p>
        <div class="prereq-actions">
          <button class="btn pri" onclick="Lessons._carryOn()">Carry on</button>
          ${lessons.filter(l => _ready(l.id, subject)).map(l => `<button class="btn" onclick="Lessons.open('${q(l.id)}','${q(l.name)}','${q(l.topic)}','${q(subject)}')">Go to ${esc(l.name)}</button>`).join('')}
        </div>
        <ul class="prereq-terms">${items.join('')}</ul>
      </div>`;
    return true;
  }
  function _carryOn() { const g = _prereqGo; _prereqGo = null; if (g) g(); }
  function currentId() { return _openingId; }

  // ── Open the existing slide-by-slide view ──────────────────
  // Also the escape hatch from Teach mode's "show me the slides instead" link.
  function _openSlideView(data, subtopicId, subtopicName, subject) {
    _current          = data;
    _current.subject  = subject;
    _subtopicId       = subtopicId;
    _subtopicName     = subtopicName;
    _cpScores         = {};
    _cpHintLevels     = {};
    _usedJokeIds      = [];
    Personality.incrementLessonCount();
    Store.markCovered(subtopicId);

    _steps   = _buildSteps(data);
    _stepIdx = 0;
    _parts = null;
    _renderStep();
    // Silver (evidence layer, step 6): no popup at the start of a lesson. The
    // lesson's last step has a corner slot for it, at the natural break.
  }

  function close() {
    const panel = document.getElementById('lessonPanel');
    panel.style.transition = 'transform 0.32s cubic-bezier(0.4,0,0.2,1)';
    panel.style.transform = 'translateX(100vw)';
    setTimeout(() => { panel.style.cssText = ''; panel.classList.remove('open'); }, 340);
    _current = null;
    if (typeof HS !== 'undefined' && HS.simple) HS.lessonClosed();
  }

  // ── Build step list ────────────────────────────────────────
  function _buildSteps(data) {
    const steps = [];
    steps.push({ type: 'intro' });
    const v3 = _isV3(data), v31 = _isV31(data);
    if (v31 && _recall && _recall.lesson !== data.id) steps.push({ type: 'recall' });
    (data.keyPoints || []).forEach((kp, i) => {
      if (v31 && kp.readiness) steps.push({ type: 'ready', kp, i });
      steps.push({ type: v3 ? 'kp-v3' : 'kp-read', kp, i });
      if (data.checkpoints?.[i]) steps.push({ type: 'kp-check', kp, i, checkpoint: data.checkpoints[i] });
      // v3: the bullets to write down are on the key point's own slide.
      if (!v3 && (kp.writeBullets?.length || kp.keyTerms?.length)) steps.push({ type: 'kp-notes', kp, i });
      if (v31 && (kp.ownWords || kp.mixedQuestions?.length)) steps.push({ type: 'stick', kp, i });
    });
    if (v31 && data.endQuiz?.length) steps.push({ type: 'quiz' });
    (data.tables || []).forEach(t => steps.push({ type: 'table', table: t }));
    if (data.diagrams?.length) {
      const standalone = data.diagrams.filter(d =>
        !(data.keyPoints || []).some(kp => kp.diagram === d.id)
      );
      standalone.forEach(d => steps.push({ type: 'diagram', diag: d }));
    }
    if (data.commonMistakes?.length) steps.push({ type: 'mistakes' });
    if (data.examTips?.length)       steps.push({ type: 'examtips' });
    if (data.revisionCardBullets?.length) steps.push({ type: 'cards' });
    if (_watchable(data.videoLinks).length) steps.push({ type: 'videos' });
    if (AI.hasKey()) steps.push({ type: 'askme' });
    return steps;
  }

  // ── Render current step ────────────────────────────────────
  function _renderStep() {
    const inner = document.getElementById('lessonInner');
    const step  = _steps[_stepIdx];
    _stepCpDone = false;

    const pct      = Math.round((_stepIdx / (_steps.length - 1)) * 100);
    const isLast   = _stepIdx === _steps.length - 1;
    const nextStep = _steps[_stepIdx + 1];
    const nextLabel = nextStep ? _stepLabel(nextStep) : '';

    // Sticky header: text row above, full-width bar below
    // Bar colour rewards progress by slide count, not percentage:
    //   slides 1–5  → red (you're just getting started)
    //   slides 6–11 → amber (halfway through)
    //   slides 12+  → green (deep into the lesson)
    const _barCol = (typeof HS !== 'undefined' && HS.on) ? 'var(--hs-gilt)' : _stepIdx >= 11 ? 'var(--k-52c97a, #52C97A)' : _stepIdx >= 5 ? 'var(--k-e8a838, #E8A838)' : 'var(--k-e05252, #E05252)';
    // Only for lessons that have a conversational mode to go back to, and only
    // when it could actually open. Every other lesson's header is unchanged.
    const _teachLink = (TEACH_ENABLED.includes(_subtopicId) && AI.hasKey())
      ? `<div style="margin-bottom:0.5rem">
           <button onclick="Lessons.backToTeach()" style="background:none;border:none;color:var(--amber);font-family:inherit;font-size:0.8rem;font-weight:600;text-decoration:underline;cursor:pointer;padding:0">${TEACH_FIRST ? '← Back to conversation' : 'Learn this with the AI tutor →'}</button>
         </div>`
      : '';
    const header = `
      <div style="position:sticky;top:0;z-index:10;background:var(--bg);padding:0.75rem 0 0">
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.4rem">
          <button class="back-btn" onclick="Lessons.close()" style="flex-shrink:0">← ${typeof HS !== 'undefined' && HS.simple ? 'Lessons' : 'Topics'}</button>
          <div style="flex:1;font-size:0.8rem;color:var(--muted);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            ${_current.title || _subtopicName}
          </div>
          <span style="font-size:0.8rem;color:var(--muted);white-space:nowrap;flex-shrink:0">
            ${_stepIdx + 1}/${_steps.length}
          </span>
          <button class="back-btn" onclick="showHome()" style="flex-shrink:0;padding:0.25rem 0.45rem;line-height:${typeof HS !== 'undefined' && HS.simple ? 1.4 : 0}" title="Home">${typeof HS !== 'undefined' && HS.simple ? 'Home' : Icons.inline('home', 22)}</button>
        </div>
        <div style="height:8px;background:var(--k-ffffff-10, rgba(255,255,255,0.10));border-radius:4px;overflow:hidden;margin-bottom:0.5rem">
          <div style="height:100%;width:${pct}%;background:${_barCol};border-radius:4px;transition:width 0.4s ease"></div>
        </div>
        ${_teachLink}
      </div>`;

    let body = '';

    switch (step.type) {
      case 'intro':     body = _renderIntroStep(); break;
      case 'kp-read':   body = _renderKpReadStep(step); break;
      case 'kp-v3':     body = _renderKpV3Step(step); break;
      case 'kp-check':  body = _renderKpCheckStep(step); break;
      case 'recall':    body = `<div><h3>From the last lesson</h3><p style="color:var(--muted)">Three quick questions on ${LessonExtras.esc(_recall.lessonName)}.</p><div id="lxMount"></div></div>`; break;
      case 'ready':     body = `<div><h3>Before the practical</h3><p style="color:var(--muted)">Two quick questions on the ideas it needs.</p><div id="lxMount"></div></div>`; break;
      case 'stick':     body = `<div><h3>Make it stick</h3><p style="color:var(--muted)">${LessonExtras.esc(step.kp.heading.split(' — ')[0])}</p><div id="lxMount"></div></div>`; break;
      case 'quiz':      body = `<div><h3>Quiz on the whole lesson</h3><div id="lxMount"></div><div id="lxScore" class="lx-fb"></div></div>`; break;
      case 'kp-notes':  body = _renderKpNotesStep(step); break;
      case 'table':     body = _renderTableStep(step); break;
      case 'diagram':   body = _renderDiagramStep(step); break;
      case 'mistakes':  body = _renderMistakesStep(); break;
      case 'examtips':  body = _renderExamTipsStep(); break;
      case 'cards':     body = _renderCardsStep(); break;
      case 'videos':    body = _renderVideosStep(); break;
      case 'askme':     body = _renderAskMeStep(); break;
    }

    // Nav footer
    const needsGate = (step.type === 'kp-check' || (NOTES_TICK && (step.type === 'kp-notes' || step.type === 'table'))) && !isLast;
    const nextBtnId = 'stepNextBtn';
    const gatedAttrs = needsGate ? `data-gated="true" title="${step.type === 'kp-check' ? 'Answer the question above first' : 'Tick the box above first'}"` : '';

    const nav = isLast ? `
      <div class="step-nav">
        ${_stepIdx > 0 ? `<button class="btn" onclick="Lessons._prevStep()">← Back</button>` : ''}
        <button class="btn pri" onclick="Lessons._startPractice()">✏️ Practice questions</button>
        <button class="btn" onclick="showHome()">🏠 Home</button>
      </div>` : `
      <div class="step-nav">
        ${_stepIdx > 0 ? `<button class="btn" onclick="Lessons._prevStep()">← Back</button>` : '<button class="btn" id="partBack" hidden onclick="Lessons._prevStep()">← Back</button>'}
        <button class="btn pri" id="${nextBtnId}" ${gatedAttrs} onclick="Lessons._nextStep()">
          ${nextLabel ? `Next: ${nextLabel} →` : 'Next →'}
        </button>
      </div>`;

    // Silver's corner, at the natural break: the end of the lesson, under the buttons, never over them.
    const silver = isLast ? `<div id="silverSlot" class="silver-slot"></div>` : '';
    inner.innerHTML = header + body + nav + silver;
    // A lesson with no end quiz is finished when she reaches its last page. (Lessons
    // with a quiz are finished when the quiz is.) Before 2026-12-22 these could
    // never show as finished, so a topic's progress stayed at nought.
    if (isLast && !_steps.some(x => x.type === 'quiz') && Store.markFinished) Store.markFinished(_subtopicId);
    if (_isV31(_current)) _mountV31(step);
    // Evidence layer: her record (time per key point), and the end of a pilot lesson.
    if (typeof Record !== 'undefined') Record.step(_subtopicId, Number.isInteger(step.i) ? step.i : null, step.type);
    if (isLast && typeof Pilot !== 'undefined') {
      const end = Pilot.endCard(_subtopicId, _current.morePractice);
      const navEl = inner.querySelector('.step-nav');
      if (end && navEl) navEl.parentNode.insertBefore(end, navEl);
    }
    if (isLast) setTimeout(() => Personality.cornerMoment && Personality.cornerMoment('silver', _usedJokeIds), 600);

    // Wrap first occurrence of each glossary term in this step
    if (typeof Glossary !== 'undefined') Glossary.markupContainer(inner);

    if (PAGE_PARTS && step.type === 'kp-read') _makeParts(inner, step.kp);
    if (PAGE_PARTS && ALL_PARTS && step.type !== 'cards' && step.type !== 'kp-read') _makeMoreParts(inner, step.type);

    // Post-render hooks
    if (step.type === 'cards' && _current.revisionCardBullets?.length) {
      _buildCardList(_current.revisionCardBullets);
      if (typeof Glossary !== 'undefined' && Glossary.joinUnits) Glossary.joinUnits(document.getElementById('cardList'));
      if (PAGE_PARTS && ALL_PARTS) _makeMoreParts(inner, 'cards');
    }
    _subscripts(inner);

    // Scroll to top of panel
    document.getElementById('lessonInner').scrollTop = 0;
    document.getElementById('lessonPanel').scrollTop = 0;
  }

  // "L_f" in lesson text shows as L with a small f.
  function _subscripts(el) {
    if (!/[A-Z]_[a-z]/.test(el.textContent)) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), hits = [];
    while (w.nextNode()) if (/\b[A-Z]_[a-z]+\b/.test(w.currentNode.data)) hits.push(w.currentNode);
    hits.forEach(n => {
      const f = document.createDocumentFragment();
      n.data.split(/\b([A-Z])_([a-z]+)\b/).forEach((x, k) => {
        if (k % 3 === 2) { const b = document.createElement('sub'); b.textContent = x; f.append(b); } else f.append(x);
      });
      n.replaceWith(f);
    });
  }

  // v3.1: the interactive pieces of a slide, mounted after it is drawn.
  function _mountV31(step) {
    const X = LessonExtras, subject = _current.subject || 'biology';
    const mount = document.getElementById('lxMount');
    if (step.type === 'recall' && mount) _recall.questions.forEach((q, k) => { const el = X.questionEl(q, `From the last lesson, ${k + 1} of 3`); if (el) mount.appendChild(el); });
    if (step.type === 'ready' && mount) {
      const recap = document.createElement('div');
      recap.className = 'lx-card'; recap.style.display = 'none';
      recap.innerHTML = `<div class="lx-title">A quick recap first</div><p style="margin:0">${X.esc(step.kp.readiness.recap)}</p>`;
      step.kp.readiness.questions.forEach((q, k) => { const el = X.questionEl(q, `Before the practical, ${k + 1} of 2`, right => { if (!right) recap.style.display = ''; }); if (el) mount.appendChild(el); });
      mount.appendChild(recap);
    }
    if (step.type === 'stick' && mount) {
      if (step.kp.ownWords) mount.appendChild(X.ownWordsEl(step.kp.ownWords));
      (step.kp.mixedQuestions || []).forEach(q => { const el = X.questionEl(q, 'Quick question'); if (el) mount.appendChild(el); });
    }
    if (step.type === 'quiz' && mount) {
      const qs = _current.endQuiz || [];
      let done = 0, right = 0;
      qs.forEach((q, k) => {
        const el = X.questionEl(q, `Question ${k + 1} of ${qs.length}`, ok => {
          done++; if (ok) right++;
          if (done === qs.length) {
            document.getElementById('lxScore').textContent = `You got ${right} out of ${qs.length}.`;
            if (Store.markFinished) Store.markFinished(_subtopicId);
            if (typeof Record !== 'undefined') Record.finished(_subtopicId, 'slides', { quizRight: right, quizOf: qs.length });
            // A pilot lesson: more practice and the post-test, right under the quiz.
            const end = typeof Pilot !== 'undefined' ? Pilot.endCard(_subtopicId, _current.morePractice) : null;
            if (end) document.getElementById('lxScore').after(end);
          }
        });
        if (el) mount.appendChild(el);
      });
    }
    if (step.type === 'kp-v3') {
      const kp = step.kp;
      const pics = document.querySelector('[data-lx-pics]');
      if (pics) (kp.pictures || []).filter(p => !p.aiOnly).forEach(p => pics.appendChild(X.pictureEl(subject, p)));
      const worked = document.querySelector('[data-lx-worked]');
      if (worked) (kp.workedExamples || []).forEach(x => worked.appendChild(X.workedEl(x)));
      const w = document.querySelector('[data-lx-widget]');
      if (w && kp.widget && typeof WidgetView !== 'undefined') {
        const p = document.createElement('p'); p.style.margin = '0.6rem 0 0'; p.textContent = kp.widget.intro;
        w.appendChild(p);
        const el = document.createElement('div'); WidgetView.mount(el, kp.widget.id, kp.widget.options); w.appendChild(el);
        if ((kp.widget.labels || []).length) w.appendChild(X.labelChips(kp.widget.labels));
      }
    }
  }

  function _stepLabel(step) {
    if (!step) return '';
    if (step.type === 'recall') return 'From the last lesson';
    if (step.type === 'ready')  return 'Before the practical';
    if (step.type === 'stick')  return 'Make it stick';
    if (step.type === 'quiz')   return 'Quiz';
    if (step.type === 'kp-read' || step.type === 'kp-v3') return step.kp.heading;
    if (step.type === 'kp-check')  return 'Quick check';
    if (step.type === 'kp-notes')  return 'Write it down';
    if (step.type === 'table')     return 'Summary table';
    if (step.type === 'diagram')   return step.diag.title || 'Diagram';
    if (step.type === 'mistakes')  return 'Common mistakes';
    if (step.type === 'examtips')  return 'Exam technique';
    if (step.type === 'cards')     return 'Your cards';
    if (step.type === 'videos')    return 'Further watching';
    if (step.type === 'askme')     return 'Ask a question';
    return '';
  }

  // ── Step renderers ─────────────────────────────────────────

  // ── Intro processor ─────────────────────────────────────────
  // Rules: max 3 sentences, max 15 words/sentence, strip exam-strategy language.

  // Matches phrases that mark exam-strategy content — filtered out of intro & tips
  const _EXAM_RE = /\bAQA\b|\bexaminers?\b|\bexam\s+(?:paper|target)\b|\bPaper\s+[12]\b|\bmark\s+question\b|\b(?:six|four|eight)[\s–\-]+mark\b|\b\d[–\-]\d\s+mark\b|\bevery\s+\w+\s+paper\b/i;

  // Split plain (non-HTML) text into sentences, guarding against abbreviations
  function _splitPlainSentences(text) {
    if (!text) return [];
    const ABBREVS = /\b(?:e\.g|i\.e|vs?|etc|approx|vol|fig|dr|mr|mrs|ms|prof|pp)\.\s*$/i;
    const raw = text.split(/(?<=[.!?])\s+(?=[A-Z"'])/);
    const result = [];
    for (const part of raw) {
      if (result.length && ABBREVS.test(result[result.length - 1])) {
        result[result.length - 1] += ' ' + part;
      } else {
        result.push(part.trim());
      }
    }
    return result.filter(Boolean);
  }

  // WHOLE_SENTENCES (2026-12-22): show each sentence as it was written. The splitter
  // below cut at a dash, a comma or word 12 and put a full stop there ("the grip
  // between the. Tyres and the road."). A long sentence is rewritten in the lesson
  // file, never cut here. false brings the splitter back.
  const WHOLE_SENTENCES = true;

  // Recursively split a sentence until each part is ≤ 15 words.
  // Prefers em-dash > semicolon > comma+conjunction > comma > word-12 fallback.
  function _shortenSentence(s) {
    s = (s || '').trim();
    if (WHOLE_SENTENCES) return s;
    const words = s.split(/\s+/);
    if (words.length <= 15) return s;
    // Build char offset for each word start
    const offsets = [];
    let pos = 0;
    for (const w of words) { offsets.push(pos); pos += w.length + 1; }
    const cap = Math.min(Math.floor(words.length * 0.65), words.length - 2);
    let splitAt = -1;
    // P1: em-dash or semicolon — strongest natural break
    for (let i = 8; i <= cap && splitAt === -1; i++) {
      if (words[i] === '—' || words[i - 1].endsWith('—') || words[i - 1].endsWith(';')) splitAt = i;
    }
    // P2: comma + subordinating conjunction
    for (let i = 8; i <= cap && splitAt === -1; i++) {
      if (words[i - 1].endsWith(',') && /^(and|but|or|so|because|although|while|when|as|which|where)$/i.test(words[i])) splitAt = i;
    }
    // P3: any comma at word 10+
    for (let i = 10; i <= cap && splitAt === -1; i++) {
      if (words[i - 1].endsWith(',')) splitAt = i;
    }
    // Fallback: word 12
    if (splitAt === -1) splitAt = Math.min(12, words.length - 2);
    let first = s.slice(0, offsets[splitAt]).trimEnd();
    let rest  = s.slice(offsets[splitAt]).trim();
    // Clean up split point
    rest  = rest.replace(/^(—\s*|,\s*(?:and|but|or|so)\s+)/i, '');
    rest  = rest.charAt(0).toUpperCase() + rest.slice(1);
    first = first.replace(/[—,;]\s*$/, '').trimEnd();
    if (!/[.!?]$/.test(first)) first += '.';
    return first + ' ' + _shortenSentence(rest);
  }

  // WHOLE_INTRO (2026-12-22): the whole introduction, in paragraphs of three sentences
  // (a last one left alone joins the paragraph before it). It used to stop after three
  // sentences, often mid-thought. false brings that back.
  const WHOLE_INTRO = true;

  // Filter exam-strategy sentences, keep ≤ 3 (WHOLE_INTRO: all), shorten each to ≤ 15 words.
  // Returns the paragraphs.
  function _processIntro(text) {
    if (!text) return [];
    const sents    = _splitPlainSentences(text);
    const filtered = sents.filter(s => !_EXAM_RE.test(s));
    const pool     = filtered.length ? filtered : sents;
    // _shortenSentence may produce multiple sentences; flatten, take first 3
    const expanded = pool.flatMap(s => _splitPlainSentences(_shortenSentence(s)));
    if (!WHOLE_INTRO) return [expanded.slice(0, 3).join(' ')];
    const paras = [];
    for (let i = 0; i < expanded.length; i += 3) paras.push(expanded.slice(i, i + 3));
    if (paras.length > 1 && paras[paras.length - 1].length === 1) paras[paras.length - 2].push(...paras.pop());
    return paras.map(p => p.join(' '));
  }

  // Filter exam-strategy bullets and shorten each to ≤ 15 words
  function _processIntroTips(tips, examTip) {
    const arr = tips?.length
      ? tips
      : (examTip || '').trim().split(/\.\s+/).filter(Boolean).map(s => s.replace(/\.$/, '').trim());
    const filtered = arr.filter(t => !_EXAM_RE.test(t));
    return (filtered.length ? filtered : arr).map(t => _shortenSentence(t));
  }

  function _renderIntroStep() {
    const intro   = _processIntro(_current.intro);
    const bullets = _processIntroTips(_current.introTips, _current.examTip);
    return `
      <div style="padding:1.25rem 0 0.75rem">
        <div style="margin-bottom:1rem">${Icons.get('intro', 56)}</div>
        <h2 style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:1.7rem;font-weight:800;line-height:1.2;margin-bottom:0.75rem">
          ${_current.title || _subtopicName}
        </h2>
        ${(intro.length ? intro : ['']).map((p, i, all) => `<p style="font-size:1.1rem;color:var(--muted);line-height:1.75;margin-bottom:${i < all.length - 1 ? '0.8rem' : '1.5rem'}">
          ${p}
        </p>`).join('')}
        <div class="tips-box">
          <h4 style="display:flex;align-items:center;gap:0.55rem">
            ${Icons.inline('exam', 22)} What matters:
          </h4>
          <ul>${bullets.map(b => `<li>${b}</li>`).join('')}</ul>
        </div>
      </div>`;
  }

  // ── Content formatter ──────────────────────────────────────────
  // Splits kp.content into max-2-sentence paragraphs, lifts equations
  // into display blocks, and wraps counterintuitive sentences in callouts.
  function _formatKpContent(html) {
    if (!html) return '';

    // Normalise <br> variants to newline markers
    let text = html
      .replace(/<br\s*\/?>\s*<br\s*\/?>/gi, '\n\n')
      .replace(/<br\s*\/?>/gi, '\n');

    // Split on blank lines (already-structured blocks, e.g. worked examples).
    // Within a section, consecutive "- " lines become one bulleted list;
    // every other line is formatted as prose, in its original order.
    const sections = text.split(/\n\n+/);
    return sections.map(sec => {
      let out = '', items = [];
      const flush = () => {
        if (items.length) out += `<ul class="kp-def-list">${items.join('')}</ul>`;
        items = [];
      };
      const lines = sec.split(/\n/).filter(s => s.trim());
      for (let n = 0; n < lines.length; n++) {
        const line = lines[n];
        if (line.startsWith('- ')) {
          items.push(`<li><span class="kp-list-bullet">•</span>${_applyEquationStyles(line.slice(2))}</li>`);
        } else {
          flush();
          if (WORKED_LINES && /^(<strong>)?Worked (multi-step )?example/.test(line)) {
            // The lines under the title, up to the next blank line, are its steps.
            const more = [];
            while (n + 1 < lines.length && !lines[n + 1].startsWith('- ') && !/^(<strong>)?Worked /.test(lines[n + 1])) more.push(lines[++n]);
            out += _fmtWorked(line, more);
          } else out += _fmtChunk(line);
        }
      }
      flush();
      return out;
    }).join('');
  }

  function _fmtWorked(line, more = []) {
    const m = line.match(/^(?:<strong>)?(Worked (?:multi-step )?example[^:.<]*)(?:<\/strong>)?[:.]?(?:<\/strong>)?\s*/), rest = line.slice(m[0].length);
    if (!rest && !more.length) return `<p class="kp-para"><strong>${m[1]}</strong></p>`;
    const steps = [rest, ...more].filter(Boolean).flatMap(_splitHtmlSentences).flatMap(x => x.split(/ (?=→ )|(?<=[.?]) (?=Δ|[a-zρ]{1,2} = )/)).map(x => x.trim()).filter(Boolean);
    // A capital starts a sentence, never a symbol: "a = F/m" must not become "A = F/m".
    return `<div class="kp-worked"><div class="kp-worked-title">${m[1]}</div>${steps.map(x => `<p>${/^(?:an? [a-z0-9]|[a-z]{2,}[ ,'’-](?!=))/.test(x) ? x.charAt(0).toUpperCase() + x.slice(1) : x}</p>`).join('')}</div>`;
  }

  // Process a single prose chunk: sentence-split → group → annotate
  function _fmtChunk(html) {
    if (!html.trim()) return '';
    // If this chunk is a prose list (3+ "Term: definition" pairs), render as visual list
    const listHtml = _tryRenderAsList(html);
    if (listHtml !== null) return listHtml;
    const sents = _splitHtmlSentences(html);
    if (!sents.length) return '';
    const out = [];
    for (let i = 0; i < sents.length; i += 2) {
      const pair   = sents.slice(i, i + 2);
      const body   = _applyEquationStyles(pair.join(' '));
      const isCall = _isCalloutText(pair.join(' '));
      out.push(isCall
        ? `<div class="kp-callout">${body}</div>`
        : `<p class="kp-para">${body}</p>`
      );
    }
    return out.join('');
  }

  // Detect 3+ <strong>Term</strong>: definition patterns and render as a visual list.
  // Returns null if the pattern isn't found (fall through to prose rendering).
  function _tryRenderAsList(html) {
    if ((html.match(/<strong>[^<]+<\/strong>\s*:/g) || []).length < 3) return null;

    // Split on <strong>Term</strong>: boundaries (capturing group keeps the tag in result)
    const parts = html.split(/(<strong>[^<]+<\/strong>)\s*:/);
    // parts[0]              = preamble text
    // parts[1,3,5,…]        = <strong>Term</strong>
    // parts[2,4,6,…]        = definition text (includes trailing ". " before next term)

    // Process preamble: strip exam-language sentences, keep ≤ 1 plain sentence
    const rawPreamble = parts[0].replace(/<[^>]+>/g, '').trim();
    let preambleHtml = '';
    if (rawPreamble) {
      const clean = _splitPlainSentences(rawPreamble).filter(s => !_EXAM_RE.test(s));
      if (clean.length > 0) {
        preambleHtml = `<p class="kp-para">${_shortenSentence(clean[0])}</p>`;
      }
      // If all sentences were exam-language, omit preamble — list is self-explanatory
    }

    // Build item list
    const items = [];
    for (let i = 1; i + 1 < parts.length; i += 2) {
      const termHtml = parts[i];                                // <strong>…</strong>
      const def      = parts[i + 1].trim().replace(/\.\s*$/, ''); // strip trailing period
      if (termHtml && def) items.push({ termHtml, def });
    }
    if (items.length < 3) return null;

    const listItems = items.map(({ termHtml, def }) =>
      `<li><span class="kp-list-bullet">•</span>${termHtml}<span class="kp-list-sep"> — </span><span class="kp-list-def">${def}</span></li>`
    ).join('');

    return preambleHtml + `<ul class="kp-def-list">${listItems}</ul>`;
  }

  // Render a kp.list array — [{ term, definition }] — with optional preamble from kp.content.
  function _renderKpList(preamble, items) {
    let html = '';
    if (preamble) {
      const rawText = preamble.replace(/<[^>]+>/g, '').trim();
      const clean = _splitPlainSentences(rawText).filter(s => !_EXAM_RE.test(s));
      const by = PAGE_PARTS ? 2 : Math.max(clean.length, 1);
      for (let k = 0; k < clean.length; k += by) html += `<p class="kp-para">${clean.slice(k, k + by).join(' ')}</p>`;
    }
    const listItems = items.map(({ term, definition }) =>
      `<li><span class="kp-list-bullet">•</span><strong>${term}</strong><span class="kp-list-sep"> — </span><span class="kp-list-def">${definition}</span></li>`
    ).join('');
    html += `<ul class="kp-def-list">${listItems}</ul>`;
    return html;
  }

  // Strip the term name from the start of its own definition (avoids "X — X is the thing")
  function _cleanKeyTermDef(term, def) {
    if (!def || !term) return def;
    const STOPS = new Set(['a','an','the','of','in','at','to','for','with','by','on','is','are','was','were','be','been','and','or','that','it','its','where','which','when','as','from']);
    const termSig = term.toLowerCase().split(/\s+/).filter(w => w.length > 2 && !STOPS.has(w));
    if (!termSig.length) return def;
    let d = def.trim();
    // Strip leading article to check what follows
    const artMatch = d.match(/^(A|An|The)\s+/i);
    const dNoArt   = artMatch ? d.slice(artMatch[0].length) : d;
    // 1. Full term match: "Diffusion is the movement…" → "the movement…"
    if (dNoArt.toLowerCase().startsWith(term.toLowerCase())) {
      const rest = dNoArt.slice(term.length).trimStart().replace(/^(is|are|refers\s+to|:)\s*/i, '');
      if (rest) return rest.charAt(0).toLowerCase() + rest.slice(1);
    }
    // 2. First content word matches a significant term word: "Energy stored…" → "stored…"
    const fw = (dNoArt.match(/^([A-Za-zÀ-ÿ]+)/) || [])[1]?.toLowerCase();
    if (fw && termSig.some(tw => tw === fw || tw.startsWith(fw) || fw.startsWith(tw))) {
      const rest = dNoArt.slice(fw.length).trimStart();
      if (rest) return rest.charAt(0).toLowerCase() + rest.slice(1);
    }
    return def;
  }

  // Tokenise HTML into text+tag segments and split on sentence boundaries
  function _splitHtmlSentences(html) {
    // Build token list: alternating {t:'text'} and {t:'tag'}
    const tokens = [];
    const tagRe  = /<[^>]+>/g;
    let last = 0, m;
    while ((m = tagRe.exec(html)) !== null) {
      if (m.index > last) tokens.push({ t: 'text', v: html.slice(last, m.index) });
      tokens.push({ t: 'tag', v: m[0] });
      last = m.index + m[0].length;
    }
    if (last < html.length) tokens.push({ t: 'text', v: html.slice(last) });

    // Known abbreviations that end with '.' but aren't sentence ends
    const ABBREVS = /(?:e\.g|i\.e|p\.d|e\.m\.f|v\.s|vs|etc|approx|vol|fig|dr|mr|mrs|ms|prof|no|pp|viz|cf|ca)\.\s*$/i;
    const SENT_END = /(?<=[.!?])\s+(?=[A-Z])/;

    const sentences = [];
    let current = [];

    for (const tok of tokens) {
      if (tok.t === 'tag') { current.push(tok.v); continue; }
      const parts = tok.v.split(SENT_END);
      for (let pi = 0; pi < parts.length; pi++) {
        current.push(parts[pi]);
        if (pi < parts.length - 1) {
          const soFar = current.join('');
          const plain = soFar.replace(/<[^>]+>/g, '').trimEnd();
          if (!ABBREVS.test(plain)) {
            sentences.push(soFar.trim());
            current = [];
          } else {
            current.push(' '); // re-add the space that split consumed
          }
        }
      }
    }
    const tail = current.join('').trim();
    if (tail) sentences.push(tail);
    return sentences.filter(Boolean);
  }

  // Detect sentences that contain easily-confused or counterintuitive facts
  function _isCalloutText(html) {
    const t = html.replace(/<[^>]+>/g, '');
    return (
      /conventional current/i.test(t) ||
      /\bopposite (direction|way|to electron|to conventional)\b/i.test(t) ||
      /historical(ly)? convention/i.test(t) ||
      /got the direction wrong/i.test(t) ||
      /electrons? (move|flow|travel|travel) from (the )?negative/i.test(t) ||
      /don'?t confuse\b/i.test(t) ||
      /\bnot to be confused\b/i.test(t) ||
      /unlike .{0,30}(which|who|they|it)\b/i.test(t)
    );
  }

  // Wrap <strong>X = Y</strong> equation patterns in a display-block span
  function _applyEquationStyles(html) {
    // Left side: 1–3 word chars. Right side: up to 35 chars of equation characters.
    // Only matches when inside <strong> — keeps term highlights untouched.
    return html.replace(
      /<strong>(\w{1,4}\s*=\s*[\w\s÷×/|.+\-()^²³⁻¹·°ΔλσρμεΩ]{1,35})<\/strong>\.?/g,
      (_, eq) => `<span class="kp-eq-block">${eq}</span>`
    );
  }

  // ── kp-read: content + diagram + video strip + personality ──
  function _renderKpReadStep(step) {
    const { kp, i } = step;
    let html = `
      <div class="kp">
        <div class="kp-header">
          <h3>${kp.heading}</h3>
          ${kp.examFlag ? `<span class="flag flag-exam">this gets asked</span>` : ''}
          ${kp.cardFlag ? `<span class="flag flag-card">worth writing down</span>` : ''}
        </div>
        ${kp.list ? _renderKpList(kp.content, kp.list) : _formatKpContent(kp.content)}`;
    if (kp.diagram) html += _renderInlineDiagram(kp.diagram, _current, kp.diagramCaption, kp.diagramExamTip);
    // A key point with two pictures (2026-12-22): the others follow the first.
    (kp.pictures || []).filter(p => p.diagram && p.diagram !== kp.diagram && !p.aiOnly).forEach(p => { html += _renderInlineDiagram(p.diagram, _current, p.caption); });
    const vids = _watchable(_current.videoLinks);
    if (vids.length) {
      html += `<div class="kp-video-strip">
        <span class="kp-video-strip-label">${vids[0].searchQuery ? 'Watch to reinforce — search on YouTube or BBC Bitesize:' : 'Videos on this:'}</span>
        ${vids[0].searchQuery ? `<div class="kp-video-search-hint">🔍 <strong>${vids[0].searchQuery}</strong></div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.5rem">
          ${vids.map(v => `<a class="kp-video-chip" href="${v.url}" target="_blank" rel="noopener">▶ ${v.source || v.label}</a>`).join('')}
        </div>
      </div>`;
    }
    html += `</div>`;
    // Silver and skating jokes (evidence layer, step 6): no longer a popup over a
    // key point; one comes at the end of the lesson, in its corner slot.
    return html;
  }

  // ── kp-v3: diagram, exam box, bullets, worked example; full text on request ──
  function _renderKpV3Step(step) {
    const { kp, i } = step;
    const box = kp.examBox || {};
    const eqHtml = (box.equations || []).map(e => `
      <div class="v3-eq">
        <div class="v3-eq-words">${e.words}</div>
        <div class="v3-eq-symbols">${e.symbols}</div>
        ${(e.units || []).length ? `<ul class="v3-eq-units">${e.units.map(u =>
          `<li><strong>${u.symbol}</strong> = ${u.quantity}, in ${u.unit} (${u.unitSymbol})</li>`).join('')}</ul>` : ''}
      </div>`).join('');
    const defHtml = (box.definitions || []).map(d => `<p class="v3-def">${d}</p>`).join('');
    const bullets = (kp.writeBullets || []).slice(0, 3);
    const v31 = _isV31(_current);
    const examples = v31 ? `<div data-lx-worked></div>${kp.widget ? `<div data-lx-widget></div>` : ''}` : (kp.workedExamples || []).map((x, j) => `
      <div class="v3-worked" id="v3w_${i}_${j}" data-shown="0">
        <div class="v3-worked-title">Worked example</div>
        <p class="v3-worked-q">${x.question}</p>
        <ol class="v3-worked-steps">${(x.steps || []).map((s, k) =>
          `<li class="v3-worked-step" style="display:none" data-k="${k}">${s.text}</li>`).join('')}</ol>
        <button class="btn v3-worked-btn" onclick="Lessons._revealWorkedStep(${i},${j})">Show the first step</button>
      </div>`).join('');
    return `
      <div class="kp kp-v3">
        <div class="kp-header">
          <h3>${kp.heading}</h3>
          ${kp.examFlag ? `<span class="flag flag-exam">this gets asked</span>` : ''}
        </div>
        ${typeof Pilot !== 'undefined' ? Pilot.knownNote(_subtopicId, i) : ''}
        ${v31 && (kp.pictures || []).length ? `<div data-lx-pics></div>` : kp.diagram ? _renderInlineDiagram(kp.diagram, _current, kp.diagramCaption, kp.diagramExamTip) : ''}
        ${defHtml || eqHtml ? `<div class="v3-exambox"><div class="v3-exambox-title">${Icons.inline('exam', 18)} For the exam</div>${defHtml}${eqHtml}</div>` : ''}
        ${bullets.length ? `<div class="v3-bullets"><div class="v3-bullets-title">${Icons.inline('notes', 18)} Write these into your notes</div>
          <ul>${bullets.map(b => `<li>${b}</li>`).join('')}</ul></div>` : ''}
        ${examples}
        <details class="v3-full">
          <summary>Read the full explanation</summary>
          <div class="v3-full-body">${_formatKpContent(kp.content)}</div>
        </details>
      </div>`;
  }

  // Reveal the next step of a worked example; the button names what comes next.
  function _revealWorkedStep(i, j) {
    const el = document.getElementById(`v3w_${i}_${j}`);
    if (!el) return;
    const steps = el.querySelectorAll('.v3-worked-step');
    const n = Number(el.dataset.shown) + 1;
    steps.forEach((s, k) => { s.style.display = k < n ? '' : 'none'; });
    el.dataset.shown = String(n);
    const btn = el.querySelector('.v3-worked-btn');
    if (n >= steps.length) btn.remove();
    else btn.textContent = 'Show the next step';
  }

  // ── kp-check: checkpoint MCQ only ─────────────────────────
  function _renderKpCheckStep(step) {
    const { kp, i, checkpoint } = step;
    return `
      <div>
        <p style="font-size:0.88rem;color:var(--muted);margin-bottom:1.1rem">
          Quick check — <strong style="color:var(--text)">${kp.heading}</strong>
        </p>
        ${_renderCheckpoint(checkpoint, `cp_${i}`)}
      </div>`;
  }

  // ── kp-notes: write bullets + key terms + checkbox gate ───
  function _renderKpNotesStep(step) {
    const { kp } = step;
    const hasBullets = kp.writeBullets?.length;
    const hasTerms   = kp.keyTerms?.length;
    return `
      <div>
        <p style="font-size:13px;font-weight:600;color:var(--amber);margin-bottom:0.75rem;letter-spacing:0.08em;display:flex;align-items:center;gap:0.45rem">${Icons.inline('notes', 18)} Write these into your notes</p>
        ${hasBullets ? `<dl class="note-rows">${kp.writeBullets.map(b => {
          // "term — meaning" and "Term: meaning" line up in two columns; anything else runs the full width.
          const m = b.match(/^(.{2,42}?)(?: — |: )(.+)$/s);
          return m ? `<div><dt>${m[1]}</dt><dd>${m[2]}</dd></div>` : `<div class="note-wide"><dd>${b}</dd></div>`;
        }).join('')}</dl>` : ''}
        ${hasTerms ? `<details class="note-terms"${hasBullets ? '' : ' open'}><summary>Key words and what they mean (${kp.keyTerms.length})</summary>
          <dl class="note-rows">${kp.keyTerms.map(t => `<div><dt>${t.term}</dt><dd>${_cleanKeyTermDef(t.term, t.def)}</dd></div>`).join('')}</dl>
        </details>` : ''}
        ${kp.memTip ? `<div class="mem-tip-box"><strong>Memory tip:</strong> ${kp.memTip}</div>` : ''}
        ${_noteForHer(kp.tutor_note) ? `<div style="border-left:3px solid var(--purple);background:var(--k-c77dff-08, rgba(199,125,255,0.08));border-radius:0 6px 6px 0;padding:12px 16px;margin-bottom:1rem;font-size:16px;color:var(--k-f0ead6, #F0EAD6);line-height:1.7"><strong>Exam tip:</strong> ${kp.tutor_note}</div>` : ''}
        ${NOTES_TICK ? `<label class="done-check-label">
          <input type="checkbox" id="stepDoneCheck" onchange="Lessons._tryUnlockNext()">
          <span>Done — I've written these into my notes</span>
        </label>` : `<p class="note-nudge">Write these in your notes in your own words. It helps you remember them.</p>`}
      </div>`;
  }

  // Some tutor notes were written to a teacher ("Ask the student..."). She never sees those.
  function _noteForHer(n) { return !!n && !/\b(students?|pupils?|learners?|insist|emphasise)\b/i.test(n); }

  function _renderTableStep(step) {
    const t = step.table;
    return `
      <h3 style="margin-bottom:0.75rem">${t.title}</h3>
      ${t.examFlag ? `<span class="flag flag-exam" style="margin-bottom:0.75rem;display:inline-flex">worth knowing</span><br>` : ''}
      <div class="lesson-table-wrap" style="margin-bottom:0.75rem">
        <table class="lesson-table">
          <thead><tr>${t.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${t.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
      <p style="font-size:0.95rem;font-weight:700;color:var(--amber);margin-bottom:0.75rem;letter-spacing:0.03em">${NOTES_TICK ? '📋 COPY THIS TABLE INTO YOUR NOTES — every column, every row.' : 'Copy this table into your notes. It helps you remember it.'}</p>
      ${NOTES_TICK ? `<label class="done-check-label">
        <input type="checkbox" id="stepDoneCheck" onchange="Lessons._tryUnlockNext()">
        <span>Done — I've copied the table</span>
      </label>` : ''}`;
  }

  function _renderDiagramStep(step) {
    return _renderInlineDiagram(step.diag.id, _current);
  }

  function _renderMistakesStep() {
    return `
      <div class="mistakes-box">
        <h4>Here's where people drop marks — don't let this be you.</h4>
        <ul>${_current.commonMistakes.map(m => `<li>${m}</li>`).join('')}</ul>
      </div>`;
  }

  function _renderExamTipsStep() {
    return `
      <div class="tips-box">
        <h4>How to actually answer this in the exam.</h4>
        <ul>${_current.examTips.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>`;
  }

  function _ytId(url) {
    return url?.match(/(?:youtu\.be\/|[?&]v=)([^&\n?#]+)/)?.[1] || null;
  }

  // A link is watchable only if it points at actual content. Most entries in
  // the lesson files are search-result pages, which teach nothing.
  function _watchable(list) {
    return (list || []).filter(v => {
      const u = v && v.url;
      if (!u) return false;
      if (u.includes('results?search_query')) return false;
      if (u.includes('bitesize/search?q=')) return false;
      return true;
    });
  }

  function _renderVideosStep() {
    const links = _watchable(_current.videoLinks);
    if (!links.length) return '';
    const cards = links.map(v => {
      const vid = _ytId(v.url);
      if (vid) {
        return `
          <div style="margin-bottom:1.25rem">
            <div style="font-size:0.8rem;color:var(--muted);font-weight:600;margin-bottom:0.4rem;display:flex;align-items:center;gap:0.4rem">
              <span>${v.icon || '▶'}</span>${v.source || v.label}
            </div>
            <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:10px;background:var(--s2)">
              <iframe src="https://www.youtube-nocookie.com/embed/${vid}"
                style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;border-radius:10px"
                allowfullscreen loading="lazy" title="${v.label}"></iframe>
            </div>
            <p style="font-size:0.8rem;color:var(--muted);margin-top:0.35rem">${v.label}</p>
          </div>`;
      }
      return `
        <a class="video-link" href="${v.url}" target="_blank" rel="noopener" style="margin-bottom:0.5rem">
          <span style="font-size:1.1rem">${v.icon || '🔗'}</span>
          <span style="flex:1">${v.label}</span>
          ${v.source ? `<span class="video-link-source">${v.source}</span>` : ''}
        </a>`;
    }).join('');
    return `
      <div>
        <h3 style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:1.25rem;font-weight:700;margin-bottom:0.35rem">Further watching</h3>
        <p style="font-size:0.92rem;color:var(--muted);margin-bottom:1rem">Watch these to see it explained a different way — pause, rewind, come back.</p>
        ${cards}
      </div>`;
  }

  function _renderAskMeStep() {
    return `
      <div class="askme-wrap">
        <h3 style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:1.25rem;font-weight:700;margin-bottom:0.3rem">Anything you're not sure about?</h3>
        <p style="font-size:0.92rem;color:var(--muted);margin-bottom:0.75rem">Ask me anything from this lesson and I'll explain it a different way. There are no silly questions.</p>
        <div class="askme-thread" id="askmeThread"></div>
        <div class="askme-input-row">
          <textarea id="askmeInput" placeholder="e.g. Why does the left ventricle have a thicker wall?" rows="2"
            onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();Lessons.sendAskMe();}"></textarea>
          <button class="btn pri" id="askmeSendBtn" onclick="Lessons.sendAskMe()">Ask</button>
        </div>
        <p style="font-size:0.78rem;color:var(--muted);margin-top:0.4rem">Press Enter to send · Shift+Enter for a new line</p>
      </div>`;
  }

  async function _sendAskMe() {
    const input  = document.getElementById('askmeInput');
    const thread = document.getElementById('askmeThread');
    const btn    = document.getElementById('askmeSendBtn');
    if (!input || !thread) return;
    const q = input.value.trim();
    if (!q) return;

    input.value = '';
    btn.disabled = true;

    const qEl = document.createElement('div');
    qEl.className = 'askme-q-bubble';
    qEl.textContent = q;
    thread.appendChild(qEl);

    const aEl = document.createElement('div');
    aEl.className = 'askme-a-bubble loading';
    aEl.textContent = 'Thinking…';
    thread.appendChild(aEl);
    aEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    try {
      const context = (_current.keyPoints || []).map(kp => `${kp.heading}: ${kp.content.replace(/<[^>]+>/g,'')}`).join('\n');
      const answer = await AI.call(
        `You are a warm, encouraging GCSE tutor talking to Mabel, a 15-year-old studying for her GCSEs. She has just finished the lesson "${_current.title}". Answer her question clearly in 3–5 sentences. Use plain, friendly language. Don't start with a definition. If relevant, connect to something she already covered in the lesson.`,
        `Lesson: ${_current.title}\n\nKey content:\n${context}\n\nMabel's question: ${q}`,
        600
      );
      aEl.textContent = answer;
      aEl.classList.remove('loading');
    } catch {
      aEl.textContent = "I can't answer that right now — try again in a moment.";
      aEl.classList.remove('loading');
    }

    btn.disabled = false;
    aEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function _renderCardsStep() {
    // ── Curated video thumbnail cards ──
    const _videos = _watchable(_current.videos);
    let _videoHtml = '';
    if (_videos.length) {
      const _thumbCards = _videos.map(v => {
        const vid = _ytId(v.url);
        const thumb = vid
          ? `<img src="https://img.youtube.com/vi/${vid}/mqdefault.jpg" alt="${v.title}"
               style="width:120px;height:68px;object-fit:cover;border-radius:7px;flex-shrink:0;background:var(--s2)"
               onerror="this.style.visibility='hidden'">`
          : `<div style="width:120px;height:68px;border-radius:7px;background:var(--s2);flex-shrink:0"></div>`;
        return `
          <a href="${v.url}" target="_blank" rel="noopener"
            style="display:flex;align-items:center;gap:0.75rem;text-decoration:none;
                   background:var(--s2);border:1px solid var(--border2);border-radius:10px;
                   padding:0.6rem;transition:border-color 0.18s"
            onmouseover="this.style.borderColor='var(--k-6bbde3-45, rgba(107,189,227,0.45))'"
            onmouseout="this.style.borderColor='var(--border2)'">
            ${thumb}
            <div style="flex:1;min-width:0">
              <p style="font-size:15px;color:var(--fg);font-weight:600;margin:0 0 0.25rem;line-height:1.35;
                        white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v.title}</p>
              <p style="font-size:13px;color:var(--muted);margin:0;line-height:1.4">
                ${v.source || ''}${v.duration ? ' · ' + v.duration : ''}
              </p>
            </div>
            <span style="font-size:18px;flex-shrink:0;opacity:0.6">▶</span>
          </a>`;
      }).join('');
      _videoHtml = `
        <div style="margin-bottom:1.25rem">
          <p style="font-size:14px;color:var(--k-6bbde3, #6BBDE3);font-weight:600;margin:0 0 0.65rem;letter-spacing:0.02em">Watch to go deeper</p>
          <div style="display:flex;flex-direction:column;gap:0.55rem">
            ${_thumbCards}
          </div>
        </div>`;
    }

    return `
      ${_videoHtml}
      <div class="section-divider"><span>Things worth putting on a card</span></div>
      <div style="background:var(--s2);border:1px solid var(--border2);border-radius:14px;padding:1.1rem 1.2rem">
        <p style="font-size:0.85rem;margin-bottom:0.75rem">These are the bits that keep coming up. Save them, and write them out too.</p>
        <div id="cardList"></div>
        <p class="write-note" style="margin-top:0.65rem">Write them out — your brain remembers things you write far better than things you read.</p>
        <button class="btn grn full" style="margin-top:0.75rem" onclick="Lessons.saveAllCards()">💾 Save all cards to my deck</button>
      </div>
      <div style="margin-top:1rem">
        <div class="section-divider"><span>How was this lesson?</span></div>
        <div class="feedback-bar" id="feedbackBar">
          <span>Tell me how this worked for you:</span>
          <div id="fbBtns" style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.4rem"></div>
        </div>
      </div>`;
  }

  // ── One part of a page at a time ───────────────────────────
  let _parts = null;   // { els, at } for the page on screen, or null
  let _fromBack = false;
  function _makeParts(inner, data) {
    _parts = null;
    const kp = inner.querySelector('.kp'); if (!kp) return;
    const words = e => e.textContent.trim().split(/\s+/).length;
    const rest = [...kp.children].filter(e => !e.classList.contains('kp-header'));
    const pics = rest.filter(e => e.classList.contains('diag-plate')), strip = rest.filter(e => e.classList.contains('kp-video-strip'));
    // The heading and any caption share the screen, so they come out of the allowance.
    const limit = Math.max(24, Math.min(PART_WORDS, (pics.length ? 83 : 78) - words(kp.querySelector('h3')) - Math.max(0, ...pics.map(words))));
    let blocks = [];
    rest.filter(e => !pics.includes(e) && !strip.includes(e)).forEach(e => {
      if (e.classList.contains('kp-worked') && words(e) > limit) {
        // A long worked example carries on over the next part.
        const [name, ...steps] = [...e.children];
        _shareOut(steps, 9, limit).forEach((g, k) => { const u = e.cloneNode(false), h = name.cloneNode(true); if (k) h.textContent += ' (continued)'; u.append(h, ...g); blocks.push(u); });
        e.remove(); return;
      }
      const li = e.tagName === 'UL' ? [...e.children] : [];
      if (li.length > 1 && words(e) > 30) {
        // A long list is shared out: up to four items, or about 30 words, at a time.
        let u = null, w = 0;
        li.forEach(x => {
          const n = words(x);
          if (!u || u.children.length > 3 || w + n > 30) { u = e.cloneNode(false); w = 0; blocks.push(u); }
          u.appendChild(x); w += n;
        }); e.remove();
      } else blocks.push(e);
    });
    const groups = [];
    let n = 0;
    blocks.forEach((b, k) => {
      const w = words(b), prev = blocks[k - 1], first = b.firstChild;
      const topic = b.tagName === 'P' && first && first.nodeName === 'STRONG' && /[.:?]$/.test(first.textContent.trim());
      const joined = prev && /:$/.test(prev.textContent.trim());   // "Common examples:" stays with its list
      const w2 = /:$/.test(b.textContent.trim()) && blocks[k + 1] ? w + words(blocks[k + 1]) : w;   // a lead-in line needs room for its list
      if (!groups.length || (!joined && (n + w2 > limit || (topic && n > 18)))) { groups.push([]); n = 0; }
      groups[groups.length - 1].push(b); n += w;
    });
    const size = g => g.reduce((a, b) => a + words(b), 0);
    for (let k = groups.length - 1; k > 0; k--) if (size(groups[k]) < 12) { groups[k - 1].push(...groups[k]); groups.splice(k, 1); }
    const grid = document.createElement('div'); grid.className = 'kp-grid' + (pics.length ? ' has-pic' : '');
    const text = document.createElement('div'); text.className = 'kp-text'; grid.appendChild(text);
    const els = groups.map(g => { const d = document.createElement('div'); d.className = 'kp-part'; g.forEach(b => d.appendChild(b)); text.appendChild(d); return d; });
    if (pics.length) { const d = document.createElement('div'); d.className = 'kp-pics'; pics.forEach(x => d.appendChild(x)); grid.appendChild(d); }
    kp.appendChild(grid); strip.forEach(x => kp.appendChild(x));
    // Two pictures: one at a time, changing where the text first uses a word that only the next picture has.
    const defs = data.pictures || [], from = pics.map((e, k) => {
      if (!k) return 0;
      const id = e.id.replace('diag_', ''), def = defs.find(d => d.diagram === id) || {}, before = defs.filter(d => d.diagram !== id).flatMap(d => d.labels || []);
      const own = (def.labels || []).filter(l => !before.includes(l)).map(l => l.toLowerCase());
      const at = groups.findIndex(g => own.some(l => g.some(b => b.textContent.toLowerCase().includes(l))));
      return at > 0 ? at : Math.round(k * groups.length / pics.length);
    });
    // aiOnly: a picture for words that only the AI lesson has; the slides leave it out.
    // showAt: the words a picture belongs with, when the lesson file says. A picture can come back later (2026-12-29).
    const starts = pics.flatMap((e, k) => {
      const say = (defs.find(d => d.diagram === e.id.replace('diag_', '')) || {}).showAt || [];
      const at = say.map(t => groups.findIndex(g => g.some(b => b.textContent.replace(/\s+/g, ' ').includes(t)))).filter(n => n >= 0);
      return (at.length ? at : [from[k]]).map(n => ({ n, k }));
    }).sort((a, b) => a.n - b.n);
    const picFor = n => pics[(starts.filter(x => x.n <= n).pop() || starts[0]).k];
    // Two pictures that start on the same part both show there, so none is left out or left standing.
    const used = new Set(groups.map((g, n) => picFor(n)));
    _startParts(els.map((e, n) => pics.length > 1 ? [e, picFor(n), ...starts.filter(x => x.n === n && !used.has(pics[x.k])).map(x => pics[x.k])] : [e]), text, 'Part', 'Next part');
  }
  // groups: what shows on each part. Everything else on the page stays put.
  function _startParts(groups, footIn, noun, next) {
    if (groups.length < 2) return;
    const btn = document.getElementById('stepNextBtn');
    const foot = document.createElement('div'); foot.className = 'kp-part-foot';
    // The last page of a lesson has no Next button, so its parts bring their own.
    foot.innerHTML = '<span class="kp-part-count"></span>' + (btn ? '' : `<button type="button" class="btn kp-part-more">${next} →</button>`) + '<button type="button" class="kp-part-all">Show it all</button>';
    foot.querySelector('.kp-part-all').onclick = _showAllParts;
    if (!btn) foot.querySelector('.kp-part-more').onclick = _nextStep;
    footIn.appendChild(foot);
    _parts = { groups, at: _fromBack ? groups.length - 1 : 0, label: btn ? btn.innerHTML : '', noun, next };
    _showPart();
  }
  // Shares items out: up to max items, or about PART_WORDS words, on each part.
  function _shareOut(items, max, limit = PART_WORDS) {
    const words = e => e.textContent.trim().split(/\s+/).length, out = [];
    let n = 0;
    items.forEach(e => {
      const w = words(e);
      if (!out.length || out[out.length - 1].length >= max || n + w > limit) { out.push([]); n = 0; }
      out[out.length - 1].push(e); n += w;
    });
    return out;
  }
  function _makeMoreParts(inner, type) {
    _parts = null;
    const all = (q, el = inner) => [...el.querySelectorAll(q)];
    if (type === 'intro') {
      const box = inner.querySelector('.tips-box'); if (!box) return;
      const wrap = box.parentElement, tips = _shareOut(all('li', box), 3, 65);
      _startParts([..._shareOut([...wrap.children].filter(e => e.tagName === 'P' && e.textContent.trim()), 3, 65), ...tips.map(t => [box, ...t])], wrap, 'Part', 'Next');
    } else if (type === 'mistakes' || type === 'examtips') {
      const box = inner.querySelector('.mistakes-box, .tips-box'); if (!box) return;
      box.classList.add('one-idea');
      _startParts(all('li', box).map(e => [e]), box, type === 'mistakes' ? 'Mistake' : 'Tip', type === 'mistakes' ? 'Next mistake' : 'Next tip');
    } else if (type === 'kp-notes') {
      const wrap = inner.querySelector('.note-nudge')?.parentElement; if (!wrap) return;
      const rows = wrap.querySelector(':scope > .note-rows'), terms = wrap.querySelector('.note-terms'), tips = [...wrap.children].filter(e => e.tagName === 'DIV');
      const g = _shareOut(rows ? [...rows.children] : [], 5).map(x => [rows, ...x]);
      // No bullets to write: the key words are the notes, so they are shared out instead.
      if (terms && !rows) _shareOut(all('dl > div', terms), 5).forEach(x => g.push([terms, ...x]));
      const t = _shareOut(tips, 2);
      if (terms && rows) g[g.length - 1].push(terms);
      t.forEach(x => g.push(x));
      _startParts(g, wrap, 'Part', 'Next part');
    } else if (type === 'cards') {
      const list = document.getElementById('cardList'), fb = document.getElementById('feedbackBar')?.parentElement; if (!list) return;
      const g = _shareOut([...list.children], 4, 34);
      if (fb && g.length) g[g.length - 1].push(fb);
      const end = inner.querySelector('.pl-card'); if (end && g.length) g[g.length - 1].push(end);
      const say = list.parentElement.querySelector('p'); if (say && g.length > 1) g[0].push(say); const note = list.parentElement.querySelector('.write-note'); if (note && end) g.slice(0, -1).forEach(x => x.push(note));
      _startParts(g, list.parentElement, 'Set', 'More cards');
      const foot = list.parentElement.querySelector('.kp-part-foot'); if (foot) list.after(foot);
    } else if (type === 'kp-v3') {
      const kp = inner.querySelector('.kp-v3'); if (!kp) return;
      const g = [];
      let lead = [];   // a note above the first picture goes with it
      [...kp.children].filter(e => !e.classList.contains('kp-header')).forEach(e => {
        if (!e.textContent.trim() && !e.querySelector('img, svg, input, button')) return;
        if (e.hasAttribute('data-lx-pics') || e.hasAttribute('data-lx-worked')) [...e.children].forEach(x => { g.push([...lead, e, x]); lead = []; });
        else if (e.classList.contains('v3-exambox')) { _shareOut([...e.children].slice(1), 9, 50).forEach(x => { g.push([...lead, e, ...x]); lead = []; }); }
        else if (e.classList.contains('diag-plate') || e.classList.contains('v3-worked') || e.hasAttribute('data-lx-widget') || e.classList.contains('v3-bullets')) { g.push([...lead, e]); lead = []; }
        else if (e.classList.contains('v3-full') && g.length) g[g.length - 1].push(e);
        else lead.push(e);
      });
      _startParts(g, kp, 'Part', 'Next part');
    }
  }
  function _showPart() {
    const { groups, at, label, noun, next } = _parts, btn = document.getElementById('stepNextBtn'), last = at === groups.length - 1;
    const on = new Set(groups[at]);
    groups.flat().forEach(e => { e.hidden = !on.has(e); });
    document.querySelector('.kp-part-count').textContent = `${noun} ${at + 1} of ${groups.length}`;
    if (btn) btn.innerHTML = last ? label : `${next} →`;
    else document.querySelector('.kp-part-more').hidden = last;
    const back = document.getElementById('partBack');   // the first page has no Back of its own
    if (back) back.hidden = at === 0;
    // The new words are at the top; on a phone the button is well below them.
    const panel = document.getElementById('lessonPanel'); if (panel) panel.scrollTop = 0;
  }
  function _showAllParts() {
    if (!_parts) return;
    const btn = document.getElementById('stepNextBtn');
    _parts.groups.flat().forEach(e => { e.hidden = false; });
    document.querySelector('.kp-text')?.classList.add('kp-whole');
    if (btn) btn.innerHTML = _parts.label;
    document.querySelector('.kp-part-foot').remove(); _parts = null;
    const back = document.getElementById('partBack'); if (back) back.hidden = true;
  }

  // ── Navigation ─────────────────────────────────────────────
  function _nextStep() {
    if (_parts && _parts.at < _parts.groups.length - 1) { _parts.at++; _showPart(); return; }
    const nextBtn = document.getElementById('stepNextBtn');
    if (nextBtn?.dataset?.gated) {
      // Never a dead button: say what opens it.
      const box = document.getElementById('stepDoneCheck');
      App.toast(box ? 'Tick the box above first.' : 'Answer the question above first.');
      return;
    }
    if (_stepIdx < _steps.length - 1) {
      _stepIdx++;
      _parts = null;
      _renderStep();
      // Build feedback buttons on cards step
      const step = _steps[_stepIdx];
      if (step.type === 'cards') {
        requestAnimationFrame(() => _buildFeedbackBtns(_subtopicName, _current));
      }
    }
  }

  function _prevStep() {
    if (_parts && _parts.at > 0) { _parts.at--; _showPart(); return; }
    if (_stepIdx > 0) {
      _stepIdx--;
      _parts = null; _fromBack = true;
      _renderStep();
      _fromBack = false;
    }
  }

  function _tryUnlockNext() {
    const btn     = document.getElementById('stepNextBtn');
    if (!btn) return;
    const checkEl = document.getElementById('stepDoneCheck');
    const locked  = checkEl ? !checkEl.checked : false;
    if (locked) {
      btn.dataset.gated = 'true';
      btn.title = 'Tick the box above first';
    } else {
      delete btn.dataset.gated;
      btn.removeAttribute('title');
    }
  }

  // ── Checkpoint interaction ─────────────────────────────────
  function checkpointClick(btn, cpId, isCorrect) {
    const cp = btn.closest('.checkpoint');
    cp.querySelectorAll('.cp-btn').forEach(b => {
      b.disabled = true;
      if (b.dataset.correct === 'true') b.classList.add('correct');
    });
    if (!isCorrect) btn.classList.add('wrong');

    const hintBtn = document.getElementById(`${cpId}_hintBtn`);
    if (hintBtn) hintBtn.style.display = 'none';

    const fb    = document.getElementById(`${cpId}_fb`);
    const cpDef = _steps[_stepIdx]?.checkpoint;
    if (fb && cpDef) {
      fb.innerHTML  = isCorrect
        ? `<span style="display:flex;align-items:flex-start;gap:0.5rem">${Icons.inline('check', 22)} <span>${cpDef.correctFeedback || 'Correct!'}</span></span>`
        : `<span style="display:flex;align-items:flex-start;gap:0.5rem">${Icons.inline('cross', 22)} <span>${cpDef.wrongFeedback || `The answer is: ${cpDef.options[cpDef.correct]}`}</span></span>`;
      fb.className  = `cp-feedback show ${isCorrect ? 'correct' : 'wrong'}`;
      _subscripts(fb);
    }

    const hintsUsed = _cpHintLevels[cpId] || 0;
    if ((!isCorrect || hintsUsed > 0) && _current && cpDef) {
      Store.logError(`cp_${_current.id}_${cpId}`, {
        type: 'checkpoint',
        subtopicId: _current.id,
        subtopicName: _subtopicName,
        question: cpDef.question,
        correct: cpDef.options[cpDef.correct],
        gotRight: isCorrect,
        hintsUsed,
        date: new Date().toISOString(),
      });
    }

    _cpScores[cpId] = isCorrect;
    _stepCpDone = true;
    _tryUnlockNext();
    if (typeof Record !== 'undefined') Record.answer({ where: 'checkpoint', kp: Number(String(cpId).replace(/\D/g, '')) || 0, right: isCorrect });
    // Silver (evidence layer, step 6): no profile question straight after a
    // question any more; it waits for the end of the lesson.
  }

  function _renderCheckpoint(cp, id) {
    const btns = cp.options.map((opt, i) => {
      const isCorrect = i === cp.correct;
      return `<button class="cp-btn" id="${id}_opt_${i}" data-correct="${isCorrect}" data-cpid="${id}" data-idx="${i}"
        onclick="Lessons.checkpointClick(this,'${id}',${isCorrect})">${opt}</button>`;
    });
    const order = cp.options.map((o, k) => k);
    if (CP_SHUFFLE) {
      let h = 0; for (const ch of String(cp.question)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
      // As lesson-extras.js, but r comes from the high bits (h >>> 16): the low
      // bits of this generator repeat, so h % 4 put the stored first option last
      // in 270 of 513 checkpoints (tools/check-cp-order.js).
      for (let k = order.length - 1; k > 0; k--) { h = (h * 1103515245 + 12345) >>> 0; const r = (h >>> 16) % (k + 1); [order[k], order[r]] = [order[r], order[k]]; }
    }
    const opts = order.map(k => btns[k]).join('');
    return `<div class="checkpoint" id="${id}">
      <div class="checkpoint-q"><span>CHECK</span>${cp.question}</div>
      <div class="cp-opts">${opts}</div>
      <div class="cp-hint-box" id="${id}_hint" style="display:none;margin-top:0.55rem;padding:0.55rem 0.75rem;background:var(--k-ffd600-10, rgba(255,214,0,0.1));border:1px solid var(--k-ffd600-30, rgba(255,214,0,0.3));border-radius:8px;font-size:0.85rem;line-height:1.55"></div>
      <button class="btn" id="${id}_hintBtn" style="margin-top:0.5rem;font-size:0.8rem;padding:0.3rem 0.75rem" onclick="Lessons._cpHint('${id}')">💡 Hint</button>
      <div class="cp-feedback" id="${id}_fb"></div>
    </div>`;
  }

  function _cpHint(cpId) {
    const level = (_cpHintLevels[cpId] || 0) + 1;
    _cpHintLevels[cpId] = level;
    if (typeof Record !== 'undefined') Record.hint(_subtopicId, Number(String(cpId).replace(/\D/g, '')) || 0);

    const step = _steps.find(s => s.type === 'kp-check' && `cp_${s.i}` === cpId);
    const cpDef = step?.checkpoint;
    if (!cpDef) return;

    const hintBox = document.getElementById(`${cpId}_hint`);
    if (!hintBox) return;
    hintBox.style.display = 'block';

    if (level === 1) {
      const nudge = (cpDef.wrongFeedback || `Think about ${cpDef.options[cpDef.correct]}`).split('.')[0];
      hintBox.innerHTML = `💡 <strong>Hint:</strong> ${nudge}.`;
    } else if (level === 2) {
      const wrongIdxs = cpDef.options.map((_, i) => i).filter(i => i !== cpDef.correct);
      const btn = document.getElementById(`${cpId}_opt_${wrongIdxs[0]}`);
      if (btn && !btn.disabled) {
        btn.style.opacity = '0.3';
        btn.style.textDecoration = 'line-through';
        btn.disabled = true;
      }
      hintBox.innerHTML = `💡💡 <strong>Stronger hint:</strong> One wrong answer removed — think it through.`;
    } else {
      const wrongIdxs = cpDef.options.map((_, i) => i).filter(i => i !== cpDef.correct);
      const btn = document.getElementById(`${cpId}_opt_${wrongIdxs[1] ?? wrongIdxs[0]}`);
      if (btn && !btn.disabled) {
        btn.style.opacity = '0.3';
        btn.style.textDecoration = 'line-through';
        btn.disabled = true;
      }
      hintBox.innerHTML = `💡💡💡 <strong>Last hint:</strong> Two wrong answers removed — go with what you know.`;
    }
  }

  // ── Diagram renderer ───────────────────────────────────────
  // caption and showExamTip come from the kp JSON fields diagramCaption / diagramExamTip
  // The picture on its own, big enough to read every label. On a phone it is wider than the screen and slides sideways.
  function _openPicture(btn) {
    const img = btn.querySelector('img'), box = document.createElement('dialog');
    box.className = 'pic-big'; box.setAttribute('aria-label', img.alt);
    box.innerHTML = '<div class="pic-big-bar"><span class="pic-big-hint">Slide the picture to see all of it</span><button type="button" class="btn">Close</button></div><div class="pic-big-view" tabindex="0"></div>';
    const big = new Image(); big.src = img.getAttribute('src'); big.alt = img.alt;
    box.querySelector('.pic-big-view').appendChild(big);
    box.querySelector('button').onclick = () => box.close();
    box.onclick = e => { if (e.target === box) box.close(); };
    box.onclose = () => { box.remove(); btn.focus({ preventScroll: true }); };
    document.body.appendChild(box); box.showModal();
  }

  function _renderInlineDiagram(diagramId, data, caption, showExamTip) {
    const diagDef = data.diagrams?.find(d => d.id === diagramId) ||
                    data.allDiagrams?.find(d => d.id === diagramId);
    // Defect 7 (2026-12-17): the title is the key point's diagramCaption (or a
    // diagram list's own title), never the file id; no title if there is none.
    const title   = caption || diagDef?.title || '';
    const subject = data.subject || 'biology';
    const cap     = diagDef?.caption && diagDef.caption !== title ? diagDef.caption : '';
    return `<div id="diag_${diagramId}" class="diag-plate">
      ${title ? `<div class="diag-plate-title">${title}</div>` : ''}
      <button type="button" class="diag-open" onclick="Lessons._openPicture(this)"><img src="diagrams/${subject}/${diagramId}.svg" alt="${(title || 'Diagram').replace(/"/g, '&quot;')}"
        onerror="this.parentElement.style.display='none';document.getElementById('diagFallback_${diagramId}').style.display='block'"
        style="width:100%;height:auto;display:block;border-radius:6px"><span class="diag-open-hint">Tap to see it bigger</span></button>
      <div id="diagFallback_${diagramId}" style="display:none;color:var(--muted);font-size:0.83rem;font-style:italic;padding:0.5rem;text-align:center">
        Diagram not yet available
      </div>
      ${cap ? `<p class="diag-plate-caption">${cap}</p>` : ''}
      ${showExamTip ? `<p class="diag-plate-examtip">Diagrams like this come up in questions. Sketch it in your notes.</p>` : ''}
    </div>`;
  }

  // ── Card list ──────────────────────────────────────────────
  function _buildCardList(bullets) {
    const list = document.getElementById('cardList');
    if (!list) return;
    list.innerHTML = '';
    bullets.forEach((b, i) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:flex-start;gap:0.6rem;padding:0.5rem 0;border-bottom:1px solid var(--border)';
      if (i === bullets.length - 1) row.style.borderBottom = 'none';
      const num = document.createElement('span');
      num.style.cssText = 'color:var(--muted);font-size:0.7rem;font-weight:700;margin-top:0.15rem;min-width:18px';
      num.textContent = (i + 1) + '.';
      const text = document.createElement('div');
      text.style.cssText = 'flex:1;font-size:0.84rem;line-height:1.6';
      text.textContent = b;
      const btn = document.createElement('button');
      btn.id = `csave_${i}`;
      btn.textContent = '+ Save';
      btn.style.cssText = 'flex-shrink:0;background:var(--k-6bcb77-10, rgba(107,203,119,0.1));border:1.5px solid var(--k-6bcb77-30, rgba(107,203,119,0.3));color:var(--green);font-family:var(--hs-text, "Inter"),sans-serif;font-size:0.73rem;font-weight:600;padding:0.25rem 0.6rem;border-radius:6px;cursor:pointer;transition:all 0.18s';
      btn.onclick = () => _saveOneCard(i, btn, row);
      row.appendChild(num); row.appendChild(text); row.appendChild(btn);
      list.appendChild(row);
    });
  }

  function _saveOneCard(i, btn, row) {
    if (!_current?.revisionCardBullets) return;
    const bullet = _current.revisionCardBullets[i];
    const card = {
      id: `card_${_current.id}_${i}`,
      front: _inferFront(bullet),
      back: bullet,
      topic: _current.title,
      status: 'unseen',
      addedDate: new Date().toISOString(),
      nextReview: new Date().toISOString(),
    };
    const added = Store.addCards([card]);
    btn.textContent = added ? '✓ Saved' : '✓ Already';
    btn.disabled = true; btn.style.opacity = '0.55';
    if (added) row.style.borderColor = 'var(--k-6bcb77-30, rgba(107,203,119,0.3))';
    App.toast(added ? '1 card saved to deck' : 'Already in deck');
  }

  function saveAllCards() {
    if (!_current?.revisionCardBullets) return;
    const added = Cards.saveFromLesson(_current.revisionCardBullets, _current.title, _current.id);
    document.querySelectorAll('[id^="csave_"]').forEach(btn => {
      btn.textContent = '✓ Saved'; btn.disabled = true; btn.style.opacity = '0.55';
    });
    App.toast(`${added} card${added !== 1 ? 's' : ''} saved to deck`);
  }

  function _inferFront(back) {
    const clean = back.replace(/<[^>]+>/g, '').trim();
    if (clean.includes(' — ')) return clean.split(' — ')[0] + '?';
    if (clean.includes(': '))  return 'What is ' + clean.split(': ')[0] + '?';
    return 'What do you know about: ' + clean.split(' ').slice(0, 7).join(' ') + '…?';
  }

  // ── Feedback buttons ───────────────────────────────────────
  function _buildFeedbackBtns(subtopicName, lessonData) {
    const wrap = document.getElementById('fbBtns');
    if (!wrap) return;
    const opts = [
      { val: 'liked',         label: '👍 Worked well' },
      { val: 'more-examples', label: '🔁 More examples' },
      { val: 'simpler',       label: '✂️ Simpler' },
      { val: 'more-detail',   label: '🔍 More detail' },
    ];
    opts.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'fb-btn';
      btn.textContent = opt.label;
      btn.onclick = () => {
        wrap.querySelectorAll('.fb-btn').forEach(b => { b.disabled = true; });
        btn.style.borderColor = 'var(--green)';
        btn.style.color = 'var(--green)';
        _recordFeedback(opt.val, subtopicName, lessonData);
      };
      wrap.appendChild(btn);
    });
  }

  function _recordFeedback(val, subtopicName, lessonData) {
    const profile = Store.getLearnerProfile();
    const format  = _describeFormat(lessonData);
    const entry   = { subtopic: subtopicName, format, val, date: new Date().toISOString() };
    if (val === 'liked') profile.liked.push(entry);
    else profile.disliked.push({ ...entry, preference: val });
    if (profile.liked.length   > 30) profile.liked   = profile.liked.slice(-30);
    if (profile.disliked.length > 30) profile.disliked = profile.disliked.slice(-30);
    _buildProfileSummary(profile);
    Store.updateLearnerProfile(profile);
  }

  function _buildProfileSummary(profile) {
    const wantsSimpler  = profile.disliked.filter(d => d.preference === 'simpler').length;
    const wantsMore     = profile.disliked.filter(d => d.preference === 'more-detail').length;
    const wantsExamples = profile.disliked.filter(d => d.preference === 'more-examples').length;
    const liked         = profile.liked.length;
    const parts = [];
    if (wantsSimpler > wantsMore) parts.push('prefers concise explanations');
    if (wantsMore > wantsSimpler) parts.push('appreciates detailed explanations');
    if (wantsExamples > 1)        parts.push('responds well to worked examples');
    if (liked > 2)                parts.push('engages well with the current lesson format');
    profile.summary = parts.length ? `Mabel ${parts.join('; ')}.` : '';
  }

  function _describeFormat(data) {
    const parts = [];
    if (data.diagrams?.length) parts.push(`${data.diagrams.length} diagram(s)`);
    if (data.tables?.length)   parts.push(`${data.tables.length} table(s)`);
    if (data.checkpoints)      parts.push('checkpoint quizzes');
    return parts.join(', ') || 'standard format';
  }

  function _startPractice() {
    if (_current) Questions.start(_current, _subtopicName, _current.id);
  }

  // Return from the slide view to conversational teach mode. Teach.open picks
  // its own saved transcript back up, so she resumes at the same key point
  // with the conversation intact rather than starting again.
  function backToTeach() {
    if (!_current || !TEACH_ENABLED.includes(_subtopicId)) return;
    Teach.open(_current, _subtopicId, _subtopicName, _current.subject || 'biology');
  }

  return { open, close, checkpointClick, saveAllCards, _nextStep, _prevStep, _tryUnlockNext, _startPractice, sendAskMe: _sendAskMe, _cpHint, openSlideView: _openSlideView, backToTeach, _openPicture, _data: () => _current, _revealWorkedStep, _carryOn, currentId };
})();

/* ============================================================
   LABEL EXERCISE
   ============================================================ */
const LabelEx = (() => {
  let _selected = null;

  function build(ex) {
    const container = document.getElementById(`labelEx_${ex.id}`);
    if (!container) return;
    container.innerHTML = `
      <div class="label-exercise">
        <h4>🎯 ${ex.title || 'Label the diagram'}</h4>
        <p>${ex.instruction || 'Click a label from the word bank, then click the correct part of the diagram.'}</p>
        <div style="position:relative" id="labelArea_${ex.id}">
          <img src="diagrams/biology/${ex.diagramId}.svg" style="width:100%;height:auto" alt="Diagram to label">
        </div>
        <div class="word-bank" id="wordBank_${ex.id}">
          ${ex.labels.map(l => `<div class="word-chip" id="chip_${ex.id}_${l.id}" onclick="LabelEx.selectChip('${ex.id}','${l.id}')">${l.text}</div>`).join('')}
        </div>
      </div>`;
  }

  function selectChip(exId, chipId) {
    if (_selected?.exId === exId && _selected?.chipId === chipId) {
      _selected = null;
      document.querySelectorAll(`#wordBank_${exId} .word-chip`).forEach(c => c.classList.remove('sel'));
      return;
    }
    document.querySelectorAll(`#wordBank_${exId} .word-chip`).forEach(c => c.classList.remove('sel'));
    document.getElementById(`chip_${exId}_${chipId}`)?.classList.add('sel');
    _selected = { exId, chipId };
  }

  return { build, selectChip };
})();
