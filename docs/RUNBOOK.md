# mabel-gcse — Runbook v3 (lesson rewrite)

Jason starts each session with "Continue with docs/RUNBOOK.md". Read
this file and the "Runbook position" line in docs/STATE.md, then carry
on. Never ask Jason anything except the STOP cases in section 2.

## 1. Rules for every task

- Work only on this PC (C:\dev\mabel-gcse or a worktree of it); push
  with git push origin HEAD:main. If the session is in a cloud
  container or cannot push to GitHub, stop at once and say so.
- One session at a time. git status --porcelain empty at the start
  (otherwise STOP); git pull.
- Commit and push after every lesson. Update "Runbook position" in
  STATE with each commit, precise to the lesson and step.
- Every brief from the planning chat is saved word for word to
  docs/briefs/ before it is started. Never search old session
  transcripts for instructions; if a brief is missing, stop and say
  which.
- Never delete a file. Superseded code goes behind a flag.
- API key: env var SPEC_CHECK_API_KEY (if unset, read it with
  [Environment]::GetEnvironmentVariable('SPEC_CHECK_API_KEY','User')
  inside the same command). Never print it or write it to a file. Never
  read ANTHROPIC_API_KEY. Record every API call's cost in the STATE
  Spend table.
- The AI tutor is frozen except for the PILOT_FIX behaviour in
  docs/briefs/2026-10-19-pilot-feedback-v3-1.md. No other tutor
  changes, no tutor tuning, no tester rounds aimed at tutor behaviour.
- No loops. Each lesson goes through the fixed sequence in section 3
  once. Nothing is re-run except the free script checks.
- Escalations do not stop work: write them to docs/ESCALATIONS.md and
  carry on. The planning chat decides them.
- Every task's final checks, before each commit, include
  `node tools/check-versions.js` (free). It fails if a script or
  stylesheet that index.html loads with ?v= has changed since the last
  commit but kept its number; a browser that already has the site would
  keep running the old copy. Fix by raising that file's ?v= number in
  index.html. (Added 2026-10-27, after 08a2083 and f2c9bbd changed five
  scripts without new numbers.)
- A task that changes js/teach-core.js also runs
  `node tools/check-kp-run.js` (free, no API): the scripted key-point
  run through both pilot lessons. It fails if an equation is used before
  it is stated, a verdict is said twice, the answer to her question opens
  with a verdict, an added "The answer:" line starts with a bare pronoun,
  a widget is shown twice, or a key point is not ticked. (Added
  2026-10-28, brief docs/briefs/2026-10-28-small-fixes.md.)
- Required after any change to js/teach-script.js, js/teach-core.js or a
  model name: `node tools/check-script-marking.js` (live calls, about
  $0.15): the scripted lesson's marking calls (ownPoints, matchOption,
  mark) on the fixed labelled set data/marking-set.json, each item 3
  times. It fails if any verdict is read from prose, a labelled item
  disagrees in 2 of 3 runs, a call errors, or parse failures pass 10% of
  a call's runs. Record its cost in STATE. (Added 2026-12-13, brief
  docs/briefs/2026-12-13-mark-route-own.md. Not the older
  tools/check-marking.js, the live tutor's marking check.)

- Colours and fonts (Home School look, 2026-12-22): never write a new
  colour or 'Inter'/'Playfair Display' straight into a file that
  tools/skin-tokens.js lists. After any change to those files run
  `node tools/skin-tokens.js --write`, then `--check` (free). A colour it
  has no job for stops the script: give it one in its JOB table. The look
  is switched by HOME_SCHOOL in js/home-school.js.
- After changing or adding a Physics or Geography diagram, run
  `python3 tools/art/diagrams.py --write`, then `--check` (free). It draws the
  Home School copies she sees; a new diagram without them shows no picture.

