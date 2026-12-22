Home School fixes 2: apply a finished, tested change. Do not redesign or rewrite anything. One commit.

Jason has approved this. It touches shared code (js/lessons.js, js/glossary.js, js/app.js), but no tutor wording, marking or teaching logic. One lesson file changes, by one word.

WHAT IT IS
A git bundle, home-school-fixes-2.bundle, built on commit 5efb6d2. It holds one commit (73b6d11, 24 files):
- js/lessons.js: the first slide shows the whole introduction, in paragraphs of about three sentences. It used to stop after three sentences. Exam-strategy sentences are still left out. Flag WHOLE_INTRO, on; false brings the old cut back.
- js/glossary.js: a number stays on the same line as its unit ("23 m", "49 000 Pa"), on slides and in the tutor's messages. Display only: the space becomes a non-breaking one, never in a button or an input. Flag JOIN_UNITS, on.
- js/app.js, css/home-school.css: the topic label in the header has no topic code ("Forces", not "P5: Forces") and clears when the screen changes.
- lessons/physics/p5-gravity.json: "It is essential P5 physics." is now "It is essential physics."
- tools/art/diagrams.py and 14 files in diagrams/home-school/physics/: in seven drawings the title is a little higher and smaller, so it clears the label below it. The originals are not changed.
- index.html, settings.html: version numbers.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git status --porcelain. The only thing it may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report. Run git pull.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\home-school-fixes-2.bundle
   Its md5 must be 69b0e4d7187db1997614ef1188a212f5. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\home-school-fixes-2.bundle" HEAD
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   python tools/art/diagrams.py --check       expect: ok, 116 files, 0 faults
   node tools/skin-tokens.js --check          expect: ok, 199 names
   node tools/check-versions.js               expect: ok
   node tools/check-cp-order.js               expect: PASS, 540 of 540
   node tools/check-lx-order.js               expect: PASS
   node tools/check-tap-order.js              expect: PASS
   node tools/check-polish.js                 expect: ok
   node tools/check-kp-run.js                 expect: exit 0
   node tools/check-teach-default.js          expect: 12/12 passed
   node tools/check-widget-cover.js           expect: all ok
   node tools/check-rewrite.js HEAD           expect: exactly one FAIL: p5-gravity.json, intro: number "5" lost. That is the "5" of "P5", removed on purpose.
   node tools/audit-lessons.js                expect: exit 1, with the totals STATE.md records for stage 1
   If a check rewrites a tracked report file, restore the file. If anything is not as expected, STOP: do not commit, and report the output.
5. Serve the site locally and look, at 390 px and at full width:
   - Stopping distance, first slide, as slides without a key: three paragraphs, the last ending "even at modest speeds."
   - Next slide: no number is parted from its unit, and the graph's title is clear of "stopping distance (m)".
   - Full width only: the header label says "Forces" in the Forces chapter, "Energy" in the Energy chapter, and is gone on the home screen.
   - An AI lesson (stub key, API blocked): it opens and a tutor message with a number and unit reads normally.
   Report any console error. Make no API call.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-22-home-school-fixes-2.md.
7. In docs/STATE.md, in the "Home School look" section, directly under the line that starts "- Fixed 2026-12-22 (brief docs/briefs/2026-12-22-home-school-fixes.md)", add:
   - Fixed 2026-12-22, second set (brief docs/briefs/2026-12-22-home-school-fixes-2.md): (a) introductions stopped after three sentences in 43 of the 44 lessons she can open; now shown whole, flag WHOLE_INTRO in js/lessons.js. (b) Numbers parted from their units, flag JOIN_UNITS in js/glossary.js. (c) Topic code in the header label, and (d) the label not clearing. (e) Titles too close to labels in seven drawings. Checks: <one line of real results>. API spend: 0.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list exactly 26 files (the 24 above, STATE.md and the brief), none from p7-magnets.
   Commit as ONE commit, message:
   Home School fixes 2: whole introductions, units kept with numbers, header label, drawing titles
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the output of step 4 (last lines are enough), what you saw in step 5, and anything you could not check.

Do not start stage 3.
