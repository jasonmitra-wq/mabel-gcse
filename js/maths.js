/* ============================================================
   MATHS.JS — Main maths module controller
   Entry: Maths.open() — called from subject picker in app.js.
   Handles: home screen, topic/subtopic browse, split-screen
   question interface, hint system, badge unlock, topic test,
   session summary. All localStorage keys prefixed maths_.
   ============================================================ */

const Maths = (() => {

  // ── Module state ─────────────────────────────────────────────
  let _syllabus        = null;
  let _currentQ        = null;
  let _currentStep     = 0;
  let _hintLevel       = {};      // stepIdx → # hint clicks
  let _stepResults     = [];      // null | true | false | 'hinted'
  let _sessionStart    = null;
  let _sessionSubtopic = null;
  let _sessionTopic    = null;
  let _sessionUsedQids = [];
  let _testMode        = false;
  let _testQuestions   = [];
  let _testQIdx        = 0;
  let _testResults     = [];      // { stepsTotal, stepsCorrect } per question

  // Lesson gate (maths full audit, 2026-11-26): the 41 lesson files have
  // never been recomputed. While the flag is on, a subtopic whose lesson is
  // not in MATHS_LESSONS_CHECKED skips the notes and goes to its questions.
  // Flag off: lessons open as before.
  const MATHS_LESSON_GATE     = true;
  const MATHS_LESSONS_CHECKED = [];
  const GATED_LESSON_MSG = "Notes for this topic are being checked. Let's go straight to questions, and I'll explain anything you get wrong.";
  function _lessonOpen(subtopicId) {
    return !MATHS_LESSON_GATE || MATHS_LESSONS_CHECKED.includes(subtopicId);
  }

  // Lesson mode state
  let _lessonData         = null;
  let _lessonSlideIdx     = 0;
  let _lessonSubtopicName = '';
  let _lessonTopicCode    = '';

  // ── Storage keys ─────────────────────────────────────────────
  const K = {
    badges:    'maths_badges',        // { M1: { earned, date }, ... }
    attempted: 'maths_attempted',     // { 'num-percentages': true, ... }
    testCool:  'maths_test_cooldown', // { M1: '2026-05-16', ... }
    sessions:  'maths_sessions',
    progress:  'maths_progress',      // + _test / _practice: the question and step she is on (MATHS_INPUT_FIXES)
  };

  // ── Utilities ─────────────────────────────────────────────────
  function _localDate() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  // ── Entry point ───────────────────────────────────────────────
  async function open() {
    App.setStage('Maths');
    _sessionStart    = Date.now();
    _sessionUsedQids = [];

    if (!_syllabus) await _loadSyllabus();

    // The simple home (js/home-school.js) goes straight to the topics; the warm-up is a button there.
    if (!(typeof HS !== 'undefined' && HS.simple) && MathsWarmup.needsWarmup()) {
      MathsWarmup.start(_showHome);
    } else {
      _showHome();
    }
  }

  async function _loadSyllabus() {
    try {
      const res = await fetch('data/maths-syllabus.json');
      _syllabus = await res.json();
    } catch(e) {
      _syllabus = { topics: {} };
    }
  }

  // ── HOME SCREEN ───────────────────────────────────────────────
  function _showHome() {
    App.setStage('Maths');
    const main      = document.getElementById('main');
    const badges    = Store.get(K.badges)    || {};
    const attempted = Store.get(K.attempted) || {};
    const topics    = _syllabus?.topics || {};
    if (typeof HS !== 'undefined' && HS.simple) {
      HS.mathsTopics(Object.entries(topics).map(([code, t]) => ({ code, name: t.name, total: (t.subtopics || []).length, done: (t.subtopics || []).filter(st => attempted[st.id]).length })));
      return;
    }

    const earnedBadges = Object.entries(badges)
      .filter(([, b]) => b.earned)
      .map(([code]) => code);

    const badgesHtml = earnedBadges.length
      ? `<div style="margin-bottom:1.5rem">
           <div class="maths-section-label">My badges</div>
           <div class="maths-badges-row">
             ${earnedBadges.map(code => {
               const t = topics[code];
               return `<div class="maths-badge-earned-chip">🏅 ${t?.name || code}</div>`;
             }).join('')}
           </div>
         </div>`
      : '';

    const topicsHtml = Object.entries(topics).map(([code, t]) => {
      const subs     = t.subtopics || [];
      const done     = subs.filter(st => attempted[st.id]).length;
      const pct      = subs.length ? Math.round((done / subs.length) * 100) : 0;
      const hasBadge = badges[code]?.earned;

      return `
        <div class="maths-topic-card ${hasBadge ? 'badge-earned' : ''}"
             onclick="Maths._showTopic('${code}')">
          ${hasBadge ? `<div style="position:absolute;top:12px;right:12px;font-size:1.2rem;line-height:1">🏅</div>` : ''}
          <div class="mtc-icon">${t.icon}</div>
          <div class="mtc-name">${t.name}</div>
          <div class="mtc-desc">${t.description}</div>
          <div class="maths-progress-bar" style="margin-top:0.75rem">
            <div class="maths-progress-fill ${pct === 100 ? 'complete' : ''}" style="width:${pct}%"></div>
          </div>
          <div class="mtc-meta">
            <span>${done} of ${subs.length} attempted</span>
            ${hasBadge ? `<span class="maths-badge-chip">Badge earned</span>` : ''}
          </div>
        </div>`;
    }).join('');

    main.innerHTML = `
      <div class="maths-home">
        <div class="topic-header" style="margin-bottom:1rem">
          <button class="back-btn" onclick="showSubjectPicker()">← Subjects</button>
          <h2>📐 Maths</h2>
        </div>
        ${badgesHtml}
        <div class="maths-section-label">Topics</div>
        <div class="maths-topic-grid">${topicsHtml}</div>
      </div>`;
  }

  // ── TOPIC SCREEN ──────────────────────────────────────────────
  function _showTopic(topicCode) {
    const topics = _syllabus?.topics || {};
    const t = topics[topicCode];
    if (!t) return;
    App.setStage('Maths');

    const attempted = Store.get(K.attempted) || {};
    const badges    = Store.get(K.badges)    || {};
    const hasBadge  = badges[topicCode]?.earned;
    const cooldowns = Store.get(K.testCool)  || {};
    const onCooldown = cooldowns[topicCode] === _localDate();

    const subsHtml = (t.subtopics || []).map(st => {
      const att  = !!attempted[st.id];
      const hasQ = MathsQuestions.hasQuestions(st.id);
      return `
        <div class="maths-subtopic-card ${att ? 'attempted' : ''}"
             onclick="Maths._selectSubtopic('${st.id}', '${st.name.replace(/'/g, "\\'")}', '${topicCode}', ${!!st.hasLesson})">
          <div class="msc-check">${att ? '◑' : '○'}</div>
          <div class="msc-name">
            ${st.name}
            ${!hasQ ? `<span style="font-size:0.72rem;color:var(--muted);margin-left:0.35rem">(questions coming soon)</span>` : ''}
          </div>
          <span class="msc-tier ${st.tier === 'higher' ? 'higher' : ''}">${st.tier === 'higher' ? 'Higher' : 'Both'}</span>
        </div>`;
    }).join('');

    const testSection = hasBadge
      ? `<div style="background:var(--k-f5b800-08, rgba(245,184,0,0.08));border:1px solid var(--k-f5b800-30, rgba(245,184,0,0.3));
             border-radius:12px;padding:0.85rem 1.1rem;display:flex;align-items:center;gap:0.6rem">
           <span style="font-size:1.1rem">🏅</span>
           <span style="font-size:0.88rem;color:var(--k-f5b800, #f5b800);font-weight:600">Badge earned for ${t.name}</span>
         </div>`
      : onCooldown
        ? `<button class="btn" disabled style="opacity:0.5;cursor:not-allowed">
             Topic test available tomorrow
           </button>`
        : `<button class="btn pri" onclick="Maths._startTest('${topicCode}', '${t.name.replace(/'/g, "\\'")}')">
             Take the topic test →
           </button>`;
    const saved = _savedProgress('test');
    const resume = saved && saved.mode === 'test' && saved.topic === topicCode
      ? `<div style="margin-bottom:0.6rem"><button class="btn pri" onclick="Maths._resumeTest()">
           Carry on your topic test (question ${Math.min(saved.testQIdx + (saved.questionDone ? 2 : 1), saved.testQids.length)} of ${saved.testQids.length}) →
         </button></div>`
      : '';

    if (typeof HS !== 'undefined' && HS.simple) {
      HS.mathsTopic({ code: topicCode, name: t.name,
        test: hasBadge ? '<p>You have passed this test.</p>' : resume + testSection,
        rows: (t.subtopics || []).map(st => ({ name: st.name, sub: MathsQuestions.hasQuestions(st.id) ? '' : 'Questions coming soon', done: !!attempted[st.id], state: attempted[st.id] ? '✓ Tried' : '', fn: () => _selectSubtopic(st.id, st.name, topicCode, !!st.hasLesson) })) });
      return;
    }

    document.getElementById('main').innerHTML = `
      <div style="max-width:640px">
        <div class="topic-header" style="margin-bottom:0.85rem">
          <button class="back-btn" onclick="Maths._showHome()">← Topics</button>
          <h2>${t.icon} ${t.name}</h2>
        </div>
        <p style="font-size:0.88rem;color:var(--muted);margin-bottom:1rem;line-height:1.6">${t.description}</p>
        <div class="maths-section-label">Subtopics</div>
        <div class="maths-subtopic-list">${subsHtml}</div>
        <div style="margin-top:1.75rem;padding-top:1.25rem;border-top:1px solid var(--border2)">
          <div class="maths-section-label" style="margin-bottom:0.6rem">Topic test — score 80%+ to earn the badge</div>
          ${resume}${testSection}
        </div>
      </div>`;
  }

  // ── LESSON ROUTING ────────────────────────────────────────────
  async function _selectSubtopic(subtopicId, subtopicName, topicCode, hasLesson) {
    // A practice question left part-way: back to the same question and step.
    const saved = _savedProgress('practice');
    if (saved && saved.mode === 'practice' && saved.subtopic === subtopicId) {
      const q = MathsQuestions.getById(saved.qid);
      if (q) {
        _testMode = false;
        _sessionUsedQids.push(q.id);
        _sessionSubtopic = subtopicId;
        _sessionTopic    = topicCode;
        _currentQ        = q;
        _restoreState(saved);
        _renderQuestion(q, subtopicName, topicCode, 'Back where you left off.');
        _restoreSteps('Back where you left off.');
        return;
      }
    }
    if (hasLesson && !_lessonOpen(subtopicId)) {
      _startQuestion(subtopicId, subtopicName, topicCode, GATED_LESSON_MSG);
      return;
    }
    if (hasLesson) {
      try {
        const res = await fetch(`lessons/maths/${subtopicId}.json`);
        if (res.ok) {
          const data = await res.json();
          _showLesson(data, subtopicName, topicCode);
          return;
        }
      } catch(e) {
        // lesson file missing — fall through to questions
      }
    }
    // No lesson: go straight to questions with a tutor message
    const noLessonMsg = "No notes for this topic yet — let’s go straight to questions and I’ll explain anything you get wrong.";
    _startQuestion(subtopicId, subtopicName, topicCode, noLessonMsg);
  }

  function _showLesson(lessonData, subtopicName, topicCode) {
    _lessonData         = lessonData;
    _lessonSlideIdx     = 0;
    _lessonSubtopicName = subtopicName;
    _lessonTopicCode    = topicCode;
    _renderLessonSlide(0);
  }

  // Formula box. Several rules joined with " | " go one per line: formulas
  // first (big), then any sentence parts at body size. Formula lines shrink
  // on narrow screens (min with 4.5vw; 1.35rem on laptops). A symbolic
  // formula never wraps (the box scrolls sideways instead). A worded rule
  // (2+ words of 3+ letters, not sin/cos/tan) wraps, but only at a space next
  // to a word, so symbol runs like "(n − 2) × 180°" stay whole.
  // One rule renders as before.
  function _formulaBoxHtml(formula) {
    const boxStyle = `background:var(--s2);padding:0.75rem 1rem;border-radius:10px;margin-bottom:0.85rem`;
    if (!formula.includes(' | ')) {
      return `<div style="text-align:center;font-size:1.35rem;font-weight:700;
          ${boxStyle};
          letter-spacing:0.02em">${formula}</div>`;
    }
    const parts = formula.split(' | ').map(p => p.trim()).filter(Boolean);
    const isSentence = p => p.includes(': ') || (p.length > 40 && !p.includes('='));
    const formulas  = parts.filter(p => !isSentence(p));
    const sentences = parts.filter(isSentence);
    const isWord = t => /^\(?[A-Za-z][A-Za-z'’-]{2,}\)?[,.]?$/.test(t) && !/^(sin|cos|tan)$/i.test(t);
    const formulaLine = p => {
      const toks = p.split(/\s+/);
      if (toks.filter(isWord).length < 2) return { wrap: false, html: p };
      // Space between two tokens may break only if one of them is a word.
      const html = toks.map((t, i) => i === 0 ? t
        : ((isWord(toks[i - 1]) || isWord(t)) ? ' ' : '&nbsp;') + t).join('');
      return { wrap: true, html };
    };
    return `<div class="maths-formula-box" style="${boxStyle};overflow-x:auto">
      ${formulas.map(formulaLine).map(f => `<div style="text-align:center;font-size:min(1.35rem, 4.5vw);font-weight:700;
        letter-spacing:0.02em;white-space:${f.wrap ? 'normal' : 'nowrap'};line-height:1.3;margin:0.4rem 0">${f.html}</div>`).join('')}
      ${sentences.map((p, i) => `<div style="text-align:left;font-size:0.95rem;font-weight:400;
        line-height:1.55;margin-top:${i === 0 && formulas.length ? '0.55rem' : '0.3rem'}">${p}</div>`).join('')}
    </div>`;
  }

  function _renderLessonSlide(idx) {
    const slides = _lessonData?.slides || [];
    const slide  = slides[idx];
    if (!slide) return;
    _lessonSlideIdx = idx;
    App.setStage('Maths');

    const isFirst = idx === 0;
    const isLast  = idx === slides.length - 1;

    // Key facts panel — shown on last slide
    const keyFacts = _lessonData?.keyFacts || [];
    const keyFactsHtml = isLast && keyFacts.length ? `
      <div style="margin-top:1.25rem;padding:0.85rem 1rem;background:var(--k-3a8fc4-07, rgba(58,143,196,0.07));
        border:1px solid var(--k-3a8fc4-20, rgba(58,143,196,0.2));border-radius:12px">
        <div style="font-size:0.72rem;font-weight:700;color:var(--blue);letter-spacing:0.06em;margin-bottom:0.55rem">KEY FACTS</div>
        ${keyFacts.map(kf => `
          <div style="margin-bottom:0.55rem">
            <div style="font-size:0.87rem;line-height:1.55;color:var(--text)">${kf.fact}</div>
            ${kf.examTip ? `<div style="font-size:0.78rem;color:var(--muted);margin-top:0.15rem">💡 ${kf.examTip}</div>` : ''}
          </div>`).join('')}
      </div>` : '';

    let slideHtml = '';

    if (slide.type === 'concept') {
      slideHtml = `
        <h3 style="font-size:1.05rem;font-weight:700;margin:0 0 0.75rem">${slide.heading || ''}</h3>
        <p style="font-size:0.92rem;line-height:1.7;color:var(--text);margin:0">${slide.body || ''}</p>`;

    } else if (slide.type === 'formula') {
      slideHtml = `
        <h3 style="font-size:1.05rem;font-weight:700;margin:0 0 0.75rem">${slide.heading || ''}</h3>
        ${slide.formula ? _formulaBoxHtml(slide.formula) : ''}
        ${slide.formulaExplained ? `<p style="font-size:0.88rem;line-height:1.65;color:var(--text);margin:0 0 0.55rem">${slide.formulaExplained}</p>` : ''}
        ${slide.whenToUse ? `<div style="font-size:0.83rem;color:var(--muted);border-left:3px solid var(--blue);
          padding:0.35rem 0.65rem;margin-top:0.45rem">Use this when: ${slide.whenToUse}</div>` : ''}`;

    } else if (slide.type === 'workedExample') {
      const egSteps = (slide.steps || []).map((s, i) => `
        <div style="display:flex;gap:0.65rem;margin-bottom:0.6rem;align-items:flex-start">
          <div style="min-width:22px;width:22px;height:22px;border-radius:50%;background:var(--blue);
            color:var(--k-ffffff, #fff);font-size:0.72rem;font-weight:700;display:flex;align-items:center;
            justify-content:center;flex-shrink:0;margin-top:0.1rem">${s.stepNumber || i+1}</div>
          <div>
            <div style="font-size:0.86rem;font-weight:600;color:var(--text)">${s.instruction || ''}</div>
            ${s.working ? `<div style="font-size:0.83rem;color:var(--muted);margin-top:0.1rem;font-family:monospace">${s.working}</div>` : ''}
            ${s.result ? `<div style="font-size:0.84rem;color:var(--green);margin-top:0.1rem;font-weight:600">= ${s.result}</div>` : ''}
          </div>
        </div>`).join('');
      slideHtml = `
        <h3 style="font-size:1.05rem;font-weight:700;margin:0 0 0.75rem">${slide.heading || "Let's work through one"}</h3>
        ${slide.question ? `<div style="font-size:0.9rem;background:var(--s2);padding:0.65rem 0.85rem;
          border-radius:10px;margin-bottom:0.85rem;line-height:1.6">${slide.question}</div>` : ''}
        <div>${egSteps}</div>
        ${slide.conclusion ? `<div style="font-size:0.88rem;font-weight:600;color:var(--green);
          padding-top:0.55rem;border-top:1px solid var(--border2);margin-top:0.55rem">
          ✓ ${slide.conclusion}</div>` : ''}`;

    } else if (slide.type === 'commonMistakes') {
      const mistakesHtml = (slide.mistakes || []).map(m => `
        <div style="margin-bottom:0.75rem;padding:0.65rem 0.85rem;background:var(--k-dc3545-05, rgba(220,53,69,0.05));
          border-left:3px solid var(--k-dc3545-35, rgba(220,53,69,0.35));border-radius:0 8px 8px 0">
          <div style="font-size:0.85rem;color:var(--k-c0392b, #c0392b);font-weight:600;margin-bottom:0.2rem">✗ ${m.mistake}</div>
          <div style="font-size:0.83rem;color:var(--muted)">✓ ${m.correction}</div>
        </div>`).join('');
      slideHtml = `
        <h3 style="font-size:1.05rem;font-weight:700;margin:0 0 0.75rem">${slide.heading || 'Watch out for this'}</h3>
        ${mistakesHtml}`;
    }

    const escapedName = (_lessonSubtopicName || '').replace(/'/g, "\\'");
    const navHtml = `
      <div style="display:flex;gap:0.6rem;margin-top:1.25rem;flex-wrap:wrap;align-items:center">
        ${!isFirst ? `<button class="btn" onclick="Maths._lessonPrev()">← Previous</button>` : ''}
        ${isLast
          ? `<button class="btn pri" onclick="Maths._startQuestion('${_lessonData.id}','${escapedName}','${_lessonTopicCode}')">Start practising →</button>`
          : `<button class="btn pri" onclick="Maths._lessonNext()">Next →</button>`}
      </div>`;

    document.getElementById('main').innerHTML = `
      <div style="max-width:640px">
        <div class="topic-header" style="margin-bottom:0.85rem">
          <button class="back-btn" onclick="Maths._showTopic('${_lessonTopicCode}')">← Back</button>
          <h2>${_lessonSubtopicName || ''}</h2>
        </div>
        <div style="font-size:0.78rem;color:var(--muted);margin-bottom:1rem">
          Slide ${idx + 1} of ${slides.length}
        </div>
        <div style="background:var(--s1);border:1.5px solid var(--border2);border-radius:14px;padding:1.5rem">
          ${slideHtml}
          ${keyFactsHtml}
        </div>
        ${navHtml}
      </div>`;
  }

  function _lessonNext() {
    const slides = _lessonData?.slides || [];
    if (_lessonSlideIdx < slides.length - 1) {
      _renderLessonSlide(_lessonSlideIdx + 1);
    }
  }

  function _lessonPrev() {
    if (_lessonSlideIdx > 0) {
      _renderLessonSlide(_lessonSlideIdx - 1);
    }
  }

  // ── QUESTION INTERFACE ────────────────────────────────────────
  function _startQuestion(subtopicId, subtopicName, topicCode, tutorMsg) {
    const q = MathsQuestions.getQuestion(subtopicId, null, _sessionUsedQids);
    if (!q) {
      _noQuestionsScreen(subtopicName, topicCode);
      return;
    }
    _sessionUsedQids.push(q.id);
    // MATHS_INPUT_FIXES: a test left part-way must not make practice count as a test.
    if (MATHS_INPUT_FIXES) _testMode = false;
    _sessionSubtopic = subtopicId;
    _sessionTopic    = topicCode;
    _currentQ        = q;
    _currentStep     = 0;
    _hintLevel       = {};
    _stepResults     = new Array(q.steps.length).fill(null);
    _renderQuestion(q, subtopicName, topicCode, tutorMsg);
    _progressExtra = {};
    _saveProgress({ subtopicName });
  }

  function _noQuestionsScreen(subtopicName, topicCode) {
    document.getElementById('main').innerHTML = `
      <div style="max-width:500px">
        <div class="topic-header" style="margin-bottom:1rem">
          <button class="back-btn" onclick="Maths._showTopic('${topicCode}')">← Back</button>
          <h2>${subtopicName}</h2>
        </div>
        <div style="background:var(--s1);border:1.5px solid var(--border2);border-radius:14px;
             padding:1.75rem;text-align:center">
          <div style="font-size:2rem;margin-bottom:0.5rem">🔜</div>
          <p style="font-size:0.9rem;line-height:1.65;color:var(--muted)">
            This topic is coming soon. Check back after your next update.
          </p>
          <button class="btn" style="margin-top:1rem" onclick="Maths._showTopic('${topicCode}')">← Back</button>
        </div>
      </div>`;
  }

  function _renderQuestion(q, subtopicName, topicCode, tutorMsg) {
    App.setStage('Maths');
    App.setTopicChip(subtopicName);

    const openers = [
      'Take your time — read the question carefully first.',
      'Work through it step by step. Example on the right shows the method.',
      'If you get stuck, the hints are there for a reason.',
      'Same method as the worked example — different numbers, same idea.',
    ];
    const opener = tutorMsg || openers[Math.floor(Math.random() * openers.length)];
    const stepsHtml = q.steps.map((s, i) => _buildStepHtml(s, i, i === _currentStep)).join('');
    const egSteps   = (q.workedExample?.steps || [])
      .map(s => `<div class="maths-eg-step">${s}</div>`).join('');

    document.getElementById('main').innerHTML = `
      <div class="maths-q-page" id="mathsQPage">
        <div style="padding:0.1rem 0 0.4rem">
          <button class="back-btn" onclick="Maths._showTopic('${topicCode}')">← Back to topic</button>
        </div>
        <div class="maths-tabs">
          <button type="button" class="maths-tab active" id="tabQ"  onclick="Maths._switchTab('question')">Question</button>
          <button type="button" class="maths-tab"        id="tabEg" onclick="Maths._switchTab('example')">Worked example</button>
        </div>
        <div class="maths-tutor-bar" id="mathsTutorBar">
          <span class="mtb-icon">💬</span>
          <span class="mtb-text" id="mathsTutorText">${opener}</span>
        </div>
        <div class="maths-split">
          <div class="maths-q-panel" id="mathsQPanel">
            <div>
              <div class="maths-q-header">
                <span class="maths-q-topic-tag">${subtopicName}</span>
                <span class="maths-q-marks">${_marksLabel(q)}</span>
              </div>
              <div class="maths-q-text">${q.question}</div>
            </div>
            <div id="mathsSteps">${stepsHtml}</div>
            <div id="mathsQComplete" style="display:none"></div>
            <div class="maths-q-progress" id="mathsQProgress">
              <div class="maths-q-progress-label">Step <span id="mathsStepCount">1</span> of ${q.steps.length}</div>
              <div class="maths-progress-bar">
                <div class="maths-progress-fill" id="mathsStepBar" style="width:0%"></div>
              </div>
            </div>
          </div>
          <div class="maths-eg-panel">
            <div class="maths-eg-label">Worked example</div>
            <div class="maths-eg-subtitle">Follow this method — different numbers, same idea</div>
            <div class="maths-eg-q">${q.workedExample?.question || ''}</div>
            <div class="maths-eg-steps">${egSteps}</div>
          </div>
        </div>
      </div>`;
  }

  function _buildStepHtml(step, i, unlocked) {
    const unit = step.unit ? `<span class="maths-step-unit">${step.unit}</span>` : '';
    const isSkip = step.checkType === 'skip';
    // MATHS_INPUT_FIXES: a locked step's prompt can give away an earlier answer
    // ("Substitute y = 3 …"), so it stays hidden until the step unlocks.
    const hidePrompt = MATHS_INPUT_FIXES && !unlocked;
    // MATHS_INPUT_FIXES: a step with no answer box is a statement to read, with
    // a Next button. It earns no marks, so it is not shown as something to answer.
    if (MATHS_INPUT_FIXES && isSkip) {
      // In a topic test the worked answer of a statement would give away the
      // question (M2 "Find f⁻¹(x)", M4 "Which congruence condition applies?"):
      // the step shows its instruction, and the answer only once the question is done.
      const inTest = _testMode && step.prompt;
      const text = inTest ? step.prompt : (step.explanation || step.displayAnswer || step.prompt);
      const reveal = inTest ? (step.explanation || step.displayAnswer || '') : '';
      return `
      <div class="maths-step maths-step-statement ${unlocked ? '' : 'locked'}" id="mathsStep_${i}" data-step="${i}">
        <div class="maths-step-num">
          <span id="stepLabel_${i}">Step ${i + 1}</span>
        </div>
        ${hidePrompt ? `<div class="maths-step-prompt" id="stepPromptLocked_${i}" style="color:var(--muted);font-style:italic">Finish step ${i} first.</div>` : ''}
        <div class="maths-step-prompt" id="stepPrompt_${i}"${hidePrompt ? ' style="display:none"' : ''}>${text}</div>
        ${reveal ? `<div class="maths-step-reveal" id="stepReveal_${i}" style="display:none;font-size:0.85rem;color:var(--muted);margin:0.3rem 0 0.5rem">${reveal}</div>` : ''}
        <button class="btn" id="stepNext_${i}" style="font-size:0.85rem;padding:0.35rem 0.9rem${hidePrompt ? ';display:none' : ''}"
          onclick="Maths._skipStep(${i})" ${unlocked ? '' : 'disabled'}>Next →</button>
      </div>`;
    }
    return `
      <div class="maths-step ${unlocked ? '' : 'locked'}" id="mathsStep_${i}" data-step="${i}">
        <div class="maths-step-num">
          <span id="stepLabel_${i}">Step ${i + 1}</span>
        </div>
        ${hidePrompt ? `<div class="maths-step-prompt" id="stepPromptLocked_${i}" style="color:var(--muted);font-style:italic">Finish step ${i} first.</div>` : ''}
        <div class="maths-step-prompt" id="stepPrompt_${i}"${hidePrompt ? ' style="display:none"' : ''}>${step.prompt}</div>
        ${isSkip
          ? `<div style="font-size:0.83rem;color:var(--muted);margin-bottom:0.5rem;font-style:italic">
               Read the worked example for this step, then mark as understood.
             </div>`
          : `<div class="maths-step-input-row">
               ${unit}
               <input type="text" id="stepInput_${i}" class="maths-step-input"
                 placeholder="${MATHS_INPUT_FIXES ? _placeholder(step) : 'Your answer…'}" ${unlocked ? '' : 'disabled'}
                 onkeydown="if(event.key==='Enter')Maths._checkStep(${i})">
               <button class="maths-step-check-btn" id="stepBtn_${i}"
                 onclick="Maths._checkStep(${i})" ${unlocked ? '' : 'disabled'}>Check</button>
             </div>`
        }
        <div class="maths-step-feedback" id="stepFeedback_${i}"></div>
        <div id="stepHintBox_${i}" class="maths-hint-box"></div>
        ${isSkip
          ? `<button type="button" class="maths-hint-link" style="color:var(--teal)"
               onclick="Maths._skipStep(${i})">Mark as understood →</button>`
          : `<button type="button" class="maths-hint-link" id="stepHintLink_${i}"
               onclick="Maths._showHint(${i})">I need a hint</button>`
        }
        ${MATHS_INPUT_FIXES && !isSkip
          ? `<button type="button" class="maths-hint-link" id="stepShowAns_${i}" style="display:none;margin-left:1rem"
               onclick="Maths._showAnswer(${i})">Show me the answer</button>`
          : ''}
      </div>`;
  }

  // ── MOBILE TABS ───────────────────────────────────────────────
  function _switchTab(tab) {
    const page  = document.getElementById('mathsQPage');
    const tabQ  = document.getElementById('tabQ');
    const tabEg = document.getElementById('tabEg');
    if (!page) return;
    if (tab === 'example') {
      page.classList.add('show-example');
      tabQ?.classList.remove('active');
      tabEg?.classList.add('active');
    } else {
      page.classList.remove('show-example');
      tabQ?.classList.add('active');
      tabEg?.classList.remove('active');
    }
  }

  // ── STEP CHECK ────────────────────────────────────────────────
  function _checkStep(stepIdx) {
    if (!_currentQ) return;
    const step = _currentQ.steps[stepIdx];
    if (!step || step.checkType === 'skip') return;
    if (MATHS_INPUT_FIXES && stepIdx !== _currentStep) return;   // only the step she is on

    const input = document.getElementById(`stepInput_${stepIdx}`);
    if (!input) return;
    const raw = input.value.trim();
    if (!raw) {
      const fb = document.getElementById(`stepFeedback_${stepIdx}`);
      if (fb) { fb.className = 'maths-step-feedback err'; fb.textContent = 'Type your answer in the box first.'; }
      input.focus();
      return;
    }

    const problem = _inputProblem(raw, step);
    if (problem) {
      const fb = document.getElementById(`stepFeedback_${stepIdx}`);
      if (fb) { fb.className = 'maths-step-feedback err'; fb.textContent = problem; }
      return;
    }
    const correct = _matchAnswer(raw, step);

    if (correct) {
      if (_stepResults[stepIdx] === null) _stepResults[stepIdx] = true;
      _applyCorrect(stepIdx, step);
      _advanceOrFinish(stepIdx);
    } else {
      if (_stepResults[stepIdx] === null) _stepResults[stepIdx] = false;
      _applyWrong(stepIdx);
      _offerAnswer(stepIdx);
      _saveProgress();
    }
  }

  function _applyCorrect(stepIdx, step) {
    const input = document.getElementById(`stepInput_${stepIdx}`);
    const btn   = document.getElementById(`stepBtn_${stepIdx}`);
    const fb    = document.getElementById(`stepFeedback_${stepIdx}`);
    const el    = document.getElementById(`mathsStep_${stepIdx}`);
    const label = document.getElementById(`stepLabel_${stepIdx}`);

    if (input) { input.classList.add('correct-input'); input.disabled = true; }
    if (btn)   btn.remove();
    if (MATHS_INPUT_FIXES) {
      for (const id of [`stepHintLink_${stepIdx}`, `stepShowAns_${stepIdx}`]) { const l = document.getElementById(id); if (l) l.style.display = 'none'; }
    }
    if (fb)    { fb.className = 'maths-step-feedback ok'; fb.innerHTML = `✓ Correct. <span class="expl">${step.explanation || ''}</span>`; }
    if (label) label.innerHTML = `<span class="step-tick">✓</span> Step ${stepIdx + 1}`;
    el?.classList.add('correct');

    // Progress bar
    const done = _stepResults.filter(r => r !== null).length;
    const pct  = _currentQ ? Math.round((done / _currentQ.steps.length) * 100) : 0;
    const bar  = document.getElementById('mathsStepBar');
    if (bar) bar.style.width = pct + '%';
    const cnt  = document.getElementById('mathsStepCount');
    if (cnt) cnt.textContent = Math.min(done + 1, _currentQ?.steps.length ?? 1);

    _setTutorBar('Good — keep going.', false);
  }

  function _applyWrong(stepIdx) {
    const input = document.getElementById(`stepInput_${stepIdx}`);
    const el    = document.getElementById(`mathsStep_${stepIdx}`);
    const fb    = document.getElementById(`stepFeedback_${stepIdx}`);

    input?.classList.add('wrong-input');
    el?.classList.add('incorrect');
    if (fb) { fb.className = 'maths-step-feedback err'; fb.textContent = 'Not quite — check your working.'; }

    const wrongs = _stepResults.filter(r => r === false).length;
    if (wrongs === 1 && MATHS_INPUT_FIXES && _testMode) _setTutorBar('Not quite. Try again, or tap "I need a hint".', true);
    else if (wrongs === 1) _setTutorBar(MATHS_INPUT_FIXES && _NARROW() ?'Tap "Worked example" at the top — it shows you the method.' : 'Have a look at the example on the right — it shows you the method.', true);

    setTimeout(() => {
      input?.classList.remove('wrong-input');
      el?.classList.remove('incorrect');
    }, 700);
  }

  function _advanceOrFinish(stepIdx) {
    const next = stepIdx + 1;
    if (next < (_currentQ?.steps.length ?? 0)) {
      _currentStep = next;
      _unlockStep(next);
      if (MATHS_INPUT_FIXES) {
        // Statements and shown answers move the step count on too, not only a correct answer.
        const bar = document.getElementById('mathsStepBar');
        if (bar) bar.style.width = Math.round((next / _currentQ.steps.length) * 100) + '%';
        const cnt = document.getElementById('mathsStepCount');
        if (cnt) cnt.textContent = next + 1;
      }
      _saveProgress();
    } else {
      if (MATHS_INPUT_FIXES) _currentStep = next;
      _completeQuestion();
    }
  }

  function _unlockStep(stepIdx) {
    const el    = document.getElementById(`mathsStep_${stepIdx}`);
    const input = document.getElementById(`stepInput_${stepIdx}`);
    const btn   = document.getElementById(`stepBtn_${stepIdx}`);
    if (el)    el.classList.remove('locked');
    document.getElementById(`stepPromptLocked_${stepIdx}`)?.remove();
    const prompt = document.getElementById(`stepPrompt_${stepIdx}`);
    if (prompt) prompt.style.display = '';
    if (input) { input.disabled = false; setTimeout(() => input.focus(), 60); }
    if (btn)   btn.disabled = false;
    const nextBtn = document.getElementById(`stepNext_${stepIdx}`);
    if (nextBtn) { nextBtn.disabled = false; nextBtn.style.display = ''; }
  }

  // ── SKIP (explanation-only steps) ────────────────────────────
  function _skipStep(stepIdx) {
    if (MATHS_INPUT_FIXES) {
      // Only the step she is on, and only a statement step: nothing to tap through.
      if (stepIdx !== _currentStep || _currentQ?.steps[stepIdx]?.checkType !== 'skip') return;
      _stepResults[stepIdx] = 'statement';   // read, not marked: earns no marks
      document.getElementById(`stepNext_${stepIdx}`)?.remove();
      _advanceOrFinish(stepIdx);
      return;
    }
    if (_stepResults[stepIdx] === null) _stepResults[stepIdx] = true;
    const label = document.getElementById(`stepLabel_${stepIdx}`);
    if (label) label.innerHTML = `<span class="step-tick">✓</span> Step ${stepIdx + 1}`;
    document.getElementById(`mathsStep_${stepIdx}`)?.classList.add('correct');
    _advanceOrFinish(stepIdx);
  }

  // ── SHOW THE ANSWER (MATHS_INPUT_FIXES) ───────────────────────
  // Offered once she has had a go or asked for a hint. The step then counts
  // as not correct first time, and the next step unlocks.
  function _offerAnswer(stepIdx) {
    if (!MATHS_INPUT_FIXES) return;
    const link = document.getElementById(`stepShowAns_${stepIdx}`);
    if (link && _stepResults[stepIdx] !== true) link.style.display = '';
  }

  function _showAnswer(stepIdx) {
    if (!MATHS_INPUT_FIXES || !_currentQ || stepIdx !== _currentStep) return;
    const step = _currentQ.steps[stepIdx];
    if (!step || step.checkType === 'skip') return;
    _stepResults[stepIdx] = 'shown';   // not correct first time: no mark
    _markShown(stepIdx, step);
    _advanceOrFinish(stepIdx);
  }

  function _answerText(step) {
    return `${step.displayAnswer ?? step.answer}${step.unit && !String(step.displayAnswer ?? '').includes(step.unit) ? ' ' + step.unit : ''}`;
  }

  // A step whose answer she was shown: the answer in the box, no marks.
  function _markShown(stepIdx, step) {
    const input = document.getElementById(`stepInput_${stepIdx}`);
    const fb    = document.getElementById(`stepFeedback_${stepIdx}`);
    if (input) { input.value = step.displayAnswer ?? step.answer; input.disabled = true; }
    document.getElementById(`stepBtn_${stepIdx}`)?.remove();
    for (const id of [`stepHintLink_${stepIdx}`, `stepShowAns_${stepIdx}`]) { const l = document.getElementById(id); if (l) l.style.display = 'none'; }
    if (fb) { fb.className = 'maths-step-feedback'; fb.innerHTML = `The answer is ${_answerText(step)}. <span class="expl">${step.explanation || ''}</span>`; }
    const label = document.getElementById(`stepLabel_${stepIdx}`);
    if (label) label.textContent = `Step ${stepIdx + 1} · answer shown`;
  }

  // Marks: one per step with an answer box (statements earn none).
  function _marksLabel(q) {
    if (!MATHS_INPUT_FIXES) return `${q.marks} mark${q.marks !== 1 ? 's' : ''}`;
    const n = q.steps.filter(s => s.checkType !== 'skip').length;
    return n ? `${n} mark${n !== 1 ? 's' : ''}` : 'no marks';
  }

  // ── PROGRESS SAVED AS SHE GOES (MATHS_INPUT_FIXES) ────────────
  // One record for practice and one for the topic test: the question and step
  // she is on, so leaving and coming back resumes there.
  let _progressExtra = {};
  const _progressKey = mode => `${K.progress}_${mode}`;
  function _savedProgress(mode) {
    if (!MATHS_INPUT_FIXES) return null;
    const p = Store.get(_progressKey(mode));
    return p && p.v === 1 ? p : null;
  }

  function _saveProgress(extra) {
    if (!MATHS_INPUT_FIXES || !_currentQ) return;
    if (extra) _progressExtra = { ..._progressExtra, ...extra };
    Store.set(_progressKey(_testMode ? 'test' : 'practice'), {
      v: 1,
      mode: _testMode ? 'test' : 'practice',
      topic: _sessionTopic,
      subtopic: _sessionSubtopic,
      qid: _currentQ.id,
      currentStep: _currentStep,
      stepResults: _stepResults,
      hintLevel: _hintLevel,
      testQids: _testMode ? _testQuestions.map(q => q.id) : [],
      testQIdx: _testQIdx,
      testResults: _testMode ? _testResults : [],
      questionDone: _currentStep >= _currentQ.steps.length,
      ..._progressExtra,
    });
  }

  function _clearProgress(mode = _testMode ? 'test' : 'practice') {
    if (!MATHS_INPUT_FIXES) return;
    _progressExtra = {};
    Store.remove(_progressKey(mode));
  }

  function _restoreState(p) {
    _currentStep = p.currentStep;
    _stepResults = p.stepResults;
    _hintLevel   = p.hintLevel || {};
    _progressExtra = { subtopicName: p.subtopicName, topicName: p.topicName };
  }

  // After the question is drawn with _currentStep unlocked: the steps before it
  // shown as done, and the current step as she left it.
  function _restoreSteps(message) {
    const steps = _currentQ.steps;
    for (let i = 0; i < Math.min(_currentStep, steps.length); i++) {
      const step = steps[i], r = _stepResults[i];
      document.getElementById(`stepPromptLocked_${i}`)?.remove();
      const prompt = document.getElementById(`stepPrompt_${i}`);
      if (prompt) prompt.style.display = '';
      document.getElementById(`mathsStep_${i}`)?.classList.remove('locked');
      if (step.checkType === 'skip') { document.getElementById(`stepNext_${i}`)?.remove(); continue; }
      if (r !== 'shown') {
        const input = document.getElementById(`stepInput_${i}`);
        if (input) input.value = step.displayAnswer ?? step.answer;
        _applyCorrect(i, step);
      } else _markShown(i, step);
    }
    if (_currentStep < steps.length && (_stepResults[_currentStep] === false || _hintLevel[_currentStep])) _offerAnswer(_currentStep);
    const done = _stepResults.filter(r => r !== null).length;
    const bar  = document.getElementById('mathsStepBar');
    if (bar) bar.style.width = Math.round((done / steps.length) * 100) + '%';
    const cnt  = document.getElementById('mathsStepCount');
    if (cnt) cnt.textContent = Math.min(_currentStep + 1, steps.length);
    if (message) _setTutorBar(message, false);
  }

  // MATHS_INPUT_FIXES: the home page's card for a topic test left part-way, or null.
  function savedTestSummary() {
    const p = _savedProgress('test');
    if (!p || p.mode !== 'test' || !Array.isArray(p.testQids) || !p.testQids.length) return null;
    const n = (p.questionDone ? p.testQIdx + 1 : p.testQIdx) + 1;
    if (n > p.testQids.length) return null;
    return { topicName: p.topicName || _syllabus?.topics?.[p.topic]?.name || '', question: n, total: p.testQids.length };
  }
  async function resumeTestFromHome() {
    App.setStage('Maths');
    _sessionStart    = Date.now();
    _sessionUsedQids = [];
    if (!_syllabus) await _loadSyllabus();
    _resumeTest();
  }

  function _resumeTest() {
    const p = _savedProgress('test');
    if (!p || p.mode !== 'test') return;
    const questions = p.testQids.map(id => MathsQuestions.getById(id));
    const topicName = p.topicName || _syllabus?.topics?.[p.topic]?.name || '';
    if (questions.some(q => !q)) { _clearProgress('test'); return _startTest(p.topic, topicName); }
    _testMode      = true;
    _testQuestions = questions;
    _testResults   = p.testResults || [];
    _sessionTopic  = p.topic;
    _progressExtra = { topicName };
    if (p.questionDone) { _testQIdx = p.testQIdx + 1; return _renderTestQuestion(p.topic, topicName); }
    _testQIdx = p.testQIdx;
    _renderTestQuestion(p.topic, topicName, p);
  }

  // ── HINTS ─────────────────────────────────────────────────────
  function _showHint(stepIdx) {
    if (!_currentQ) return;
    const step = _currentQ.steps[stepIdx];
    if (!step) return;

    _hintLevel[stepIdx] = (_hintLevel[stepIdx] || 0) + 1;
    const level = _hintLevel[stepIdx];

    const box  = document.getElementById(`stepHintBox_${stepIdx}`);
    const link = document.getElementById(`stepHintLink_${stepIdx}`);
    if (!box) return;
    box.style.display = 'block';

    const hints = [step.hint1, step.hint2, step.hint3];
    box.innerHTML = `💡 <strong>Hint ${level}:</strong> ${hints[Math.min(level, 3) - 1] || step.hint3}`;

    if (level === 1 && link)      link.textContent = 'Still stuck — next hint';
    else if (level === 2 && link) link.textContent = 'Show me the full method';
    else if (link)                link.style.display = 'none';

    if (level === 1) _setTutorBar("Good — using hints is smart, not weak.", false);
    if (_stepResults[stepIdx] === null) _stepResults[stepIdx] = 'hinted';
    _offerAnswer(stepIdx);
    _saveProgress();
  }

  // ── COMPLETE QUESTION (lesson & test mode) ────────────────────
  function _completeQuestion() {
    document.getElementById('mathsQProgress')?.remove();

    if (_testMode) {
      // MATHS_INPUT_FIXES: the statements' worked answers, now the question is done.
      if (MATHS_INPUT_FIXES) document.querySelectorAll('.maths-step-reveal').forEach(el => { el.style.display = ''; });
      // Test scoring: first-attempt-correct steps only
      const skipCount    = (_currentQ?.steps || []).filter(s => s.checkType === 'skip').length;
      const stepsTotal   = (_currentQ?.steps.length || 0) - skipCount;
      const stepsCorrect = _stepResults.filter(r => r === true).length;
      _testResults.push({ stepsTotal, stepsCorrect });
      _saveProgress();   // question done: coming back goes to the next one

      const topicCode = _sessionTopic;
      const t = _syllabus?.topics?.[topicCode];
      const isLast = _testQIdx >= _testQuestions.length - 1;

      const completeEl = document.getElementById('mathsQComplete');
      if (completeEl) {
        const sa = _currentQ?.sampleAnswer;
        completeEl.style.display = 'block';
        completeEl.innerHTML = `
          <div class="maths-q-complete">
            <div class="mqc-icon">${isLast ? '🏁' : '✅'}</div>
            <div class="mqc-text">${isLast ? 'Last question done!' : `Question ${_testQIdx + 1} complete`}</div>
            ${sa ? `
            <div style="margin:0.65rem 0 0.1rem">
              <button class="btn" style="font-size:0.8rem;padding:0.35rem 0.75rem"
                onclick="Maths._toggleSampleAnswer(this)">📚 See sample answer</button>
              <div id="mathsSampleBox" style="display:none;margin-top:0.5rem;padding:0.75rem;
                background:var(--s2);border-radius:10px;border:1px solid var(--border2)"></div>
            </div>` : ''}
            <div class="mqc-actions">
              <button class="btn pri"
                onclick="Maths._nextTestQuestion('${topicCode}','${(t?.name || '').replace(/'/g,"\\'")}')">
                ${isLast ? 'See my result →' : 'Next question →'}
              </button>
            </div>
          </div>`;
      }
    } else {
      // Lesson mode
      const topicCode  = _sessionTopic;
      const subtopicId = _sessionSubtopic;

      const attempted = Store.get(K.attempted) || {};
      attempted[subtopicId] = true;
      Store.set(K.attempted, attempted);
      _clearProgress();

      const celebrations = [
        "That's it — all steps done. Nice work.",
        "Done. You worked through every step. That's the whole point.",
        "All through. That's the method — own it.",
      ];
      _setTutorBar(celebrations[Math.floor(Math.random() * celebrations.length)], false);

      const completeEl = document.getElementById('mathsQComplete');
      if (completeEl) {
        const sa = _currentQ?.sampleAnswer;
        completeEl.style.display = 'block';
        completeEl.innerHTML = `
          <div class="maths-q-complete">
            <div class="mqc-icon">✅</div>
            <div class="mqc-text">Question complete</div>
            ${sa ? `
            <div style="margin:0.65rem 0 0.1rem">
              <button class="btn" style="font-size:0.8rem;padding:0.35rem 0.75rem"
                onclick="Maths._toggleSampleAnswer(this)">📚 See sample answer</button>
              <div id="mathsSampleBox" style="display:none;margin-top:0.5rem;padding:0.75rem;
                background:var(--s2);border-radius:10px;border:1px solid var(--border2)"></div>
            </div>` : ''}
            <div class="mqc-actions">
              <button class="btn pri"
                onclick="Maths._startQuestion('${subtopicId}','','${topicCode}')">
                Another question
              </button>
              <button class="btn" onclick="Maths._showTopic('${topicCode}')">← Back to topic</button>
              <button class="btn" onclick="Maths._endSession()">I'm done for now</button>
            </div>
          </div>`;
      }
    }
  }

  // ── Sample answer toggle ──────────────────────────────────────
  function _toggleSampleAnswer(btn) {
    const box = document.getElementById('mathsSampleBox');
    if (!box) return;

    if (box.style.display === 'none') {
      box.style.display = '';
      if (btn) btn.textContent = '📚 Hide sample answer';

      const sa = _currentQ?.sampleAnswer;
      if (!sa) {
        box.innerHTML = '<p style="color:var(--muted);font-size:0.84rem">No sample answer available.</p>';
        return;
      }

      const badge = (label, bg) =>
        `<span style="display:inline-block;font-size:0.71rem;font-weight:700;padding:0.12rem 0.55rem;
          border-radius:12px;background:${bg};color:var(--k-ffffff, #fff);margin-bottom:0.3rem">${label}</span>`;

      box.innerHTML = `
        <p style="font-size:0.76rem;font-weight:700;color:var(--blue);margin:0 0 0.6rem">SAMPLE ANSWERS</p>
        ${sa.grade4 ? `<div style="margin-bottom:0.65rem">
          ${badge('A basic answer (Grade 4)', 'var(--k-888888, #888)')}
          <p style="font-size:0.83rem;margin:0;line-height:1.6;color:var(--text)">${sa.grade4}</p>
        </div>` : ''}
        ${sa.grade6 ? `<div style="margin-bottom:0.65rem">
          ${badge('A good answer (Grade 6)', 'var(--k-3a8fc4, #3a8fc4)')}
          <p style="font-size:0.83rem;margin:0;line-height:1.6;color:var(--text)">${sa.grade6}</p>
        </div>` : ''}
        ${sa.grade8 ? `<div>
          ${badge('An excellent answer (Grade 8)', 'var(--k-2a7a52, #2a7a52)')}
          <p style="font-size:0.83rem;margin:0;line-height:1.6;color:var(--text)">${sa.grade8}</p>
        </div>` : ''}`;
    } else {
      box.style.display = 'none';
      if (btn) btn.textContent = '📚 See sample answer';
    }
  }

  // ── TUTOR BAR ─────────────────────────────────────────────────
  function _setTutorBar(text, highlight) {
    const bar    = document.getElementById('mathsTutorBar');
    const textEl = document.getElementById('mathsTutorText');
    if (!bar || !textEl) return;
    textEl.textContent = text;
    if (highlight) bar.classList.add('highlight');
    else           bar.classList.remove('highlight');
  }

  // ── ANSWER MATCHING ───────────────────────────────────────────
  // Bored-student tester fixes (2026-10-17), on by default; false keeps the old
  // behaviour. (1) a/b is read as a fraction and compared by value, so 5/3 is
  // accepted for 5/3 (defect 8). (2) When the prompt asks for a fraction and the
  // answer is one, a decimal is not marked: she is asked for a fraction. (3) An
  // answer with no number in it is not called wrong working: she is asked to
  // type just the number. (4) A finished step no longer offers a hint. (5) On a
  // narrow screen the worked example is a tab, not 'on the right'.
  const MATHS_INPUT_FIXES = true;
  const _NARROW = () => window.matchMedia && window.matchMedia('(max-width: 899px)').matches;
  function _fractionValue(str) {
    const m = String(str).replace(/\s+/g, '').replace(/−/g, '-').match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    return m && +m[2] !== 0 ? +m[1] / +m[2] : null;
  }
  // MATHS_INPUT_FIXES: a step that asks for the power of 10 (its answer is the power).
  function _wantsPower(step) {
    return /\b(?:the|correct) power of (?:10|ten)\b|\b10ⁿ|\benter n\b(?!\()/i.test(step.prompt || '');
  }
  const _SUPERS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  // "10^6", "10**6", "10^(-3)", "10⁶", "1 × 10^6" → the power; otherwise null.
  function _powerValue(str) {
    const t = String(str).replace(/\s+/g, '').replace(/[−–]/g, '-')
      .replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => _SUPERS[c]).join('')).replace(/\^\^/g, '^');
    const m = t.match(/^(?:\d+(?:\.\d+)?[×x*])?10(?:\^|\*\*)\(?(-?\d+)\)?$/i);
    return m ? +m[1] : null;
  }
  function _wantsFraction(step) {
    return !!(step.displayAnswer && step.displayAnswer.includes('/') && /fraction/i.test(step.prompt || ''));
  }
  // MATHS_INPUT_FIXES: what to type, when the box takes one form only.
  function _placeholder(step) {
    if (_wantsFraction(step)) return 'A fraction, like 5/3';
    if (_wantsPower(step)) return 'The power, e.g. 6 for 10⁶';
    return step.unit ? 'Answer' : 'Your answer…';
  }
  // Why an input could not be marked: '' if it can be marked, otherwise the message to show.
  function _inputProblem(raw, step) {
    if (!MATHS_INPUT_FIXES) return '';
    const str = raw.trim();
    if (_wantsFraction(step) && _fractionValue(str) === null && !isNaN(parseFloat(str.replace(/,/g, '')))) return 'Give this one as a fraction, like 5/3.';
    if (_fractionValue(str) === null && isNaN(parseFloat(str.replace(/,/g, '').replace(/[£%\s]/g, '')))) return 'Type just your answer as a number, like 15.';
    return '';
  }

  function _matchAnswer(raw, step) {
    const str = raw.trim();
    if (MATHS_INPUT_FIXES) {
      const f = _fractionValue(str);
      if (f !== null) return Math.abs(f - step.answer) <= (step.tolerance ?? 0.005) + 1e-9;
      if (_wantsFraction(step)) return false;
      const pw = _wantsPower(step) ? _powerValue(str) : null;
      if (pw !== null && (Math.abs(pw - step.answer) <= (step.tolerance ?? 0.005) || Math.abs(Math.pow(10, pw) - step.answer) <= (step.tolerance ?? 0.005))) return true;
    }

    // If the step has a displayAnswer containing '/', accept fraction string too
    if (step.displayAnswer && step.displayAnswer.includes('/') && str === step.displayAnswer) {
      return true;
    }

    const num = parseFloat(str.replace(/,/g,'').replace(/[£%\s]/g,''));
    if (isNaN(num)) return false;

    const tol = (step.tolerance ?? 0.005);
    return Math.abs(num - step.answer) <= tol;
  }

  // ── TOPIC TEST ────────────────────────────────────────────────
  function _startTest(topicCode, topicName) {
    const questions = MathsQuestions.getTestQuestions(topicCode);
    if (!questions.length) {
      document.getElementById('main').innerHTML = `
        <div style="max-width:480px">
          <div class="topic-header"><button class="back-btn" onclick="Maths._showTopic('${topicCode}')">← Back</button><h2>Topic test</h2></div>
          <p style="color:var(--muted);padding:1rem 0">No test questions are available for this topic yet. Check back soon.</p>
        </div>`;
      return;
    }
    _testMode      = true;
    _testQuestions = questions;
    _testQIdx      = 0;
    _testResults   = [];
    _sessionTopic  = topicCode;
    _progressExtra = { topicName };
    _renderTestQuestion(topicCode, topicName);
  }

  // restore: saved progress to resume this question at (MATHS_INPUT_FIXES).
  function _renderTestQuestion(topicCode, topicName, restore) {
    if (_testQIdx >= _testQuestions.length) {
      _finishTest(topicCode, topicName);
      return;
    }

    const q = _testQuestions[_testQIdx];
    _currentQ    = q;
    if (restore) _restoreState(restore);
    else {
      _currentStep = 0;
      _hintLevel   = {};
      _stepResults = new Array(q.steps.length).fill(null);
    }
    // MATHS_INPUT_FIXES: no worked example in a scored test (it stays in practice).
    const showExample = !MATHS_INPUT_FIXES;

    const dots = _testQuestions.map((_, i) => {
      const cls = i < _testQIdx ? 'done' : i === _testQIdx ? 'current' : '';
      return `<div class="maths-test-dot ${cls}"></div>`;
    }).join('');

    const stepsHtml = q.steps.map((s, i) => _buildStepHtml(s, i, i === _currentStep)).join('');
    const egSteps   = (q.workedExample?.steps || [])
      .map(s => `<div class="maths-eg-step">${s}</div>`).join('');

    document.getElementById('main').innerHTML = `
      <div class="maths-q-page" id="mathsQPage">
        ${showExample ? `<div class="maths-tabs">
          <button type="button" class="maths-tab active" id="tabQ"  onclick="Maths._switchTab('question')">Question</button>
          <button type="button" class="maths-tab"        id="tabEg" onclick="Maths._switchTab('example')">Worked example</button>
        </div>` : ''}
        <div class="maths-tutor-bar" id="mathsTutorBar">
          <span class="mtb-icon">📝</span>
          <span class="mtb-text" id="mathsTutorText">
            Topic test · question ${_testQIdx + 1} of ${_testQuestions.length}
          </span>
          <div class="maths-test-progress" style="margin-left:auto">${dots}</div>
        </div>
        <div class="maths-split">
          <div class="maths-q-panel" id="mathsQPanel"${showExample ? '' : ' style="width:100%;border-right:none"'}>
            <div>
              <div class="maths-q-header">
                <span class="maths-q-topic-tag">${topicName} test</span>
                <span class="maths-q-marks">${_marksLabel(q)}</span>
              </div>
              <div class="maths-q-text">${q.question}</div>
            </div>
            <div id="mathsSteps">${stepsHtml}</div>
            <div id="mathsQComplete" style="display:none"></div>
            <div class="maths-q-progress" id="mathsQProgress">
              <div class="maths-q-progress-label">Step <span id="mathsStepCount">1</span> of ${q.steps.length}</div>
              <div class="maths-progress-bar">
                <div class="maths-progress-fill" id="mathsStepBar" style="width:0%"></div>
              </div>
            </div>
          </div>
          ${showExample ? `<div class="maths-eg-panel">
            <div class="maths-eg-label">Worked example</div>
            <div class="maths-eg-subtitle">Different numbers, same method</div>
            <div class="maths-eg-q">${q.workedExample?.question || ''}</div>
            <div class="maths-eg-steps">${egSteps}</div>
          </div>` : ''}
        </div>
      </div>`;
    if (restore) _restoreSteps(`Topic test · question ${_testQIdx + 1} of ${_testQuestions.length}`);
    _saveProgress();
  }

  function _nextTestQuestion(topicCode, topicName) {
    _testQIdx++;
    if (_testQIdx >= _testQuestions.length) _finishTest(topicCode, topicName);
    else _renderTestQuestion(topicCode, topicName);
  }

  function _finishTest(topicCode, topicName) {
    _testMode = false;
    _clearProgress('test');

    const totalSteps   = _testResults.reduce((s, r) => s + r.stepsTotal, 0);
    const correctSteps = _testResults.reduce((s, r) => s + r.stepsCorrect, 0);
    const pct          = totalSteps > 0 ? Math.round((correctSteps / totalSteps) * 100) : 0;

    const badges       = Store.get(K.badges) || {};
    const alreadyEarned = badges[topicCode]?.earned;
    const badgeEarned  = pct >= 80 && !alreadyEarned;

    // Cooldown on fail/near-miss
    if (pct < 80) {
      const cool = Store.get(K.testCool) || {};
      cool[topicCode] = _localDate();
      Store.set(K.testCool, cool);
    }

    let tutorMsg;
    if (pct >= 90)      tutorMsg = "That's an excellent result. Badge earned. Silver would be proud.";
    else if (pct >= 80) tutorMsg = "Good work — that's a solid pass. Badge unlocked.";
    else if (pct >= 70) tutorMsg = "Close — just below the badge threshold. Have another look at the topics you found tricky, then retake.";
    else                tutorMsg = "Not there yet, but you've identified exactly what needs work. That's the point of the test. Go back to the sub-topics that caught you out.";

    const colour = pct >= 80 ? 'var(--green)' : pct >= 70 ? 'var(--amber)' : 'var(--red)';

    document.getElementById('main').innerHTML = `
      <div style="max-width:540px">
        <div class="topic-header" style="margin-bottom:1rem">
          <button class="back-btn" onclick="Maths._showTopic('${topicCode}')">← Back to topic</button>
          <h2>${topicName} — Result</h2>
        </div>
        <div class="maths-summary-card">
          <div style="font-size:3rem;text-align:center;margin-bottom:0.5rem">${pct >= 80 ? '🏅' : pct >= 70 ? '📊' : '📖'}</div>
          <div style="font-size:2rem;font-weight:800;text-align:center;color:${colour};margin-bottom:0.35rem">${pct}%</div>
          <div style="font-size:0.85rem;color:var(--muted);text-align:center;margin-bottom:1.25rem">
            ${correctSteps} of ${totalSteps} steps correct on first attempt
          </div>
          <p style="font-size:0.95rem;line-height:1.75;color:var(--muted)">${tutorMsg}</p>
        </div>
        <div style="margin-top:1rem;display:flex;gap:0.6rem;flex-wrap:wrap">
          ${badgeEarned ? `<button class="btn pri" onclick="Maths._showBadgeUnlock('${topicCode}')">🏅 Claim your badge</button>` : ''}
          <button class="btn" onclick="Maths._showTopic('${topicCode}')">Back to topic</button>
          ${pct < 80 ? `<button class="btn" onclick="Maths._startTest('${topicCode}','${topicName.replace(/'/g,"\\'")}')">Retake test</button>` : ''}
        </div>
      </div>`;
  }

  // ── BADGE UNLOCK ──────────────────────────────────────────────
  function _showBadgeUnlock(topicCode) {
    const t = _syllabus?.topics?.[topicCode];
    if (!t) return;

    const badges = Store.get(K.badges) || {};
    badges[topicCode] = { earned: true, date: _localDate() };
    Store.set(K.badges, badges);

    const overlay = document.createElement('div');
    overlay.className = 'maths-badge-overlay';
    overlay.id = 'mathsBadgeOverlay';
    overlay.innerHTML = `
      <div class="maths-badge-box">
        <svg class="maths-badge-svg" width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" fill="var(--k-f5b800-12, rgba(245,184,0,0.12))" stroke="var(--k-f5b800, #f5b800)" stroke-width="4"/>
          <circle cx="60" cy="60" r="42" fill="var(--k-f5b800-08, rgba(245,184,0,0.08))" stroke="var(--k-f5b800-45, rgba(245,184,0,0.45))" stroke-width="2"/>
          <text x="60" y="56" text-anchor="middle" font-size="30">🏅</text>
          <text x="60" y="80" text-anchor="middle" font-size="10" font-weight="700"
            fill="var(--k-f5b800, #f5b800)" font-family="Inter,sans-serif" letter-spacing="1.5">MASTER</text>
        </svg>
        <div class="maths-badge-name">${t.name}</div>
        <div class="maths-badge-sub">You scored 80%+ on the ${t.name} topic test.</div>
        <div class="maths-badge-actions">
          <button class="btn pri" onclick="Maths._saveBadge('${topicCode}')">🏅 Save badge</button>
          <button class="btn" onclick="document.getElementById('mathsBadgeOverlay')?.remove();Maths._showTopic('${topicCode}')">Back to topic</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
  }

  function _saveBadge(topicCode) {
    document.getElementById('mathsBadgeOverlay')?.remove();
    _showTopic(topicCode);
  }

  // ── SESSION SUMMARY ───────────────────────────────────────────
  function _endSession() {
    const warmup    = Store.get('maths_warmup_today') || {};
    const topicCode = _sessionTopic;
    const t         = _syllabus?.topics?.[topicCode];

    const stepsTotal   = _stepResults.filter(r => r !== null && r !== 'statement').length;
    const stepsCorrect = _stepResults.filter(r => r === true).length;
    const hintsUsed    = Object.values(_hintLevel).reduce((s, v) => s + v, 0);
    const mins         = Math.round((Date.now() - (_sessionStart || Date.now())) / 60000);

    // Natural language paragraph
    let msg = '';
    if (warmup.score !== undefined) {
      const w = warmup.score;
      msg += `Warm-up: ${w} out of 5${w >= 4 ? ' — solid start' : w >= 3 ? '' : ' — tricky one'}. `;
    }
    if (t) {
      msg += `You worked on ${t.name}`;
      if (_sessionSubtopic) {
        const st = (t.subtopics || []).find(s => s.id === _sessionSubtopic);
        if (st) msg += ` — specifically ${st.name}`;
      }
      msg += '. ';
    }
    if (stepsTotal > 0) {
      msg += `${stepsCorrect} of ${stepsTotal} steps correct first time. `;
      if (stepsCorrect < stepsTotal) {
        msg += `Worth revisiting the steps that tripped you up. `;
      }
    }
    if (hintsUsed > 0) msg += `You used ${hintsUsed} hint${hintsUsed !== 1 ? 's' : ''} — that's exactly what they're there for. `;
    msg += `Session: ${mins} minute${mins !== 1 ? 's' : ''}. `;

    const closings = [
      "Good session. See you next time.",
      "That's progress. Come back tomorrow.",
      "Every session moves the needle.",
    ];
    msg += closings[Math.floor(Math.random() * closings.length)];

    // Persist
    const sessions = Store.get(K.sessions) || [];
    sessions.unshift({
      date: _localDate(), subject: 'maths', topic: topicCode,
      subtopic: _sessionSubtopic, warmup_score: warmup.score,
      warmup_level: warmup.level, steps_total: stepsTotal,
      steps_correct_first_attempt: stepsCorrect,
      hints_used: hintsUsed, duration_minutes: mins,
    });
    if (sessions.length > 20) sessions.length = 20;
    Store.set(K.sessions, sessions);

    document.getElementById('main').innerHTML = `
      <div class="maths-summary" style="max-width:560px">
        <div class="topic-header" style="margin-bottom:1rem">
          <button class="back-btn" onclick="Maths._showHome()">← Topics</button>
          <h2>Session complete</h2>
        </div>
        <div class="maths-summary-card"><p>${msg}</p></div>
        <div style="margin-top:1rem;display:flex;gap:0.6rem;flex-wrap:wrap">
          <button class="btn pri" onclick="Maths._showHome()">Back to Maths</button>
          <button class="btn" onclick="showSubjectPicker()">Choose another subject</button>
        </div>
      </div>`;
  }

  // ── PUBLIC ────────────────────────────────────────────────────
  return {
    open,
    _showHome,
    _showTopic,
    _selectSubtopic,
    _startQuestion,
    _showLesson,
    _renderLessonSlide,
    _lessonNext,
    _lessonPrev,
    _checkStep,
    _skipStep,
    _showAnswer,
    _resumeTest,
    savedTestSummary,
    resumeTestFromHome,
    MATHS_INPUT_FIXES,
    _showHint,
    _switchTab,
    _startTest,
    _nextTestQuestion,
    _showBadgeUnlock,
    _saveBadge,
    _endSession,
    _completeQuestion,
    _renderTestQuestion,
    _finishTest,
    _toggleSampleAnswer,
  };

})();
