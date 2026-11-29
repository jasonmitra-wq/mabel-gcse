# P6 Waves — fix log

One line per change: lesson | field | decision or finding ID.

## Runbook v2 task 2.4: new content (2026-10-17)

Written from data/spec/physics.md (md5 6a6e0cc7eaee22f1e58d78b217f4f4bc). New text has no old text.

- p6-sound | keyPoints[4] added (seismic waves, P-waves, S-waves, evidence for the Earth's core, echo sounding: content, writeBullets, keyTerms, memTip, tutor_note); checkpoints["4"] added; revisionCardBullets[11], [12] added; specRef 4.6.1.5 was already in the syllabus | 2.4 (spec 4.6.1.5)
- p6-black-body | new lesson, all fields; syllabus entry with specRef 4.6.3.1, 4.6.3.2 | 2.4 (spec 4.6.3)

## Phase C C0 (2026-11-28, brief docs/briefs/2026-11-28-p6-continue.md, base 25b92ce)

C0 missing checkpoints: recount 4, as the planning chat (key point index 2 in p6-em-spectrum, p6-light,
p6-sound, p6-wave-properties; p6-black-body none). C0 existing checkpoints (runbook amendment 1): all 15
read against their key points; 4 did not test their own key point. In each of the four lessons above,
checkpoint "1" tested key point 2's content (the old checkpoints were keyed one place early), so "1" is
rewritten to test key point 1 (same key, correct 0) and the new "2" tests key point 2, reusing the old
question where it fits. lesson-auditor run tools/audit-runs/25b92ce-1.md: all checkpoints now test their
own key point; findings 1, 3 (logged here), 4 and 7 (em-spectrum checkpoint 3 options only) fixed in one
round; the rest are pre-existing lesson-text items for the planning chat (ESCALATIONS).

- p6-wave-properties | checkpoints["1"] rewritten | C0 (old tested v = fλ, key point 2) | old «A wave has a frequency of 500 Hz and travels at 340 m/s. What is its wavelength?» | new «A wave has a frequency of 4 Hz. What is its period?» (0.25 s; 4 s, 0.4 s, 25 s)
- p6-wave-properties | checkpoints["2"] added | C0 | the old checkpoint 1 question (λ = 340 ÷ 500 = 0.68 m), feedback reworded: «To find the wavelength, rearrange v = fλ to λ = v/f.» and «Divide the speed by the frequency. Don't multiply them.» (auditor 3)
- p6-em-spectrum | checkpoints["1"] rewritten | C0 (old tested a gamma use, key point 2) | old «Which part of the EM spectrum is used to sterilise medical equipment and kill cancer cells?» | new «Which list puts these EM waves in order, from lowest to highest frequency?» (radio, infrared, ultraviolet, gamma)
- p6-em-spectrum | checkpoints["2"] added | C0; auditor 4 | «A hospital needs a shadow picture of a broken arm bone. Which EM wave does it use?» (X-rays; gamma rays, ultraviolet, infrared)
- p6-em-spectrum | checkpoints["3"].wrongFeedback | house rule (physics never "bonds"); spec 4.6.2.3 names only X-rays and gamma as ionising | old «UV radiation damages DNA in skin cells, which can cause skin cancer and cataracts in the eyes. It is ionising enough to break molecular bonds.» | new «UV radiation damages DNA in skin cells. This can cause skin cancer. It can also cause cataracts in the eyes.»
- p6-em-spectrum | checkpoints["3"].options[1..3] | auditor 7 (implausible options) | old «Electrical burns», «Hypothermia», «Loss of hearing» | new «Skin burns from heating», «Heating of tissue inside the body», «Damage to bones»
- p6-light | checkpoints["1"] rewritten | C0 (old tested total internal reflection, key point 2) | old «Light in glass hits the glass-air boundary at an angle greater than the critical angle. What happens?» | new «Light passes from air into glass at an angle. What happens to it?» (slows down, bends toward the normal); feedback per auditor 1 gives the speed change, not density, as the cause
- p6-light | checkpoints["2"] added | C0 | the old checkpoint 1 idea, options rebalanced to similar lengths: «Light in glass hits the glass-air boundary at more than the critical angle. What happens?» (all the light reflects back into the glass)
- p6-sound | checkpoints["1"] rewritten | C0 (old tested pitch and loudness, key point 2) | old «A sound wave's frequency is increased, but its amplitude stays the same. How does this change the sound you hear?» | new «Sound travels through steel, water and air. Which order is fastest to slowest?» (steel, water, air)
- p6-sound | checkpoints["2"] added | C0 | the old checkpoint 1 idea with short options: «A sound's frequency goes up, but its amplitude stays the same. How does the sound change?» (higher pitch, same loudness)

## Phase C B2 (2026-11-28/29, spec-check --topic P6 --run; p6-light re-run alone after a network drop)

Results tools/spec-check-results/p6-*.json. factual_errors 18 (wave-properties 4, em-spectrum 7, light 3, sound 3,
black-body 1), all fixed in one round below. checkpoint_mismatch 0 on all five. missing_spec_content 55, above_gcse 16
and wrong_terms 14 not changed: tools/spec-check-results/P6-TRIAGE-INPUT.md (triage gate, runbook Phase C amendment 2).
No new figure written. Basis: the spec (data/spec/physics.md 4.6) where the finding says "spec"; the finding's own
correction where it says "own knowledge".

- p6-wave-properties | keyPoints[1].memTip | B2 fact0 (amplitude is in neither equation) | old «These four properties are all linked by T = 1/f and v = fλ.» | new «T = 1/f links period and frequency. v = fλ links frequency and wavelength to speed.»
- p6-wave-properties | keyPoints[0].writeBullets[4] | B2 fact1 (EM waves need no medium) | old «The medium oscillates in place» | new «In water and sound waves, the water or air oscillates in place» (spec 4.6.1.1: the water or air)
- p6-wave-properties | introTips[0] | B2 fact2 | old «The medium itself just oscillates.» | new «In a water or sound wave, the water or air just oscillates.»
- p6-wave-properties | keyPoints[3].tutor_note | B2 fact3 ("smaller than the wavelength" is not wrong) | old «People often say diffraction happens 'when the gap is smaller than the wavelength'. The correct phrase is 'similar to the wavelength'.» | new «People often think a wide gap spreads waves as much as a narrow one. Diffraction is most noticeable when the gap is about the same size as the wavelength.»
- p6-wave-properties | commonMistakes[1] | B2 fact3 (same claim) | old «Saying diffraction only happens when the gap is smaller than the wavelength. It is strongest when gap ≈ wavelength. It still happens at other sizes, but much less.» | new «Thinking a wide gap spreads waves as much as a narrow one. Diffraction is most noticeable when the gap is about the same size as the wavelength. A gap much wider than the wavelength gives very little spreading.»
- p6-em-spectrum | keyPoints[3].keyTerms[0].def | B2 fact0 (spec 4.6.2.3: X-rays and gamma rays are ionising) | old «includes UV, X-rays, and gamma rays» | new «X-rays and gamma rays are ionising»
- p6-em-spectrum | revisionCardBullets[9] | B2 fact1 | old «UV, X-ray and gamma are all ionising. Radio, microwave and IR usually are not» | new «X-rays and gamma rays are ionising. Radio, microwave, IR and visible light are not»
- p6-em-spectrum | checkpoints["0"].correctFeedback | B2 fact2 | old «All EM waves travel at exactly 3 × 10⁸ m/s in a vacuum.» | new «All EM waves travel at the same speed in a vacuum, about 3 × 10⁸ m/s.»
- p6-em-spectrum | keyPoints[1].content | B2 fact3 | old «Gamma rays have the shortest, smaller than an atomic nucleus.» | new «Gamma rays have the shortest, smaller than an atom.»
- p6-em-spectrum | tables[0].rows[0][2] | B2 fact4 (overlapped microwaves) | old «mm to km» | new «Longer than microwaves» (no figure written: unsourced)
- p6-em-spectrum | keyPoints[3].content | B2 fact5 (gamma is weakly ionising; spec says "ionising") | old «highly ionising, and the most dangerous type.» | new «ionising, and they carry the most energy.»
- p6-em-spectrum | keyPoints[3].writeBullets[3] | B2 fact5 (same) | old «Gamma — the most ionising. Causes cancer and mutation.» | new «Gamma — ionising, with the most energy. Causes cancer and gene mutation.»
- p6-em-spectrum | keyPoints[3].keyTerms[1].def | B2 fact5 (same) | old «highly ionising» | new «ionising»
- p6-em-spectrum | tables[0].rows[6][4] | B2 fact5; wrong_terms 2 (spec "mutation of genes") | old «Highly ionising; cancer, cell mutation» | new «Ionising; cancer, mutation of genes»
- p6-em-spectrum | keyPoints[2].content | B2 fact6 | old «bones absorb X-rays but soft tissue does not.» | new «bones absorb X-rays strongly, but most X-rays pass through soft tissue.»
- p6-em-spectrum | checkpoints["2"].correctFeedback, wrongFeedback | B2 fact6 (same claim in the new C0 checkpoint) | old «Bones absorb X-rays but soft tissue does not.» / «Bones absorb them and soft tissue does not.» | new «Bones absorb X-rays, but most pass through soft tissue.» / «Bones absorb them, but most pass through soft tissue.»
- p6-light | keyPoints[1].content | B2 fact0 (spec 4.6.2.2: refraction is due to the difference in velocity) | old «The media have different densities, and so different wave speeds.» | new «The wave travels at a different speed in each medium.»; added before «When light enters…»: «A medium in which light travels more slowly is called optically denser. This is not the same as having more mass in each cubic metre.»
- p6-light | every "denser" and "less dense" (keyPoints[1] and [2] content, writeBullets, keyTerms def, memTip, tutor_note; introTips[2]; commonMistakes; examTips; revisionCardBullets) | B2 fact0 (the same density reasoning, listed by the finding) | «denser» → «optically denser», «less dense» → «optically less dense»; the examTips TIR sentence then split to stay at 20 words or fewer: «Light must go from optically denser to optically less dense. The angle must also be more than the critical angle.»
- p6-light | keyPoints[1].content | B2 fact1 | old «This is Snell's law described in words. At GCSE you don't need to calculate the exact angle. But you need to draw and explain which way the light bends.» | new «You need to be able to draw and explain which way the light bends.»
- p6-light | keyPoints[1].writeBullets[3] | B2 fact2 (along the normal is 0° incidence) | old «Hits the boundary at 90° (along the normal)» | new «Hits the boundary along the normal (0° incidence)»
- p6-sound | keyPoints[1].keyTerms[0].def | B2 fact0 | old «faster in denser media» | new «fastest in solids, slowest in gases»
- p6-sound | keyPoints[1].tutor_note | B2 fact1 | old «Light slows down in denser media, but sound speeds up. These are easy to mix up. Remember the opposite relationship, and why: particle spacing and the forces between particles.» | new «Light travels more slowly in glass than in air, but sound travels faster in solids than in gases. These are easy to mix up. For sound, the reason is the forces between particles.»
- p6-sound | keyPoints[4].memTip | B2 fact2 (spec 4.6.1.5: solids and liquids) | old «P-waves Push through anything.» | new «P-waves Push through solids and liquids.»
- p6-black-body | keyPoints[2].content | B2 fact0 (radiation is one cause of cooling) | old «So it cools down.» | new «This is one reason it cools down.»
- p6-black-body | keyPoints[2].higherOnly: true | house rule 4 (spec 4.6.3.2 marks this content HT) | added; never shown
- p6-sound | keyPoints[4].higherOnly: true | house rule 4 (spec 4.6.1.5 is HT) | added; never shown
