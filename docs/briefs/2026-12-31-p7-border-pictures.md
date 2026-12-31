P7: 60 pictures. One commit. Do not redesign or rewrite anything.

Geography G1 stays off.

WHAT IT IS
A git bundle, p7-border-pictures.bundle, built on commit 481025c. It holds one commit (1d793b0, 204 files: 181 new, 23 changed):
- New: 60 drawings in diagrams/physics/, 120 copies (day and evening) in diagrams/home-school/physics/, tools/draw-p7-border-diagrams.js.
- p7-magnets, p7-motor-effect, p7-induction and p7-transformers (.json and .script.json, eight files): picture fields only, including one diagramCaption in p7-transformers.json. No teaching words change.
- p6-lens-uses and p6-smooth-or-rough (six files): the two faults you reported.
- p7-motor-effect and p7-transformer-turns (six drawing files): each showed the answer to a later question, so "Both reversed" now shows a question mark, and the step-down example has different numbers.
- tools/draw-p6-border-diagrams.js, tools/draw-p7-more-diagrams.js and docs/STATE.md.
No js, css or index.html changes.

DECIDED BY JASON: in the AI lessons, pictures named in the lesson script stay up at the "Predict" questions. That is not a fault. Do not report it.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be 481025c and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p7-border-pictures.bundle
   (Not p7-pictures.bundle or p7-diagrams.bundle: those are old.)
   Its md5 must be 3b95c15677e80cca11cd35c7f8db565e. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p7-border-pictures.bundle" p7-border-pictures
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/check-script.js <id> for every lessons/*/*.script.json (44)   expect: every one exits 0
   node tools/audit-lessons.js             expect: exit 1; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO 123
   python tools/art/diagrams.py --check    expect: ok, 1294 files, 0 faults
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
   a. 1400 px, AI lesson, Physics, "Magnets and magnetic fields", number 3 in "Jump to": "Compasses round a wire" on the left, then "Conventional current" and "The right-hand grip rule" on the right. "The field around a straight wire" comes up only after the question about making the field stronger.
   b. 1400 px, evening look, AI lesson, "The generator effect", number 3: "Turning in a field" on the left, then "Slip rings and brushes" and "An alternator's graph" on the right.
   c. 1400 px, AI lesson, "The motor effect", number 1: "A wire between two poles" on the left. "A force on the wire" comes up only after the question about reversing the current, and its fourth panel shows a question mark, not an arrow.
   d. 1400 px, slides, "Transformers and the National Grid", "The transformer equation", part 3: "More turns, more potential difference" shows 1000 turns, 230 V to 100 turns, 23 V in its lower half.
   e. 1400 px, slides, all four lessons, all topics: never two pictures at once.
   f. 1400 px, slides, "Reflection, refraction, colour and lenses", lenses, last part: the magnifying glass's image is on the same side of the lens as the object.
   g. 390 px, slides, "Magnets and magnetic fields", first pages: each picture fits under the words, with no sideways scrolling.
   Report faults only. Do not fix or redesign anything.
7. Save this whole prompt, word for word, as docs/briefs/2026-12-31-p7-border-pictures.md. The P7 line in STATE.md is already in the bundle.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list the 204 files above and the brief. Nothing else.
   Commit as ONE commit, message:
   P7: 60 pictures
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the last lines of step 4, what you saw in step 6, and anything you could not check.

Do not start another step of the plan.
