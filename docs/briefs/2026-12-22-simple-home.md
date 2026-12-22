Simple home, subject and topic pages: apply a finished, tested change. Do not redesign or rewrite anything. One commit.

Jason asked for this: home is a greeting and the subjects, click through to topics, nothing fussy, progress on the topic page, every button labelled and working. Pasting this prompt is his approval, including the small edits to js/teach.js (two button labels and a message when Send is pressed with an empty box). No marking or teaching logic changes.

WHAT IT IS
A git bundle, simple-home.bundle, built on commit ee1137a. It holds one commit (87a4244, 42 files):
- js/home-school.js: the new pages, behind the flag SIMPLE_HOME (on). false brings back the previous home screen.
- js/app.js, js/lessons.js, js/teach.js, js/maths.js, js/maths-warmup.js, js/pilot/pilot.js, settings.html: joining the pages up, and button fixes. js/lessons.js also marks a lesson with no end quiz as finished at its last page.
- css/home-school.css, css/maths.css, index.html (version numbers).
- 28 pictures in img/home-school/, drawn by tools/art/subjects.py. tools/art/README.md: one line.
- tools/check-buttons.py: new. Presses every button on 29 screens.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git status --porcelain. The only thing it may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report. Run git pull.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\simple-home.bundle
   Its md5 must be 404e4fdf74b40e036c177a242d4d1678. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\simple-home.bundle" simple-home
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/skin-tokens.js --check          expect: ok, 199 names
   node tools/check-versions.js               expect: ok
   node tools/check-cp-order.js               expect: PASS
   node tools/check-lx-order.js               expect: PASS
   node tools/check-tap-order.js              expect: PASS
   node tools/check-polish.js                 expect: ok
   node tools/check-kp-run.js                 expect: exit 0
   node tools/check-teach-default.js          expect: 12/12 passed
   node tools/check-widget-cover.js           expect: all ok
   python tools/art/diagrams.py --check       expect: ok, 172 files, 0 faults
   node tools/audit-lessons.js                expect: exit 1; errors 114 / 29 / 5, warnings 142 / 106 / 34 / 6, INFO "no diagram" 137, as before
   python tools/check-buttons.py laptop       expect: 0 faults
   python tools/check-buttons.py phone        expect: 0 faults
   The two button checks take 10 to 25 minutes each and make no API call. They need Python playwright and Chrome (set CHROME_PATH to chrome.exe if needed). If playwright is not installed, do not install it: say so and go on.
   If a check rewrites a tracked report file, restore the file. If anything else is not as expected, STOP: do not commit, and report the output.
5. Serve the site locally and look, at 390 px and at full width, in the daytime and the evening version, without a key:
   - Home: a greeting and Physics, Maths and Geography. Physics: eight topics. Energy: the bar and seven lessons.
   - Open the first Energy lesson, go to its last page, press "← Lessons": the page says "1 of 7 lessons finished" and the lesson says "✓ Finished".
   - The browser's Back button goes lesson, topic, subject, home.
   - Menu opens, and each entry opens its page.
   Report any console error and any picture that does not load. Make no API call. Do not run the paid site tests.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-22-simple-home.md.
7. In docs/STATE.md, in the "Home School look" section, add a line after the "Stage 3, P8 Space" line:
   - Simple pages, applied 2026-12-22 (brief docs/briefs/2026-12-22-simple-home.md), flag SIMPLE_HOME in js/home-school.js, on; false brings back the previous home screen. Home is a greeting and the subjects; a subject shows its topics; a topic shows its progress bar and lessons; Menu holds the rest. A lesson with no end quiz (80 of 82 in Physics) is now finished at its last page; before, its slides could never show as finished. The two outside "real exam questions" links are not on the new topic pages. New check: tools/check-buttons.py. Checks: <one line of real results>. API spend: 0.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list exactly 44 files (the 42 above, STATE.md and the brief), none from tools/site-test-runs.
   Commit as ONE commit, message:
   Home School: simple home, subject and topic pages; progress; buttons checked
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the output of step 4 (last lines are enough), what you saw in step 5, and anything you could not check.

Do not start another topic.
