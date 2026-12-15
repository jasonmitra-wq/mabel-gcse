# P8 Space physics: triage gate report (Phase C, 2026-12-15)

Brief docs/briefs/2026-12-15-p8-continue.md, runbook Phase C amendment 2. The spec-check (B2) ran on all three
P8 lessons after C0 and the lesson-auditor round (tools/audit-runs/2873279-1.md). factual_errors were fixed in one
round (P8-FIX-LOG.md) and checkpoint_mismatch is 0 on every lesson. Everything below is untriaged: no lesson file
has been changed for it and no script exists. Counts are items (one finding = one item). Item ids (M0, A0, W0, N0)
are the finding's index in tools/spec-check-results/<lesson>.json. above_gcse and wrong_terms are 0 on all three.

| Lesson | missing_spec_content | above_gcse | factual_errors | checkpoint_mismatch | wrong_terms | cost |
|---|---|---|---|---|---|---|
| p8-solar-system | 3 | 0 | 1 (all fixed) | 0 | 0 | $0.0479 |
| p8-life-cycle-of-a-star | 2 | 0 | 1 (all fixed) | 0 | 0 | $0.064364 |
| p8-red-shift | 0 | 0 | 1 (all fixed) | 0 | 0 | $0.046584 |
| **Total** | **5** | **0** | 3 | 0 | 0 | |

Pattern to decide: spec 4.8.1.1 is split between two lessons. p8-solar-system teaches what the solar system contains
and the Milky Way (its key point 0); p8-life-cycle-of-a-star teaches the nebula, gravity, fusion starting and the
main sequence equilibrium (its key point 0). Each lesson's spec-check was sent 4.8.1.1 whole, so each reports the
other lesson's half as missing. All five missing_spec_content items are of this kind: the content is taught, in
the other P8 lesson. The choice for the planning chat: record them as covered elsewhere (no change), or add a
one-line pointer in each lesson.

## p8-solar-system

specRefs sent: 4.8.1.1, 4.8.1.3. Run 2026-12-15T23:25:44.389Z, lesson md5 b05ab10f221845137dd1a89b1c090c1a.

### missing_spec_content (3 items)

- p8-solar-system M0 | field: none (absent from the lesson) | spec 4.8.1.1: «The Sun was formed from a cloud of dust and gas (nebula) pulled together by gravitational attraction.»
  - reason: «The lesson never explains how the Sun formed. The words 'nebula', 'dust and gas' and 'gravitational attraction' do not appear anywhere in it.»
  - where it is: taught in p8-life-cycle-of-a-star keyPoints[0] (nebula, dust and gas, gravitational attraction; the Sun formed this way)
- p8-solar-system M1 | field: none (absent from the lesson) | spec 4.8.1.1: «how, at the start of a star's life cycle, the dust and gas drawn together by gravity causes fusion reactions»
  - reason: «The lesson does not mention fusion reactions or how they start at the beginning of a star's life cycle.»
  - where it is: taught in p8-life-cycle-of-a-star keyPoints[0] (fusion starts when the protostar is hot and dense enough)
- p8-solar-system M2 | field: none (absent from the lesson) | spec 4.8.1.1: «that fusion reactions lead to an equilibrium between the gravitational collapse of a star and the expansion of a star due to fusion energy.»
  - reason: «The lesson does not teach the equilibrium between gravitational collapse and expansion due to fusion energy.»
  - where it is: taught in p8-life-cycle-of-a-star keyPoints[0] and checkpoint 0 (gravitational collapse balanced by fusion energy)

### above_gcse (0 items)

None.

### wrong_terms (0 items)

None.

## p8-life-cycle-of-a-star

specRefs sent: 4.8.1.1, 4.8.1.2. Run 2026-12-15T23:25:58.278Z, lesson md5 8a33a17e8cb0365db7eb895e3de31632.

### missing_spec_content (2 items)

- p8-life-cycle-of-a-star M0 | field: none (absent from the lesson) | spec 4.8.1.1: «Within our solar system there is one star, the Sun, plus the eight planets and the dwarf planets that orbit around the Sun. Natural satellites, the moons that orbit planets, are also part of the solar system.»
  - reason: «The lesson uses content from 4.8.1.1 (the Sun forming from a nebula, the equilibrium in a main sequence star). It never teaches what the solar system contains: one star, eight planets, dwarf planets and moons as natural satellites.»
  - where it is: taught in p8-solar-system keyPoints[0] (one star, eight planets, dwarf planets, moons as natural satellites)
- p8-life-cycle-of-a-star M1 | field: none (absent from the lesson) | spec 4.8.1.1: «Our solar system is a small part of the Milky Way galaxy.»
  - reason: «The lesson does not mention the Milky Way galaxy at all.»
  - where it is: taught in p8-solar-system keyPoints[0] ("Our solar system is a small part of the Milky Way galaxy")

### above_gcse (0 items)

None.

### wrong_terms (0 items)

None.

## p8-red-shift

specRefs sent: 4.8.2. Run 2026-12-15T23:26:19.009Z, lesson md5 102243d0797deac8e4edb3806eaba937.

### missing_spec_content (0 items)

None.

### above_gcse (0 items)

None.

### wrong_terms (0 items)

None.

### not_checked (1)

- p8-red-shift N0 | «The specification lists 'Key opportunities for skills development: WS 1.2; WS 1.1, 1.3'. The text of these working-scientifically statements was not supplied, so I could not check whether the lesson's 'How science works' key point (keyPoints[2]) meets them.»

## House-rule item (runbook Phase C amendment 4), from the lesson-auditor, not the spec-check

- p8-solar-system | field: keyPoints[2] (whole key point) and checkpoints["2"] | spec 4.8.1.3: «(HT only) for circular orbits, the force of gravity can lead to changing velocity but unchanged speed» and «(HT only) for a stable orbit, the radius must change if the speed changes.»
  - reason (auditor 2873279-1 M2): the key point and its checkpoint teach Higher-only content, but the lesson has no higherOnly marker. p5-gravity carries the same two sentences in a higherOnly field. Pre-existing; not changed, because moving a whole key point into higherOnly changes the lesson's shape and the checkpoint has nowhere to go. To decide: mark key point 2 Higher only (and how its checkpoint is handled), or keep it as is.

## Already fixed (for reference)

- factual_errors, one each, fixed once (P8-FIX-LOG.md, B2 section): p8-solar-system keyPoints[2].keyTerms[0].def (stable orbit), p8-life-cycle-of-a-star commonMistakes[3] (which elements a supernova makes), p8-red-shift keyPoints[1].content ("The further away a galaxy is, the faster it is moving away from us.").
