AI lessons: pictures in the borders. One commit. Do not redesign or rewrite anything.

Jason approved this change to the shared AI-lesson code on 2026-12-28 (layout A, all 44 scripted lessons). Geography G1 stays off.

WHAT IT IS
A git bundle, margin-pictures.bundle, built on commit 8250e2b. It holds one commit (c237c70, 9 files, all changed, none new):
- js/teach-script.js: flag AUTO_PICTURES. A picture the lesson file has and the script never shows now comes with one of that part's messages. Not in the quiz, and not before an early guess question. No teaching words change.
- js/teach.js: flag MARGIN_PICTURES. At 1180 px and wider the pictures stand in the left and right borders, and "Jump to" is a row of numbers. Narrower screens keep the pictures in the chat.
- js/home-school.js: the topic engraving for a border with no picture.
- index.html, settings.html: ?v= numbers (home-school 4, teach-script 41, teach 44).
- lessons/physics/p2-current-voltage.script.json: "The picture below puts" is now "The picture puts".
- tools/check-script.js: a new check, F18. docs/FAULTS.md: fault F18. docs/STATE.md.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git fetch and git status --porcelain. HEAD must be 8250e2b and equal to origin/main. The only thing status may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\margin-pictures.bundle
   Its md5 must be 5f4be488e692655a9c1f13b2f37c60e3. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\margin-pictures.bundle" margin-pictures
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report which files. Do not resolve conflicts by hand.
4. Run these and keep the output:
   node tools/check-script.js <id> for every lessons/*/*.script.json (44)   expect: every one exits 0
   node tools/audit-lessons.js             expect: exit 1; errors 111 / 29 / 5, warnings 145 / 103 / 38 / 6, INFO 123
   python tools/art/diagrams.py --check    expect: ok, 396 files, 0 faults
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
5. The runbook asks for the marking check after any change to js/teach-script.js. Run node tools/check-script-marking.js once (live calls, about $0.15; the only paid call allowed here). Use SPEC_CHECK_API_KEY as the runbook says. Never print the key. It must pass. If it fails, STOP and report; do not commit. Add its cost to the "Month spend" line in docs/STATE.md.
6. Serve the site locally and look at these AI lessons. Tap through them; do not send typed answers, so no paid calls are made. Report what you see and any console error:
   a. 1400 px: Geography, "The Changing Economic World: Development", tap number 4 in "Jump to". The left border shows "Why the development gap exists", the right shows the factory engraving, and the chat does not repeat the picture.
   b. The same page: tap the left picture. It opens big and closes again.
   c. 1400 px: Physics, Magnetism, magnets lesson, number 4, then Next until the relay picture shows on the left, with the magnet engraving on the right.
   d. Switch that page to the evening look: both the picture and the engraving change with it.
   e. 390 px: Physics, Space, the solar system lesson: keep going until the picture of the planets appears in the chat, under a message. There are no borders and no sideways scrolling.
   f. 1000 px: the same lesson has the old two columns, and "Jump to" is a list of names.
   Report faults only. Do not fix or redesign anything.
7. Save this whole prompt, word for word, as docs/briefs/2026-12-28-margin-pictures.md. The margin-pictures lines in STATE.md and FAULTS.md are already in the bundle.
8. Do not use git add -A or git add . on its own. Stage with:
   git add -A -- . ":(exclude)tools/site-test-runs/2026-12-15/p7-magnets"
   Run git diff --cached --name-only: it must list the 9 files above and the brief, plus any report the marking check saved in tools/marking-runs/. Nothing else.
   Commit as ONE commit, message:
   AI lessons: pictures in the borders
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
9. Report: the commit hash, the last lines of steps 4 and 5 with the cost, what you saw in step 6, and anything you could not check.

Do not start another step of the plan.
