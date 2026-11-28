Brief from the planning chat, 2026-11-28 (pasted by Jason), saved word for word.

P5: tier labels out of what she sees, kept as hidden data (Jason approved 2026-11-28). One commit. Lesson files, tools/lesson-shape-v3.md, and checks only; no site code.

0. git pull; HEAD must include the "scripts catch-up" commit. Baseline: audit-lessons; node tools/check-lesson-v3.js on the eight P5 lessons (report its tier-label findings: expect 13 "Higher only:" across forces-motion, momentum, newtons-laws, gravity, stopping-distance, fluid-pressure).

1. Read js/lessons.js and js/teach-core.js (_buildPoints) and confirm that neither renders or sends a key-point field called "higherOnly". Quote the lines that build each slide and the tutor's brief. If either passes unknown fields through to the screen or to the tutor model, stop and report.

2. New key-point field "higherOnly": either true (the whole key point is Higher-only), or an array of exact strings, each one a substring of that key point's content or writeBullets. Document it in tools/lesson-shape-v3.md under Fields, in one or two lines: "Higher-tier content, recorded for a future Foundation version; never shown."

3. For each of the 13 labels: remove "Higher only: " (capitalise the next word), and record the sentence or paragraph it marked in that key point's higherOnly. p5-momentum: all three key points get higherOnly: true (the spec marks all of 4.5.7 HT only). Change no other text.

4. Add a check (to check-lesson-v3.js, or audit-lessons.js if that is where field checks live; say which): every higherOnly string must be found in its key point; higherOnly must be true or an array of strings. Run it on every lesson file.

5. Self-check, and fix until clean: check-lesson-v3 tier-label findings 0 on P5; the new check passes; audit-lessons totals unchanged, P5 no ERROR or WARN; check-rewrite <previous HEAD>: failures only "keys changed" (the new field) and the removed label words, each logged; check-script walk 0 on the eight P5 lessons.

6. Log the changes in tools/spec-check-results/P5-FIX-LOG.md under "2026-11-28 tier labels". STATE: the header line on Higher tier gains "Higher-only content is recorded in higherOnly, not shown". ESCALATIONS: close the tier-label conflict item. No API spend. Report verbatim, commit, push, report the hash.
