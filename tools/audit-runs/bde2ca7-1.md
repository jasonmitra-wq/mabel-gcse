# Audit: P7 triage changes against bde2ca7

Base: bde2ca7. Scope: uncommitted changes to lessons/physics/p7-magnets.json, p7-motor-effect.json, p7-induction.json, p7-transformers.json, and the p7 rows of data/physics-syllabus.json.
Decisions: docs/briefs/2026-12-13-p7-triage.md (no tools/spec-check-results/P7-TRIAGE.md exists; the brief is the triage). Change log: tools/spec-check-results/P7-FIX-LOG.md, "2026-12-13 triage".
Sources used: the four lesson files, tools/plain-english-rules.md, data/spec/physics.md 4.7 (lines 2032-2213), 4.2.4.1 and 4.2.4.3, the fix log, the triage brief, and data/exam/txt (only to re-check the O3 mark-scheme search).

## Tool output

### node tools/check-rewrite.js bde2ca7

```
FAIL  lessons/physics/p7-induction.json
      title: must not change
      intro: number "1831" lost
      keyPoints[0]: keys changed
      keyPoints[0].heading: must not change
      keyPoints[0].keyTerms: must not change
      keyPoints[1]: keys changed
      keyPoints[1].heading: must not change
      keyPoints[1].writeBullets: 5 items became 6
      keyPoints[1].keyTerms: must not change
      keyPoints[2]: keys changed
      keyPoints[2].heading: must not change
      keyPoints[2].writeBullets: 5 items became 6
      keyPoints[2].keyTerms: must not change
      keyPoints[3]: keys changed
      keyPoints[3].heading: must not change
      keyPoints[3].writeBullets: 5 items became 4
      keyPoints[3].keyTerms: must not change
      examTips[3]: number "half" lost
      videoLinks: must not change
      keyPoints[0].content: bold term "electromotive force (EMF)" lost
      keyPoints[0].content: bold term "changing magnetic field" lost
      keyPoints[0].content: bold term "Changing the magnetic field through a stationary coil" lost
      keyPoints[0].content: bold term "no relative motion" lost
      keyPoints[0].content: bold term "no change in magnetic field" lost
      keyPoints[0].content: bold term "no induced EMF" lost
      keyPoints[0].content: key term "induced EMF" lost
      keyPoints[1].content: bold term "direction of the induced EMF" lost
      keyPoints[1].content: bold term "Lenz's law" lost
      keyPoints[1].content: bold term "opposes the change" lost
      keyPoints[1].content: key term "Lenz's law" lost
      keyPoints[2].content: bold term "kinetic energy" lost
      keyPoints[2].content: bold term "electrical energy" lost
      keyPoints[2].content: bold term "sinusoidal alternating current (AC)" lost
      keyPoints[3].content: bold term "Fleming's right-hand rule" lost
      keyPoints[3].content: bold term "right hand" lost
      keyPoints[3].content: bold term "Motion" lost
      keyPoints[3].content: key term "Fleming's right-hand rule" lost
FAIL  lessons/physics/p7-magnets.json
      keyPoints[0].keyTerms: must not change
      keyPoints[1].writeBullets: 6 items became 7
      keyPoints[1].keyTerms: must not change
      keyPoints[2].content: number "1820" lost
      keyPoints[2].writeBullets: 6 items became 8
      keyPoints[3].writeBullets: 6 items became 4
      keyPoints[3].keyTerms: must not change
      tables: must not change
      revisionCardBullets: 12 items became 13
      keyPoints[0].content: bold term "Ferromagnetic materials" lost
      keyPoints[0].content: key term "Ferromagnetic" lost
      keyPoints[2].content: bold term "current-carrying wire produces a magnetic field" lost
      keyPoints[3].content: bold term "Loudspeakers" lost
      keyPoints[3].content: bold term "MRI scanners" lost
      keyPoints[3].content: key term "Superconducting" lost
FAIL  lessons/physics/p7-motor-effect.json
      intro: number "1800" lost
      intro: number "0" lost
      intro: number "60" lost
      intro: number "three" lost
      keyPoints[0]: keys changed
      keyPoints[0].writeBullets: 5 items became 6
      keyPoints[0].keyTerms: must not change
      keyPoints[1]: keys changed
      keyPoints[2]: keys changed
      keyPoints[2].heading: must not change
      keyPoints[2].keyTerms: must not change
      keyPoints[3]: keys changed
      keyPoints[3].heading: must not change
      keyPoints[3].writeBullets: 5 items became 6
      commonMistakes: 5 items became 4
      commonMistakes[2]: number "third" lost
      revisionCardBullets: 11 items became 13
      revisionCardBullets[8]: number "half" lost
      videoLinks: must not change
      keyPoints[2].content: bold term "F = BIL" lost
      keyPoints[2].content: bold term "B = F ÷ (IL)" lost
      keyPoints[2].content: bold term "I = F ÷ (BL)" lost
      keyPoints[2].content: bold term "L = F ÷ (BI)" lost
      keyPoints[2].content: key term "F = BIL" lost
FAIL  lessons/physics/p7-transformers.json
      title: must not change
      intro: number "25,000" lost
      intro: number "400,000" lost
      keyPoints[0]: keys changed
      keyPoints[0].keyTerms: must not change
      keyPoints[1]: keys changed
      keyPoints[1].content: number "11,000" lost
      keyPoints[1].content: number "11,000" lost
      keyPoints[1].content: number "550" lost
      keyPoints[1].keyTerms: must not change
      keyPoints[2]: keys changed
      keyPoints[2].keyTerms: must not change
      keyPoints[3].heading: must not change
      keyPoints[3].content: number "400,000" lost
      keyPoints[3].content: number "400" lost
      keyPoints[3].content: number "25" lost
      keyPoints[3].content: number "400" lost
      keyPoints[3].content: number "33" lost
      keyPoints[3].content: number "11" lost
      keyPoints[3].writeBullets[0]: number "400,000" lost
      keyPoints[3].writeBullets[3]: number "25" lost
      keyPoints[3].writeBullets[3]: number "400" lost
      keyPoints[3].writeBullets[4]: number "400" lost
      keyPoints[3].keyTerms: must not change
      keyPoints[3].tutor_note: number "4" lost
      keyPoints[3].tutor_note: number "6" lost
      examTips[2]: number "4" lost
      examTips[2]: number "6" lost
      revisionCardBullets: 11 items became 12
      revisionCardBullets[7]: number "400,000" lost
      revisionCardBullets[9]: number "25" lost
      revisionCardBullets[9]: number "400" lost
      revisionCardBullets[9]: number "230" lost
      revisionCardBullets[10]: number "100" lost
      videoLinks: must not change
      keyPoints[0].content: bold term "electromagnetic induction" lost
      keyPoints[1].content: bold term "550 V" lost
      keyPoints[2].content: bold term "ideal (100% efficient) transformer" lost
      keyPoints[2].content: bold term "VpIp = VsIs" lost
      keyPoints[2].content: key term "VpIp = VsIs" lost
      keyPoints[3].content: bold term "high voltage" lost
      keyPoints[3].content: bold term "low current" lost

4 changed lessons checked against bde2ca7; 4 failed.
```

