Brief from the planning chat, 2026-12-12 (pasted by Jason), saved word for word.

Shared fix: own-words feedback and the second try on number questions (Jason approved 2026-12-12; shared teach-mode code). One commit.

0. git pull; HEAD 72fd9e9 or later. No other session in this folder. Baseline: check-script on all 37; check-polish; check-tap-order; check-teach-default; check-kp-run --jason (the 4 known FAILs F14–F17); check-transcript on the latest site-test transcript of every scripted lesson (record the F6 echo count).

1. New flag SHARED_FB_FIX in js/teach-script.js, on by default, set like SCRIPT_POLISH (env SHARED_FB_FIX=0 turns it off in Node). With it off, every reply must be byte-identical to 72fd9e9: prove it with tools/check-flag-identical.js (or the walk output) on all 37 scripted lessons.

2. ownFeedback (line 42) with the flag on. Never restate a point her line makes, so her words are not said back to her:
   - every point made: "Yes: your line makes the point." / "...makes every point." Nothing after it.
   - some made: "Partly there: your line makes N of the M points. Still needed: <each missing point>."
   - none made: "Your line doesn't make the point yet. A good line says: <points>."
   Keep one point per sentence. Update tools/script-layout.js (lines 107–109) so the review layout shows the new wording. Report every caller of ownFeedback (expect: line 378 and those three).

3. Number questions in handleAsk (s.kind === 'number', about lines 404–425) with the flag on: copy the practice path (line 369). On her FIRST wrong number in a non-quiz question, send "Check your working and have one more go: <question>" and stay on the question. If her number matches a wrongValues entry that has a hint field, use that hint instead (no script has one yet; do not add any). On the second wrong number, send the scripted wrong reply as now. Quiz questions: no retry, scored on the first answer as now. "Don't know", "just tell me" and any request for the answer still give it at once, with no retry (no doom loops).

4. Engine wording, flag on: the final wrong reply on practice and worked questions (lines 353 and 371) leads with the answer, not "Not quite:": "The answer is <value> <unit>. <steps>". Right-answer replies stay as they are. Do not change any script text.

5. Measure, don't change: count the "Yes" and "Not quite" openers in script text (right/wrong replies) across all 37 scripts. Report the count per lesson for the planning chat.

6. The checks must cover the new paths: extend tools/check-script.js's walk to take the retry branch (first wrong, then right; first wrong, then wrong). Update check-polish if it asserts the old own-words wording. Fix until: walk 0 on all 37; check-polish ok; check-tap-order PASS; check-teach-default 12/12; check-versions ok; check-kp-run --jason has only the same 4 FAILs.

7. Also: lessons/physics/p6-wave-properties.script.json, the worked example "A wave travels at 340 m/s and has a wavelength of 0.17 m": make it 330 m/s and 0.165 m (the answer stays 2000 Hz). Search all scripts for any other 340 that refers to sound; report the count.

8. Bump TeachScript.VERSION and the script version, as 44884a4 did.

9. Site tests on all 37 scripted lessons (laptop, persona mabel, whole lesson, no judge, as for P6). Stop and report if the total would pass $4. Run check-transcript on each new transcript. Report: the F6 echo count before and after; any new finding of any kind; every lesson that did not reach its summary.

10. ESCALATIONS: close the own-words template, echo and "working straight after a wrong number" items, with this commit. Add the opener counts from step 5 as an open item. STATE: T3 for P4, P5 and P6 (met only if no shared fault from those runs is still open); spend (recorded and "up to"). Report verbatim, commit, push, report the hash.
