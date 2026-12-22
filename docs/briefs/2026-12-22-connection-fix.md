Lost-connection fix: apply a finished, tested change. Do not redesign or rewrite anything. One commit.

Jason approved this change to shared code (js/app.js, the AI call). No marking, teaching or tutor wording changes.

WHAT IT IS
A git bundle, connection-fix.bundle, built on commit e959f55. It holds one commit (2ca2d91, 2 files):
- js/app.js: flag CONNECTION_FIX. When the connection drops, the waiting bubble says "The connection has dropped. Trying again…". It tries 3 times, 2 s apart (was 5 times, 3 s apart), and once only while the connection is still down. A request that hangs is stopped. false = as before.
- index.html: app.js version number.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git status --porcelain. The only thing it may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report. Run git pull.
2. The bundle is C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\connection-fix.bundle
   Its md5 must be 1a324a6c2a7ce9a7b5ddcf845feef068. If it differs, STOP.
3. Apply it:
   git fetch "C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\connection-fix.bundle" HEAD
   git cherry-pick --no-commit FETCH_HEAD
   If there is any conflict, run git cherry-pick --abort (or git reset --hard HEAD if that refuses), then STOP and report. Do not resolve conflicts by hand.
4. Run these; each must exit 0:
   node tools/check-versions.js
   node tools/check-kp-run.js
   node tools/check-teach-default.js
   node tools/check-polish.js
   If one does not, STOP: do not commit, and report the output.
5. Save this whole prompt, word for word, as docs/briefs/2026-12-22-connection-fix.md.
6. In docs/STATE.md, open defects table, row 12: keep the description and change the status to: fixed 2026-12-22 (CONNECTION_FIX in js/app.js, brief docs/briefs/2026-12-22-connection-fix.md): message at once, lesson carries on after about 4 s; a hanging request is stopped, about 23 s in all. Tested in the planning chat on p6-sound with a stubbed API: offline, hanging, restored, normal, flag off. API spend: 0.
7. Stage only these four files: js/app.js, index.html, docs/STATE.md, docs/briefs/2026-12-22-connection-fix.md. Commit as ONE commit, message:
   Lost connection in AI lessons: say so, and carry on after about 4 seconds
   Push with git push origin HEAD:main. Then run git fetch and confirm that origin/main is your commit.
8. Report the commit hash and the last line of each check.

Make no API call. Do not start P8.
