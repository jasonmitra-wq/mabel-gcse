# P7 Magnetism: triage gate report (Phase C, 2026-12-13)

Brief docs/briefs/2026-12-13-p7-continue.md, runbook Phase C amendment 2. The spec-check (B2) ran on all four
P7 lessons after C0 (magnets, motor-effect and induction first; transformers after the credit stop).
factual_errors were fixed in one round (P7-FIX-LOG.md) and checkpoint_mismatch is 0 on every lesson.
Everything below is untriaged: no lesson file has been changed for it and no script exists. Counts are items
(one finding = one item), not fields. Item ids (M0, A0, W0, N0) are the finding's index in
tools/spec-check-results/<lesson>.json. Lesson text is quoted as sent, before the factual fixes. Already changed by a factual fix: p7-motor-effect A3 (the magnetic field definition, fact2 now names magnets and magnetic materials); p7-transformers W4 ("alternating EMF" sentence, fact3); p7-magnets A1 (MRI now "nuclei of hydrogen atoms", fact5).

| Lesson | missing_spec_content | above_gcse | factual_errors | checkpoint_mismatch | wrong_terms | cost |
|---|---|---|---|---|---|---|
| p7-magnets | 7 | 4 | 6 (all fixed) | 0 | 3 | $0.162288 |
| p7-motor-effect | 3 | 4 | 3 (all fixed) | 0 | 2 | $0.098872 |
| p7-induction | 3 | 2 | 2 (all fixed) | 0 | 5 | $0.10856 |
| p7-transformers | 2 | 2 | 4 (all fixed) | 0 | 5 | $0.10504 |
| **Total** | **15** | **12** | 15 | 0 | 15 | |

## p7-magnets

specRefs sent: 4.7.1.1, 4.7.1.2, 4.7.2.1. Run 2026-12-13T16:08:22.629Z, lesson md5 31e00a5a7fc255c5e010b1739f67a15c.

### missing_spec_content (7 items)

- p7-magnets M0 | field: none (absent from the lesson) | spec 4.7.1.1: «Induced magnetism always causes a force of attraction.»
  - reason: «The lesson defines induced magnets but never says that induced magnetism always attracts and never repels.»
- p7-magnets M1 | field: none (absent from the lesson) | spec 4.7.1.2: «The force between a magnet and a magnetic material is always one of attraction.»
  - reason: «The lesson does not say this anywhere. It only covers attraction and repulsion between poles of permanent magnets.»
- p7-magnets M2 | field: none (absent from the lesson) | spec 4.7.1.2: «explain how the behaviour of a magnetic compass is related to evidence that the core of the Earth must be magnetic.»
  - reason: «The lesson says 'Earth acts like a giant bar magnet' and explains why compasses point north. It never presents compass behaviour as evidence that the Earth's core is magnetic, and it never mentions the core.»
- p7-magnets M3 | field: none (absent from the lesson) | spec 4.7.1.2: «A magnetic compass contains a small bar magnet.»
  - reason: «The lesson refers to a 'compass needle's north pole' but never states that the compass contains a small bar magnet.»
- p7-magnets M4 | field: none (absent from the lesson) | spec 4.7.2.1: «describe how the magnetic effect of a current can be demonstrated»
  - reason: «Ørsted's discovery is mentioned, but the lesson gives no demonstration method, such as plotting compasses or iron filings around a current-carrying wire.»
- p7-magnets M5 | field: none (absent from the lesson) | spec 4.7.2.1: «Shaping a wire to form a solenoid increases the strength of the magnetic field created by a current through the wire. ... explain how a solenoid arrangement can increase the magnetic effect of the current.»
  - reason: «The lesson says the field inside a solenoid is 'uniform and strong'. It never states that coiling the wire increases the field strength, and it never explains why (the fields from each turn add together).»
- p7-magnets M6 | field: none (absent from the lesson) | spec 4.7.1.2: «The region around a magnet where a force acts on another magnet or on a magnetic material (iron, steel, cobalt and nickel) is called the magnetic field.»
  - reason: «The lesson's definition ('a region of space where a force acts on a magnetic material') leaves out the force on another magnet.»

### above_gcse (4 items)

- p7-magnets A0 | field: keyPoints[1].keyTerms[2] | lesson text: «Flux density — A measure of the strength of a magnetic field — stronger where field lines are closer»
  - reason: «Magnetic flux density is not part of these sections. It appears later, in the higher-tier motor effect content, and introducing it here as a key term may confuse the student.»
