Geography G1: apply the corrections, then run the paid check against the specification. One commit. Do not redesign or rewrite anything. Do not fix what the check finds: report it.

Pasting this prompt is Jason's approval for the paid run below, up to $3.50. No app code changes. G1 stays off ("available": false): do not switch it on.

WHAT IT IS
A git bundle, g1-fixes.bundle, built on commit 0abc26d. It holds one commit (71a761a, 7 files): six lessons in lessons/geography/ (g1-climate-change, g1-living-with-hazards, g1-storm-effects, g1-tectonic-effects, g1-uk-weather, g1-weather-hazards) and data/glossary/geography.json. It covers all 20 points of your step 6a and the two partly done points of 6b.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git status --porcelain. The only thing it may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report. Run git pull. If you use a worktree, make sure data/spec/geography.md is there (it is local only: copy it from C:\dev\mabel-gcse, do not commit it).
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\g1-fixes.bundle
   Its md5 must be 7ae5a2317e34af4ad9c0b8d85105aa94. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\g1-fixes.bundle" g1-fixes
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/audit-lessons.js                expect: exit 1; 182 lessons; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO "no diagram" 142. No ERROR for any g1- lesson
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
   python tools/art/diagrams.py --check       expect: ok, 172 files, 0 faults
   If a check rewrites a tracked report file, restore the file. If anything is not as expected, STOP: do not commit, do not spend, and report the output.
5. The paid check. Key: the environment variable SPEC_CHECK_API_KEY only. Never print or write it. Never read ANTHROPIC_API_KEY.
   a. Dry run first:
      node tools/spec-check.js g1-natural-hazards g1-tectonic-hazards g1-tectonic-effects g1-living-with-hazards g1-weather-hazards g1-storm-effects g1-uk-weather g1-climate-change
      If the estimate is over $3.50, or any lesson's specification section is not found, do not run it: go to step 6 and say so in the report.
   b. Then once, for real:
      node tools/spec-check.js --run --max-usd 3.5 g1-natural-hazards g1-tectonic-hazards g1-tectonic-effects g1-living-with-hazards g1-weather-hazards g1-storm-effects g1-uk-weather g1-climate-change
      If a lesson's call fails, run that one lesson once more, as long as the total recorded stays under $3.50. After that, leave it and report it.
   c. Do not change any lesson because of the results.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-23-g1-fixes-and-check.md.
7. In docs/STATE.md:
   a. In the "Runbook position" line, change "Next: spec-check, triage by the planning chat, diagrams, then scripts. G1 is off." to: Corrections applied and spec-check run 2026-12-23 (brief docs/briefs/2026-12-23-g1-fixes-and-check.md). Next: triage by the planning chat, diagrams, then scripts. G1 is off. (If the paid check did not run, say that instead.)
   b. In the "Month spend (December 2026)" line, add the cost the tool recorded to the total and name this run, in the line's own style.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only. It must list only: the 7 bundle files, docs/STATE.md, the brief, tools/spec-check-results/SUMMARY.md and one tools/spec-check-results/g1-*.json per lesson checked (18 files if all eight ran). Nothing from data/spec, data/exam or tools/site-test-runs, and no key in any file.
   Commit as ONE commit, message:
   Geography G1: review corrections applied, spec-check run
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report:
   - the commit hash and the output of step 4 (last lines are enough)
   - the cost: estimate and actual
   - every finding, lesson by lesson: the kind, the field, the specification words quoted and the reason given. Do not shorten the list. For each, add one line saying whether you agree, after looking at the lesson and at data/spec/geography.md
   - anything you could not check

Do not start another step of the plan.
