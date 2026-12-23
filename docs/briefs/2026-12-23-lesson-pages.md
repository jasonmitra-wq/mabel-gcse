Lesson pages: a few sentences at a time, notes page rebuilt, faint text fixed. One commit. Do not redesign or rewrite anything.

Jason asked for this on 2026-12-23. No lesson text changes. No paid calls. Geography G1 stays off.

WHAT IT IS
A git bundle, lesson-pages.bundle, built on commit 79b3645. It holds one commit (652a06f, 8 files): css/home-school.css, css/maths.css, css/style.css, docs/STATE.md, index.html, js/lessons.js, settings.html, tools/check-contrast.py (new).
Flags in js/lessons.js: PAGE_PARTS (true; false brings back the whole page at once) and NOTES_TICK (false; true brings back the tick box).

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be 79b3645 and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\lesson-pages.bundle
   Its md5 must be 43c3eef8539d5be48fe6cbe18c11c83e. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\lesson-pages.bundle" lesson-pages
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
   Do not run check-buttons.py or check-contrast.py: both take many minutes and were run by the planning chat (0 faults).
5. Serve the site locally and look at these. Report what you see and any console error:
   a. Physics, Energy, lesson 1. On "Conservation of energy — the rule that never breaks", the page shows a few sentences and "Part 1 of ...". Next part, Back and Show it all each work.
   b. The "Write these into your notes" page in the same lesson: two columns, every key word visible, and Next works without a tick.
   c. Geography G5, first lesson, "Ways of classifying countries": the picture is beside the text on a wide window, and under it at 390 px.
   Report faults only. Do not fix or redesign anything.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-23-lesson-pages.md. The STATE.md line is already in the bundle.
7. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list exactly 9 files (the 8 above and the brief).
   Commit as ONE commit, message:
   Lesson pages: a few sentences at a time, notes page rebuilt, faint text fixed
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
8. Report: the commit hash, the last lines of step 4, what you saw in step 5, and anything you could not check.

Do not start another step of the plan.