### node tools/audit-lessons.js

```
Lessons scanned: 177 (teach 38, live 96, switched off 43); maths skipped.

Level  Lessons  Hits  (teach/live/off)  Check
ERROR      114   114  (1/70/43)          checkpoint keys not 0..keyPoints−1
ERROR       29   126  (0/0/29)           keyTerms not {term, def}
ERROR        5     7  (0/5/0)            names Mabel in lesson text
WARN       141  2474  (9/89/43)          sentence over 20 words
WARN       106   106  (1/63/42)          reading level above grade 9
WARN        34   265  (3/0/31)           figure with no year
WARN         6    25  (0/6/0)            above-GCSE watch word
INFO       155   155  (22/90/43)         no diagram

Reading level: median grade 9.6, 106 of 177 lessons above grade 9.

Full report: tools/audit-report.md
```

In tools/audit-report.md the four P7 lessons have one line each: INFO no diagram. No ERROR or WARN.

Reading of the check-rewrite failures: I matched every FAIL line to a logged field in P7-FIX-LOG.md "2026-12-13 triage" and to a triage row (or O1/O2/O3). All are intended content-fix changes, apart from the gaps in findings 3 and 4 below.

## What was confirmed

- Every triage row for the four lessons was applied: magnets M0-M6, A0-A3, W0-W2; motor-effect M0-M2, A0-A3, W0-W1; induction M0-M2, A0-A1, W0-W4; transformers M0-M1, A0-A1, W0-W4, N0; O1 (higherOnly on every key point of motor-effect and induction, and transformers kp0-2, not kp3, not magnets kp2); O2 (specRef 4.2.4.3 dropped, pointer sentence to p1-national-grid, pylons and substations cut); O3 (Ørsted 1820, Faraday 1831, "thousands of years", 25/400/33/11 kV cut; 230 V kept).
- O3 mark-scheme claim re-checked: 400 kV appears only in AQA-84632H-QP-JUN25 line 1406 and MS-JUN25 line 1514 as a transformer sum, as logged. 25 kV, 33 kV and 11 kV are not found.
- Syllabus rows: p7-induction name matches the new title; p7-transformers name matches the title; specRef ["4.7.3.4"]; p1-national-grid keeps 4.2.4.3.
- Banned terms (grep of all four files): no EMF, ferromagnetic, Lenz, right-hand rule, eddy, galvanometer, torque, "flux lines", BIL in lesson text, ideal transformer, bond, Higher, HT, Foundation or tier. "voltage" remains once (finding 1). "BIL" stays only in a videoLinks searchQuery and url (a search string, not lesson text).
- Worked examples re-calculated: F = 0.2 × 3 × 0.5 = 0.3 N; 0.3 × 5 × 0.4 = 0.6 N; 230 × 1000/100 = 2300 V; 4000 × 25/500 = 200 V; 230 × 20 ÷ 11 500 = 0.4 A; 23 × 20 = 460 W, 460 ÷ 230 = 2 A; 230 × 1000/200 = 1150 V; 230 × 10 ÷ 2300 = 1 A. All correct.
- Science against the spec: field definition (4.7.1.2), induced magnetism always attracts (4.7.1.1/2), compass and Earth's core (4.7.1.2), solenoid and demonstration (4.7.2.1), magnet and conductor exert a force on each other (4.7.2.2), F = B I l and units (4.7.2.2), loudspeaker and headphones (4.7.2.4), generator effect wording, opposing field, direction factors (4.7.3.1), alternator and dynamo, graphs (4.7.3.2), microphone (4.7.3.3), transformer, iron easily magnetised, Vs × Is = Vp × Ip, current drawn from the supply (4.7.3.4), P = I²R (4.2.4.1). No factual errors found against the spec.
- Every checkpoint tests its own key point, uses only taught material, has correct: 0, and no "bond".
- DIAG: the 12 P7 diagrams are in the S4 row of docs/STATE.md, none drawn.

