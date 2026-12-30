P5 part 1: 42 pictures. One commit. Do not redesign or rewrite anything.

Geography G1 stays off.

WHAT IT IS
A git bundle, p5-motion-pictures.bundle, built on commit 7b54376. It holds one commit (0d41e18, 138 files: 127 new, 11 changed):
- New: 42 drawings in diagrams/physics/, 84 copies (day and evening) in diagrams/home-school/physics/, tools/draw-p5-border-diagrams.js.
- p5-forces-motion, p5-newtons-laws and p5-stopping-distance (.json and .script.json, six files): picture fields only. No teaching words change.
- p4-unstable-nucleus (three files) and tools/draw-p4-border-diagrams.js: the particle count you reported.
- docs/STATE.md.
No js, css or index.html changes.

DECIDED BY JASON: in the AI lessons, pictures named in the lesson script stay up at the "Predict" questions. That is not a fault. Do not report it.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be 7b54376 and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p5-motion-pictures.bundle
   Its md5 must be 45fdc89bd3afefc926df025e41cb1740. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p5-motion-pictures.bundle" p5a-border-pictures
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/check-script.js <id> for every lessons/*/*.script.json (44)   expect: every one exits 0
   node tools/audit-lessons.js             expect: exit 1; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO 123
   python tools/art/diagrams.py --check    expect: ok, 910 files, 0 faults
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
5. No paid calls in this install. Do not run the marking check: js/teach-script.js has not changed.
6. Serve the site locally and look at these pages. Tap through them; do not send typed answers. Report what you see and any console error:
   a. 1400 px, AI lesson, Physics, "Forces and motion", number 6 in "Jump to": "Friction" on the left, then "Normal contact force" on the right. "Touching, or not touching" comes up only after the question "Which of these is a contact force?".
   b. 1400 px, evening look, AI lesson, "Newton's laws of motion", number 5: "The trolley practical" on the left, then "Making the pull bigger" on the right. Both are in evening colours.
   c. 1400 px, AI lesson, "Newton's laws of motion", number 3: "A pushes B, and B pushes A" on the left. "Two forces, on two different objects" comes up only after the wall and rocket questions.
   d. 1400 px, slides, "Forces and motion", "Acceleration and velocity-time graphs", part 1: the Δ in "a = Δv ÷ t" shows properly in the picture.
   e. 1400 px, slides, "Newton's laws of motion" and "Stopping distance", all topics: never two pictures at once.
   f. 1400 px, slides, "Radioactivity", the "Radioactive decay" picture: the same number of particles on both sides.
   g. 390 px, slides, "Stopping distance", first pages: each picture fits under the words, with no sideways scrolling.
   Report faults only. Do not fix or redesign anything.
7. Save this whole prompt, word for word, as docs/briefs/2026-12-30-p5-motion-pictures.md. The P5 line in STATE.md is already in the bundle.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list the 138 files above and the brief. Nothing else.
   Commit as ONE commit, message:
   P5 part 1: 42 pictures
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the last lines of step 4, what you saw in step 6, and anything you could not check.

Do not start another step of the plan.
