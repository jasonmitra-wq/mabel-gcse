Home School look, stage 1: apply a finished, tested change. Do not redesign or rewrite anything. One commit.

Jason has approved this. It touches shared files, including js/teach.js and js/lessons.js, but only colours, fonts and two progress-bar colours. No tutor wording, marking or teaching logic changes.

WHAT IT IS
A git bundle, home-school-stage1.bundle, built on commit a84eb92. It holds one commit (c4de30e, 58 files):
- the name Home School, a new palette, new fonts (kept in fonts/), a new home screen, and a daytime and an evening version
- every colour and font written straight into the code wrapped as var(--name, <the old value>), so the old look is unchanged when the switch is off
- the switch: HOME_SCHOOL in js/home-school.js, on

STEPS
1. Check you are in C:\dev\mabel-gcse (or a worktree of it) and can push. Run git status --porcelain: it must be empty, otherwise STOP and report. Run git pull.
2. Find home-school-stage1.bundle. Look in Jason's Downloads folder first, then his OneDrive folder Documents\Claude Projects\Mabel, then search for it by name. Check its md5 is a629b39bf6ab7e2e22c379ee7fbbb986. If it differs, STOP.
3. Apply it, putting in the real path:
   git fetch "<path>\home-school-stage1.bundle" HEAD
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/skin-tokens.js --check          expect: ok, 199 names
   node tools/skin-tokens.js --prove HEAD     expect: 13 of 17 files identical once unwrapped; the changed lines listed are only in settings.html, index.html, js/app.js and js/lessons.js
   node tools/check-versions.js               expect: ok
   node tools/check-cp-order.js               expect: PASS, 540 of 540
   node tools/check-lx-order.js               expect: PASS
   node tools/check-tap-order.js              expect: PASS
   node tools/check-polish.js                 expect: ok
   node tools/check-kp-run.js                 expect: exit 0
   node tools/check-teach-default.js          expect: the same result as before this change
   node tools/check-widget-cover.js           expect: the same result as before this change
   node tools/audit-lessons.js                expect: the same totals as before this change (it exits 1 today)
   For the three "same as before" checks, get the "before" result from a temporary worktree of HEAD, then remove that worktree. If a check rewrites a tracked report file, restore the file.
   If anything is not as expected, STOP: do not commit, and report the output.
5. Serve the site locally and look at it in the browser: the home screen, one topic, one slide with a diagram, one AI lesson, and settings. Do each in the daytime and the evening version (button in the header), at full width and at 390 px. Report any console error. Make no API call.
6. Save this whole prompt, word for word, as docs/briefs/2026-12-22-home-school-stage1.md.
7. In docs/STATE.md, directly under the "Runbook position" line, add this section, with real results in place of the angle brackets:

   Home School look (Jason, 2026-12-22; brief docs/briefs/2026-12-22-home-school-stage1.md). Flag HOME_SCHOOL in js/home-school.js, on; false brings back the old look and the old home screen.
   - Stage 1, applied: name, palette, fonts, home screen, daytime and evening versions. The dial and "finished" on the home screen read Store.hasFinished, not covered.
   - Colours have jobs: brass = you are here; blue = first part, cold, negative, south; red = second part, hot, positive, north, and "not yet"; green = right. Never colour alone.
   - Checks: <one line each>.
   - Stage 2, open: recolour the 74 diagrams (today they keep a dark ground in a brass frame). Stage 3, open: new drawings, topic by topic, Physics first; the drawing code is in tools/art/.
   - Open defects found on the way, not fixed: (a) _shortenSentence in js/lessons.js cuts long intro bullets mid-sentence ("the grip between the. Tyres and the road."); it alters 390 bullets in 152 of 219 lesson files. (b) "Words I've learned" cuts some definitions off at "e.g.".
   API spend: 0.

8. Commit everything as ONE commit, message:
   Home School look, stage 1: name, palette, fonts, home screen, evening version (flag HOME_SCHOOL)
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the output of step 4 word for word, what you saw in step 5, and anything you could not check.

Do not start stage 2, and do not fix the two defects.

---

Amendment (Jason, 2026-12-22, after step 1 stopped on an untracked folder), word for word:

Neither. Leave tools/site-test-runs/2026-12-15/p7-magnets/ exactly where it is: don't delete it, move it or commit it.

Treat step 1 as passed, as long as that folder is the only thing git status --porcelain shows. If anything else shows up, STOP and report.

Now run the whole brief from git pull in step 1, with one change to step 8: do not use git add -A or git add . on its own. Stage everything except that folder:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
Before you commit, run git diff --cached --name-only and confirm nothing from that folder is listed.

After the push, git status --porcelain should show only that folder.

The bundle is in Jason's OneDrive folder: C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\home-school-stage1.bundle

In your final report, add one line saying the p7-magnets screenshots are still uncommitted.