## Findings

### 1. Medium: "voltage" left in a checkpoint option
- File: lessons/physics/p7-motor-effect.json
- Field: checkpoints["3"].options[1]
- Old text: To raise the voltage supplied to the coil on each turn
- New text: unchanged (To raise the voltage supplied to the coil on each turn)
- Fault: wrong term. The brief says "Potential difference, not voltage" throughout P7. The same kind of distractor was changed in p7-induction checkpoints["2"].options[2] ("Raise the output voltage" → "Raise the output potential difference", logged under transformers W1-W3). The motor-effect one was missed. It is the only "voltage" left in the four files.
- Evidence: grep of lessons/physics/p7-*.json for "voltage" gives only p7-motor-effect.json line 172. Spec 4.7 uses "potential difference" only.
- Suggested fix: "To raise the potential difference across the coil each turn" (similar length to the other options). Log it under transformers W1-W3 / the brief's terms rule.

### 2. Low: key-term definitions over 20 words, or two ideas joined by ";"
- Files and fields:
  - p7-induction keyPoints[0].keyTerms[0].def (new): "Inducing a potential difference across a conductor that moves relative to a magnetic field, or that is in a changing magnetic field" (22 words)
  - p7-induction keyPoints[2].keyTerms[2].def (changed, "AC generator" → "alternator"): "Continuous rings in an alternator that let the coil rotate freely while keeping electrical contact, passing the AC made in the coil to the circuit" (25 words)
  - p7-transformers keyPoints[0].keyTerms[0].def (new): "A device that changes the potential difference of an AC supply; a primary coil and a secondary coil wound on an iron core" (23 words, joined by ";")
  - p7-transformers keyPoints[3].keyTerms[1].def (changed): "Power lost as heat in a conductor = current squared × resistance; explains why a high potential difference (low current) wastes less energy" (about 22 words, joined by ";")
