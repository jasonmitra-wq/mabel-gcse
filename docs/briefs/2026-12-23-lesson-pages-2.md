Lesson pages, part 2: every long page a part at a time, and a wall-of-text check. One commit. Do not redesign or rewrite anything.

Jason approved this on 2026-12-23. No lesson text changes. No paid calls. Geography G1 stays off.

WHAT IT IS
A git bundle, lesson-pages-2.bundle, built on commit 69077c3. It holds one commit (04b4982, 8 files): css/home-school.css, css/style.css, docs/STATE.md, index.html, js/lessons.js, settings.html, tools/check-buttons.py, tools/check-walls.py (new).
Flag in js/lessons.js: ALL_PARTS (true; false brings back the whole page at once on the first page, notes, mistakes, exam tips, cards and newer Electricity pages).

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be 69077c3 and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\lesson-pages-2.bundle
   Its md5 must be bfa98a176f5e53f72ed02ca4df961ede. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\lesson-pages-2.bundle" lesson-pages-2
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/audit-lessons.js          expect: exit 1; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO 134
   node tools/skin-tokens.js --check    expect: ok, 198 names
   node tools/check-versions.js         expect: ok
   node tools/check-cp-order.js         expect: PASS
   node tools/check-lx-order.js         expect: PASS
   node tools/check-tap-order.js        expect: PASS
   node tools/check-polish.js           expect: ok
   node tools/check-kp-run.js           expect: exit 0
   node tools/check-teach-default.js    expect: 12/12 passed
   node tools/check-widget-cover.js     expect: all ok
   If a check rewrites a tracked report file, restore the file. If anything is not as expected, STOP: do not commit, and report the output.
   Do not run check-buttons.py, check-contrast.py or check-walls.py: they take many minutes and were run by the planning chat (0 faults).
5. Serve the site locally and look at these. Report what you see and any console error:
   a. Physics, Energy, lesson 3 (Conservation of energy and energy dissipation), first page: it shows part 1 with a Next button; on part 2 a Back button appears and works.
   b. The same lesson, common mistakes: one mistake at a time, "Mistake 1 of 4", and "Next mistake" works.
   c. The same lesson, last page (cards): a few cards at a time. "More cards", "Save", "Show it all" and "Practice questions" each work.
   d. Physics, Waves, "Reflection, refraction, colour and lenses", the Refraction page: one picture at a time beside the text, and "Show it all" shows both pictures.
   e. Page a again at 390 px: nothing runs off the side.
   Report faults only. Do not fix or redesign anything.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-23-lesson-pages-2.md. The STATE.md line is already in the bundle.
7. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list exactly 9 files (the 8 above and the brief).
   Commit as ONE commit, message:
   Lesson pages: every long page a part at a time, wall-of-text check
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
8. Report: the commit hash, the last lines of step 4, what you saw in step 5, and anything you could not check.

Do not start another step of the plan.