- Read docs/RETROSPECTIVE-ai-tutor.md before any work on the AI lesson.
- A scripted AI lesson (lessons/<subject>/<id>.script.json, js/teach-script.js) is
  checked with `node tools/check-script.js <id>` (free: schema, and every path
  walked through the engine with tools/check-transcript.js on each; zero findings
  required), then `node tools/review-lesson.js --script <id>` (paid), before any
  site test. `node tools/script-layout.js <id>` writes the reading copy.
  Jason does not read scripts (2026-11-12: "stop asking me to check your script.
  audit yourself"). Claude reads the whole reading copy itself as the auditor
  (every message and every branch: is each thing she must know taught before it
  is asked, is each picture shown before she is asked about it, does each wrong
  reply answer the option she chose, is each misconception tag the right one,
  is any run of "Next" messages too long, is the physics right), fixes what it
  finds, re-walks to zero, then the lesson goes straight to Mabel.
- docs/FAULTS.md lists every fault Jason (or Mabel) has reported, each
  with its check. A fault Jason finds that is already in FAULTS.md is a
  failure of the checks: fix the fault AND the check. A new kind of
  fault is added to FAULTS.md in the same commit as its fix. FAULTS.md
  only ever grows. (Added 2026-11-11, brief
  docs/briefs/2026-11-11-coverage-and-faults.md.)
- A task that changes the AI lesson also runs the free fault checks:
  `node tools/check-kp-run.js --jason` (every transcript check fails on
  Jason's 2026-11-11 pattern with COVER_FIX off),
  `node tools/check-widget-cover.js` (widgets and worked-example card),
  and `node tools/check-transcript.js` on every new site-test run (the
  site tester runs it itself and puts it in result.md). A paid site test
  of the AI lesson is followed by `node tools/review-lesson.js <run>`
  (the reviewer reads the transcript and screenshots against FAULTS.md).

## 2. STOP cases (the only times to wait)

- git status not empty at the start, or HEAD not where STATE says.
- API billing, credit or spend-limit error: "Add credits or raise the
  limit, then type Continue."
- Usage limit reached: commit what is complete, then end.
- The pilot gate (task A9) and the end-of-subject gates.
- A change would delete a file.
When Jason types a line starting "Mabel:" or "Pilot:", write it verbatim
with the date to docs/MABEL-FEEDBACK.md, commit, and continue as the
current task says.

## 3. The lesson shape and the fixed sequence for each lesson

LESSON SHAPE (all subjects):
- The lesson follows the syllabus: one key point per specification
  idea, in specification order. The lesson's specChecklist lists every
  statement of its specRef sections (as specRef plus a paraphrase of at
  most 12 words; never copy specification text into the repo) and the
  key point that teaches it.
- Each key point's content is teaching, written for a first-time
  learner, in the style of lessons/biology/b3-defences.json: why it
  matters → what you would see or do → the idea → its proper name →
  how it is used. Every term is explained in everyday words the first
  time it appears (mark it with <dfn>term</dfn>), or it is listed in the
  lesson's prerequisites with the earlier lesson that teaches it.
  Comparisons are welcome when they illustrate the idea; each is listed
  in the key point's analogies field with one line on where it stops
  being true.
- Each key point ends with examBox: the exact definition(s),
  equation(s) with symbols and units, as an exam expects them.
- Every equation has a workedExample with real numbers, broken into
  small steps (including any rearranging and unit conversion), and the
  numbers are checked in code.
- A diagram wherever a picture makes the idea clearer (hand-written SVG,
  tools/check-diagrams.js clean, science checked).
- Slides show only: the diagram, the examBox, at most three short
  writeBullets, and the worked example revealed step by step; the full
  teaching text is behind "Read the full explanation".
- One quick "try it" checkpoint per key point that tests that key point.
- About 15 minutes at most: about 1,200 words of teaching text. Longer
  lessons are split into two lessons in the syllabus file.
- Plain English: short sentences where possible; a sentence carrying a
  "because" or "so" may run to 30 words. Specification terms are taught
  and used exactly, after their everyday explanation, and are not
  repeated where plain words do the job. No exam board name, code or
  paper number; no tier labels; no specification numbering in lesson
  text. Physics: never bond, bonds, bonded or bonding. No real-world
  figures, prices or dates unless sourced in the lesson's sources field.
- Use the existing triage decisions for the topic
  (tools/spec-check-results/<TOPIC>-TRIAGE.md) as the to-do list: what
  was missing, wrong or above GCSE.
- The additions in docs/briefs/2026-10-19-pilot-feedback-v3-1.md, step
  1, apply to every lesson in every subject.

REVIEW CYCLE (Jason, 2026-12-23; every topic, every subject). One audit, one
correction, one confirmation, then the text is frozen. It adds no paid
call and no extra read: steps c and d below are the audit. Where this
differs from an older rule or brief, this wins.
1. AUDIT. Once per topic, when all its lessons are written and the free
   checks are clean. By someone who did not write them: spec-check, and
   the lesson-auditor subagent where the runbook calls for it. All
   findings go into ONE list before anything is changed.
2. GRADE. The planning chat marks every finding once:
   MUST FIX  a wrong fact; something the specification requires that is
             missing; a question whose right answer is wrong, unfair or
             not taught; anything unsafe or that breaks a rule on what
             Mabel may see (exam board, her name, a made-up link).
   DROP      everything else: wording, extra detail, nicer sources,
             "thin" points that are taught. One line of reason. Not kept
             as a to-do list.
3. CORRECT. All MUST FIX items in one go, in one commit. Nothing else in
   the lessons is touched.
4. CONFIRM. Check only the changed fields, against the finding and its
   source, by someone other than whoever made the correction. Re-run the
   free checks. Do not re-read whole lessons or re-run the paid check.
   A correction that is wrong is redone once. If it is still disputed it
   goes to docs/ESCALATIONS.md for Jason, with a recommended answer.
5. FREEZE. STATE says "text frozen", with the commit, and three counts:
   found, fixed, dropped. After that the lesson text changes only if
   Mabel gets stuck on it, a fact proves wrong, or Jason asks. Adding a
   diagram, a script or a glossary entry is not a text change.
No prompt asks for an open-ended review outside step 1. A fault noticed
later goes in the report as one line; it does not start a new round.

FIXED SEQUENCE (once per lesson, no repeats):
a. Rewrite the lesson in the shape above. Keep the existing file's other
   fields (id, topic, basics, diagrams, revisionCardBullets, etc.).
a2. Build the lesson's picture sequence, worked examples, practice
   generators, widgets and consolidation items (brief v3.1, step 1).
b. Free script checks (tools/check-lesson-v3.js, task A2) until clean:
   spec checklist complete; every glossary term explained at first use
   or listed as a prerequisite; length; sentence rules; every examBox
   equation has a worked example whose numbers recompute; diagrams
   clean; no banned words.
c. One fact check: node tools/spec-check.js --blocking-only --run on
   the lesson. Fix every accepted finding once, under the shape rules
   (weave missing points into the teaching, never bolt on spec
   wording). Log old and new text in the topic FIX-LOG.
d. One independent read: the lesson-auditor subagent (md5
   bd6484be683355a5ff38abc61f4ee9f9; never edit it) with BASE = the
   commit before step a. Fix its findings once; rejections with reasons
   go to docs/ESCALATIONS.md. Re-run step b (free).
e. Glossary: add the lesson's terms to the subject glossary (task A4).
f. Commit "<lesson>: rewritten (v3)". Push. Record in STATE: done, with
   hash and cost.
When every lesson in a topic is done: run tools/site-test.js once on
one lesson of the topic at phone size, for breakage only (nothing
broken; diagrams and exam boxes readable). Fix breakage once. The AI
tutor is on for every lesson in the topic. Commit "<topic>: done
(v3)".

## 4. Phases

Phase A — pilot
A1 Write tools/lesson-shape-v3.md: the shape and rules from section 3,
   with one short example key point written to them.
A2 Build tools/check-lesson-v3.js (free, no API): the step b checks.
   The specification statements for a specRef come from the local
   data/spec/<subject>.md; the glossary-term check uses the subject
   glossary plus each lesson's keyTerms.
A3 App changes, each behind a flag, old behaviour kept:
   - slides use the new shape (section 3, "Slides show only");
   - the AI tutor's brief includes the examBox and workedExample fields
     (no other tutor change);
   - glossary (A4) shown in lessons and the AI chat.
A4 Glossary, all subjects: data/glossary/<subject>.json built from every
   lesson's keyTerms and <dfn> terms (term, plain definition, lesson
   id). In slides and AI messages, a term from the glossary is
   underlined; tapping it shows its definition and the lesson it comes
   from. A "Words I've learned" page lists the terms from lessons she
   has opened, by topic, with a link back to each lesson. When she opens
   a lesson whose prerequisites include terms from lessons she has not
   opened, the lesson starts with a short card: the terms with one-line
   meanings, a button "Go to <earlier lesson>" and a button "Carry on".
A5 Rewrite p2-current-voltage, then p2-components, through the fixed
   sequence. Run tools/site-test.js once on each at phone size, for
   breakage only, and save screenshots.
A6 Rebuild the two pilot lessons with the v3.1 additions and the
   PILOT_FIX tutor (A7–A9).
A7 Build the practice generators for Q = It, E = QV and V = IR; the
   circuit widget (add cells, potential-difference slider, ammeter
   reading, lamp brightness); the I-V graph widget; the picture
   sequences for both lessons.
A8 Run both lessons through the fixed sequence again (steps a–f). Then:
   tools/site-test.js once on each at phone size, for breakage only;
   and the text tester once on each, reporting (not gating) the counts
   for: messages over 60 words, two questions in one message, her
   question not answered first, two key points in one message, answer
   in question, term used before explained. Any of these above zero is
   fixed once in PILOT_FIX and the text tester re-run once.
A9 EVIDENCE PILOT GATE (brief docs/briefs/2026-10-19-evidence-layer.md,
   step 9). STOP with "Pilot ready. Mabel: first do 'Quick check before
   you start', then both Electricity lessons as AI lessons, then the
   post-test; the delayed test unlocks in a week. Jason: try both lessons
   as slides (not before Mabel's quick check, if on her device). Type
   'Pilot: <what you think>' and 'Mabel: <what she said>'."
   After the delayed test, run tools/pilot/analyse.js; the planning chat
   decides whether to roll the approach out to all subjects.

Phases B, C and D: each lesson includes the v3.1 additions (brief
docs/briefs/2026-10-19-pilot-feedback-v3-1.md, step 1). Maths (Phase D)
uses the same picture sequence, worked examples, practice generators,
widgets and consolidation; its existing question bank provides practice
where a generator is not needed.

PHASE B — scripted AI lessons, one topic per session (installed
2026-11-15, brief docs/briefs/2026-11-15-script-four-topics.md; it
replaces the earlier "Phase B — Physics" below, kept for the record).
Topic order: P2 rest (p2-series-parallel, p2-power-energy,
p2-domestic, p2-static), P1, P3, G5. Then STOP: "Four topics done;
planning chat decides what's next." Lessons within a topic in
syllabus order.
For each topic:
B1 Evidence: exam question types, mark-scheme points and
   examiner-named errors for the topic's spec sections (Physics:
   data/exam/, Paper 1); misconceptions with opened sources,
   appended to tools/pilot/misconceptions.md; a prerequisite map
   data/prereq/<subject>-<topic>.json.
B2 Fact check (tools/spec-check.js) on each lesson file; fix errors
   in the lesson file, logged.
B3 Script each lesson (lessons/<subject>/<id>.script.json), from
   the lesson file, spec text, B1 evidence and FAULTS.md, in the
   shape of the two pilot scripts.
B4 node tools/check-script.js <id> to zero; one paid
   tools/review-lesson.js --script <id>; fix; walk to zero; Claude
   audits the reading copy itself (runbook rule, 2026-11-12); fix;
   walk to zero. A second paid review only if the first found an
   F-numbered fault more than twice.
B5 Add the lesson to SCRIPTED_LESSONS (js/teach-script.js). One
   tools/site-test.js --persona mabel run per lesson, laptop, no
   judge; check-transcript on it; fix breakage once.
B6 Free checks (check-versions, check-kp-run --jason,
   check-widget-cover, check-script on every scripted lesson).
   STATE: the topic's row, scripted lessons, spend; runbook position
   to the next topic. Commit, push. Report: lessons scripted, review
   finding counts before/after, site-test results, cost. Then
   "Topic done. Type Continue in a new session."
Spend: stop a topic at $12 and report. Stop the phase when STATE's
month spend reaches $95 of the $100 cap ("Monthly cap: type
Continue after the 1st, or raise the cap").
STOP and ask Jason only for: a blocked download he must do; a fact
dispute after one fix round; deleting a file; a change to shared
teach-mode code beyond adding lessons to SCRIPTED_LESSONS. When
Jason types "Mabel: delayed test done", pause at the end of the
current topic, run tools/pilot/analyse.js, report against
tools/pilot/success-criteria.md, and wait.

G5 EXTRA STEPS, before B1 for G5:
G-a Spec text: download the exam board's Geography 8035
    specification (filestore.aqa.org.uk/resources/geography/
    specifications/AQA-8035-SP-2016.PDF) to data/spec/src/, extract
    data/spec/geography.md, record md5s in data/spec/MANIFEST.md
    (gitignored, as for the sciences). Add specRef to the three G5
    subtopics in data/geography-syllabus.json. If blocked, STOP and
    ask Jason to download it once.
G-b Exam evidence: Paper 2 (80352) question papers, mark schemes and
    examiner reports, specimen to latest, to data/exam/ with
    MANIFEST. Section B is The Changing Economic World. Confirm the
    planning chat's examiner points (2022, 2023 reports) and add
    others: debt relief confused with loans; aid confused with
    microfinance, tourism or TNCs; "rate" not understood as per
    population per year; generic development-environment links (best
    answers used Shell in Nigeria); limitations of a measure answered
    with what it doesn't show; "physical causes" not understood;
    interquartile range given as the range; a science-park map
    question.
G-c Coverage gaps (verify against the spec text, then add to the
    lesson files, plain-English rules, through steps b–f of section
    3): the Demographic Transition Model and its link to development;
    international migration as a consequence of uneven development;
    the required example of tourism reducing the gap in one LIC or
    NEE (one named example, facts sourced); every sub-point of
    "Economic futures in the UK" (science and business parks,
    transport infrastructure, rural change, the UK's place in the
    wider world). Anything else in 3.2.2 not taught.
G-d Figures: every real-world figure in the three G5 lessons gets a
    source and year opened in that session (World Bank, UNDP, ONS or
    similar), or is cut. Known suspects: Nigeria GNI per head "about
    $2,100", Nigeria population and economy size, oil share of
    exports, Grameen "97% repayment", extreme poverty 36% to 8.6%,
    HIPC "36 countries", USA/UK/Niger GNI, Japan and Sierra Leone
    life expectancy, UK 41m visits. Set figuresSourced true only when
    every figure is sourced. Sources listed in
    tools/pilot/g5-figures.md.

PHASE C — scripted AI lessons, Physics P4–P8, one topic per session
(installed 2026-11-27, brief docs/briefs/2026-11-27-phase-c-physics.md;
Jason 2026-11-27: finish Physics and Geography first, Physics first;
every key point has a checkpoint). It replaces the older "Phase C —
Biology, Geography, Chemistry" below, kept for the record.
Topic order: P4 Atomic structure, P5 Forces, P6 Waves, P7 Magnetism,
P8 Space physics. Lessons within a topic in syllabus order.
Steps B1–B6 run exactly as in PHASE B, with these changes:
C0 Before B1: missing checkpoints. Write a checkpoint for every key
   point that lacks one (rules as in brief
   docs/briefs/2026-11-27-g5-checkpoints-and-next.md: tests its key
   point using only what it has taught, plausible wrong options, all
   four options about the same length, correct: 0, plain English).
   Count on 2026-11-27 (planning chat 12; recounted 12):
   p5-forces-motion kp 0, p5-gravity 2, p5-momentum 1,
   p5-stopping-distance 2, p6-em-spectrum 2, p6-light 2, p6-sound 2,
   p6-wave-properties 2, p7-induction 2, p7-magnets 1,
   p7-motor-effect 2, p7-transformers 2. P4 and P8 need none. The
   lesson-auditor checks each one. The spec-check's
   checkpoint_mismatch must come back clean on every new checkpoint
   (one fix round; anything still disputed goes to ESCALATIONS).
B4 reviews: at most two paid reviews per script, as before. The report
   lists the second review's findings by F-number with what was done
   about each (fixed, or disputed with the reason), not just a count.
B6 status words: the topic's row in STATE says "scripted (Phase C)",
   never "done". Fill S1–S6 and T1–T3 with met (and the commit) or
   open (and the reason). The planning chat verifies each topic from a
   fresh pull before the next one starts.
End of topic: "Topic scripted. Planning chat verifies, then type
Continue in a new session." After P8: "Physics scripted. Planning chat
decides what's next."
Spend: stop a topic at $12 and report. Stop the phase when STATE's
month spend reaches $95 of the $100 cap ("Monthly cap: type Continue
after the 1st, or raise the cap").
STOP and ask Jason only for the same things as PHASE B: a blocked
download; a fact dispute after one fix round; deleting a file; a
change to shared teach-mode code beyond adding lessons to
SCRIPTED_LESSONS.
Amendments from P5 (installed 2026-11-28, brief
docs/briefs/2026-11-28-p6-continue.md; apply to P6, P7 and P8):
1. C0 checks existing checkpoints too, not only adds missing ones.
   For every checkpoint in the topic, check it tests the key point it
   follows, using only what that key point teaches. Rewrite any that
   don't, with the same rules as new ones (keep the key; correct: 0 or
   the existing index). Recount the missing ones and report.
2. Triage gate after the spec-check (C0/B2 run), before B3 scripting.
   Fix factual_error and checkpoint_mismatch as now. Then STOP and
   report every missing_spec_content and above_gcse item per lesson:
   field, the spec text quoted, and the reason given. The planning
   chat triages them, and the lesson files are fixed before any script
   is written.
3. Lesson file and script move together. Any change that adds, removes
   or reorders a key point in a lesson file changes its script in the
   same commit. check-script's count check must pass on every scripted
   lesson before each commit. Any content the triage cuts from a lesson
   file is also cut from its script in the same commit.
4. House rules apply from the start: no tier labels in anything she
   sees (tools/lesson-shape-v3.md); Higher-only content goes in
   higherOnly. No figure without a source quoted in the fix log; an
   unsourced figure is logged "unsourced, not written". Report counts
   as items, not fields, and spend as the recorded figure (as amended
   by 5).
5. Spend rule (installed 2026-12-15, brief
   docs/briefs/2026-12-15-p8-continue.md): the per-call ceiling (a
   tool's --max-usd) is for the stop guard only. A call that drops
   (network error, no cost returned) is recorded as "dropped, cost
   unknown", never at its ceiling. The cost record is the Anthropic
   Console's usage total, which Jason reads at month end. STATE keeps
   "recorded" (the calls that returned a cost) and no longer adds
   ceilings to an "up to" figure. The $12 topic stop and the $95
   month stop use the recorded figure.

Phase B — Physics (superseded 2026-11-15 by PHASE B above)
B1 The lessons live with the AI tutor first: the rest of P2, then P1,
   then P3. Then P4, P5, P6, P7, P8. Section 3 for each lesson.
B2 When all Physics topics are done: STOP with "Physics finished. One
   real session needed (Jason or Mabel)."

Phase C (old) — Biology, Geography, Chemistry (superseded 2026-11-27 by PHASE C above)
C1 b3-defences and the G5 lessons: keep their style; add examBox,
   workedExample where there is an equation, specChecklist, <dfn>
   marks; then steps b–f.
C2 The rest of Biology, then Chemistry, then Geography (G5 topic first):
   section 3 for each lesson. Fix defect 10 (renderer drops text) before
   the first Biology rewrite. STOP at the end of each subject for one
   real session.

Phase D — Maths
D1 Maths lessons in the same shape: why → idea → rule box (one rule per
   line, each with a tiny example) → worked example revealed step by
   step → "try it". Same checks, with every number recomputed in code.
D2 Every maths question where all steps are statements (about 33) is
   rewritten so each step she can do has an answer box with a checked
   answer. tools/maths-recompute.js must pass on the whole bank.
D3 The AI tutor for maths uses the same frozen tutor, briefed from the
   maths lesson fields; numbers she types are checked in code, never by
   the model.
D4 STOP: "Maths finished. One real session needed (Mabel)."
