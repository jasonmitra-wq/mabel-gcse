# P8 Space physics — fix log

One line per change: lesson | field | decision or finding ID.

## Runbook v2 task 2.4: new content (2026-10-17)

Written from data/spec/physics.md (md5 6a6e0cc7eaee22f1e58d78b217f4f4bc). New files have no old text. P8 Space physics added to data/physics-syllabus.json as a new topic (paper 2).

- p8-solar-system | new lesson, all fields; syllabus entry with specRef 4.8.1.1, 4.8.1.3 (4.8.1.3 is only partly taught in p5-gravity: it has no similarities and distinctions between planets, moons and artificial satellites, and no changing velocity with unchanged speed) | 2.4 (spec 4.8.1.1, 4.8.1.3)
- p8-life-cycle-of-a-star | new lesson, all fields; syllabus entry with specRef 4.8.1.1 (star formation, fusion equilibrium), 4.8.1.2. Stage names (nebula, protostar, main sequence star, red giant, white dwarf, black dwarf, red super giant, supernova, neutron star, black hole) are from the life-cycle diagram on page 74 of the specification PDF; the diagram is an image, so they are not in data/spec/physics.md | 2.4 (spec 4.8.1.1, 4.8.1.2)
- p8-red-shift | new lesson, all fields; syllabus entry with specRef 4.8.2 | 2.4 (spec 4.8.2)

## Phase C C0 (2026-12-15, brief docs/briefs/2026-12-15-p8-continue.md, base 2873279)

C0 missing checkpoints: recount 0, as the runbook (P8 needs none): 10 key points, 10 checkpoints. C0 existing checkpoints (runbook amendment 1): all 10 read against their key points; each tests its own key point using only what it teaches. Option lengths rebalanced on 4:
- p8-solar-system | checkpoints["0"].options | C0 amendment 1, options rebalanced in length ("Stars" was much shorter): old «Dwarf planets / Natural satellites / Artificial satellites / Stars» new «Dwarf planets / Natural satellites / Artificial satellites / Small stars» (correct index 1 kept)
- p8-solar-system | checkpoints["2"].options | C0 amendment 1, options rebalanced in length ("It falls to zero" was much shorter): old «It stays the same, because the speed is steady / It changes, because the direction keeps changing / It falls to zero / It increases, because gravity speeds it up» new «It stays the same, because the speed is steady / It changes, because the direction keeps changing / It falls, because gravity slows the satellite down / It increases, because gravity speeds it up» (correct index 1 kept)
- p8-life-cycle-of-a-star | checkpoints["0"].options | C0 amendment 1, options rebalanced in length (the right option was twice the length of the others): old «It has run out of fuel / Gravitational collapse is balanced by expansion due to fusion energy / Gravity has stopped acting on it / It is cooling down» new «Fusion energy pushing out balances gravity pulling in / It has run out of fuel, so nothing happens inside / Gravity has stopped acting on it at this stage / It is cooling down, so it no longer changes size» (correct index 1 kept)
- p8-red-shift | checkpoints["0"].options | C0 amendment 1, options rebalanced in length (two options were much shorter): old «A decrease in the wavelength of light from distant galaxies / An observed increase in the wavelength of light from most distant galaxies / Galaxies changing colour as they get older / Light from nearby stars looking red» new «A decrease in the wavelength of light from distant galaxies / An observed increase in the wavelength of light from distant galaxies / Galaxies changing colour as they slowly get older / Light from nearby stars looking redder than it is» (correct index 1 kept)

