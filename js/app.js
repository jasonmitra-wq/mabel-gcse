/* ============================================================
   APP.JS — Main controller: home, routing, dashboard, AI calls
   ============================================================ */

// Bored-student tester layout fixes (2026-10-17): turns on the ".ui-fix" rules
// at the end of css/style.css (phone header). false keeps the old layout.
const UI_FIXES = true;
if (UI_FIXES) document.documentElement.classList.add('ui-fix');

// ── AI API ────────────────────────────────────────────────────
const AI = (() => {
  let _queue = Promise.resolve();
  const _KEY_STORE = 'mabel_api_key';

  function getKey()   { return localStorage.getItem(_KEY_STORE) || ''; }
  function saveKey(k) { localStorage.setItem(_KEY_STORE, k.trim()); }
  function clearKey() { localStorage.removeItem(_KEY_STORE); }
  function hasKey()   { return !!getKey(); }

  // CONNECTION_FIX (2026-12-22): a dropped connection is said out loud and given up on sooner.
  // It tries 3 times, 2 s apart (was 5 times, 3 s apart); a call made while the connection is
  // still down tries once. A request that hangs is stopped. false = as before.
  const CONNECTION_FIX = true;
  const RETRIES = 2, RETRY_WAIT = 2000, STILL_DOWN = 20000;
  let _downAt = 0;
  const _isDown = () => CONNECTION_FIX && Date.now() - _downAt < STILL_DOWN;
  const _limit = tokens => (tokens || 2000) <= 600 ? (_isDown() ? 8000 : 15000) : (_isDown() ? 20000 : 60000);
  function _sayDropped() {
    document.querySelectorAll('.askme-a-bubble.loading').forEach(el => { el.textContent = 'The connection has dropped. Trying again…'; });
  }

  async function _call(sys, user, tokens, attempt = 0, params = null) {
    const key = getKey();
    if (!key) throw new Error('NO_KEY');
    const MAX = 4;
    const wasDown = _isDown();
    const stop = CONNECTION_FIX ? new AbortController() : null;
    const timer = stop ? setTimeout(() => stop.abort(), _limit(tokens)) : null;
    try {
      const resp = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        ...(stop ? { signal: stop.signal } : {}),
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          ...(params || {}),
          max_tokens: tokens || 2000,
          system: sys,
          messages: [{ role: 'user', content: user }]
        })
      });

      _downAt = 0;
      if ((resp.status === 429 || resp.status === 529) && attempt < MAX) {
        await new Promise(r => setTimeout(r, 4000 * Math.pow(2, attempt)));
        return _call(sys, user, tokens, attempt + 1, params);
      }
      if (resp.status === 401) throw new Error('BAD_KEY');
      if (!resp.ok) throw new Error(resp.status);

      const data = await resp.json();
      await new Promise(r => setTimeout(r, 600));
      return data.content.filter(b => b.type === 'text').map(b => b.text).join('');
    } catch(e) {
      if (e.message === 'NO_KEY' || e.message === 'BAD_KEY') throw e;
      if (CONNECTION_FIX && !String(e.message).match(/^\d\d\d$/)) {
        const hung = !!stop && stop.signal.aborted;
        _downAt = Date.now();
        _sayDropped();
        // One more round of waiting would not help if it was already down, or the request hung.
        if (hung || attempt >= RETRIES || (attempt === 0 && wasDown)) throw hung ? new TypeError('Failed to fetch') : e;
        await new Promise(r => setTimeout(r, RETRY_WAIT));
        return _call(sys, user, tokens, attempt + 1, params);
      }
      if (attempt < MAX && !String(e.message).match(/^[45]\d\d$/)) {
        await new Promise(r => setTimeout(r, 3000));
        return _call(sys, user, tokens, attempt + 1, params);
      }
      throw e;
    } finally { clearTimeout(timer); }
  }

  // .catch first: a rejected call must not poison the queue for every call after it.
  // params: model fields that replace the default model (the AI lesson passes
  // TeachCore.tutorParams()); without them the request is as before.
  function call(sys, user, tokens, params) {
    _queue = _queue.catch(() => {}).then(() => _call(sys, user, tokens, 0, params));
    return _queue;
  }

  function callMultimodal(sys, contentBlocks, tokens) {
    _queue = _queue.catch(() => {}).then(() => _call(sys, contentBlocks, tokens));
    return _queue;
  }

  return { call, callMultimodal, hasKey, saveKey, clearKey, getKey };
})();

// ── State ──────────────────────────────────────────────────────
let _syllabus       = null;
let _progress       = null;
let _activeSubject  = 'biology';

// ── Boot ───────────────────────────────────────────────────────
async function boot() {
  _progress = Store.getProgress();

  // Load syllabus
  try {
    const res  = await fetch('data/biology-syllabus.json');
    _syllabus  = await res.json();
  } catch(e) {
    document.getElementById('main').innerHTML = `
      <div class="empty-state">
        <div class="es-icon">⚠️</div>
        <h3>Could not load syllabus</h3>
        <p>Make sure you're running this from a web server, not a local file.</p>
      </div>`;
    return;
  }

  const last = _progress.lastPosition;
  showHome(!!last?.subtopicId);
}

// ── TUTOR GREETING ────────────────────────────────────────────
// pet: first interest (shown only if interest[0] is set).
// text can be a string or a function; functions receive (petName, hobby).
const _GREETINGS = [
  { text: "Right. Let's get something done today.",                                          pet: false },
  { text: (pet) => `Good to see you. ${pet} better not be sitting on your notes again.`,    pet: true  },
  { text: "Pick up where you left off — you were doing well.",                               pet: false },
  { text: "Small sessions add up. Let's do one now.",                                        pet: false },
  { text: "Every topic you cover today is one less thing to worry about in June.",           pet: false },
  { text: "Back again. Good. Consistency beats cramming every time.",                        pet: false },
  { text: "You're building something here. Keep going.",                                     pet: false },
  { text: "Even 20 minutes today makes a difference. Let's start.",                         pet: false },
  { text: "The exam doesn't know you revised last week. It only knows today.",               pet: false },
  { text: "Come on then. Pick a topic.",                                                     pet: false },
];

function _pickGreeting() {
  const interests  = Store.getInterests();
  const petName    = interests[0] || null;
  const petKnown   = !!petName;
  const lastIdx    = Store.get('ui_lastGreeting') ?? -1;
  const pool = _GREETINGS
    .map((g, i) => ({ ...g, i }))
    .filter(g => g.i !== lastIdx && (!g.pet || petKnown));
  const eligible = pool.length ? pool : _GREETINGS.map((g, i) => ({ ...g, i })).filter(g => !g.pet || petKnown);
  const pick = eligible[Math.floor(Math.random() * eligible.length)];
  Store.set('ui_lastGreeting', pick.i);
  const text = typeof pick.text === 'function' ? pick.text(petName) : pick.text;
  return text;
}

