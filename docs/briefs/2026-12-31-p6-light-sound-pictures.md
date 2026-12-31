P6 part 2: 37 pictures. One commit. Do not redesign or rewrite anything.

Geography G1 stays off.

WHAT IT IS
A git bundle, p6-light-sound-pictures.bundle, built on commit e590add. It holds one commit (6643d41, 134 files: 111 new, 23 changed):
- New: 37 drawings in diagrams/physics/, 74 copies (day and evening) in diagrams/home-school/physics/.
- p6-light and p6-sound (.json and .script.json, four files): picture fields only. No teaching words change.
- p6-four-things (three files): the refracted ray you reported.
- p6-colour (three files): the blue object through a red filter is a question in the lesson, so the picture now shows a white and a black object instead.
- p6-cube, p6-in-and-out and p6-absorbing-test (nine files): black surfaces are now black in the evening look too.
- tools/draw-p6-border-diagrams.js, tools/draw-p6-more-diagrams.js, tools/art/diagrams.py (one fixed white added) and docs/STATE.md.
No js, css or index.html changes.

DECIDED BY JASON: in the AI lessons, pictures named in the lesson script stay up at the "Predict" questions. That is not a fault. Do not report it.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be e590add and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p6-light-sound-pictures.bundle
   Its md5 must be 7fef9321ff23de406f6589ae1c292da5. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\p6-light-sound-pictures.bundle" p6b-border-pictures
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/check-script.js <id> for every lessons/*/*.script.json (44)   expect: every one exits 0
   node tools/audit-lessons.js             expect: exit 1; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO 123
   python tools/art/diagrams.py --check    expect: ok, 1174 files, 0 faults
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
   a. 1400 px, AI lesson, Physics, "Reflection, refraction, colour and lenses", number 2 in "Jump to": "Going into glass" on the left, then "Straight along the normal" on the right. "Refraction through a glass block" comes up only after the question about a ray leaving the glass.
   b. 1400 px, evening look, same lesson, number 3: "White light is a mix" on the left. After the red apple question, "Why things look coloured" comes up on the right. Its white object is pale and its black object is black.
   c. 1400 px, evening look, AI lesson, "Sound waves and hearing", number 3: "Pitch" on the left, then "Loudness", then "Inside your ear" on the right. "Pitch and loudness" comes up only after the 25 kHz question.
   d. 1400 px, slides, "The electromagnetic spectrum", "What all EM waves have in common", last part: in "refract", the ray leaves the block parallel to the way it went in.
   e. 1400 px, slides, both lessons, all topics: never two pictures at once.
   f. 1400 px, slides, evening look, "Black body radiation", "Required practical", part 1: the matt black face of the cube is black.
   g. 390 px, slides, "Sound waves and hearing", first pages: each picture fits under the words, with no sideways scrolling.
   Report faults only. Do not fix or redesign anything.
7. Save this whole prompt, word for word, as docs/briefs/2026-12-31-p6-light-sound-pictures.md. The P6 line in STATE.md is already in the bundle.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list the 134 files above and the brief. Nothing else.
   Commit as ONE commit, message:
   P6 part 2: 37 pictures
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the last lines of step 4, what you saw in step 6, and anything you could not check.

Do not start another step of the plan.