- p7-magnets A1 | field: keyPoints[3].content | lesson text: «MRI scanners: extremely powerful superconducting electromagnets are cooled to near absolute zero. They make fields strong enough to line up hydrogen atoms in the body.»
  - reason: «Superconductivity, absolute zero and the alignment of hydrogen are well beyond these specification sections.»
- p7-magnets A2 | field: keyPoints[3].keyTerms[2] | lesson text: «Superconducting — Zero electrical resistance at very low temperatures — used for very powerful electromagnets in MRI»
  - reason: «Not required by the specification. It is an extra key term beyond GCSE.»
- p7-magnets A3 | field: keyPoints[3].content | lesson text: «Loudspeakers: a permanent magnet and an electromagnet (the voice coil) push on each other. This moves a cone back and forth, making sound waves.»
  - reason: «Loudspeakers rely on the motor effect, which belongs to later specification sections, not to the sections given.»

### wrong_terms (3 items; not fixed, for the planning chat)

- p7-magnets W0 | field: keyPoints[0].content | lesson text: «<strong>Ferromagnetic materials</strong> can be strongly magnetised: iron, steel, cobalt and nickel.» | spec term: «magnetic material (iron, steel, cobalt and nickel)»
- p7-magnets W1 | field: keyPoints[0].keyTerms[2] | lesson text: «Ferromagnetic — Materials that can be strongly magnetised: iron, steel, cobalt, nickel» | spec term: «magnetic material»
- p7-magnets W2 | field: keyPoints[1].content | lesson text: «We show magnetic fields using <strong>field lines</strong>, also called flux lines.» | spec term: «magnetic field line»

### not_checked (2 items)

- p7-magnets N0 | All keyPoints have "diagram": null, so there are no diagrams to check. Whether the lesson supports the spec skills 'draw the magnetic field pattern of a bar magnet' and 'draw the magnetic field pattern for a straight wire carrying a current and for a solenoid (showing the direction of the field)' could only be judged from the text descriptions.
- p7-magnets N1 | Checkpoints are keyed "0" to "3". I assumed each one sits with the keyPoint of the same index.

## p7-motor-effect

specRefs sent: 4.7.2.2, 4.7.2.3, 4.7.2.4. Run 2026-12-13T16:09:15.746Z, lesson md5 55588bded7fa413d95d49d27490ad971.

### missing_spec_content (3 items)

- p7-motor-effect M0 | field: none (absent from the lesson) | spec 4.7.2.2: «When a conductor carrying a current is placed in a magnetic field the magnet producing the field and the conductor exert a force on each other.»
  - reason: «The lesson only describes a force on the conductor (keyPoints[0].content: "the conductor feels a <strong>force</strong>"). It never says that the magnet and the conductor exert a force on each other, so the magnet also feels a force.»
- p7-motor-effect M1 | field: none (absent from the lesson) | spec 4.7.2.4: «Loudspeakers and headphones use the motor effect to convert variations in current in electrical circuits to the pressure variations in sound waves.»
  - reason: «Headphones are not mentioned anywhere in the lesson. The loudspeaker explanation (keyPoints[3].content: "The coil pushes a cone, which makes sound waves.") does not describe the conversion of variations in current into pressure variations in the air. Within the key point, it also does not say that the force on the coil reverses each time the current reverses.»
- p7-motor-effect M2 | field: none (absent from the lesson) | spec 4.7.2.4: «Students should be able to explain how a moving-coil loudspeaker and headphones work.»
  - reason: «No explanation of how headphones work is given.»

### above_gcse (4 items)

- p7-motor-effect A0 | field: keyPoints[0].content | lesson text: «This effect is how electric motors, loudspeakers and galvanometers work.»
  - reason: «Galvanometers are not in the specification sections. They are introduced without any explanation.»
- p7-motor-effect A1 | field: commonMistakes[0] | lesson text: «The right hand is for the generator effect (induction).»
  - reason: «Fleming's right-hand rule and the generator effect are not part of these specification sections. Introducing a second hand rule could confuse the student.»
- p7-motor-effect A2 | field: keyPoints[3].content | lesson text: «To increase motor speed or torque, increase the current or the field strength.»
  - reason: «'Torque' is not used in the specification sections, and it is not defined in the lesson. It is also used in intro ("Then you get a lot of torque.").»
- p7-motor-effect A3 | field: keyPoints[0].keyTerms[1].def | lesson text: «A region of space where a magnetic force acts on moving charged particles or current-carrying conductors»
  - reason: «Forces on moving charged particles go beyond these specification sections.»

### wrong_terms (2 items; not fixed, for the planning chat)

