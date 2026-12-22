Home School look, stage 2 (diagrams): apply a finished, tested change. Do not redesign or rewrite anything. One commit.

Jason has approved this. It touches no lesson file, no tutor wording, no marking and no teaching logic.

WHAT IT IS
A git bundle, home-school-stage2.bundle, built on commit 2e0b37e. It holds one commit (a150230, 125 files):
- diagrams/home-school/: a daytime and an evening copy of all 58 Physics and Geography diagrams (116 files). The originals are not changed.
- tools/art/diagrams.py: draws and checks those copies. Only colours, fonts and font sizes differ from the originals, plus three labels in p4-penetration moved up 5 units.
- js/home-school.js: with HOME_SCHOOL on, shows the copy in place of the original and follows the day/evening button. Off: the originals.
- css/home-school.css, index.html, settings.html (version numbers), one small font with its licence, docs/RUNBOOK.md, tools/art/README.md.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git status --porcelain. The only thing it may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report. Run git pull.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\home-school-stage2.bundle
   Its md5 must be a6896d65c2d4a851daef813e0debf010. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\home-school-stage2.bundle" HEAD
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   python tools/art/diagrams.py --check       expect: ok, 116 files, 0 faults (if there is no Python here, say so and go on; do not run --write)
   node tools/skin-tokens.js --check          expect: ok, 199 names
   node tools/check-versions.js               expect: ok
   node tools/check-cp-order.js               expect: PASS, 540 of 540
   node tools/check-lx-order.js               expect: PASS
   node tools/check-tap-order.js              expect: PASS
   node tools/check-polish.js                 expect: ok
   node tools/check-kp-run.js                 expect: exit 0
   node tools/check-teach-default.js          expect: 12/12 passed
   node tools/check-widget-cover.js           expect: all ok
   node tools/check-diagrams.js               expect: the same result as before this change (get the "before" from a temporary worktree of HEAD, then remove it)
   node tools/audit-lessons.js                expect: exit 1, with the totals STATE.md records for stage 1
   If a check rewrites a tracked report file, restore the file. If anything is not as expected, STOP: do not commit, and report the output.
5. Serve the site locally and look, at 390 px and at full width:
   - Stopping distance, opened as slides without a key, at the slide with the graph. It is on the page's own colour, not black. Press the day/evening button while it is showing: the graph changes with the page.
   - An AI lesson with a diagram (stub key, API blocked): the diagram in the lesson, and the same one enlarged.
   Report any console error and any picture that does not load. Make no API call.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-22-home-school-stage2.md.
7. In docs/STATE.md, in the "Home School look" section, replace the "Stage 2, open" line with these two:
   - Stage 2, applied 2026-12-22 (brief docs/briefs/2026-12-22-home-school-stage2.md): the 58 Physics and Geography diagrams have daytime and evening copies in diagrams/home-school/, drawn by tools/art/diagrams.py; the originals are unchanged. The 16 Biology diagrams are not converted: no lesson she can open uses them, several have overlapping labels, and they are to be redrawn when their topics come up. Checks: <one line of real results>. API spend: 0.
   - Stage 3, open: new drawings, topic by topic, Physics first; the drawing code is in tools/art/.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list exactly 127 files (the 125 above, STATE.md and the brief), none from p7-magnets.
   Commit as ONE commit, message:
   Home School look, stage 2: Physics and Geography diagrams, daytime and evening
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the output of step 4 (last lines are enough), what you saw in step 5, and anything you could not check.

Do not start stage 3.