// ── HOME ───────────────────────────────────────────────────────
function showHome(hasSaved) {
  _progress = Store.getProgress();
  const last        = _progress.lastPosition;
  const coveredCount = Object.keys(_progress.covered || {}).length;
  const _homeDeck   = Store.getDeck();
  const deckSize    = _homeDeck.length;
  const _homeToday  = new Date().toISOString();
  const dueCount    = _homeDeck.filter(c => !c.nextReview || c.nextReview <= _homeToday).length;
  const errorLog    = Store.getErrorLog();
  const errorCount  = Object.keys(errorLog).length;
  const sessions    = Store.getSessions();
  const lastSession = sessions[0];

  // Global mastery
  const _deckGood    = _homeDeck.filter(c => c.difficulty === 'good' || c.difficulty === 'easy' || c.status === 'known').length;
  const globalMastery = _homeDeck.length > 0 ? Math.round((_deckGood / _homeDeck.length) * 100) : null;
  const _dbPct    = globalMastery ?? 0;
  const _dbPhase  = coveredCount === 0 ? "Nothing secured yet — let's start"
    : _dbPct <= 30 ? 'Building foundations'
    : _dbPct <= 60 ? 'Getting there'
    : _dbPct <= 80 ? 'Most of it covered'
    : 'Nearly exam-ready';
  const _dbBarCol = _dbPct >= 80 ? 'var(--k-52c97a, #52C97A)' : _dbPct >= 71 ? 'var(--k-4ecfaa, #4ecfaa)' : _dbPct >= 41 ? 'var(--k-e8a040, #e8a040)' : 'var(--k-e05252, #E05252)';

  App.setStage('Home');
  window.scrollTo(0, 0);   // a new screen opens at its top (site test 2026-10-26: the heading was under the top bar)
  document.getElementById('hdrTopic').style.display = 'none';
  document.getElementById('hdrScore').style.display = 'none';

  // The simple home closes the panels itself, at once. This timer could shut a
  // lesson she opened straight after coming home (found 2026-12-22).
  if (!(typeof HS !== 'undefined' && HS.simple)) {
    const _lp = document.getElementById('lessonPanel');
    _lp.style.transition = 'transform 0.32s cubic-bezier(0.4,0,0.2,1)';
    _lp.style.transform = 'translateX(100vw)';
    setTimeout(() => { _lp.style.cssText = ''; _lp.classList.remove('open'); }, 340);
    document.getElementById('qPanel').classList.remove('open');
  }

  const streak = Store.getStreak();
  const streakHtml = streak.currentStreak >= 2
    ? `<div style="font-size:0.85rem;color:var(--amber);margin-top:0.5rem;font-weight:600">${streak.currentStreak} day streak 🔥</div>`
    : '';

  // Maths fixes (js/maths.js MATHS_INPUT_FIXES): a topic test left part-way gets
  // its own resume card, and "Pick up where you left off" is only said when a
  // resume card is on the page.
  const mathsFix  = typeof Maths !== 'undefined' && Maths.MATHS_INPUT_FIXES;
  const mathsTest = mathsFix ? Maths.savedTestSummary() : null;
  let greeting = _pickGreeting();
  if (mathsFix && !(last?.subtopicId && last?.subtopicName) && !mathsTest && /^Pick up where you left off/.test(greeting)) {
    greeting = "Small sessions add up. Let's do one now.";
  }

  // The Home School look has its own home screen (js/home-school.js, flag HOME_SCHOOL).
  if (typeof HS !== 'undefined' && HS.on) {
    HS.home({ last, greeting, mathsTest, dueCount, errorCount, streak: streak.currentStreak });
    return;
  }

  // ── Continue card ───────────────────────────────────────────
  let continueHtml = '';
  if (last?.subtopicId && last?.subtopicName && Ready.lesson(last.subtopicId, last.subject || 'biology')) {
    const subj = last.subject ? (last.subject.charAt(0).toUpperCase() + last.subject.slice(1)) : 'Biology';
    const code = last.topicCode ? ` · ${last.topicCode}` : '';
    const safeName = last.subtopicName.replace(/'/g, "\\'");
    const safeCode = (last.topicCode || '').replace(/'/g, "\\'");
    const safeSubj = (last.subject || 'biology').replace(/'/g, "\\'");
    continueHtml = `
      <div class="home-continue" onclick="Lessons.open('${last.subtopicId}','${safeName}','${safeCode}','${safeSubj}')">
        <div class="home-continue-play">▶</div>
        <div class="home-continue-body">
          <div class="home-continue-label">Pick up where you left off</div>
          <div class="home-continue-title">${last.subtopicName}</div>
          <div class="home-continue-meta">${subj}${code}</div>
        </div>
        <button class="btn pri" style="flex-shrink:0;white-space:nowrap" onclick="event.stopPropagation();Lessons.open('${last.subtopicId}','${safeName}','${safeCode}','${safeSubj}')">Resume →</button>
      </div>`;
  }

  if (mathsTest) {
    const name = mathsTest.topicName ? ` · ${mathsTest.topicName}` : '';
    continueHtml += `
      <div class="home-continue" onclick="Maths.resumeTestFromHome()">
        <div class="home-continue-play">▶</div>
        <div class="home-continue-body">
          <div class="home-continue-label">Carry on your topic test</div>
          <div class="home-continue-title">Question ${mathsTest.question} of ${mathsTest.total}</div>
          <div class="home-continue-meta">Maths${name}</div>
        </div>
        <button class="btn pri" style="flex-shrink:0;white-space:nowrap" onclick="event.stopPropagation();Maths.resumeTestFromHome()">Resume →</button>
      </div>`;
  }

  // ── Last session label ──────────────────────────────────────
  let lastLabel = 'No sessions yet';
  if (lastSession?.startedAt) {
    const d = new Date(lastSession.startedAt);
    const diff = Math.floor((Date.now() - d) / 86400000);
    lastLabel = diff === 0 ? 'Last: today' : diff === 1 ? 'Last: yesterday' : `Last: ${diff} days ago`;
  }

  // ── Render ──────────────────────────────────────────────────
  document.getElementById('main').innerHTML = `
    <div class="home-hero">
      <h1>${Store.getChildName()}'s GCSE Tutor</h1>
      <p>Everything you need to do well in your exams.</p>
      ${streakHtml}
    </div>
    <p style="font-size:16px;color:var(--k-f5f0e8-70, rgba(245,240,232,0.7));margin:0.1rem 0 1.1rem;line-height:1.6;font-style:italic">${greeting}</p>

    ${continueHtml}

    <div class="home-main-grid">
      <div class="home-main-tile" onclick="showSubjectPicker()">
        <div style="width:30px;height:30px;display:grid;grid-template-columns:1fr 1fr;gap:3px;margin-bottom:0.5rem">
          <div style="background:var(--k-4ecfaa, #4ecfaa);border-radius:3px"></div>
          <div style="background:var(--k-e8a040, #e8a040);border-radius:3px"></div>
          <div style="background:var(--k-c77dff, #c77dff);border-radius:3px"></div>
          <div style="background:var(--k-6bcb77, #6bcb77);border-radius:3px"></div>
        </div>
        <div style="font-size:17px;font-weight:700;margin-bottom:0.3rem">Revise a topic</div>
        <div style="font-size:14px;color:var(--muted);line-height:1.5">Pick a subject & topic. Read, learn, write it down.</div>
        <div id="homeSubjectLine" style="font-size:13px;color:var(--muted);margin-top:auto;padding-top:0.85rem">${SHADE_UNREADY ? (Ready.loaded ? _homeSubjectLine() : '') : 'Biology · Chemistry · Physics · Geography · Sociology &nbsp;→'}</div>
      </div>
      <div class="home-main-tile" onclick="showTestPrep()">
        <div style="font-size:1.6rem;margin-bottom:0.5rem">🎯</div>
        <div style="font-size:17px;font-weight:700;margin-bottom:0.3rem">Getting ready for a test?</div>
        <div style="font-size:14px;color:var(--muted);line-height:1.5">Tell me what's coming up and I'll help you focus.</div>
        <div style="font-size:13px;color:var(--amber);font-weight:600;margin-top:auto;padding-top:0.85rem">Plan a session →</div>
      </div>
    </div>

    <div class="home-stat-row">
      <div class="home-stat-tile" onclick="showDashboard()">
        <div style="font-size:1.1rem;margin-bottom:0.25rem">📊</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:0.2rem">Dashboard</div>
        <div style="font-size:12px;color:var(--amber);font-weight:600">${_dbPhase}</div>
        <div style="height:4px;background:var(--k-ffffff-10, rgba(255,255,255,0.1));border-radius:2px;overflow:hidden;margin-top:0.4rem">
          ${_dbPct > 0 ? `<div style="height:100%;width:${_dbPct}%;background:${_dbBarCol};border-radius:2px"></div>` : ''}
        </div>
        <div style="font-size:11px;color:var(--muted);margin-top:0.3rem">${_dbPct}% across all subjects</div>
      </div>

      <div class="home-stat-tile" onclick="showCardDeck()">
        ${dueCount > 0 ? `<div style="font-size:0.58rem;font-weight:700;letter-spacing:0.1em;color:var(--muted);text-transform:uppercase;margin-bottom:0.3rem">Spaced repetition</div>` : ''}
        <div style="font-size:1.1rem;margin-bottom:0.25rem">🃏</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:0.2rem">Card deck</div>
        <div style="font-size:12px;color:var(--muted)">${dueCount > 0 ? `${dueCount} cards due — five minutes will do.` : deckSize > 0 ? `${deckSize} cards saved` : 'No cards yet'}</div>
        ${dueCount > 0 ? `<div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:0.5rem">
          <span style="background:var(--k-e8a040-15, rgba(232,160,64,0.15));border:1px solid var(--k-e8a040-35, rgba(232,160,64,0.35));color:var(--amber);border-radius:20px;padding:0.15rem 0.5rem;font-size:11px;font-weight:700">⏰ ${dueCount} due today</span>
          <span style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:1.4rem;font-weight:800">${dueCount}</span>
        </div>` : ''}
      </div>

      <div class="home-stat-tile" onclick="showErrorLog()">
        <div style="font-size:1.1rem;margin-bottom:0.25rem">${errorCount > 0 ? '❌' : '✅'}</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:0.2rem">Error log</div>
        <div style="font-size:12px;color:var(--muted)">Review missed questions</div>
        <div style="font-size:12px;font-weight:600;margin-top:0.35rem;color:${errorCount > 0 ? 'var(--amber)' : 'var(--green)'}">${errorCount > 0 ? errorCount + ' to review' : 'All clear'}</div>
      </div>

      <div class="home-stat-tile" onclick="showSessionHistory()">
        <div style="font-size:1.1rem;margin-bottom:0.25rem">📋</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:0.2rem">History</div>
        <div style="font-size:12px;color:var(--muted)">Past sessions</div>
        <div style="font-size:12px;color:var(--muted);margin-top:0.35rem">${lastLabel}</div>
      </div>

      ${typeof Glossary !== 'undefined' && Glossary.GLOSSARY_V3 ? `<div class="home-stat-tile" onclick="showWordsLearned()">
        <div style="font-size:1.1rem;margin-bottom:0.25rem">📚</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:0.2rem">Words I've learned</div>
        <div style="font-size:12px;color:var(--muted)">Every new word, by topic</div>
      </div>` : ''}
    </div>

    <div id="upcomingSection"></div>`;

  _renderUpcomingTests();
  // Part C: the open subjects need the syllabuses; fill the line once they are read.
  if (SHADE_UNREADY && !Ready.loaded) Ready.load().then(() => { const el = document.getElementById('homeSubjectLine'); if (el) el.innerHTML = _homeSubjectLine(); });
}

function _renderUpcomingTests() {
  const section = document.getElementById('upcomingSection');
  if (!section) return;

  try {
    const raw = Store.get('schedule');
    if (!raw) return;
    const parsed  = typeof raw === 'string' ? JSON.parse(raw) : raw;
    const tests   = Array.isArray(parsed) ? parsed : (parsed.tests || []);
    const today   = new Date(); today.setHours(0, 0, 0, 0);

    const upcoming = tests
      .filter(t => t.date)
      .map(t => ({ ...t, days: Math.ceil((new Date(t.date) - today) / 86400000) }))
      .filter(t => t.days >= 0 && t.days <= 30)
      .sort((a, b) => a.days - b.days)
      .slice(0, 3);

    if (!upcoming.length) return;

    let html = `<div style="margin-top:0.5rem">
      <div class="section-label">Coming up</div>`;

    upcoming.forEach((t, i) => {
      const isUrgent = t.days < 7;
      const urgBg    = isUrgent ? 'var(--k-ff6b6b-06, rgba(255,107,107,0.06))' : t.days < 21 ? 'var(--k-ffd93d-05, rgba(255,217,61,0.05))' : 'var(--k-6bcb77-05, rgba(107,203,119,0.05))';
      const urgBdr   = isUrgent ? 'var(--k-ff6b6b-25, rgba(255,107,107,0.25))' : t.days < 21 ? 'var(--k-ffd93d-25, rgba(255,217,61,0.25))' : 'var(--k-6bcb77-20, rgba(107,203,119,0.2))';
      const dayStr   = t.days === 0 ? 'today' : t.days === 1 ? 'tomorrow' : `${t.days} days away`;
      const topicStr = t.topic ? ` — ${t.topic}` : '';
      const chip     = isUrgent
        ? `<span class="chip chip-red">Soon!</span>`
        : t.days < 21
          ? `<span class="chip chip-gold">Coming up</span>`
          : `<span class="chip chip-green">Plenty of time</span>`;
      html += `<div onclick="_buildTestPlan(_scheduleTests[${i}] || {subject:'${(t.subject||'').replace(/'/g,"\\'")}',topic:'${(t.topic||'').replace(/'/g,"\\'")}',days:${t.days}})"
        style="background:${urgBg};border:1.5px solid ${urgBdr};border-radius:12px;padding:0.65rem 0.9rem;margin-bottom:0.4rem;cursor:pointer;display:flex;align-items:center;gap:0.75rem;transition:all 0.18s"
        onmouseover="this.style.transform='translateX(3px)'" onmouseout="this.style.transform=''">
        <div style="flex:1;min-width:0;font-weight:600;font-size:0.85rem">${t.subject}${topicStr} — ${dayStr}</div>
        ${chip}
      </div>`;
    });

    html += `</div>`;
    section.innerHTML = html;

    // Sync _scheduleTests so onclick refs work
    const today2 = new Date(); today2.setHours(0, 0, 0, 0);
    _scheduleTests = tests
      .filter(t => t.date)
      .map(t => {
        const d = new Date(t.date);
        const days = Math.ceil((d - today2) / 86400000);
        return { ...t, days, urgency: days < 7 ? 'urgent' : days < 21 ? 'soon' : 'ready', dateObj: d };
      })
      .filter(t => t.days >= 0)
      .sort((a, b) => a.days - b.days);

  } catch { /* silently ignore corrupt schedule data */ }
}

// pct: 0-100 or null. done/total optional — renders "3/8" fraction label when supplied.
function _masteryBar(pct, done, total) {
  if (pct === null || pct === undefined) return '';
  // Home School look: how far through is brass, never red; a low number is not a mistake.
  const fillCol  = (typeof HS !== 'undefined' && HS.on) ? 'var(--hs-gilt)' : pct >= 80 ? 'var(--k-52c97a, #52C97A)' : pct >= 71 ? 'var(--k-6bbde3, #6BBDE3)' : pct >= 41 ? 'var(--k-e8a838, #E8A838)' : 'var(--k-e05252, #E05252)';
  const labelCol = pct >= 80 ? 'var(--k-52c97a, #52C97A)' : pct >= 71 ? 'var(--k-6bbde3, #6BBDE3)' : pct >= 41 ? 'var(--k-e8a838, #E8A838)' : 'var(--muted)';
  const fill     = pct > 0
    ? `<div style="height:100%;width:${pct}%;background:${fillCol};border-radius:4px;transition:width 0.5s ease"></div>`
    : '';
  const label    = (done != null && total != null)
    ? `<span style="font-size:12px;color:${labelCol};font-weight:600;white-space:nowrap;flex-shrink:0">${done}/${total}</span>`
    : '';
  return `<div style="display:flex;align-items:center;gap:0.5rem;margin-top:4px">
    <div style="flex:1;height:8px;background:var(--k-ffffff-10, rgba(255,255,255,0.10));border-radius:4px;overflow:hidden">${fill}</div>
    ${label}
  </div>`;
}

// SVG circular progress arc — 40px, stroke-width 4, top-right of tile
function _masteryArc(pct) {
  const r = 18, circ = +(2 * Math.PI * r).toFixed(1);
  const filled = pct != null && pct > 0;
  const offset = filled ? +(circ * (1 - pct / 100)).toFixed(1) : circ;
  const stroke = pct == null ? 'none'
    : pct >= 71 ? 'var(--green)' : pct >= 41 ? 'var(--k-f59e0b, #f59e0b)' : 'var(--red)';
  return `<svg width="40" height="40" viewBox="0 0 40 40"
      style="position:absolute;top:12px;right:12px;flex-shrink:0;pointer-events:none">
    <circle cx="20" cy="20" r="${r}" fill="none" stroke="var(--border2)" stroke-width="4"/>
    ${filled ? `<circle cx="20" cy="20" r="${r}" fill="none"
      stroke="${stroke}" stroke-width="4"
      stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
      stroke-linecap="round" transform="rotate(-90 20 20)"/>` : ''}
  </svg>`;
}

// Padlock SVG for coming-soon tiles
function _lockIcon() {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="var(--muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
      style="position:absolute;top:14px;right:14px;pointer-events:none;opacity:0.5">
    <rect x="3" y="11" width="18" height="11" rx="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>`;
}

function _modeCard(icon, title, sub, extraClass, fn, pct) {
  const card = document.createElement('div');
  card.className = `mode-card ${extraClass}`;
  card.style.position = 'relative';
  // pct provided → arc replaces icon; otherwise fall back to icon
  const topEl = pct !== undefined
    ? _masteryArc(pct)
    : (icon ? `<span class="mc-icon">${icon}</span>` : '');
  card.innerHTML = `${topEl}<div class="mc-title">${title}</div><div class="mc-sub">${sub}</div>`;
  card.onclick = fn;
  return card;
}

// ── WHAT IS READY (brief docs/briefs/2026-11-26-name-and-shading.md, Part C) ──
// Flag SHADE_UNREADY, on: a lesson is ready when it is in TeachScript.SCRIPTED_LESSONS; a topic when
// all its subtopics are; a subject when at least one of its topics is. Maths is its own track and
// stays open. What isn't ready is greyed out and does not open (subject picker, topics, subtopics,
// Lessons.open, the Resume card, the glossary, "Words from earlier lessons", the test planner).
// The `available` field in data/*-syllabus.json is not changed. Off: every screen as before.
const SHADE_UNREADY = true;
const Ready = {
  on: SHADE_UNREADY,
  loaded: false,
  _topics: {},                       // subject → its syllabus topics, read once
  lesson(id, subject) {
    if (!SHADE_UNREADY || subject === 'maths') return true;
    return typeof TeachScript !== 'undefined' && TeachScript.SCRIPTED_LESSONS.includes(id);
  },
  topic(t, subject) {
    if (!SHADE_UNREADY || subject === 'maths') return true;
    const subs = (t && t.subtopics) || [];
    return subs.length > 0 && subs.every(st => Ready.lesson(st.id, subject));
  },
  subject(id) {
    if (!SHADE_UNREADY || id === 'maths') return true;
    return Object.values(Ready._topics[id] || {}).some(t => t.available !== false && Ready.topic(t, id));
  },
  _loading: null,
  load() {
    if (Ready.loaded) return Promise.resolve();
    return Ready._loading || (Ready._loading = Promise.all(READY_SUBJECTS.map(id =>
      fetch(`data/${id}-syllabus.json`).then(r => (r.ok ? r.json() : { topics: {} })).catch(() => ({ topics: {} }))
        .then(j => { Ready._topics[id] = (j && j.topics) || {}; })
    )).then(() => { Ready.loaded = true; }));
  },
};
const READY_SUBJECTS = ['biology', 'chemistry', 'physics', 'geography', 'sociology'];
const HOME_SUBJECTS  = [['biology', 'Biology'], ['chemistry', 'Chemistry'], ['physics', 'Physics'], ['maths', 'Maths'], ['geography', 'Geography'], ['sociology', 'Sociology']];
// The subject line on the home page's "Revise a topic" card: the open subjects only.
function _homeSubjectLine() {
  const all = HOME_SUBJECTS.filter(([id]) => !SHADE_UNREADY || Ready.subject(id)).map(([, l]) => l);
  return `${all.join(' · ')} &nbsp;→`;
}

// ── SUBJECT PICKER ─────────────────────────────────────────────
function showSubjectPicker() {
  if (typeof HS !== 'undefined' && HS.simple) { showHome(); return; }   // the greeting page is the list of subjects
  if (SHADE_UNREADY && !Ready.loaded) { Ready.load().then(showSubjectPicker); return; }
  App.setStage('Subjects');
  window.scrollTo(0, 0);   // a new screen opens at its top (site test 2026-10-26: the heading was under the top bar)

  const subjects = [
    { id: 'biology',   label: 'Biology',     icon: '🧬', sub: 'Separate Science', available: true  },
    { id: 'chemistry', label: 'Chemistry',   icon: '⚗️', sub: 'Separate Science', available: true  },
    { id: 'physics',   label: 'Physics',     icon: '⚡', sub: 'Separate Science', available: true  },
    { id: 'maths',     label: 'Maths',       icon: '📐', sub: 'GCSE Maths',                    available: true  },
    { id: 'geography', label: 'Geography',   icon: '🌍', sub: 'GCSE Geography',                       available: true  },
    { id: 'english',   label: 'English Lit', icon: '📚', sub: 'Coming soon',                          available: false },
  ].map(s => (SHADE_UNREADY && !Ready.subject(s.id) ? { ...s, available: false } : s));

  let html = `
    <div class="topic-header">
      <button class="back-btn" onclick="showHome()">← Home</button>
      <h2>What are you revising?</h2>
    </div>
    <div class="mode-grid">`;

  const _spDeck = Store.getDeck();

  subjects.forEach(s => {
    if (s.available) {
      // Mastery arc: only meaningful for subjects where cards have been saved.
      // Card IDs are prefixed with the first letter of the subject, so filter accordingly.
      const prefix = s.id.charAt(0).toLowerCase(); // 'b', 'c', 'p', 'g', 's'…
      const subCards = _spDeck.filter(c => c.id && c.id.startsWith(`card_${prefix}`));
      const subGood  = subCards.filter(c => c.difficulty === 'good' || c.difficulty === 'easy' || c.status === 'known').length;
      const subMastery = subCards.length > 0 ? Math.round((subGood / subCards.length) * 100) : null;
      html += `<div class="mode-card" style="position:relative" onclick="_selectSubject('${s.id}')">
        ${_masteryArc(subMastery)}
        <span class="mc-icon" style="font-size:2rem">${s.icon}</span>
        <div class="mc-title">${s.label}</div>
        <div class="mc-sub">${s.sub}</div>
      </div>`;
    } else {
      html += `<div class="mode-card" style="position:relative;opacity:0.45" onclick="_comingSoonSubject('${s.label}')">
        ${_lockIcon()}
        <span class="mc-icon" style="font-size:2rem">${s.icon}</span>
        <div class="mc-title">${s.label}</div>
        <div class="mc-sub">Coming soon</div>
      </div>`;
    }
  });

  html += `</div>`;
  document.getElementById('main').innerHTML = html;
}

async function _selectSubject(subjectId) {
  // Maths has its own module with a different interface
  if (subjectId === 'maths') {
    Maths.open();
    return;
  }
  _activeSubject = subjectId;
  try {
    const res = await fetch(`data/${subjectId}-syllabus.json`);
    if (!res.ok) throw new Error(res.status);
    _syllabus = await res.json();
  } catch {
    _syllabus = { topics: {} };
  }
  showTopics();
}

function _comingSoonSubject(subjectName) {
  App.setStage('Coming soon');
  document.getElementById('main').innerHTML = `
    <div style="max-width:500px">
      <div class="topic-header">
        <button class="back-btn" onclick="showSubjectPicker()">← Back</button>
        <h2>Coming soon</h2>
      </div>
      <div style="background:var(--s1);border:1px solid var(--border2);border-radius:14px;padding:1.5rem;text-align:center">
        <div style="font-size:2.5rem;margin-bottom:0.75rem">🚧</div>
        ${SHADE_UNREADY
          ? `<p style="font-size:0.9rem;line-height:1.65;margin-bottom:1.25rem">${subjectName} is on its way. Its lessons are still being written.</p>
        <button class="btn pri full" onclick="showSubjectPicker()">← Choose another subject</button>`
          : `<p style="font-size:0.9rem;line-height:1.65;margin-bottom:1.25rem">${subjectName} is on its way — Biology first, then we'll add it.</p>
        <button class="btn pri full" onclick="_selectSubject('biology')">→ Go to Biology</button>`}
      </div>
    </div>`;
}

// ── TOPIC BROWSER ──────────────────────────────────────────────
function showTopics() {
  if (typeof HS !== 'undefined' && HS.simple) { HS.topics(); return; }
  App.setStage('Topics');
  window.scrollTo(0, 0);   // a new screen opens at its top (site test 2026-10-26: the heading was under the top bar)
  _progress = Store.getProgress();

  const _subjectMeta = { biology:'🧬 Biology', chemistry:'⚗️ Chemistry', physics:'⚡ Physics', maths:'📐 Maths', geography:'🌍 Geography', english:'📚 English', history:'🏛️ History' };
  const subjectLabel = _subjectMeta[_activeSubject] || _activeSubject;

  const main = document.getElementById('main');
  main.innerHTML = `
    <div class="topic-header">
      <button class="back-btn" onclick="showSubjectPicker()">← Subjects</button>
      <h2>${subjectLabel}</h2>
    </div>
    <div id="topicList"></div>`;

  const list = document.getElementById('topicList');
  const topics = _syllabus?.topics || {};

  const _deck = Store.getDeck();

  // ── Badge pre-pass ─────────────────────────────────────────
  // Compute coverage for every available topic so we can pick
  // the single most logical "next" topic to highlight.
  const _availTopics = Object.entries(topics)
    .filter(([, t]) => t.available !== false && Ready.topic(t, _activeSubject))
    .map(([code, t]) => {
      const subs   = t.subtopics || [];
      const done   = subs.filter(st => _progress.covered[st.id]).length;
      const covPct = subs.length ? Math.round((done / subs.length) * 100) : 0;
      return { code, done, covPct };
    });

  let _badgeCode = null, _badgeText = null;

  // "Start here" — first unstarted topic whose immediate predecessor
  // is either complete (≥80%) or also unstarted (handles fresh start).
  let _prevCovPct = -1; // -1 = before first topic; treat as "ok to begin"
  for (const s of _availTopics) {
    if (s.done === 0 && (_prevCovPct < 0 || _prevCovPct === 0 || _prevCovPct >= 80)) {
      _badgeCode = s.code;
      _badgeText = 'Start here →';
      break;
    }
    _prevCovPct = s.covPct;
  }

  // "Continue" — all topics started but not all complete: pick lowest-covPct
  if (!_badgeCode) {
    const _allStarted  = _availTopics.every(s => s.done > 0);
    const _allComplete = _availTopics.every(s => s.covPct >= 80);
    if (_allStarted && !_allComplete) {
      const _pick = _availTopics
        .filter(s => s.covPct < 80)
        .sort((a, b) => a.covPct - b.covPct)[0];
      if (_pick) { _badgeCode = _pick.code; _badgeText = 'Continue →'; }
    }
  }
  // (If all topics are ≥80% — no badge. _badgeCode stays null.)

  // ── Render cards ───────────────────────────────────────────
  Object.entries(topics).forEach(([code, t]) => {
    const subtopics  = t.subtopics || [];
    const total      = subtopics.length;
    const done       = subtopics.filter(st => _progress.covered[st.id]).length;
    const avail      = t.available !== false && Ready.topic(t, _activeSubject);
    const mastery    = avail ? Store.getTopicMastery(subtopics.map(st => st.id), _deck) : null;
    const complete   = subtopics.filter(st => {
      const m = Store.getSubtopicMastery(st.id, _deck);
      return m !== null && m >= 80;
    }).length;

    const covPct = total ? Math.round((done / total) * 100) : 0;

    const badgeHtml = (avail && code === _badgeCode)
      ? `<span style="font-size:11px;font-weight:600;background:var(--blue);color:var(--k-ffffff, #fff);padding:3px 8px;border-radius:999px;white-space:nowrap;line-height:1">${_badgeText}</span>`
      : (!avail ? `<span class="chip chip-gold">Coming soon</span>` : '');

    const card = document.createElement('div');
    card.className = `topic-card ${avail ? '' : 'unavailable'}`;
    card.innerHTML = `
      <div class="tc-icon">${t.icon}</div>
      <div class="tc-body">
        <div class="tc-name">${t.name}</div>
        ${t.description ? `<div style="font-size:14px;color:var(--muted);margin-top:2px;line-height:1.6">${t.description}</div>` : ''}
        ${complete > 0 ? `<div style="font-size:0.72rem;color:var(--k-52c97a, #52C97A);margin-top:3px">${complete} secure</div>` : ''}
        ${avail ? _masteryBar(covPct, done, total) : ''}
      </div>
      <div class="tc-right">${badgeHtml}</div>`;

    if (avail) {
      card.onclick = () => showSubtopics(code, t, { arrived: true });
    }
    list.appendChild(card);
  });
}

function showSubtopics(topicCode, topicData, opts = {}) {
  App.setStage('Topics');
  App.setTopicChip(topicData.name);
  window.scrollTo(0, 0);   // a new screen opens at its top (site test 2026-10-26: the heading was under the top bar)
  // Shorter quick check (brief 2026-10-26): opening Electricity offers the quick check on its own
  // screen, once per visit, until it is done. "Not now" shows the lessons.
  if (opts.arrived && typeof Pilot !== 'undefined' && Pilot.offer && Pilot.offer(topicCode, _activeSubject, () => showSubtopics(topicCode, topicData))) return;
  if (typeof HS !== 'undefined' && HS.simple) { HS.topic(topicCode, topicData); return; }
  _progress = Store.getProgress();

  const main = document.getElementById('main');
  main.innerHTML = `
    <div class="topic-header">
      <button class="back-btn" onclick="showTopics()">← All topics</button>
      <h2>${topicData.icon} ${topicData.name}</h2>
    </div>
    <div id="subtopicList"></div>`;

  const list     = document.getElementById('subtopicList');
  const subtopics = topicData.subtopics || [];
  const _deck    = Store.getDeck();

  subtopics.forEach(st => {
    const started  = !!_progress.covered[st.id];
    const avail    = st.available !== false && Ready.lesson(st.id, _activeSubject);
    const mastery  = avail ? Store.getSubtopicMastery(st.id, _deck) : null;
    const complete = mastery !== null && mastery >= 80;

    const card = document.createElement('div');
    card.className = `subtopic-card ${complete ? 'done' : ''} ${avail ? '' : 'unavailable'}`;

    let chipHtml = '';
    if (!avail) {
      chipHtml = `<span class="st-chip" style="background:var(--k-e8a040-10, rgba(232,160,64,0.1));color:var(--amber);border:1px solid var(--k-e8a040-30, rgba(232,160,64,0.3))">Soon</span>`;
    } else if (complete) {
      chipHtml = `<span class="st-chip" style="background:var(--k-6bcb77-10, rgba(107,203,119,0.1));color:var(--green);border:1px solid var(--k-6bcb77-30, rgba(107,203,119,0.3))">✓ Complete</span>`;
    } else if (!started) {
      chipHtml = `<span class="st-chip" style="background:var(--k-a0a0b4-10, rgba(160,160,180,0.1));color:var(--muted);border:1px solid var(--border2)">Not started</span>`;
    }

    const barHtml = started && mastery !== null ? _masteryBar(mastery) : '';

    card.innerHTML = `
      <div class="st-check">${complete ? '✅' : started ? '◑' : '○'}</div>
      <div class="st-name" style="flex:1">
        ${st.name}
        ${barHtml}
      </div>
      ${chipHtml}`;

    if (avail) {
      card.onclick = () => {
        App.setTopicChip(topicData.name);
        Lessons.open(st.id, st.name, topicCode, _activeSubject);
      };
    }
    list.appendChild(card);
  });

  // Evidence layer (brief 2026-10-19-evidence-layer): the pilot's quick check,
  // post-tests, delayed test and "My record", above the Electricity lessons.
  if (typeof Pilot !== 'undefined') Pilot.topicCards(list, topicCode, _activeSubject);

  // ── Past paper links ───────────────────────────────────────
  // Only shown once at least one subtopic has been started.
  // "Coming soon" topics never reach this view, so no guard needed.
  const _anyStarted = subtopics.some(st => !!_progress.covered[st.id]);
  if (_anyStarted) {
    const _subjectPMT = {
      biology:   'https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/',
      chemistry: 'https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/',
      physics:   'https://www.physicsandmathstutor.com/physics-revision/gcse-aqa/',
    };
    const _subjectSME = {
      biology:   'https://www.savemyexams.com/gcse/biology/aqa/',
      chemistry: 'https://www.savemyexams.com/gcse/chemistry/aqa/',
      physics:   'https://www.savemyexams.com/gcse/physics/aqa/',
    };
    const _pmtUrl = _subjectPMT[_activeSubject] || _subjectPMT.biology;
    const _smeUrl = _subjectSME[_activeSubject] || _subjectSME.biology;
    const _tName  = topicData.name;

    const _ppSection = document.createElement('div');
    _ppSection.style.cssText = 'margin-top:1.75rem;padding-top:1.25rem;border-top:1px solid var(--border2)';
    _ppSection.innerHTML = `
      <p style="font-size:13px;color:var(--muted);font-weight:600;letter-spacing:0.07em;text-transform:uppercase;margin-bottom:0.8rem">Practice with real exam questions</p>
      <div style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:0.85rem">
        <a href="${_pmtUrl}" target="_blank" rel="noopener"
          class="btn" style="text-decoration:none;justify-content:flex-start;gap:0.55rem">
          📋 Past paper questions — ${_tName}
        </a>
        <a href="${_smeUrl}" target="_blank" rel="noopener"
          class="btn" style="text-decoration:none;justify-content:flex-start;gap:0.55rem">
          📝 Save My Exams — ${_tName} questions
        </a>
      </div>
      <p style="font-size:13px;color:var(--muted);font-style:italic;line-height:1.65">
        These are real past exam questions. They're harder than the in-app checks — that's the point.
      </p>`;
    list.appendChild(_ppSection);
  }
}

// ── DASHBOARD ──────────────────────────────────────────────────
function showDashboard() {
  App.setStage('Dashboard');
  _progress = Store.getProgress();

  const totalSubs = Object.values(_syllabus?.topics || {})
    .reduce((s, t) => s + (t.subtopics || []).length, 0);
  const coveredCount = Object.keys(_progress.covered || {}).length;
  const scores = _progress.testScores || [];
  const avgPct = scores.length ? Math.round(scores.reduce((s, t) => s + t.pct, 0) / scores.length) : null;
  const deckSize = Store.getDeck().length;
  const profile = _progress.learnerProfile || {};

  let html = `
    <div class="dashboard">
      <div class="topic-header">
        <button class="back-btn" onclick="showHome()">← Home</button>
        <h2>📊 Dashboard</h2>
      </div>

      <div class="stat-grid">
        ${_statCell('📚', coveredCount + '/' + totalSubs, 'Subtopics')}
        ${_statCell('✏️', scores.length, 'Tests done')}
        ${_statCell('🎯', avgPct !== null ? avgPct + '%' : '—', 'Avg score')}
      </div>`;

  // Progress per topic
  const topics = _syllabus?.topics || {};
  const hasCoverage = Object.entries(topics).some(([,t]) => {
    return (t.subtopics || []).some(st => _progress.covered[st.id]);
  });

  if (hasCoverage) {
    html += `<div class="dash-section" style="margin-top:1.25rem"><h3>Progress by topic</h3>`;
    Object.entries(topics).forEach(([code, t]) => {
      const subs = t.subtopics || [];
      const done = subs.filter(st => _progress.covered[st.id]).length;
      if (!done) return;
      const pct    = Math.round((done / subs.length) * 100);
      const barCol = pct >= 80 ? 'var(--k-52c97a, #52C97A)' : pct >= 71 ? 'var(--k-6bbde3, #6BBDE3)' : pct >= 41 ? 'var(--k-e8a838, #E8A838)' : 'var(--k-e05252, #E05252)';
      html += `<div style="margin-bottom:0.6rem">
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:0.25rem">
          <span>${t.icon} ${t.name}</span>
          <span style="color:var(--muted)">${done}/${subs.length} · ${pct}%</span>
        </div>
        <div style="height:8px;background:var(--k-ffffff-10, rgba(255,255,255,0.10));border-radius:4px;overflow:hidden">
          ${pct > 0 ? `<div style="height:100%;width:${pct}%;background:${barCol};border-radius:4px;transition:width 0.5s ease"></div>` : ''}
        </div>
      </div>`;
    });
    html += `</div>`;
  }

  // Card deck
  if (deckSize > 0) {
    const deck   = Store.getDeck();
    const known   = deck.filter(c => c.status === 'known').length;
    html += `<div class="dash-section"><h3>Card deck</h3>
      <div style="background:var(--s1);border:1px solid var(--border2);border-radius:12px;padding:0.85rem 1rem;display:flex;align-items:center;gap:0.75rem">
        <div style="flex:1;font-size:0.85rem">${deckSize} cards saved · ${known} known</div>
        <button class="btn" onclick="showCardDeck()">🃏 Drill</button>
      </div>
    </div>`;
  }

  // Learner profile
  {
    const liked         = profile.liked    || [];
    const disliked      = profile.disliked || [];
    const wantsSimpler  = disliked.filter(d => d.preference === 'simpler').length;
    const wantsMore     = disliked.filter(d => d.preference === 'more-detail').length;
    const wantsExamples = disliked.filter(d => d.preference === 'more-examples').length;
    const totalRated    = liked.length + disliked.length;
    const mabelProfile  = Store.getMabelProfile();
    const silver        = mabelProfile.silver  || {};
    const skating       = mabelProfile.skating || {};

    html += `<div class="dash-section"><h3>How you learn</h3>`;

    if (totalRated === 0) {
      html += `<div style="background:var(--k-4d96ff-06, rgba(77,150,255,0.06));border:1px solid var(--k-4d96ff-20, rgba(77,150,255,0.2));border-radius:12px;padding:0.85rem 1rem;font-size:0.84rem;color:var(--muted)">
        Rate a few lessons and I'll start building your learning profile. The more you rate, the better your practice questions get.
      </div>`;
    } else {
      html += `<div style="background:var(--k-4d96ff-06, rgba(77,150,255,0.06));border:1px solid var(--k-4d96ff-20, rgba(77,150,255,0.2));border-radius:12px;padding:0.85rem 1rem;font-size:0.84rem;line-height:1.7">
        ${profile.summary ? `<p style="margin-bottom:0.65rem">${profile.summary}</p>` : ''}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.4rem;margin-bottom:0.65rem">
          <div style="background:var(--k-6bcb77-08, rgba(107,203,119,0.08));border:1px solid var(--k-6bcb77-20, rgba(107,203,119,0.2));border-radius:8px;padding:0.45rem 0.65rem;text-align:center">
            <div style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:1.1rem;font-weight:800;color:var(--green)">${liked.length}</div>
            <div style="font-size:0.7rem;color:var(--muted)">👍 Worked well</div>
          </div>
          <div style="background:var(--k-ffd93d-06, rgba(255,217,61,0.06));border:1px solid var(--k-ffd93d-20, rgba(255,217,61,0.2));border-radius:8px;padding:0.45rem 0.65rem;text-align:center">
            <div style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:1.1rem;font-weight:800;color:var(--amber)">${wantsExamples}</div>
            <div style="font-size:0.7rem;color:var(--muted)">🔁 Wants examples</div>
          </div>
          <div style="background:var(--k-4ecdc4-06, rgba(78,205,196,0.06));border:1px solid var(--k-4ecdc4-20, rgba(78,205,196,0.2));border-radius:8px;padding:0.45rem 0.65rem;text-align:center">
            <div style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:1.1rem;font-weight:800;color:var(--teal)">${wantsMore}</div>
            <div style="font-size:0.7rem;color:var(--muted)">🔍 Wants more detail</div>
          </div>
          <div style="background:var(--k-c77dff-06, rgba(199,125,255,0.06));border:1px solid var(--k-c77dff-20, rgba(199,125,255,0.2));border-radius:8px;padding:0.45rem 0.65rem;text-align:center">
            <div style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:1.1rem;font-weight:800;color:var(--purple)">${wantsSimpler}</div>
            <div style="font-size:0.7rem;color:var(--muted)">✂️ Wants simpler</div>
          </div>
        </div>
        <p style="font-size:0.75rem;color:var(--muted)">This adapts how your practice questions are generated.</p>
      </div>`;
    }

    // Silver & skating details gathered so far
    const silverFacts  = [silver.colour, silver.personality, silver.habit].filter(Boolean);
    const skatingFacts = [
      skating.monthsIn    ? `${skating.monthsIn} months in` : null,
      skating.currentMove ? `working on ${skating.currentMove}` : null,
    ].filter(Boolean);

    if (silverFacts.length || skatingFacts.length) {
      // Build a Silver summary line from known fields
      let silverLine = '';
      if (silver.colour && silver.personality && silver.habit) {
        silverLine = `I know Silver is ${silver.colour}, ${silver.personality}, and her signature move is "${silver.habit}".`;
      } else if (silver.colour && silver.personality) {
        silverLine = `I know Silver is ${silver.colour} and ${silver.personality}.`;
      } else if (silver.colour && silver.habit) {
        silverLine = `I know Silver is ${silver.colour} and likes to ${silver.habit}.`;
      } else if (silverFacts.length) {
        silverLine = `I know Silver is ${silverFacts[0]}.`;
      }

      // Skating: prefer contextual line from personality layer
      const skatingLine = Personality.getDashboardLine();

      html += `<div style="background:var(--k-c77dff-05, rgba(199,125,255,0.05));border:1px solid var(--k-c77dff-15, rgba(199,125,255,0.15));border-radius:12px;padding:0.75rem 1rem;margin-top:0.5rem;font-size:0.82rem;line-height:1.85">`;
      if (silverLine)  html += `<div>🐱 ${silverLine}</div>`;
      if (skatingLine) html += `<div style="margin-top:${silverLine ? '0.4rem' : '0'}">${skatingLine}</div>`;
      html += `</div>`;
    }

    html += `</div>`;
  }

  // Recent scores
  if (scores.length) {
    html += `<div class="dash-section"><h3>Recent test scores</h3>`;
    scores.slice(-6).reverse().forEach(s => {
      const cls = s.pct >= 70 ? 'var(--green)' : s.pct >= 50 ? 'var(--yellow)' : 'var(--red)';
      html += `<div class="score-row">
        <div class="topic">${s.topic}</div>
        <div class="score" style="color:${cls}">${s.score}/${s.total} · ${s.pct}%</div>
      </div>`;
    });
    html += `</div>`;
  }

  html += `<div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:1rem">
    <button class="btn pri" onclick="showTopics()">🧠 Keep revising</button>
    <button class="btn" onclick="showCardDeck()">🃏 Card deck</button>
  </div>
  <div style="text-align:center;margin-top:1.5rem">
    <span id="resetProgressWrap">
      <button onclick="_showResetConfirm()" style="background:none;border:none;color:var(--k-e05252-70, rgba(224,82,82,0.70));font-size:13px;cursor:pointer;padding:0.25rem 0.5rem;font-family:inherit">🗑️ Reset progress</button>
    </span>
  </div></div>`;

  document.getElementById('main').innerHTML = html;
}

function _statCell(icon, val, label) {
  return `<div class="stat-cell"><div class="stat-icon">${icon}</div>
    <div class="stat-val">${val}</div>
    <div class="stat-label">${label}</div></div>`;
}

function _showResetConfirm() {
  const wrap = document.getElementById('resetProgressWrap');
  if (!wrap) return;
  wrap.innerHTML = `
    <span style="font-size:13px;color:var(--muted)">Are you sure? This can't be undone.</span>
    <span style="display:inline-flex;gap:0.5rem;align-items:center;margin-left:0.6rem">
      <button onclick="_resetCancel()" style="background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer;padding:0.2rem 0.4rem;font-family:inherit">Cancel</button>
      <button onclick="_resetConfirm()" style="background:var(--k-e05252, #E05252);border:none;color:var(--k-ffffff, #fff);font-size:13px;font-weight:600;border-radius:6px;padding:0.25rem 0.7rem;cursor:pointer;font-family:inherit">Yes, reset</button>
    </span>`;
}

function _resetCancel() {
  const wrap = document.getElementById('resetProgressWrap');
  if (!wrap) return;
  wrap.innerHTML = `<button onclick="_showResetConfirm()" style="background:none;border:none;color:var(--k-e05252-70, rgba(224,82,82,0.70));font-size:13px;cursor:pointer;padding:0.25rem 0.5rem;font-family:inherit">🗑️ Reset progress</button>`;
}

function _resetConfirm() {
  const wrap = document.getElementById('resetProgressWrap');
  if (wrap) wrap.innerHTML = `<span style="font-size:13px;color:var(--muted)">Done — progress cleared</span>`;
  Store.clearAll();
  setTimeout(() => showHome(), 1100);
}

// ── ERROR LOG VIEW ─────────────────────────────────────────────
// Runbook v3 A4: the terms from every lesson she has opened (js/glossary.js).
function showWordsLearned() {
  App.setStage("Words I've learned");
  const _lp = document.getElementById('lessonPanel');
  _lp.style.transition = 'transform 0.32s cubic-bezier(0.4,0,0.2,1)';
  _lp.style.transform = 'translateX(100vw)';
  setTimeout(() => { _lp.style.cssText = ''; _lp.classList.remove('open'); }, 340);
  Glossary.showWordsPage();
}

function showErrorLog() {
  App.setStage('Error log');
  const log = Store.getErrorLog();
  const entries = Object.values(log).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  let html = `
    <div style="max-width:680px">
      <div class="topic-header">
        <button class="back-btn" onclick="showHome()">← Home</button>
        <h2>❌ Error log</h2>
      </div>`;

  if (entries.length === 0) {
    html += `
      <div style="text-align:center;padding:3rem 1rem">
        <div style="font-size:3rem;margin-bottom:1rem">🎉</div>
        <p style="color:var(--muted)">No errors logged yet — keep working through topics!</p>
      </div>`;
  } else {
    html += `<p style="font-size:0.85rem;color:var(--muted);margin-bottom:1rem">${entries.length} question${entries.length !== 1 ? 's' : ''} to revisit. Write these out by hand — that's your revision list.</p>`;

    const checkpoints = entries.filter(e => e.type === 'checkpoint');
    const questions   = entries.filter(e => e.type === 'question');

    if (checkpoints.length > 0) {
      html += `<div class="section-label" style="margin-bottom:0.6rem">Lesson checkpoints</div>`;
      checkpoints.forEach(e => {
        const badge = e.gotRight
          ? `<span style="color:var(--yellow);font-size:0.75rem;font-weight:700">✓ Got it (with ${e.hintsUsed} hint${e.hintsUsed !== 1 ? 's' : ''})</span>`
          : `<span style="color:var(--red);font-size:0.75rem;font-weight:700">✗ Wrong</span>`;
        html += `<div class="error-log-item" style="margin-bottom:0.65rem;padding:0.75rem 0.9rem;background:var(--s2);border:1px solid var(--border2);border-radius:10px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;margin-bottom:0.35rem">
            <span style="font-size:0.78rem;color:var(--muted)">${e.subtopicName || e.subtopicId}</span>
            ${badge}
          </div>
          <div style="font-size:0.9rem;font-weight:600;margin-bottom:0.35rem">${e.question}</div>
          <div style="font-size:0.85rem;color:var(--green)">✓ ${e.correct}</div>
        </div>`;
      });
    }

    if (questions.length > 0) {
      html += `<div class="section-label" style="margin-top:1rem;margin-bottom:0.6rem">Practice questions</div>`;
      questions.forEach(e => {
        const masteryLabel = e.mastery === 'skipped'
          ? `<span style="color:var(--muted);font-size:0.75rem;font-weight:700">Skipped</span>`
          : e.mastery === 'partial'
            ? `<span style="color:var(--yellow);font-size:0.75rem;font-weight:700">📋 Partial</span>`
            : `<span style="color:var(--red);font-size:0.75rem;font-weight:700">❌ Missed</span>`;
        html += `<div class="error-log-item" style="margin-bottom:0.65rem;padding:0.75rem 0.9rem;background:var(--s2);border:1px solid var(--border2);border-radius:10px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;margin-bottom:0.35rem">
            <span style="font-size:0.78rem;color:var(--muted)">${e.topic || e.subtopicId}</span>
            ${masteryLabel}
          </div>
          <div style="font-size:0.9rem;font-weight:600;margin-bottom:0.35rem">${e.question}</div>
          <div style="font-size:0.8rem;color:var(--blue);font-weight:700;margin-bottom:0.2rem">Model answer:</div>
          <div style="font-size:0.82rem;color:var(--muted);line-height:1.5">${e.modelAnswer}</div>
        </div>`;
      });
    }

    html += `<button class="btn" style="margin-top:1rem" onclick="if(confirm('Clear all logged errors?')){Store.clearErrorLog();showHome();}">🗑 Clear error log</button>`;
  }

  html += `</div>`;
  document.getElementById('main').innerHTML = html;
}

// ── SESSION HISTORY ────────────────────────────────────────────
function showSessionHistory() {
  App.setStage('Session history');
  const sessions = Store.getSessions();

  const _fmtDate = iso => {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
      + ' · ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  };

  const _duration = (start, end) => {
    if (!start || !end) return null;
    const mins = Math.round((new Date(end) - new Date(start)) / 60000);
    if (mins < 1) return 'under a minute';
    return `${mins} min${mins !== 1 ? 's' : ''}`;
  };

  const _scoreCol = pct => pct >= 70 ? 'var(--green)' : pct >= 40 ? 'var(--k-f59e0b, #f59e0b)' : 'var(--red)';

  let html = `
    <div style="max-width:680px">
      <div class="topic-header">
        <button class="back-btn" onclick="showHome()">← Home</button>
        <h2>📋 Session history</h2>
      </div>`;

  if (sessions.length === 0) {
    html += `
      <div style="text-align:center;padding:3rem 1rem">
        <div style="font-size:3rem;margin-bottom:1rem">📖</div>
        <p style="color:var(--muted)">No sessions yet — finish a practice session and it'll appear here.</p>
      </div>`;
  } else {
    sessions.forEach((s, i) => {
      const dur     = _duration(s.startedAt, s.finishedAt);
      const scoreCol = _scoreCol(s.score);
      const statParts = [];
      if (s.attempted)      statParts.push(`${s.attempted} question${s.attempted !== 1 ? 's' : ''}`);
      if (s.noHintCorrect != null) statParts.push(`${s.noHintCorrect} without hints`);
      if (s.hintsUsed)      statParts.push(`${s.hintsUsed} needed hints`);
      if (s.skipped)        statParts.push(`${s.skipped} skipped`);
      if (dur)              statParts.push(dur);

      html += `
        <div style="background:var(--s2);border:1px solid var(--border2);border-radius:12px;padding:0.85rem 1rem;margin-bottom:0.65rem">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;margin-bottom:0.3rem">
            <div style="font-size:0.95rem;font-weight:600;line-height:1.3">${s.topic || '—'}</div>
            <div style="font-size:1.1rem;font-weight:800;color:${scoreCol};white-space:nowrap">${s.score ?? '—'}%</div>
          </div>
          <div style="font-size:0.75rem;color:var(--muted);margin-bottom:0.4rem">${_fmtDate(s.startedAt)}</div>
          <div style="font-size:0.8rem;color:var(--muted)">${statParts.join(' · ')}</div>
        </div>`;
    });
  }

  html += `</div>`;
  document.getElementById('main').innerHTML = html;
}

// ── CARD DECK WRAPPER ──────────────────────────────────────────
function showCardDeck() {
  App.setStage('Cards');
  const _lp2 = document.getElementById('lessonPanel');
  _lp2.style.transition = 'transform 0.32s cubic-bezier(0.4,0,0.2,1)';
  _lp2.style.transform = 'translateX(100vw)';
  setTimeout(() => { _lp2.style.cssText = ''; _lp2.classList.remove('open'); }, 340);
  document.getElementById('qPanel').classList.remove('open');
  Cards.showDeck();
}

// ── TEST PREP ──────────────────────────────────────────────────
// Language note: avoid countdown/deadline/time-pressure framing throughout
// this flow. Anxiety-inducing time pressure language reduces engagement in
// adolescent learners — use agency-and-preparation framing instead.
// "X days left" → "X days to prepare", "running out of time" → remove.
function showTestPrep() {
  if (SHADE_UNREADY && !Ready.loaded) { Ready.load().then(showTestPrep); return; }
  App.setStage('Test prep');
  const canUpload = AI.hasKey();
  document.getElementById('main').innerHTML = `
    <div style="max-width:600px">
      <div class="topic-header">
        <button class="back-btn" onclick="showHome()">← Home</button>
        <h2>🎯 Getting ready for a test?</h2>
      </div>

      ${canUpload ? `
      <div id="tpUploadSection" style="background:var(--s1);border:1px solid var(--border2);border-radius:14px;padding:1.25rem 1.3rem;margin-bottom:1rem">
        <p style="font-size:0.88rem;color:var(--muted);margin-bottom:0.85rem">Upload a photo or PDF of your school timetable — I'll find your upcoming tests and build a revision plan for each one.</p>
        <label class="upload-zone" id="uploadZone">
          <input type="file" id="scheduleFile" accept=".pdf,image/*" style="display:none">
          <div class="uz-icon">📅</div>
          <div class="uz-label">Upload your timetable</div>
          <div class="uz-sub">PDF or photo · drag and drop or click</div>
        </label>
        <div id="uploadStatus" style="margin-top:0.65rem"></div>
      </div>
      <div class="or-divider"><span>or enter one test manually</span></div>
      ` : ''}

      <div style="background:var(--s1);border:1px solid var(--border2);border-radius:14px;padding:1.25rem 1.3rem">
        <p id="tpManualMsg" style="font-size:0.88rem;color:var(--muted);margin-bottom:0.85rem">${canUpload
          ? 'Tell me about one test and I\'ll build you a focused day-by-day revision plan.'
          : 'Photo upload isn\'t available right now. No problem — just enter your test details below.'
        }</p>
        <div style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:1rem">
          <select id="testSubject" onchange="_populateTopicDropdown(this.value)"
            style="background:var(--s2);border:1.5px solid var(--border2);color:var(--text);font-family:var(--hs-text, 'Inter'),sans-serif;font-size:0.88rem;padding:0.6rem 0.85rem;border-radius:8px;outline:none;width:100%;cursor:pointer">
            ${[['biology', 'Biology'], ['chemistry', 'Chemistry'], ['physics', 'Physics'], ['maths', 'Maths']]
              .filter(([id]) => Ready.subject(id)).map(([id, l]) => `<option value="${id}">${l}</option>`).join('')}
          </select>
          <select id="testTopic"
            style="background:var(--s2);border:1.5px solid var(--border2);color:var(--text);font-family:var(--hs-text, 'Inter'),sans-serif;font-size:0.88rem;padding:0.6rem 0.85rem;border-radius:8px;outline:none;width:100%;cursor:pointer">
            <option>Loading topics…</option>
          </select>
          <input id="testDate" type="date"
            style="background:var(--s2);border:1.5px solid var(--border2);color:var(--text);font-family:var(--hs-text, 'Inter'),sans-serif;font-size:0.88rem;padding:0.6rem 0.85rem;border-radius:8px;outline:none">
        </div>
        <button class="btn pri full" onclick="_buildTestPlan()">📋 Build revision plan</button>
      </div>
    </div>`;

  if (canUpload) _setupUploadZone();
  _populateTopicDropdown(SHADE_UNREADY ? (document.getElementById('testSubject').value || 'physics') : 'biology');
}

// ── SCHEDULE UPLOAD ────────────────────────────────────────────
let _scheduleTests = [];

function _setupUploadZone() {
  const zone  = document.getElementById('uploadZone');
  const input = document.getElementById('scheduleFile');
  if (!zone || !input) return;

  zone.addEventListener('dragover', e => {
    e.preventDefault();
    zone.classList.add('drag-over');
  });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    const file = e.dataTransfer?.files[0];
    if (file) _handleScheduleUpload(file);
  });
  input.addEventListener('change', () => {
    if (input.files[0]) _handleScheduleUpload(input.files[0]);
  });
}

function _hideUploadShowManualMsg() {
  const s = document.getElementById('tpUploadSection');
  if (s) s.style.display = 'none';
  const orDiv = document.querySelector('.or-divider');
  if (orDiv) orDiv.style.display = 'none';
  const msg = document.getElementById('tpManualMsg');
  if (msg) msg.textContent = "Photo upload isn't available right now. No problem — just enter your test details below.";
}

async function _handleScheduleUpload(file) {
  if (!AI.hasKey()) {
    _hideUploadShowManualMsg();
    return;
  }

  const status = document.getElementById('uploadStatus');
  if (status) {
    status.innerHTML = `<p style="font-size:0.82rem;color:var(--muted);text-align:center">⏳ Reading <strong style="color:var(--text)">${file.name}</strong>…</p>`;
  }

  const mediaType = file.type ||
    (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');

  let base64;
  try {
    base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload  = e => resolve(e.target.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  } catch {
    if (status) status.innerHTML = `<p style="font-size:0.82rem;color:var(--red)">Couldn't read that file — try again.</p>`;
    return;
  }

  if (status) {
    status.innerHTML = `<p style="font-size:0.82rem;color:var(--muted);text-align:center">🧠 Scanning for test dates…</p>`;
  }

  try {
    const tests = await _parseSchedule(base64, mediaType);
    if (!Array.isArray(tests) || !tests.length) throw new Error('empty');
    _renderSchedule(tests);
  } catch {
    _hideUploadShowManualMsg();
  }
}

async function _parseSchedule(base64, mediaType) {
  const isImage   = mediaType.startsWith('image/');
  const fileBlock = isImage
    ? { type: 'image',    source: { type: 'base64', media_type: mediaType,         data: base64 } }
    : { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: base64 } };

  const raw = await AI.callMultimodal(
    `You are reading a school schedule or timetable. Extract all upcoming tests, assessments or exams. Return ONLY valid JSON: {"tests":[{"subject":"","topic":"","date":"YYYY-MM-DD or null","dateRaw":"as written on timetable","notes":""}]}`,
    [
      fileBlock,
      { type: 'text', text: 'Extract all tests and exams from this timetable. Return only the JSON object.' }
    ],
    900
  );

  const clean  = raw.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/i, '').trim();
  const parsed = JSON.parse(clean);
  Store.set('schedule', JSON.stringify(parsed));        // persist for home screen widget
  return Array.isArray(parsed) ? parsed : (parsed.tests || []);
}

function _renderSchedule(tests) {
  const today = new Date(); today.setHours(0, 0, 0, 0);

  _scheduleTests = tests
    .map(t => {
      const d       = new Date(t.date);
      const days    = Math.ceil((d - today) / 86400000);
      const urgency = days < 7 ? 'urgent' : days < 21 ? 'soon' : 'ready';
      return { ...t, days, urgency, dateObj: d };
    })
    .filter(t => t.days >= 0)
    .sort((a, b) => a.days - b.days);

  let html = `
    <div style="max-width:600px">
      <div class="topic-header">
        <button class="back-btn" onclick="showTestPrep()">← Back</button>
        <h2>📅 What's coming up</h2>
      </div>`;

  if (!_scheduleTests.length) {
    html += `<div class="empty-state">
      <div class="es-icon">📭</div>
      <p>No upcoming tests found in that timetable.</p>
      <button class="btn" style="margin-top:0.75rem" onclick="showTestPrep()">Try again</button>
    </div>`;
  } else {
    const urgentCount = _scheduleTests.filter(t => t.urgency === 'urgent').length;
    if (urgentCount) {
      html += `<div style="background:var(--k-ff6b6b-06, rgba(255,107,107,0.06));border:1px solid var(--k-ff6b6b-20, rgba(255,107,107,0.2));border-radius:12px;padding:0.7rem 1rem;margin-bottom:1rem;font-size:0.84rem;color:var(--red)">
        🚨 ${urgentCount} test${urgentCount !== 1 ? 's' : ''} in the next 7 days — click one to build a plan now.
      </div>`;
    }

    _scheduleTests.forEach((t, i) => {
      const dateStr    = t.dateObj.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
      const daysLabel  = t.days === 0 ? 'Today' : t.days === 1 ? 'Tmrw' : t.days + 'd';
      const urgLabel   = t.urgency === 'urgent' ? 'Soon!' : t.urgency === 'soon' ? 'Coming up' : 'Plenty of time';
      html += `<div class="test-event-card ${t.urgency}" onclick="_buildTestPlan(_scheduleTests[${i}])">
        <div class="tec-badge ${t.urgency}">
          <div class="tec-days">${daysLabel}</div>
          <div style="font-size:0.6rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;opacity:0.85;margin-top:1px">${urgLabel}</div>
        </div>
        <div class="tec-body">
          <div class="tec-subject">${t.subject}</div>
          ${t.topic ? `<div class="tec-topic">${t.topic}</div>` : ''}
          <div class="tec-date">${dateStr}</div>
        </div>
        <div class="tec-arrow">→</div>
      </div>`;
    });
  }

  if (_scheduleTests.length > 1) {
    html += `<button class="btn pri full" style="margin-top:0.75rem" onclick="showFullTimetable()">📅 See your full revision plan</button>`;
  }
  html += `<button class="btn full" style="margin-top:0.5rem" onclick="showTestPrep()">↩ Upload different timetable</button>
    </div>`;

  document.getElementById('main').innerHTML = html;
}

function _daysFromInput() {
  const dateVal = document.getElementById('testDate')?.value;
  if (!dateVal) return null;
  const testDate = new Date(dateVal);
  const today    = new Date(); today.setHours(0, 0, 0, 0);
  return Math.ceil((testDate - today) / 86400000);
}

// ── TOPIC DROPDOWN POPULATION ─────────────────────────────────
let _testPlanSyllabus = null;

async function _populateTopicDropdown(subject) {
  const sel = document.getElementById('testTopic');
  if (!sel) return;
  sel.innerHTML = '<option>Loading…</option>';
  try {
    const res = await fetch(`data/${subject}-syllabus.json`);
    _testPlanSyllabus = await res.json();
    const topics = Object.values(_testPlanSyllabus.topics || {}).filter(t => Ready.topic(t, subject));   // Part C: ready topics only
    sel.innerHTML = topics
      .map(t => `<option value="${t.code}">${t.name}</option>`)
      .join('');
  } catch {
    sel.innerHTML = '<option value="">Could not load topics</option>';
    _testPlanSyllabus = null;
  }
}

// prefill is optional — passed when clicking a test from the schedule view
async function _buildTestPlan(prefill) {
  const subjectEl = document.getElementById('testSubject');
  const topicEl   = document.getElementById('testTopic');

  const subject    = (prefill?.subject) || subjectEl?.value || 'biology';
  const topicCode  = topicEl?.value || '';
  const topicName  = (prefill?.topic) ||
                     topicEl?.options[topicEl.selectedIndex]?.text ||
                     'General';
  const daysUntil  = (prefill?.days != null) ? prefill.days : _daysFromInput();

  // Get subtopics from cached syllabus (or fetch for prefill path)
  let subtopics = [];
  if (prefill && !_testPlanSyllabus) {
    try {
      const res = await fetch(`data/${subject.toLowerCase()}-syllabus.json`);
      _testPlanSyllabus = await res.json();
    } catch { /* leave subtopics empty — plan will still work */ }
  }
  if (_testPlanSyllabus && topicCode && _testPlanSyllabus.topics[topicCode]) {
    subtopics = _testPlanSyllabus.topics[topicCode].subtopics || [];
  } else if (_testPlanSyllabus) {
    // Try matching topic by name (for prefill path where we have a string not a code)
    const match = Object.values(_testPlanSyllabus.topics || {})
      .find(t => t.name.toLowerCase().includes((prefill?.topic || '').toLowerCase().slice(0, 8)));
    if (match) subtopics = match.subtopics || [];
  }

  subtopics = subtopics.filter(st => Ready.lesson(st.id, subject.toLowerCase()));   // Part C: plan ready subtopics only
  const plan = _generateStaticPlan(subject, topicName, daysUntil, subtopics);
  _renderTestPlan(plan, topicName, daysUntil);
}

// ── STATIC PLAN GENERATOR ──────────────────────────────────────
function _generateStaticPlan(subject, topicName, daysUntil, subtopics) {
  const totalDays  = Math.max(daysUntil || 7, 2);
  const studyDays  = totalDays - 1;   // final day always = practice test
  const subs       = subtopics.length ? subtopics : [{ name: topicName }];
  const planDays   = [];

  if (studyDays >= subs.length) {
    // Comfortable — one subtopic per day, fill leftover with review
    subs.forEach((s, i) => {
      planDays.push(_makeDay(i + 1, s.name, false));
    });
    for (let i = subs.length; i < studyDays; i++) {
      planDays.push(_makeDay(i + 1, 'Review — go back over anything that felt shaky', false));
    }
  } else {
    // Tight — chunk subtopics across available study days
    const chunkSize = Math.ceil(subs.length / studyDays);
    for (let i = 0; i < studyDays; i++) {
      const chunk = subs.slice(i * chunkSize, (i + 1) * chunkSize);
      if (!chunk.length) break;
      const label = chunk.length === 1
        ? chunk[0].name
        : chunk.map(c => c.name.split('—')[0].split('–')[0].trim()).join(' + ');
      planDays.push(_makeDay(i + 1, label, chunk.length > 1));
    }
  }

  // Final day — always practice test questions
  planDays.push({
    day: planDays.length + 1,
    label: `Day ${planDays.length + 1} — Test day prep`,
    focus: 'Practice test questions',
    tasks: [
      `Work through past-paper questions on ${topicName}`,
      'Time yourself — aim for proper exam conditions',
      'Mark your answers and note every gap',
      'Quick re-read of any topic where you dropped marks',
    ],
    mins: 50,
  });

  const urgencyLine = totalDays <= 3
    ? "Time is tight — keep it focused and don't try to cover everything at once."
    : totalDays <= 7
    ? "A week is a solid amount of time. Work through this plan in order and you'll be well prepared."
    : "You've got plenty of time to build a strong foundation. Don't rush — one topic at a time.";

  const summary = `Here's your ${topicName} revision plan across ${totalDays} day${totalDays !== 1 ? 's' : ''}. ${urgencyLine} The final session is always practice questions — that's where everything clicks into place.`;

  return { summary, days: planDays, quickWins: _planQuickWins(subject) };
}

function _makeDay(dayNum, subtopicName, combined) {
  return {
    day: dayNum,
    label: `Day ${dayNum}`,
    focus: subtopicName,
    tasks: combined
      ? [
          'Read through your notes on each subtopic',
          'Build a quick mind map connecting the key ideas',
          'Test yourself with flashcards — cover one subtopic at a time',
        ]
      : [
          'Read your notes and highlight the key points',
          'Do the practice questions for this subtopic',
          'Make flashcards for every key term or formula',
        ],
    mins: combined ? 60 : 45,
  };
}

function _planQuickWins(subject) {
  const s = (subject || '').toLowerCase();
  if (s === 'maths')     return ['Show all working — method marks count even when the final answer is wrong', 'Check every answer by substituting back in', 'Practise your weakest topics first, not the ones you already know'];
  if (s === 'chemistry') return ['Practise balancing equations every single day', 'Know your required practicals inside out', 'Learn the reactivity series — it comes up constantly'];
  if (s === 'physics')   return ['Write out every equation from memory each morning', 'Practise unit conversions — they drop marks when rushed', 'Sketch and explain every required practical'];
  return ['Learn the key definitions — one flashcard per term', 'Know your 6-mark required practicals', 'Draw and label every diagram from memory'];
}

function _renderTestPlan(plan, topic, daysUntil) {
  let html = `
    <div style="max-width:680px">
      <div class="topic-header">
        <button class="back-btn" onclick="showHome()">← Home</button>
        <h2>🎯 ${topic} revision plan</h2>
      </div>`;

  if (daysUntil !== null) {
    const urgency = daysUntil <= 3 ? 'var(--red)' : daysUntil <= 7 ? 'var(--yellow)' : 'var(--green)';
    // Forward-looking framing — "days to prepare" not "days left/until"
    const prepLabel = daysUntil <= 3 ? '🎯 Make it count' : daysUntil <= 7 ? '⚡ Good time to focus' : '✅ Good time to prepare';
    html += `<div style="background:var(--k-ff6b6b-06, rgba(255,107,107,0.06));border:1px solid var(--k-ff6b6b-20, rgba(255,107,107,0.2));border-radius:12px;padding:0.85rem 1rem;margin-bottom:1rem;display:flex;align-items:center;gap:0.75rem">
      <div style="font-family:var(--hs-display, 'Playfair Display'),serif;font-size:2rem;font-weight:800;color:${urgency}">${daysUntil}</div>
      <div><div style="font-weight:600">day${daysUntil!==1?'s':''} to prepare</div>
      <div style="font-size:0.78rem;color:var(--muted)">${prepLabel}</div></div>
    </div>`;
  }

  html += `<p style="font-size:0.88rem;line-height:1.65;margin-bottom:1rem;color:var(--muted)">${plan.summary}</p>`;

  // Day cards
  (plan.days || []).forEach(d => {
    html += `<div style="background:var(--s1);border:1px solid var(--border2);border-radius:12px;padding:0.85rem 1rem;margin-bottom:0.5rem">
      <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.4rem">
        <div style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--green));display:flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:700;color:var(--k-ffffff, #fff);flex-shrink:0">${d.day}</div>
        <strong style="font-size:0.88rem">${d.label || 'Day ' + d.day}</strong>
        <span style="margin-left:auto;font-size:0.75rem;color:var(--muted)">⏱ ${d.mins || 45} mins</span>
      </div>
      <div style="font-size:0.83rem;color:var(--blue);font-weight:600;margin-bottom:0.3rem;padding-left:2rem">${d.focus}</div>
      <div style="font-size:0.8rem;color:var(--muted);padding-left:2rem;line-height:1.65">${(d.tasks||[]).map(t => '• ' + t).join('<br>')}</div>
    </div>`;
  });

  if (plan.dayBefore) {
    html += `<div style="background:var(--k-ffd93d-06, rgba(255,217,61,0.06));border:1px solid var(--k-ffd93d-25, rgba(255,217,61,0.25));border-radius:12px;padding:0.85rem 1rem;margin-bottom:0.5rem">
      <div style="font-weight:700;color:var(--amber);margin-bottom:0.35rem">🌙 Night before</div>
      <div style="font-size:0.83rem;color:var(--muted)">${(plan.dayBefore.tasks||[]).map(t => '• ' + t).join('<br>')}</div>
    </div>`;
  }

  if (plan.quickWins?.length) {
    html += `<div class="tips-box" style="margin-top:0.75rem">
      <h4>⚡ Quick wins — do these first</h4>
      <ul>${plan.quickWins.map(q => `<li>${q}</li>`).join('')}</ul>
    </div>`;
  }

  html += `<div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:1rem">
    <button class="btn pri" onclick="showTopics()">🧠 Start revising</button>
    <button class="btn" onclick="showHome()">🏠 Home</button>
  </div></div>`;

  document.getElementById('main').innerHTML = html;
}

// ── FULL COMBINED TIMETABLE ────────────────────────────────────
function showFullTimetable() {
  if (!_scheduleTests.length) { App.toast('No tests loaded yet'); return; }

  document.getElementById('main').innerHTML = `
    <div style="text-align:center;padding:3rem 1rem">
      <div style="font-size:2rem;margin-bottom:0.75rem">📅</div>
      <p style="color:var(--muted)">Building your combined revision plan…</p>
    </div>`;

  const testList = _scheduleTests
    .map(t => `${t.subject}${t.topic ? ' — ' + t.topic : ''} in ${t.days} day${t.days !== 1 ? 's' : ''}`)
    .join('; ');

  AI.call(
    `You are a GCSE revision tutor. Create a combined day-by-day revision plan covering multiple upcoming tests. Return ONLY valid JSON, no markdown:
{"intro":"2 sentence encouraging overview","days":[{"day":1,"label":"e.g. Mon 13 Jan","subjects":["Biology"],"focus":"what to cover today","tasks":["task","task","task"],"mins":45}],"tests":[{"name":"Biology — digestion","daysAway":3,"nightBefore":{"tasks":["task","task"]}}]}`,
    `Tests coming up: ${testList}. Student is 15. Create a realistic combined study plan spreading subjects across days. Max 3 tasks per day.`,
    2000
  ).then(raw => {
    try {
      const clean = raw.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```\s*$/i,'').trim();
      _renderFullTimetable(JSON.parse(clean));
    } catch {
      document.getElementById('main').innerHTML = `
        <div class="empty-state">
          <p>Couldn't build the combined plan. <button class="btn" onclick="showTestPrep()">Back</button></p>
        </div>`;
    }
  }).catch(() => {
    document.getElementById('main').innerHTML = `
      <div class="empty-state">
        <p>Something went wrong. <button class="btn" onclick="showTestPrep()">Back</button></p>
      </div>`;
  });
}

function _renderFullTimetable(plan) {
  let html = `
    <div style="max-width:680px">
      <div class="topic-header">
        <button class="back-btn" onclick="showTestPrep()">← Test prep</button>
        <h2>📅 Your revision plan</h2>
      </div>
      <p style="font-size:0.88rem;line-height:1.65;margin-bottom:1rem;color:var(--muted)">${plan.intro}</p>`;

  (plan.days || []).forEach(d => {
    const chips = (d.subjects || []).map(s => `<span class="chip chip-blue" style="font-size:0.7rem">${s}</span>`).join('');
    html += `<div style="background:var(--s1);border:1px solid var(--border2);border-radius:12px;padding:0.85rem 1rem;margin-bottom:0.5rem">
      <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.35rem">
        <div style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--green));display:flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:700;color:var(--k-ffffff, #fff);flex-shrink:0">${d.day}</div>
        <strong style="font-size:0.88rem">${d.label || 'Day ' + d.day}</strong>
        <span style="font-size:0.72rem;color:var(--muted);margin-left:auto">⏱ ${d.mins || 45} mins</span>
      </div>
      ${chips ? `<div style="padding-left:2rem;margin-bottom:0.3rem;display:flex;gap:0.3rem;flex-wrap:wrap">${chips}</div>` : ''}
      <div style="font-size:0.83rem;color:var(--blue);font-weight:600;margin-bottom:0.3rem;padding-left:2rem">${d.focus}</div>
      <div style="font-size:0.8rem;color:var(--muted);padding-left:2rem;line-height:1.65">${(d.tasks||[]).map(t => '• ' + t).join('<br>')}</div>
    </div>`;
  });

  if (plan.tests?.length) {
    html += `<div class="section-label" style="margin-top:1rem">Night-before plans</div>`;
    plan.tests.forEach(t => {
      html += `<div style="background:var(--k-ffd93d-06, rgba(255,217,61,0.06));border:1px solid var(--k-ffd93d-25, rgba(255,217,61,0.25));border-radius:12px;padding:0.85rem 1rem;margin-bottom:0.5rem">
        <div style="font-weight:700;color:var(--amber);margin-bottom:0.35rem">🌙 Night before: ${t.name}</div>
        <div style="font-size:0.83rem;color:var(--muted)">${(t.nightBefore?.tasks||[]).map(task => '• ' + task).join('<br>')}</div>
      </div>`;
    });
  }

  html += `<div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:1rem">
    <button class="btn pri" onclick="showTopics()">🧠 Start revising</button>
    <button class="btn" onclick="showHome()">🏠 Home</button>
  </div></div>`;

  document.getElementById('main').innerHTML = html;
}

// ── APP HELPERS ────────────────────────────────────────────────
const App = {
  setStage(s) {
    document.getElementById('hdrStage').textContent = s;
    document.getElementById('hdrTopic').style.display = 'none';   // the topic belongs to one screen; that screen sets it again
  },
  setTopicChip(text) {
    const el = document.getElementById('hdrTopic');
    el.textContent = text; el.style.display = '';
  },
  setScoreChip(text) {
    const el = document.getElementById('hdrScore');
    el.textContent = text; el.style.display = '';
  },
  toast(msg, duration = 2200) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), duration);
  }
};

// ── START ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', boot);
