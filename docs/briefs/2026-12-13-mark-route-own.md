Ship fix A for ownPoints, with a leading-answer read (same approval; shared code; $2.12 left of the $3). One commit.

The rule changes from 4c26a28's brief: a parse failure is safe (null → "Here is what a good line says", no verdict, since b0b418c). What must be zero is a verdict read from prose.

1. Flag MARK_ROUTE_FIX (on; env MARK_ROUTE_FIX=0 byte-identical to 4c26a28 on all 37, proved by the identity check). With it on, ownPoints only:
   - call env.classify (the sorting model, thinking off), with the current prompt and 20 tokens;
   - read the answer only if the reply, trimmed, STARTS with digits and commas (for example "1", "1, 2", "0"); take only that leading run. Anything else, including a number further into the text, is a failed check: return null.
   Leave matchOption (134 of 134 correct) and mark() (never reached: no script has a free-text question) unchanged; note mark() in ESCALATIONS as untested if a free-text question is ever added.

2. check-script-marking with the flag on. Pass when: 0 verdicts read from prose; each of the 8 labelled lines agrees in at least 2 of 3 runs; parse failures (now neutral) at most 15 of 150. Report the same table as 4c26a28, plus a count of verdicts read from prose.

3. Self-check: walk 0 on all 37; check-polish; check-tap-order; check-teach-default 12/12; check-versions (bump); check-kp-run --jason (the same 4 FAILs only).

4. Site tests on the 10 lessons with the most own-words steps (list them and their counts). Stop before this brief's total passes $2.12. Report every own-words verdict in the new transcripts: her line, the verdict, and any you judge plainly wrong.

5. RUNBOOK: check-script-marking becomes a required check after any change to js/teach-script.js, js/teach-core.js or a model name. ESCALATIONS: close "own-words check misses right lines" if step 4 has no plainly wrong verdict. STATE spend (recorded and "up to"). Report verbatim, commit, push, report the hash.