- Fault: against tools/plain-english-rules.md ("never more than 15", no sentence over 20 words; split at ";"). audit-lessons.js does not flag these, so it seems not to count keyTerms.
- Suggested fix: split each. For example: "Slip rings: rings that keep the coil connected as it turns. They pass the AC made in the coil to the circuit." "Transformer: a device that changes the potential difference of an AC supply. It has two coils wound on an iron core." "Generator effect: inducing a potential difference across a conductor. The conductor moves relative to a magnetic field, or the field around it changes."

### 3. Low: two facts cut from p7-induction summaries with no triage row given
- File: lessons/physics/p7-induction.json
- Fields and text:
  - keyPoints[2].content: old "An <strong>AC generator</strong> (alternator) turns <strong>kinetic energy</strong> into <strong>electrical energy</strong> using electromagnetic induction." → new "An <strong>alternator</strong> (an AC generator) uses the generator effect to make <strong>alternating current (AC)</strong>." The energy transfer is gone from kp2.
  - keyPoints[2].writeBullets: old "Maximum EMF when the coil is parallel to the field (cutting field lines fastest)" and "Zero EMF when the coil is perpendicular to the field (for a moment, not cutting field lines)" removed.
  - revisionCardBullets: old "Maximum EMF when the coil is parallel to the field. Zero EMF when it is perpendicular" removed.
- Fault: fact lost from the summary fields. The log gives only "W3; M0; M1" (and "W0, W1, W4; A0; A1; M0; M1; M2"), and none of those rows asks for these cuts. The facts are not wrong. The rows only asked to reword EMF and add the dynamo and graphs. The facts do survive elsewhere: maximum when parallel and zero when perpendicular are still in kp2 content, and kinetic → electrical is still in kp0 writeBullets[4] and examTips[1]. So it is a loss from the write and revise views, not from the lesson.
- Suggested fix: either log a reason (for example, to keep the bullet count down), or put back one bullet: "Greatest potential difference when the coil is parallel to the field. Zero when it is perpendicular."

### 4. Low: sentences cut from p7-transformers intro with no logged reason
- File: lessons/physics/p7-transformers.json
- Field: intro
- Old text: "...Without transformers, the national grid would waste so much energy that our electricity would cost far more. It would also be far less sustainable. Transformers are one of..."
- New text: both sentences removed.
- Fault: fact or claim removed beyond the logged rows. The log line cites "O3 (25,000 V and 400,000 V reworded...); O2 (pylons cut)". Neither covers these two sentences. They hold no figure, and they are not about pylons or substations.
- Suggested fix: log a reason (for example, "National Grid cost and sustainability argument belongs to p1-national-grid, O2"). Or restore one sentence: "Without transformers, much more energy would be wasted in the cables."

### 5. Low: table now disagrees with the new induced-magnet wording
- File: lessons/physics/p7-magnets.json
- Fields: tables[0].rows[1][2] "Yes — remove from field" and tables[0].rows[2][2] "Only while it is in the field" (both unchanged), against keyPoints[0].content (changed)
- Old text (kp0): "Take it out of the field, and it loses its magnetism."
- New text (kp0): "Take it out of the field, and it loses most or all of its magnetism quickly." The same change is in writeBullets[2] and revisionCardBullets[1].
- Fault: contradiction between prose and table. The spec 4.7.1.1 wording ("loses most/all of its magnetism quickly") is now in the prose. The table still says an induced magnet is magnetic "only while it is in the field". Checkpoint 0 (a steel paperclip "stays slightly magnetic") relies on the "most" wording.
- Evidence: spec line 2042.
- Suggested fix: rows[2][2] "Mostly lost when it leaves the field". rows[1][2] "Mostly — remove from field". Tables are frozen, so this needs a logged decision.

### 6. Low: wrongFeedback names other options
- File: lessons/physics/p7-induction.json, checkpoints["1"].wrongFeedback (changed)
  - Old: "...Fewer turns or a weaker magnet would decrease the EMF."
  - New: "...Fewer turns or a weaker magnet would make it smaller."
  - Fault: it names options 2 and 3 ("Using fewer turns on the coil", "Using a weaker magnet"). The caller's check list says wrongFeedback must not name other options. This was already the case before the change, and the field was edited without fixing it.
  - Fix: drop the last sentence. The first sentence already gives the three factors.
