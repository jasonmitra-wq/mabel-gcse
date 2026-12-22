Home School fixes: apply a finished, tested change. Do not redesign or rewrite anything. One commit.

Jason has approved this. It touches shared lesson code (js/lessons.js, js/glossary.js), but no tutor wording, marking or teaching logic.

WHAT IT IS
A git bundle, home-school-fixes.bundle, built on commit 141a641. It holds one commit (acbd78d, 5 files: css/home-school.css, index.html, settings.html, js/glossary.js, js/lessons.js):
- js/lessons.js: sentences are shown as written, no longer cut at a dash, a comma or word 12. Flag WHOLE_SENTENCES, on; false brings the splitter back.
- js/glossary.js: oneLine no longer ends a definition at "e.g.", "i.e.", "approx.", "etc.", "vs." or "Dr."
- settings.html: the tab title says "Settings — Home School".
- css/home-school.css, phone width only: the name sits on two lines and is never cut; it also shows on a lesson opened from the home screen; "Back to app" stays on one line, and the "Settings" label beside it is hidden.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git status --porcelain. The only thing it may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report. Run git pull.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\home-school-fixes.bundle
   Its md5 must be ec09946d5671e137de602b9e53ec1e32. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\home-school-fixes.bundle" HEAD
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/skin-tokens.js --check          expect: ok, 199 names
   node tools/check-versions.js               expect: ok
   node tools/check-cp-order.js               expect: PASS, 540 of 540
   node tools/check-lx-order.js               expect: PASS
   node tools/check-tap-order.js              expect: PASS
   node tools/check-polish.js                 expect: ok
   node tools/check-kp-run.js                 expect: exit 0
   node tools/check-teach-default.js          expect: 12/12 passed
   node tools/check-widget-cover.js           expect: all ok
   node tools/audit-lessons.js                expect: exit 1, with the same totals as STATE.md records for stage 1
   If a check rewrites a tracked report file, restore the file. If anything is not as expected, STOP: do not commit, and report the output.
5. Serve the site locally and look, at 390 px and at full width:
   - Stopping distance, first slide, opened as slides without a key: the bullets read "...the grip between the tyres and the road." with no cut, and "Home School" shows in the header.
   - "Words I've learned", with p5-forces-motion marked as opened: Scalar ends "(e.g. speed, mass, distance)."
   - Settings: the tab title, and "Back to app" on one line.
   Report any console error. Make no API call.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-22-home-school-fixes.md.
7. In docs/STATE.md, in the "Home School look" section, replace the "Open defects found on the way, not fixed" line with:
   - Fixed 2026-12-22 (brief docs/briefs/2026-12-22-home-school-fixes.md): (a) sentences cut mid-way on first slides and in some key-point lead-ins, flag WHOLE_SENTENCES in js/lessons.js. Corrected count: in the 44 lessons she can open, 40 were affected (89 bullets, 12 introductions). (b) definitions cut off at "e.g." or "approx.", js/glossary.js oneLine. (c) Settings tab title. (d) phone header name cut or missing. (e) "Back to app" wrapping. Checks: <one line of real results>. API spend: 0.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list exactly 7 files (the 5 above, STATE.md and the brief).
   Commit as ONE commit, message:
   Home School fixes: whole sentences, whole definitions, phone header, settings title
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the output of step 4 (last lines are enough), what you saw in step 5, and anything you could not check.

Do not start stage 2.
