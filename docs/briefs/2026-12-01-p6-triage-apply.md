Brief from the planning chat, 2026-12-01 (pasted by Jason), saved word for word.

P6: apply the planning chat's triage (Jason approved the cuts with this file). Lesson files only; no scripts exist yet. One commit.

0. git pull; HEAD 5992170 or later. P6-TRIAGE.md is in the repo root: check md5 = efd3119762c0f7ac72cb82f38f15cb48 (stop if not), then move it to docs/briefs/2026-11-29-p6-triage.md. Baseline: audit-lessons.

1. Apply every row of P6-TRIAGE.md to lessons/physics/p6-*.json. Write additions from the quoted spec text in data/spec/physics.md, plain English per tools/plain-english-rules.md. House rules: no tier labels (HT content goes in higherOnly); no exam-board, paper or practical numbers in what she sees; no unsourced figure (log "unsourced, not written"). For each new key point, write its checkpoint with the C0 rules. For each rewritten key point (wave-properties kp3, light kp2), rewrite its checkpoint and its tips. Update each lesson's specRef as the COVERED rows say. Do not draw diagrams: add the seven to the S4 list in STATE.

2. Log every change, old and new text, with its triage row (for example "p6-light M13"), in tools/spec-check-results/P6-FIX-LOG.md under "2026-11-29 triage".

3. Self-check, and fix until clean: audit-lessons, no ERROR or WARN on P6; check-rewrite 5992170, failures only on logged changes (list each against its log entry); check-cp-order PASS; check-lesson-v3, 0 tier labels on P6; check-script count check on all 32 scripted lessons.

4. Send all five P6 lessons to the lesson-auditor; fix its high and medium findings in one round.

5. Confirming spec-check on all five, one lesson at a time (P6 cap 12). Report per lesson: factual_errors, checkpoint_mismatch, missing_spec_content, above_gcse, cost. Fix new factual_errors and checkpoint_mismatch in one round. For each remaining item, say whether it is a triage row not applied (and why) or a new item.

6. STOP before B3. Do not write any script. Update STATE (P6 row, spend recorded and "up to") and ESCALATIONS. Report verbatim, commit, push, report the hash. The planning chat reads the rewritten lessons before scripting starts.