lesson-auditor run tools/audit-runs/2873279-1.md: H1, M1, M3, L1–L5, L7–L9 fixed in one round:
- p8-solar-system | checkpoints["2"].options[2] | auditor 2873279-1 L1: «It falls, because gravity slows the satellite down» → «It decreases, because gravity slows the satellite down» ("falls" could be read as the satellite falling)
- p8-solar-system | checkpoints["0"].wrongFeedback | auditor L5: no longer names the wrong options one by one: «Moons are natural satellites. They are natural objects that orbit planets.»
- p8-life-cycle-of-a-star | checkpoints["0"].options and .correct | auditor H1 (high): the C0 rebalance put the right option at index 0 but left correct: 1. Fixed: right option back at index 1 (correct: 1), worded with the spec terms (auditor L2): «Gravitational collapse is balanced by fusion energy»; option 3 «It is cooling down, so it slowly shrinks in size» (auditor L3: the old second half was true). The C0 line above saying "correct index 1 kept" was wrong for this item until this fix.
- p8-life-cycle-of-a-star | checkpoints["1"].options | auditor L7: «Supernova / Black hole / White dwarf / Protostar» → «Black dwarf / Main sequence star / White dwarf / Protostar» (distractors from key point 1 only; correct 2 kept)
- p8-life-cycle-of-a-star | checkpoints["3"].options | auditor M3: rebalanced in length: «In a supernova / In a white dwarf / In a nebula / In a main sequence star like the Sun» → «In a supernova, when a massive star explodes / In a white dwarf, as the star slowly cools / In a nebula, as dust and gas come together / In a main sequence star like the Sun» (correct 0 kept)
- p8-life-cycle-of-a-star | keyPoints[3].content | auditor L9 [own knowledge: a Sun-sized star does not fuse up to iron]: «Fusion in a star makes elements up to iron.» → «Fusion in stars makes elements up to iron.»
- p8-red-shift | checkpoints["0"].options | auditor M1 and L4: "most" restored to the right option (the spec's words: «An observed increase in the wavelength of light from most distant galaxies»), the wrong options lengthened: «A decrease in the wavelength of light from most distant galaxies / Galaxies slowly changing colour to red as they get older / Light from nearby stars looking red as it passes through dust» (correct 1 kept)
- p8-red-shift | checkpoints["2"].question and .options | auditor L8: question «Which is given as an example of something about the universe that is still not understood?» → «Which of these is still not understood about the universe?»; options «Red-shift / The life cycle of a Sun-sized star / Dark energy / The orbits of the planets» → «What causes red-shift / How a Sun-sized star ends / What dark energy is / How the planets orbit» (correct 2 kept; each wrong option is taught as understood in P8)
Not changed: L6 (air resistance and friction are common misconceptions about forces; acceptable per the auditor). M2 (solar-system key point 2 and its checkpoint are Higher only in spec 4.8.1.3 with no higherOnly marker; pre-existing) goes to the triage gate with the other Higher-only items. Correction to the 2.4 line above: p5-gravity does teach changing velocity with unchanged speed, in its higherOnly text (auditor M2).

## Phase C B2 spec-check factual_errors (2026-12-15, one fix round)

spec-check run on p8-solar-system ($0.0479), p8-life-cycle-of-a-star ($0.0644), p8-red-shift ($0.0466); total $0.1589. factual_errors 3 (one each), fixed once; checkpoint_mismatch 0 in all three.
- p8-solar-system | keyPoints[2].keyTerms[0].def | «An orbit that stays the same size; its radius must change if the object's speed changes» → «An orbit at a steady radius. An object moving at a different speed needs an orbit of a different radius to stay stable» (the old definition contradicted itself; spec 4.8.1.3 HT)
- p8-life-cycle-of-a-star | commonMistakes[3] | «Saying all elements are made in a supernova. Only elements heavier than iron are.» → «Saying fusion in stars makes every element. Fusion in stars makes elements up to iron; elements heavier than iron are made in a supernova.» (the old line said a supernova makes only the heavy elements; spec 4.8.1.2 wording kept)
- p8-red-shift | keyPoints[1].content | «Each galaxy's speed changes with its distance. More distant galaxies move away faster.» → «The further away a galaxy is, the faster it is moving away from us.» (could be read as one galaxy's speed changing; also auditor 2873279-1 L9)
missing_spec_content (5), not_checked (1): not changed; listed in P8-TRIAGE-INPUT.md for the triage gate.