- p7-motor-effect W0 | field: keyPoints[2].heading | lesson text: «Factors affecting the size of the force: F = BIL» | spec term: «F = B I l (length is the lowercase symbol l)»
- p7-motor-effect W1 | field: keyPoints[2].content | lesson text: «<strong>L</strong> = length of conductor in the field (m)» | spec term: «length, l, in metres, m»

## p7-induction

specRefs sent: 4.7.3.1, 4.7.3.2, 4.7.3.3. Run 2026-12-13T16:09:45.480Z, lesson md5 b1e510518fc8ab466fbf7d96b12fafca.

### missing_spec_content (3 items)

- p7-induction M0 | field: none (absent from the lesson) | spec 4.7.3.2: «explain how the generator effect is used in an alternator to generate ac and in a dynamo to generate dc»
  - reason: «The lesson never explains how a dynamo generates dc. It does not say that a dynamo uses a split-ring commutator to keep the output in one direction. A dynamo appears only as an example in 'intro' ('It powers a bicycle dynamo'). The commutator appears only for motors: keyPoints[2].content says 'A DC motor uses a split-ring commutator instead.' The lesson also links the commutator only to motors ('Split-ring commutator (motor)' in revisionCardBullets, and 'split-ring commutators (DC motors)' in commonMistakes). This could lead the student to think a commutator is never used in a generator.»
- p7-induction M1 | field: none (absent from the lesson) | spec 4.7.3.2: «draw/interpret graphs of potential difference generated in the coil against time.»
  - reason: «The lesson only says the alternator output is sinusoidal. Examples are keyPoints[2].content 'the output is a sinusoidal alternating current (AC)' and examTips[3] 'Sketch the AC generator output as a sine wave'. It does not show or describe the dynamo's dc graph, where the potential difference stays on one side of zero and rises and falls. It also never explains how to read these graphs. For example, faster rotation gives both a larger peak and more cycles per second. The lesson only says 'spin faster' increases the output voltage.»
- p7-induction M2 | field: none (absent from the lesson) | spec 4.7.3.3: «Microphones use the generator effect to convert the pressure variations in sound waves into variations in current in electrical circuits.»
  - reason: «keyPoints[3].content says only 'Sound waves make a diaphragm vibrate'. It never says it is the pressure variations of the sound wave that move the diaphragm. It also describes the output as an 'alternating EMF' rather than variations in current in the circuit, which is the conversion the spec describes.»

### above_gcse (2 items)

- p7-induction A0 | field: keyPoints[1].content | lesson text: «<strong>Lenz's law</strong> describes the direction. The induced current always flows in a direction that <strong>opposes the change</strong> that caused it. ... This follows from conservation of energy.»
  - reason: «The spec states the opposing principle ('An induced current generates a magnetic field that opposes the original change') but does not name Lenz's law. It also does not require the conservation-of-energy justification. The name and this justification are repeated in keyTerms, writeBullets, commonMistakes, examTips and revisionCardBullets.»
- p7-induction A1 | field: keyPoints[3].content | lesson text: «<strong>Fleming's right-hand rule</strong> gives the direction of the induced current in a conductor moving through a magnetic field. Use your <strong>right hand</strong>»
  - reason: «The specification sections do not require Fleming's right-hand rule. They only require recalling the factors that affect the direction of the induced p.d./current. The lesson presents this rule as 'often tested directly', and repeats it in introTips, writeBullets, keyTerms, commonMistakes and revisionCardBullets. This could mislead the student about what will be assessed.»

### wrong_terms (5 items; not fixed, for the planning chat)

- p7-induction W0 | field: keyPoints[0].content | lesson text: «<strong>Electromagnetic induction</strong> is when an <strong>electromotive force (EMF)</strong> is produced» | spec term: «induced potential difference (generator effect)»
- p7-induction W1 | field: keyPoints[1].content | lesson text: «The size of the induced EMF depends on three things.» | spec term: «induced potential difference»
- p7-induction W2 | field: title | lesson text: «Electromagnetic induction — generators» | spec term: «generator effect»
- p7-induction W3 | field: keyPoints[2].content | lesson text: «An <strong>AC generator</strong> (alternator) turns <strong>kinetic energy</strong> into <strong>electrical energy</strong>» | spec term: «alternator»
- p7-induction W4 | field: keyPoints[3].content | lesson text: «As the coil moves back and forth, it induces an alternating EMF.» | spec term: «variations in current (induced potential difference)»

## p7-transformers

specRefs sent: 4.2.4.3, 4.7.3.4. Run 2026-12-13T16:30:24.999Z, lesson md5 00747bcaa7d48c5fc2525739b3617bbc.

### missing_spec_content (2 items)