- File: lessons/physics/p7-motor-effect.json, checkpoints["1"].wrongFeedback (unchanged): "In Fleming's left-hand rule: index finger = Field, middle finger = Current, thumb = Force (thrust)..." It names the thumb and middle finger options. This is borderline because it is the rule itself. Fix: "Your index finger shows the field. Remember FBI: Force, B-field, I-current."

### 7. Low: option lengths uneven
- p7-induction checkpoints["3"].options (option 0 changed): "Sound moves a coil in a field, inducing a potential difference" (62 characters) is the longest, against 49-55 for the others. The correct answer stands out a little.
  - Fix: "Sound moves a coil in a field, inducing a p.d." is too technical. Better to lengthen the distractors, for example "A current in the coil makes the diaphragm move back and forth".
- p7-magnets checkpoints["3"].options[3] (unchanged): "Permanent magnets do not attract iron and steel" (47 characters) against 61-66 for the others.
  - Fix: "Permanent magnets cannot attract iron and steel scrap at all".

### 8. Low: plain-English slips in changed text
- p7-induction checkpoints["0"].correctFeedback (new): "A magnet held still by a coil held still gives no change." Fix: "If the magnet and coil both stay still, nothing changes."
- p7-transformers keyPoints[1].content (new): "Vp = potential difference across the primary coil (input) (V)". Two brackets in a row. Fix: "Vp = input potential difference, across the primary coil (V)", and the same for Vs.
- p7-induction commonMistakes[3] (changed): "More turns increases the induced potential difference." Fix: "More turns increase the induced potential difference." This grammar slip was there before.

### 9. Low: National Grid key term kept in p7-transformers although its spec home is p1 (O2)
- File: lessons/physics/p7-transformers.json
- Field: keyPoints[3].keyTerms[0]
- Old: {"term":"national grid","def":"The network of cables and transformers that transmits electrical power from power stations to consumers across the country"}
- New: {"term":"National Grid","def":"The system of cables and transformers that links power stations to consumers"}
- Fault: possibly content that belongs in another lesson. O2 removes 4.2.4.3 from this lesson's specRef and calls p1-national-grid its home. The definition is the 4.2.4.3 sentence, and p1-national-grid already has a "National Grid" key term with a different definition ("...distributes electricity from power stations to consumers across the UK"). The two definitions do not contradict each other. Note that O2 did not say to cut the key term.
- Suggested fix: planning chat to decide: either keep it (logged as O2 keep), or drop it and leave the pointer sentence.

### 10. Low (outside P7): the lesson that kp3 now points to still gives the figures O3 ruled unsourced
- File: lessons/physics/p1-national-grid.json (not changed in this diff)
- Fields: lines 7, 41, 49, 244, 292 ("up to 400,000 V", "around 25,000 V (25 kV)", "~25 kV → ~400 kV", a checkpoint question "(up to 400,000 V)", a revision bullet)
- Fault: the P1 and P7 lessons now treat the same figures differently. p7-transformers keyPoints[3].content now sends her to "the lesson 'Energy resources and the National Grid'", which states 25 kV and 400 kV as grid facts. The O3 search found no mark-scheme source for those as grid facts.
- Suggested fix: raise this for P1's own triage. No change in P7.

## Not checked:

- O4 and O5: the brief refers to "O1-O5", but its text gives only O1, O2 and O3. O4 is named only inside the magnets M6 row, and O5 does not appear. I could not check any decision made under O5.
- The P7-TRIAGE-INPUT.md items themselves: I audited against the brief's decisions, not against the 42 raw spec-check items.
- Whether the fix log's "old" and "new" text matches the diff for every field. I spot-checked about a dozen entries, including all the frozen-field ones, against git diff, and they match. I did not compare every line.
- Reading level per field: audit-lessons.js reports no P7 WARN. I counted words by hand only for keyTerms and a sample of changed sentences.
- Claims not in the spec that were there before and are unchanged in substance: "almost all the electricity in the National Grid" (p7-induction introTips[0] and intro), regenerative braking, neodymium alloys, the electric bell, relay and circuit breaker descriptions. They seem right, but that rests on my own knowledge only, so I did not flag them.
- The other P1 lesson content, beyond the National Grid figures in finding 10.
- The render or teach behaviour of higherOnly ("Nothing changes on screen", O1). I did not run the site.
- docs/STATE.md, beyond the S4 diagram list.
