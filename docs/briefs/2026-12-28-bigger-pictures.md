Lesson pictures open big, and use the full width of a phone. One commit. Do not redesign or rewrite anything.

This fixes the small print you reported on 2026-12-28. No lesson wording changes. No paid calls. Geography G1 stays off.

WHAT IT IS
A git bundle, bigger-pictures.bundle, built on commit d16808c. It holds one commit (b778fef, 6 files): css/style.css, docs/STATE.md, index.html, js/lesson-extras.js, js/lessons.js, settings.html.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be d16808c and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\bigger-pictures.bundle
   Its md5 must be 31601f595ab3ef1149128ef0b4ccda7d. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\bigger-pictures.bundle" bigger-pictures
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/audit-lessons.js             expect: exit 1; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO 129
   node tools/skin-tokens.js --check       expect: ok, 198 names
   node tools/check-versions.js            expect: ok
   node tools/check-cp-order.js            expect: PASS
   node tools/check-lx-order.js            expect: PASS
   node tools/check-tap-order.js           expect: PASS
   node tools/check-polish.js              expect: ok
   node tools/check-kp-run.js              expect: exit 0
   node tools/check-teach-default.js       expect: 12/12 passed
   node tools/check-widget-cover.js        expect: all ok
   If a check rewrites a tracked report file, restore the file. If anything is not as expected, STOP: do not commit, and report the output.
   Do not run check-buttons.py, check-contrast.py or check-walls.py: they take many minutes. The planning chat ran check-walls.py and the lesson-page part of check-buttons.py (0 faults).
5. Serve the site locally and look at these. Report what you see and any console error:
   a. At 390 px: Physics, Energy, lesson 1, "The eight energy stores". The picture uses the full width of the card. "Tap to see it bigger" opens it, it slides sideways, and Close goes back to the same page and part.
   b. At 390 px: Physics, Electricity, lesson 1, "Electric current": the same.
   c. On a wide window: page a again. The big picture fits the window, and both Close and the Escape key shut it.
   Report faults only. Do not fix or redesign anything.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-28-bigger-pictures.md. The STATE.md line is already in the bundle.
7. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list exactly 7 files (the 6 above and the brief).
   Commit as ONE commit, message:
   Lesson pictures open big, and use the full width of a phone
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
8. Report: the commit hash, the last lines of step 4, what you saw in step 5, and anything you could not check.

Do not start another step of the plan.
