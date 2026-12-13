Follow-up to adbe481 (same approval: shared teach-mode code). One commit. The "none made" own-words reply tells her a right line is wrong.

Evidence (tools/site-test-runs/2026-12-12): "divide energy by mass times change", "charge moving", "work out eficiency of each" and "friction heats surroundings" were all answered "Your line doesn't make the point yet". The reply came 24 times across the runs.

1. ownPoints (js/teach-script.js, about line 285): on any error return null, not []. Report every caller and how each handles null.

2. ownFeedback, flag on: when got is null (the check failed) OR no point is found, give no verdict: "Here is what a good line says: <points>." (one point per sentence, as now). Keep the "every point" and "Partly there" replies as they are. Flag off stays byte-identical to 72fd9e9: re-run the identity check on all 37.

3. Measure the check, read-only (cost under $0.10): take every one of her lines in the 2026-12-12 transcripts that got "doesn't make the point" or "Partly there" (expect about 24 + the partials). Re-run the same ownPoints call on each, 3 times. Report a table: lesson, step, her line, the points, the 3 raw replies, and whether any call errored. Do not change the check's prompt in this commit; the planning chat decides from the table.

4. Self-check: check-script walk 0 on all 37; check-polish; check-versions (bump TeachScript.VERSION and teach-script as before). Site tests on p1-conservation, p1-heating and g5-uk-economy (whole lesson, persona mabel, laptop); check-transcript on each; confirm "doesn't make the point" appears nowhere.

5. ESCALATIONS: add "own-words check misses right lines" (open, with the table), and keep "repeated lead-in on recall questions" open. STATE spend (recorded and "up to"). Report verbatim, commit, push, report the hash.
