Geography G1: apply the 15 graded corrections, the 15 diagrams and the review cycle. One commit. Do not redesign or rewrite anything.

Jason approved the review cycle and this step on 2026-12-23. No app code changes. No paid calls. G1 stays off ("available": false): do not switch it on.

WHAT IT IS
A git bundle, g1-diagrams.bundle, built on commit 34c52ba. It holds one commit (9e09714, 58 files):
- lessons/geography/g1-*.json (8): the 15 corrections listed in tools/spec-check-results/G1-TRIAGE.md, and the diagrams with their captions.
- diagrams/geography/g1-*.svg (15) and diagrams/home-school/geography/g1-*.svg (30, day and evening).
- tools/draw-g1-diagrams.js and tools/geo-map-data.json (new); tools/lib-draw.js (it can now write to any subject's folder; Physics is still the default).
- tools/spec-check-results/G1-TRIAGE.md (new). docs/RUNBOOK.md: REVIEW CYCLE added to section 3.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git status --porcelain. The only thing it may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report. Run git pull.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\g1-diagrams.bundle
   Its md5 must be 6c79eead3dc00484c5374e57b65a3a28. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\g1-diagrams.bundle" g1-diagrams
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/audit-lessons.js                expect: exit 1; 182 lessons; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO "no diagram" 134. No ERROR for any g1- lesson
   python tools/art/diagrams.py --check       expect: ok, 202 files, 0 faults
   node tools/build-glossary.js --check       expect: only physics "would change" (already out of date; leave it)
   node tools/skin-tokens.js --check          expect: ok, 199 names
   node tools/check-versions.js               expect: ok
   node tools/check-cp-order.js               expect: PASS
   node tools/check-lx-order.js               expect: PASS
   node tools/check-tap-order.js              expect: PASS
   node tools/check-polish.js                 expect: ok
   node tools/check-kp-run.js                 expect: exit 0
   node tools/check-teach-default.js          expect: 12/12 passed
   node tools/check-widget-cover.js           expect: all ok
   If a check rewrites a tracked report file, restore the file. If anything is not as expected, STOP: do not commit, and report the output.
5. CONFIRM (review cycle, step 4). For each of the 15 MUST FIX items in G1-TRIAGE.md, look only at the changed field and at data/spec/geography.md, and say "right" or "wrong, because ...". Do not re-read whole lessons, do not look for new faults, and do not change any lesson. If you happen to notice a wrong fact, put it in the report as one line.
6. Serve the site locally. "The Challenge of Natural Hazards" must still say "Coming soon" and must not open. Open one Physics lesson that has a diagram and check that the picture still shows. Report any console error.
7. Save this whole prompt, word for word, as docs/briefs/2026-12-23-g1-corrections-and-diagrams.md.
8. In docs/STATE.md, in the "Runbook position" line, change "Next: triage by the planning chat, diagrams, then scripts. G1 is off." to: Triage done, 15 corrections and 15 diagrams applied 2026-12-23 (brief docs/briefs/2026-12-23-g1-corrections-and-diagrams.md). G1 text frozen at this commit: 57 found, 15 fixed, 42 dropped (tools/spec-check-results/G1-TRIAGE.md). Next: scripts, one real session, then switch G1 on. G1 is off.
   If any item in step 5 is wrong, write "G1 text not frozen: item(s) <numbers> to redo once" in place of "G1 text frozen at this commit".
9. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list exactly 60 files (the 58 above, STATE.md and the brief), none from tools/site-test-runs, data/spec or data/exam.
   Commit as ONE commit, message:
   Geography G1: 15 corrections, 15 diagrams, review cycle in the runbook
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
10. Report: the commit hash, the output of step 4 (last lines are enough), the 15 lines from step 5, what you saw in step 6, and anything you could not check.

Do not start another step of the plan.
