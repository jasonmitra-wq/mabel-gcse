P5 part 2: 49 pictures. One commit. Do not redesign or rewrite anything.

Geography G1 stays off.

WHAT IT IS
A git bundle, p5-forces-pictures.bundle, built on commit 891f21d. It holds one commit (ac157f4, 166 files: 147 new, 19 changed):
- New: 49 drawings in diagrams/physics/, 98 copies (day and evening) in diagrams/home-school/physics/.
- p5-momentum, p5-gravity, p5-moments, p5-elasticity and p5-fluid-pressure (.json and .script.json, ten files): picture fields only. No teaching words change.
- p5-components (three files): the "up" arrow you reported.
- p5-liquid-pressure (three files): "49 000 Pa" becomes "more pressure", because it was the answer to a later question.
- tools/draw-p5-border-diagrams.js, tools/draw-p5-diagrams.js and docs/STATE.md.
No js, css or index.html changes.

DECIDED BY JASON: in the AI lessons, pictures named in the lesson script stay up at the "Predict" questions. That is not a fault. Do not report it.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be 891f21d and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p5-forces-pictures.bundle
   Its md5 must be d44b3b40200ebb4e1f946f8d520b6e1f. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p5-forces-pictures.bundle" p5b-border-pictures
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/check-script.js <id> for every lessons/*/*.script.json (44)   expect: every one exits 0
   node tools/audit-lessons.js             expect: exit 1; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO 123
   python tools/art/diagrams.py --check    expect: ok, 1008 files, 0 faults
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
   a. 1400 px, AI lesson, Physics, "Moments, levers and gears", number 1 in "Jump to": "Turning about a pivot" on the left, then "The moment of a force" (the letters) and "Pushing at a slant" on the right.
   b. 1400 px, evening look, AI lesson, "Gravity", number 2: "Every mass pulls every other" on the left, then "A pull on each kilogram" on the right. "A gravitational field" comes up only after the spacecraft question.
   c. 1400 px, AI lesson, "Pressure in fluids and atmospheric pressure", number 2: "Pressure increases with depth" on the left says "more pressure" at 5 m, not a figure. Then "Pressure in a liquid" on the right, with the ρ showing properly.
   d. 1400 px, slides, "Momentum", "Force and change in momentum", part 2: "F = m Δv ÷ Δt" shows both Δ signs properly in the picture.
   e. 1400 px, slides, all five lessons, all topics: never two pictures at once.
   f. 1400 px, slides, "Moments, levers and gears", "Levers and gears", part 3: the two gears have arrows turning opposite ways.
   g. 390 px, slides, "Forces and elasticity", first pages: each picture fits under the words, with no sideways scrolling.
   Report faults only. Do not fix or redesign anything.
7. Save this whole prompt, word for word, as docs/briefs/2026-12-30-p5-forces-pictures.md. The P5 line in STATE.md is already in the bundle.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list the 166 files above and the brief. Nothing else.
   Commit as ONE commit, message:
   P5 part 2: 49 pictures
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the last lines of step 4, what you saw in step 6, and anything you could not check.

Do not start another step of the plan.