- p7-transformers M0 | field: none (absent from the lesson) | spec 4.7.3.4: «calculate the current drawn from the input supply to provide a particular power output»
  - reason: «Every current calculation in the lesson finds the secondary (output) current from a known primary current: "Rearrangement: Is = (VpIp) ÷ Vs" (keyPoints[2].writeBullets) and checkpoint 2. The lesson never shows how to find the current drawn from the input supply, Ip = VsIs ÷ Vp, for a required output power. There is no worked example of that direction.»
- p7-transformers M1 | field: none (absent from the lesson) | spec 4.7.3.4: «Iron is used as it is easily magnetised.»
  - reason: «The lesson gives a different reason for using iron: "iron is a good magnetic conductor" (keyPoints[0].content). It never states the reason the specification requires.»

### above_gcse (2 items)

- p7-transformers A0 | field: keyPoints[2].content | lesson text: «Some energy is lost as thermal energy in the coils, and in the iron core because of eddy currents.»
  - reason: «The specification says: "Knowledge of laminations and eddy currents in the core is not required."»
- p7-transformers A1 | field: keyPoints[2].writeBullets[4] | lesson text: «Real transformers lose some energy as heat (eddy currents in the core). GCSE assumes 100% efficiency»
  - reason: «Eddy currents are explicitly excluded by the specification: "Knowledge of laminations and eddy currents in the core is not required."»

### wrong_terms (5 items; not fixed, for the planning chat)

- p7-transformers W0 | field: keyPoints[0].content | lesson text: «The core is made of iron because iron is a good magnetic conductor.» | spec term: «easily magnetised»
- p7-transformers W1 | field: keyPoints[1].content | lesson text: «Vp = primary (input) voltage (V)
- Vs = secondary (output) voltage (V)» | spec term: «potential difference»
- p7-transformers W2 | field: introTips[0] | lesson text: «A transformer changes the voltage of an alternating current.» | spec term: «potential difference»
- p7-transformers W3 | field: keyPoints[3].content | lesson text: «Power is sent at very <strong>high voltage</strong> (around 400,000 V)» | spec term: «potential difference ("Step-up transformers are used to increase the potential difference")»
- p7-transformers W4 | field: keyPoints[0].content | lesson text: «it induces an alternating EMF in the secondary coil» | spec term: «induced current / potential difference ("the effect of an alternating current in one coil in inducing a current in another")»

### not_checked (2 items)

- p7-transformers N0 | P = I²R (keyPoints[3]) belongs to a specification section that was not supplied (the power section of the electricity topic). Its exact wording and the required form of the equation could not be checked against the specification text.
- p7-transformers N1 | The specification marks 4.7.3.4 as Higher Tier only ("Transformers (HT only)"). The lesson does not flag this. Whether the intended student is on the Higher Tier could not be checked.

## Other open items for the triage (not from the spec-check)

- O1 Higher-only (house rule 4): spec 4.7.2.2 to 4.7.2.4 and all of 4.7.3 are Higher only. That is every key point of p7-motor-effect and p7-induction, and p7-transformers key points 0 to 2 (key point 3, the National Grid, is 4.2.4.3, both tiers). No higherOnly field is set in P7 yet; whole lessons would be marked. Decision needed: mark them all, or another approach.
- O2 Overlap: p1-national-grid already teaches the National Grid (4.2.4.3: step-up and step-down transformers, P = I²R). p7-transformers key point 3 teaches it again, and the syllabus gives p7-transformers specRef 4.2.4.3. One home per spec point?
- O3 Figures without a source (house rule 4): p7-transformers 400,000 V (400 kV), ~25 kV, 33 kV, 11 kV; dates in lesson text: Ørsted 1820 (p7-magnets kp2), Faraday 1831 (p7-induction intro); "used for navigation for thousands of years" (p7-magnets kp1). 230 V mains is in the spec (4.2.3.1); the others need a source or a cut.
- O4 From lesson-auditor 434ade9-1, L11: "good magnetic conductor" (p7-transformers kp0) where the spec says iron is used "as it is easily magnetised"; eddy currents in p7-transformers kp2 (spec 4.7.3.4: "Knowledge of laminations and eddy currents in the core is not required"); the dynamo making dc (4.7.3.2) not taught; Lenz's law and Fleming's right-hand rule are named in p7-induction but are not spec terms (the spec has only "opposes the original change"); "magnetic field" defined differently in p7-magnets and p7-motor-effect.
- O5 Diagrams (S4): no P7 lesson has a diagram. The exam questions (data/exam/p7-outcomes.md) ask students to draw the field of a bar magnet, a straight wire and a solenoid, and to read or draw a dynamo or alternator pd-time graph.