## 2026-12-16 small commit (brief docs/briefs/2026-12-16-p8-b3.md, base 721ef43)

- p8-solar-system | keyPoints[2].higherOnly | added: true (spec 4.8.1.3 is Higher only; taught, with no tier label shown; planning chat decision on the triage gate item)
- check-rewrite now fails a changed right-answer text unless a line here names the lesson and says right answer: «text». Right-answer texts changed in 721ef43 (C0 and auditor round, logged above with their full option lists), recorded in that form:
- p8-life-cycle-of-a-star | checkpoints["0"] | right answer: «Gravitational collapse is balanced by fusion energy» (correct 1)
- p8-life-cycle-of-a-star | checkpoints["3"] | right answer: «In a supernova, when a massive star explodes» (correct 0)
- p8-red-shift | checkpoints["2"] | right answer: «What dark energy is» (correct 2)
- p8-red-shift | checkpoints["0"] | right answer: «An observed increase in the wavelength of light from most distant galaxies» (correct 1; same text as before C0)

## 2026-12-16 B3 (brief docs/briefs/2026-12-16-p8-b3.md)

- p8-life-cycle-of-a-star | keyPoints[0].keyTerms, keyPoints[3].keyTerms | the "Fusion" key term (def unchanged: «The joining of two light nuclei to form a heavier nucleus, releasing energy») moved from key point 3 to key point 0, where the lesson first explains fusion ("In fusion, light nuclei join to form heavier nuclei. Energy is released."). check-script's term order (F3/F4) needs a term listed at the key point that teaches it. Script and lesson file change in the same commit (amendment 3).

## 2026-12-17 B4 to B6 (brief docs/briefs/2026-12-16-p8-b3.md)

- p8-solar-system | basics | added: Gravity, Orbits as free fall, Velocity (the lesson is now teach-enabled; Jason approved TEACH_ENABLED for the three P8 lessons 2026-12-16/17)
- p8-life-cycle-of-a-star | basics | added: The Sun, Gravity, Fusion
- p8-red-shift | basics | added: Wavelength, Visible light, Galaxies, Supernova
- p8-solar-system.script.json, p8-life-cycle-of-a-star.script.json, p8-red-shift.script.json | whole script | rewritten after script reviews 1 and 2 (tools/script-reviews/p8-*-2026-12-17-1 and -2; every round-2 finding with its outcome in tools/script-reviews/P8-ROUND2.md). Lesson key points, checkpoints and right answers unchanged; the scripts teach only from the lesson files, with the simplified explanations named in each script's note.

## 2026-12-17 diagram-pass small fix (brief docs/briefs/2026-12-17-p5-diagrams.md)

- p8-solar-system | keyPoints[0].keyTerms "Natural satellite" def | «A moon: a natural object that orbits a planet» → «A moon: a natural object that goes round a planet» (orbit is taught in key point 1; the P8 site test's live answer used "orbits" in key point 0, ESCALATIONS "P8 scripted"). No other use of the definition before key point 2: the script uses "orbits a planet" only from 2.8 and in the quiz, after orbit is defined at 2.1.

## 2026-12-22 P8 diagrams (brief docs/briefs/2026-12-22-p8-diagrams.md)
5 drawings (tools/draw-p8-diagrams.js). Lesson files: `diagram`, `diagramCaption` and `pictures` added to solar-system kp2, life-cycle kp0, kp1 and kp2, red-shift kp0. Scripts: one `picture` on steps solar-system 3.5; life-cycle 1.10, 2.9, 3.9; red-shift 1.5c.
Two script steps added (say), after the own-words questions they would otherwise answer: p8-life-cycle-of-a-star 2.9 "Here is the whole life cycle of a star about the size of the Sun, in order." and 3.9 "Here is the whole life cycle of a star much more massive than the Sun, in order." No other words changed.
The list (stretched waves, the two life cycles, an orbit): all covered. Added from the lesson text: the balance in a main sequence star.
