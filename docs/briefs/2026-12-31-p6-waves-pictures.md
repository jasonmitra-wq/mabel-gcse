P6 part 1: 46 pictures. One commit. Do not redesign or rewrite anything.

Geography G1 stays off.

WHAT IT IS
A git bundle, p6-waves-pictures.bundle, built on commit f181f7a. It holds one commit (dde0cf3, 146 files: 139 new, 7 changed):
- New: 46 drawings in diagrams/physics/, 92 copies (day and evening) in diagrams/home-school/physics/, tools/draw-p6-border-diagrams.js.
- p6-wave-properties, p6-em-spectrum and p6-black-body (.json and .script.json, six files): picture fields only. No teaching words change.
- docs/STATE.md.
No js, css or index.html changes.

DECIDED BY JASON: in the AI lessons, pictures named in the lesson script stay up at the "Predict" questions. That is not a fault. Do not report it.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be f181f7a and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p6-waves-pictures.bundle
   Its md5 must be 1059036c218909a431095e72858990a2. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p6-waves-pictures.bundle" p6-border-pictures
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/check-script.js <id> for every lessons/*/*.script.json (44)   expect: every one exits 0
   node tools/audit-lessons.js             expect: exit 1; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO 123
   python tools/art/diagrams.py --check    expect: ok, 1100 files, 0 faults
   node tools/skin-tokens.js --check       expect: ok, 198 names
   node tools/check-versions.js            expect: ok
   node tools/check-cp-order.js            expect: PASS
   node tools/check-lx-order.js            expect: PASS
   node tools/check-tap-order.js           expect: PASS
   node tools/check-polish.js              expect: ok
   node tools/check-kp-run.js              expect: exit 0
   node tools/check-teach-default.js       expect: 12/12 passed
   node tools/check-widget-cover.js        expect: all ok
   Do not run tools/check-rewrite.js (it fails on purpose when pictures change) or the slow Python checks.
   If a check rewrites a tracked report file, restore the file. If anything is not as expected, STOP: do not commit, and report the output.
5. No paid calls in this install. Do not run the marking check: js/teach-script.js has not changed. Block outside requests in the test browser, as you did last time.
6. Serve the site locally and look at these pages. Tap through them; do not send typed answers. Report what you see and any console error:
   a. 1400 px, AI lesson, Physics, "Wave properties", number 5 in "Jump to": "A ripple tank" on the left, then "Making ripples stand still" on the right.
   b. 1400 px, evening look, AI lesson, "The electromagnetic spectrum", number 3: "How microwaves cook" on the left, then "Signals along a glass fibre" on the right. "What each wave is used for" comes up only after the question about electrical heaters.
   c. 1400 px, AI lesson, "Black body radiation", number 4: "The metal cube" on the left. "Which surface emits the most infrared?" comes up only after the question "Which face do you think gives the higher reading?".
   d. 1400 px, slides, "Wave properties", "The wave equation", part 1: the λ shows properly in the picture, both in the equation and in the list below it.
   e. 1400 px, slides, all three lessons, all topics: never two pictures at once.
   f. 1400 px, slides, "Black body radiation", "Temperature and the balance of radiation", last part: "When less infrared escapes" shows three arrows leaving before, and one leaving after.
   g. 390 px, slides, "The electromagnetic spectrum", first pages: each picture fits under the words, with no sideways scrolling.
   Report faults only. Do not fix or redesign anything.
7. Save this whole prompt, word for word, as docs/briefs/2026-12-31-p6-waves-pictures.md. The P6 line in STATE.md is already in the bundle.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list the 146 files above and the brief. Nothing else.
   Commit as ONE commit, message:
   P6 part 1: 46 pictures
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the last lines of step 4, what you saw in step 6, and anything you could not check.

Do not start another step of the plan.
