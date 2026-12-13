Shared fix: the three marking calls (Jason approved 2026-12-13; shared teach-mode code; budget $3). One commit.

Gate 0 (planning chat, at b0b418c): js/teach-script.js marks with env.call, the tutor model (claude-sonnet-5-5, tutorParams), at line 266 (mark, 10 tokens), line 281 (matchOption, 5 tokens) and line 292 (ownPoints, 20 tokens). env.classify (classifierParams: claude-haiku-5-5, thinking disabled) is passed in at js/teach.js:246 but used only at line 218. The 2026-12-13 measurement (ESCALATIONS, "own-words check misses right lines"): 88 of 150 own-words replies were cut off mid-prose; 23 had a number read out of prose. Confirm these lines before you change anything.

1. Build tools/check-marking.js, a standing check with live calls. A fixed labelled set, saved as data/marking-set.json:
   - Own-words: all 50 lines in the ESCALATIONS table. Label these 8 exactly as the planning chat marked them: p1-heating 2.9 → [1]; p2-current-voltage 1.19 → [1]; p1-conservation 3.6 → [1,2]; p6-light 4.18 → [1]; p1-energy-stores 3.8 → [1]; p3-density 1.11 → []; p2-current-voltage 6.13 → []; p5-moments 3.8 → []. Leave the other 42 unlabelled: report their results, don't score them.
   - Free-text mark and tap matching: every typed answer of hers in the 2026-12-12 and 2026-12-13 site-test transcripts that went to mark() or matchOption() (her typed reply to a tap question, or to a free-text ask). For each, record the question and her text, and label it RIGHT / WRONG / the option number ONLY where the transcript's right answer makes it unambiguous. Report how many you labelled and how many you left unlabelled, and why.
   The check runs each item 3 times and reports: parse failures (no usable answer), cut-off replies, and agreement with the labels. Exit non-zero if any labelled item disagrees in 2 of 3 runs, or if any call fails to parse.

2. Baseline: run check-marking on the current code. Record its numbers.

3. Compare two fixes, measured with check-marking only:
   A. Route mark, matchOption and ownPoints to env.classify (the sorting model, thinking off), with their current prompts and token caps.
   B. Keep env.call, raise max_tokens to 200, and end each prompt with "End with one final line exactly: ANSWER: <label or numbers or 0>". Read only that line; if it is missing, return the existing failure value (mark → treat as failed, see step 4).
   Report both tables. Choose the one with 0 parse failures and full agreement on the labelled items; if both pass, choose A (cheaper, faster). If neither passes, stop and report: do not ship either.

4. Ship the chosen fix behind a new flag MARK_ROUTE_FIX (on; env MARK_ROUTE_FIX=0 gives byte-identical behaviour to b0b418c on all 37 lessons, proved by the identity check). With the flag on, a failed mark() call must not mark her wrong: treat it like ownPoints' null, so she gets the answer with its reason and no verdict. Show the lines.

5. Self-check: check-marking passes; check-script walk 0 on all 37; check-polish; check-tap-order; check-teach-default 12/12; check-versions (bump TeachScript.VERSION and teach-script); check-kp-run --jason (same 4 FAILs only).

6. Site tests on all 37 (as before; stop before the total for this brief passes $3). For every own-words, free-text or typed-tap reply in the new transcripts, report the verdict counts. Read every own-words verdict and flag any that is plainly wrong.

7. Add check-marking to docs/RUNBOOK.md as a required check after any change to js/teach-script.js, js/teach-core.js or a model name. ESCALATIONS: close "own-words check misses right lines" only if step 6 shows no plainly wrong verdict. STATE: spend (recorded and "up to"). Report verbatim, commit, push, report the hash.
