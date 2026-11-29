# P6 Waves: triage gate report (Phase C, 2026-11-29)

Brief docs/briefs/2026-11-28-p6-continue.md, runbook Phase C amendment 2. The spec-check (B2) ran on all five
P6 lessons after C0. factual_errors were fixed in one round (P6-FIX-LOG.md) and checkpoint_mismatch is 0 on
every lesson. Everything below is untriaged: no lesson file has been changed for it and no script exists.
Counts are items (one finding = one item), not fields. Item ids (M0, A0, W0) are the finding's index in
tools/spec-check-results/<lesson>.json. Lesson text is quoted as sent, before the factual fixes: p6-light A2 (the
"Snell's law" sentence) is already removed by the fact1 fix, and "denser" in p6-light quotes now reads "optically denser".
If the triage cuts p6-light keyPoints[2] (A0), its checkpoint "2" from C0 goes with it, and the key points and
checkpoints renumber.

| Lesson | missing_spec_content | above_gcse | factual_errors | checkpoint_mismatch | wrong_terms | cost |
|---|---|---|---|---|---|---|
| p6-wave-properties | 11 | 2 | 4 (all fixed) | 0 | 4 | $0.130896 |
| p6-em-spectrum | 18 | 5 | 7 (all fixed) | 0 | 3 | $0.170924 |
| p6-light | 17 | 4 | 3 (all fixed) | 0 | 5 | $0.1622 |
| p6-sound | 8 | 5 | 3 (all fixed) | 0 | 2 | $0.1225 |
| p6-black-body | 1 | 0 | 1 (all fixed) | 0 | 0 | $0.052192 |
| **Total** | **55** | **16** | 18 | 0 | 14 | |

## p6-wave-properties

specRefs sent: 4.6.1.1, 4.6.1.2, 4.6.1.3. Run 2026-11-28T22:37:04.798Z, lesson md5 1290485c1c54ca58d953adef2b2c1092.

### missing_spec_content (11 items)

- p6-wave-properties M0 | field: none (absent from the lesson) | spec 4.6.1.1: «Students should be able to describe evidence that, for both ripples on a water surface and sound waves in air, it is the wave and not the water or air itself that travels.»
  - reason: «The lesson only states the idea, for example introTips[0] 'Waves transfer energy from place to place without transferring matter.' It never gives evidence for it. Examples of evidence are a floating object bobbing in place on ripples, or air not being blown away from a loudspeaker.»
- p6-wave-properties M1 | field: none (absent from the lesson) | spec 4.6.1.2: «describe a method to measure the speed of sound waves in air»
  - reason: «No method for measuring the speed of sound in air appears anywhere in the lesson.»
- p6-wave-properties M2 | field: none (absent from the lesson) | spec 4.6.1.2: «describe a method to measure the speed of ripples on a water surface.»
  - reason: «No method for measuring the speed of ripples on water is described.»
- p6-wave-properties M3 | field: none (absent from the lesson) | spec 4.6.1.2: «identify amplitude and wavelength from given diagrams»
  - reason: «Every key point has 'diagram': null. Identifying amplitude and wavelength on a diagram is only mentioned in tutor_note and commonMistakes. The student is never given a diagram to practise on.»
- p6-wave-properties M4 | field: none (absent from the lesson) | spec 4.6.1.2: «(Physics only) Students should be able to show how changes in velocity, frequency and wavelength, in transmission of sound waves from one medium to another, are inter-related.»
  - reason: «keyPoints[3].content says 'The frequency stays the same, but the wavelength changes' only in general terms for refraction. It is never applied to sound moving from one medium to another. It is also not linked to v = fλ, which would show that wavelength changes in proportion to speed.»
- p6-wave-properties M5 | field: none (absent from the lesson) | spec 4.6.1.2: «Required practical activity 8: make observations to identify the suitability of apparatus to measure the frequency, wavelength and speed of waves in a ripple tank and waves in a solid and take appropriate measurements.»
  - reason: «The ripple tank practical and the waves-in-a-solid practical are not covered.»
- p6-wave-properties M6 | field: none (absent from the lesson) | spec 4.6.1.2: «The wave speed is the speed at which the energy is transferred (or the wave moves) through the medium.»
  - reason: «keyPoints[2].keyTerms[1].def 'How fast the wave travels through the medium' leaves out the spec's definition of wave speed as the speed of energy transfer.»
- p6-wave-properties M7 | field: none (absent from the lesson) | spec 4.6.1.3: «Waves can be absorbed or transmitted at the boundary between two different materials.»
  - reason: «Absorption and transmission at a boundary are never mentioned.»
- p6-wave-properties M8 | field: none (absent from the lesson) | spec 4.6.1.3: «Students should be able to describe the effects of reflection, transmission and absorption of waves at material interfaces.»
  - reason: «Only reflection is covered. The effects of transmission and absorption are missing.»
- p6-wave-properties M9 | field: none (absent from the lesson) | spec 4.6.1.3: «Students should be able to construct ray diagrams to illustrate the reflection of a wave at a surface.»
  - reason: «The lesson states the law of reflection but never teaches how to construct a ray diagram, and it contains no diagrams.»
- p6-wave-properties M10 | field: none (absent from the lesson) | spec 4.6.1.3: «Required practical activity 9 (physics only): investigate the reflection of light by different types of surface and the refraction of light by different substances.»
  - reason: «Required practical 9 is not covered.»

### above_gcse (2 items)

- p6-wave-properties A0 | field: keyPoints[3].content | lesson text: «Diffraction: waves spread out as they pass through a gap or around an obstacle. Diffraction is strongest when the gap size is similar to the wavelength.»
  - reason: «Diffraction is not in the specification sections supplied. As far as I know it is not in the AQA GCSE Physics specification at all. Checkpoint 3, examTips[2], commonMistakes[1] and introTips[3] all build on it, which could take the student's revision time away from required content.»
- p6-wave-properties A1 | field: keyPoints[3].content | lesson text: «Refraction: when a wave crosses a boundary between two media, its speed changes. If it hits at an angle, its direction changes too.»
  - reason: «Refraction is not part of the sections supplied (4.6.1.1–4.6.1.3), apart from being named in Required practical 9. It is GCSE content elsewhere in the spec, so it is not wrong, but it goes beyond these sections.»

### wrong_terms (4 items; not fixed, for the planning chat)

- p6-wave-properties W0 | field: keyPoints[1].content | lesson text: «the maximum displacement of a point on the wave from its rest (equilibrium) position» | spec term: «undisturbed position»
- p6-wave-properties W1 | field: keyPoints[1].keyTerms[0].def | lesson text: «Maximum displacement of a wave from its equilibrium (rest) position» | spec term: «maximum displacement of a point on a wave away from its undisturbed position»
- p6-wave-properties W2 | field: keyPoints[1].content | lesson text: «the distance between two neighbouring points that are in phase» | spec term: «the distance from a point on one wave to the equivalent point on the adjacent wave»
- p6-wave-properties W3 | field: keyPoints[1].keyTerms[1].def | lesson text: «Distance between two successive points in phase» | spec term: «the distance from a point on one wave to the equivalent point on the adjacent wave»

## p6-em-spectrum

specRefs sent: 4.6.2.1, 4.6.2.2, 4.6.2.3, 4.6.2.4. Run 2026-11-28T22:37:47.055Z, lesson md5 592dea0e0e7a9b60906abe480235a407.

### missing_spec_content (18 items)

- p6-em-spectrum M0 | field: none (absent from the lesson) | spec 4.6.2.1: «Electromagnetic waves are transverse waves that transfer energy from the source of the waves to an absorber.»
  - reason: «The lesson says only that EM waves 'carry energy'. It never frames this as energy transfer from a source to an absorber.»
- p6-em-spectrum M1 | field: none (absent from the lesson) | spec 4.6.2.1: «Students should be able to give examples that illustrate the transfer of energy by electromagnetic waves.»
  - reason: «The lesson gives no examples presented as energy transfer from a source to an absorber, such as the Sun to skin or a heater to a room.»
- p6-em-spectrum M2 | field: none (absent from the lesson) | spec 4.6.2.1: «Electromagnetic waves form a continuous spectrum and all types of electromagnetic wave travel at the same velocity through a vacuum (space) or air.»
  - reason: «The lesson never says the spectrum is continuous. It also gives the shared speed only for a vacuum and does not mention air.»
- p6-em-spectrum M3 | field: none (absent from the lesson) | spec 4.6.2.2: «(HT only) Different substances may absorb, transmit, refract or reflect electromagnetic waves in ways that vary with wavelength.»
  - reason: «The lesson lists reflection, refraction and absorption in general. It never mentions transmission and never says that the behaviour depends on wavelength and substance.»
- p6-em-spectrum M4 | field: none (absent from the lesson) | spec 4.6.2.2: «(HT only) Some effects, for example refraction, are due to the difference in velocity of the waves in different substances.»
  - reason: «The lesson does not explain refraction as a change of speed between substances.»
- p6-em-spectrum M5 | field: none (absent from the lesson) | spec 4.6.2.2: «Students should be able to construct ray diagrams to illustrate the refraction of a wave at the boundary between two different media.»
  - reason: «The lesson does not cover ray diagrams for refraction.»
- p6-em-spectrum M6 | field: none (absent from the lesson) | spec 4.6.2.2: «(HT only) Students should be able to use wave front diagrams to explain refraction in terms of the change of speed that happens when a wave travels from one medium to a different medium.»
  - reason: «The lesson does not cover wave front diagrams.»
- p6-em-spectrum M7 | field: none (absent from the lesson) | spec 4.6.2.2: «Required practical activity 10: investigate how the amount of infrared radiation absorbed or radiated by a surface depends on the nature of that surface.»
  - reason: «The required practical is not mentioned. Nothing covers how the nature of a surface affects infrared absorption or emission.»
- p6-em-spectrum M8 | field: none (absent from the lesson) | spec 4.6.2.3: «(HT only) Radio waves can be produced by oscillations in electrical circuits.»
  - reason: «This is not taught.»
- p6-em-spectrum M9 | field: none (absent from the lesson) | spec 4.6.2.3: «(HT only) When radio waves are absorbed they may create an alternating current with the same frequency as the radio wave itself, so radio waves can themselves induce oscillations in an electrical circuit.»
  - reason: «This is not taught.»
- p6-em-spectrum M10 | field: none (absent from the lesson) | spec 4.6.2.3: «Changes in atoms and the nuclei of atoms can result in electromagnetic waves being generated or absorbed over a wide frequency range. Gamma rays originate from changes in the nucleus of an atom.»
  - reason: «The lesson never explains where EM waves come from. It does not say that gamma rays come from changes in the nucleus.»
- p6-em-spectrum M11 | field: none (absent from the lesson) | spec 4.6.2.3: «The effects depend on the type of radiation and the size of the dose. Radiation dose (in sieverts) is a measure of the risk of harm resulting from an exposure of the body to the radiation.»
  - reason: «The lesson does not explain that effects depend on dose. Radiation dose and the sievert are not introduced. The phrase 'Controlled doses' appears, but without this meaning.»
- p6-em-spectrum M12 | field: none (absent from the lesson) | spec 4.6.2.3: «Students should be able to draw conclusions from given data about the risks and consequences of exposure to radiation.»
  - reason: «The lesson contains no data interpretation about radiation risk.»
- p6-em-spectrum M13 | field: none (absent from the lesson) | spec 4.6.2.3: «Ultraviolet waves can cause skin to age prematurely and increase the risk of skin cancer.»
  - reason: «Premature skin ageing is not mentioned.»
- p6-em-spectrum M14 | field: none (absent from the lesson) | spec 4.6.2.4: «infrared – electrical heaters, cooking food, infrared cameras»
  - reason: «The infrared uses given are thermal imaging, remote controls, optical fibres and night vision. Electrical heaters and cooking food are missing.»
- p6-em-spectrum M15 | field: none (absent from the lesson) | spec 4.6.2.4: «ultraviolet – energy efficient lamps, sun tanning»
  - reason: «Energy efficient lamps are not mentioned as a UV use.»
- p6-em-spectrum M16 | field: none (absent from the lesson) | spec 4.6.2.4: «X-rays and gamma rays – medical imaging and treatments.»
  - reason: «X-rays are given only imaging and security uses. X-ray treatments are not mentioned.»
- p6-em-spectrum M17 | field: none (absent from the lesson) | spec 4.6.2.4: «(HT only) Students should be able to give brief explanations why each type of electromagnetic wave is suitable for the practical application.»
  - reason: «Suitability is explained only for microwave cooking and X-ray imaging. It is not explained for the other wave types.»

### above_gcse (5 items)

- p6-em-spectrum A0 | field: keyPoints[0].content | lesson text: «Higher frequency EM waves carry more energy per photon.»
  - reason: «Photons are not part of this specification. The term may confuse the student, and it appears repeatedly ('energy per photon' in keyPoints[1], keyPoints[3] and writeBullets).»
- p6-em-spectrum A1 | field: keyPoints[0].keyTerms[0].def | lesson text: «consists of oscillating electric and magnetic fields»
  - reason: «The nature of EM waves as electric and magnetic fields is not required by the specification.»
- p6-em-spectrum A2 | field: keyPoints[0].content | lesson text: «EM waves can be reflected, refracted, diffracted and absorbed.»
  - reason: «Diffraction does not appear in these specification sections.»
- p6-em-spectrum A3 | field: keyPoints[2].content | lesson text: «detecting tumours (PET and gamma scans)»
  - reason: «PET scanning involves positron annihilation, which is beyond GCSE. The specification only requires 'medical imaging and treatments'.»
- p6-em-spectrum A4 | field: tables[0].rows | lesson text: «"~700 nm – 1 mm", "~10 – 400 nm", "~0.01 – 10 nm", "<0.01 nm"»
  - reason: «Numerical wavelength ranges in nanometres are not required. The specification only requires the order of the groups.»

### wrong_terms (3 items; not fixed, for the planning chat)

- p6-em-spectrum W0 | field: keyPoints[0].content | lesson text: «The speed is constant.» | spec term: «velocity ("all types of electromagnetic wave travel at the same velocity through a vacuum (space) or air")»
- p6-em-spectrum W1 | field: keyPoints[2].content | lesson text: «thermal imaging (heat cameras)» | spec term: «infrared cameras»
- p6-em-spectrum W2 | field: tables[0].rows[6] | lesson text: «Highly ionising; cancer, cell mutation» | spec term: «mutation of genes»

## p6-light

specRefs sent: 4.6.1.3, 4.6.2.2, 4.6.2.5, 4.6.2.6. Run 2026-11-29T09:28:08.764Z, lesson md5 0081545421194057762b1c016492605e.

### missing_spec_content (17 items)

- p6-light M0 | field: none (absent from the lesson) | spec 4.6.1.3: «Waves can be absorbed or transmitted at the boundary between two different materials.»
  - reason: «The lesson covers reflection and refraction only. It never teaches that waves can be absorbed or transmitted at a boundary.»
- p6-light M1 | field: none (absent from the lesson) | spec 4.6.1.3: «Students should be able to describe the effects of reflection, transmission and absorption of waves at material interfaces.»
  - reason: «Transmission and absorption at interfaces are not described anywhere in the lesson.»
- p6-light M2 | field: none (absent from the lesson) | spec 4.6.1.3: «Required practical activity 9 (physics only): investigate the reflection of light by different types of surface and the refraction of light by different substances.»
  - reason: «The lesson gives no method, apparatus or results for this required practical.»
- p6-light M3 | field: none (absent from the lesson) | spec 4.6.2.2: «(HT only) Different substances may absorb, transmit, refract or reflect electromagnetic waves in ways that vary with wavelength.»
  - reason: «The lesson never mentions that the behaviour depends on wavelength.»
- p6-light M4 | field: none (absent from the lesson) | spec 4.6.2.2: «(HT only) Students should be able to use wave front diagrams to explain refraction in terms of the change of speed that happens when a wave travels from one medium to a different medium.»
  - reason: «Wave front diagrams are not taught. The lesson only states the rule 'slower = toward the normal' and does not explain why the wave changes direction.»
- p6-light M5 | field: none (absent from the lesson) | spec 4.6.2.2: «Required practical activity 10: investigate how the amount of infrared radiation absorbed or radiated by a surface depends on the nature of that surface.»
  - reason: «Infrared absorption and emission by surfaces is not covered.»
- p6-light M6 | field: none (absent from the lesson) | spec 4.6.2.5: «Ray diagrams are used to show the formation of images by convex and concave lenses.»
  - reason: «Concave lenses are not taught at all. Only the convex (converging) lens is covered.»
- p6-light M7 | field: none (absent from the lesson) | spec 4.6.2.5: «The image produced by a concave lens is always virtual.»
  - reason: «This statement is absent from the lesson.»
- p6-light M8 | field: none (absent from the lesson) | spec 4.6.2.5: «Students should be able to construct ray diagrams to illustrate the similarities and differences between convex and concave lenses.»
  - reason: «There is no comparison of convex and concave lenses and no concave lens ray diagram.»
- p6-light M9 | field: none (absent from the lesson) | spec 4.6.2.5: «magnification = (image height)/(object height)»
  - reason: «The magnification equation is not taught. The lesson uses 'magnified' and 'diminished' only as descriptions.»
- p6-light M10 | field: none (absent from the lesson) | spec 4.6.2.5: «Magnification is a ratio and so has no units. Image height and object height should both be measured in either mm or cm.»
  - reason: «The lesson does not say that magnification has no units, and does not give the rule that both heights use the same unit.»
- p6-light M11 | field: none (absent from the lesson) | spec 4.6.2.5: «Investigate the magnification produced by a range of convex lenses.»
  - reason: «This investigation is not covered.»
- p6-light M12 | field: none (absent from the lesson) | spec 4.6.2.6: «Each colour within the visible light spectrum has its own narrow band of wavelength and frequency.»
  - reason: «Visible spectrum colours and their wavelength and frequency bands are not taught.»
- p6-light M13 | field: none (absent from the lesson) | spec 4.6.2.6: «Colour filters work by absorbing certain wavelengths (and colour) and transmitting other wavelengths (and colour).»
  - reason: «Colour filters are not covered.»
- p6-light M14 | field: none (absent from the lesson) | spec 4.6.2.6: «The colour of an opaque object is determined by which wavelengths of light are more strongly reflected. Wavelengths that are not reflected are absorbed. If all wavelengths are reflected equally the object appears white. If all wavelengths are absorbed the objects appears black.»
  - reason: «The colour of opaque objects, and why objects appear white or black, are not covered.»
- p6-light M15 | field: none (absent from the lesson) | spec 4.6.2.6: «Objects that transmit light are either transparent or translucent.»
  - reason: «The terms transparent and translucent do not appear in the lesson.»
- p6-light M16 | field: none (absent from the lesson) | spec 4.6.2.6: «how the colour of an object is related to the differential absorption, transmission and reflection of different wavelengths of light by the object; the effect of viewing objects through filters or the effect on light of passing through filters; why an opaque object has a particular colour.»
  - reason: «None of these required explanations are taught.»

### above_gcse (4 items)

- p6-light A0 | field: keyPoints[2].content | lesson text: «<strong>Total internal reflection (TIR)</strong> can happen when light in a denser medium meets a less dense medium. If the angle is <strong>greater than the critical angle</strong>, the light does not refract out.»
  - reason: «Total internal reflection and the critical angle are not in any of the specification sections given. A whole key point, plus checkpoint 2, introTips[2], commonMistakes[2], examTips[2] and examTips[4], is spent on content the spec does not require. Meanwhile required content such as concave lenses, magnification and colour is missing.»
- p6-light A1 | field: keyPoints[2].content | lesson text: «TIR is the basis of <strong>optical fibres</strong>. Light pulses bounce along a glass fibre by TIR. This lets data travel long distances, losing very little energy. Optical fibres are used for broadband internet and medical endoscopes. TIR is also used in reflective road signs and bicycle reflectors.»
  - reason: «Optical fibres, endoscopes and reflectors are not in the specification sections given.»
- p6-light A2 | field: keyPoints[1].content | lesson text: «This is Snell's law described in words. At GCSE you don't need to calculate the exact angle.»
  - reason: «Snell's law is not in the specification and is not needed. Naming it may make the student think they need to know it.»
- p6-light A3 | field: keyPoints[3].content | lesson text: «<strong>glasses for long-sight</strong>: a converging lens bends rays so they focus on the retina»
  - reason: «Correcting sight defects and the retina are not part of the specification sections given.»

### wrong_terms (5 items; not fixed, for the planning chat)

- p6-light W0 | field: keyPoints[3].content | lesson text: «It refracts parallel rays so they meet at the <strong>focal point</strong> (F) on the other side. The distance from the lens to the focal point is the <strong>focal length</strong>.» | spec term: «principal focus»
- p6-light W1 | field: keyPoints[3].keyTerms[1].term | lesson text: «focal point (F)» | spec term: «principal focus»
- p6-light W2 | field: keyPoints[3].writeBullets[1] | lesson text: «Focal point (F) — where parallel rays meet after passing through a converging lens» | spec term: «principal focus»
- p6-light W3 | field: revisionCardBullets[9] | lesson text: «Converging (convex) lens — parallel rays refract through the focal point» | spec term: «convex lens; principal focus»
- p6-light W4 | field: keyPoints[3].keyTerms[0].term | lesson text: «converging lens» | spec term: «convex lens»

## p6-sound

specRefs sent: 4.6.1.1, 4.6.1.4, 4.6.1.5. Run 2026-11-29T09:18:24.924Z, lesson md5 8219c53636ee1d80ab5ed9b79d737a92.

### missing_spec_content (8 items)

- p6-sound M0 | field: none (absent from the lesson) | spec 4.6.1.1: «Students should be able to describe the difference between longitudinal and transverse waves.»
  - reason: «The lesson defines longitudinal waves (keyPoints[0].content: "The particles oscillate parallel to the direction of travel. So sound is longitudinal."). It never says what a transverse wave is, so the student cannot describe the difference. "Transverse" appears only as a label for S-waves (keyPoints[4].content).»
- p6-sound M1 | field: none (absent from the lesson) | spec 4.6.1.1: «The ripples on a water surface are an example of a transverse wave.»
  - reason: «The lesson never mentions ripples on a water surface as an example of a transverse wave.»
- p6-sound M2 | field: none (absent from the lesson) | spec 4.6.1.1: «Students should be able to describe evidence that, for both ripples on a water surface and sound waves in air, it is the wave and not the water or air itself that travels.»
  - reason: «No evidence is given. The idea appears only as an assertion in keyPoints[0].tutor_note: "The molecules themselves don't travel along with the wave." There is no evidence for water ripples (for example, a floating object bobbing in place) or for sound in air.»
- p6-sound M3 | field: none (absent from the lesson) | spec 4.6.1.4: «Within the ear, sound waves cause the ear drum and other parts to vibrate which causes the sensation of sound.»
  - reason: «The lesson never mentions the ear drum or how the ear turns sound waves into vibrations.»
- p6-sound M4 | field: none (absent from the lesson) | spec 4.6.1.4: «describe, with examples, processes which convert wave disturbances between sound waves and vibrations in solids. Examples may include the effect of sound waves on the ear drum»
  - reason: «The lesson discusses the speed of sound in solids. It does not describe any process that converts sound waves into vibrations of a solid, or vibrations of a solid into sound waves, as a conversion of wave disturbances.»
- p6-sound M5 | field: none (absent from the lesson) | spec 4.6.1.4: «explain why such processes only work over a limited frequency range and the relevance of this to human hearing.»
  - reason: «The lesson states the hearing range and that "These limits change with age" (keyPoints[2].content). It never explains that the conversion of sound into vibrations of solids only works over a limited frequency range, and that this is what restricts human hearing.»
- p6-sound M6 | field: none (absent from the lesson) | spec 4.6.1.5: «Ultrasound waves are partially reflected when they meet a boundary between two different media.»
  - reason: «The lesson says only that ultrasound "reflect[s] off boundaries between tissues" (keyPoints[3].content) and "reflects off boundaries inside the body" (introTips[4]). It never says the reflection is partial, which is why some of the wave carries on to deeper boundaries.»
- p6-sound M7 | field: none (absent from the lesson) | spec 4.6.1.5: «This allows ultrasound waves to be used for both medical and industrial imaging.»
  - reason: «Industrial imaging (for example, detecting hidden flaws in materials) is not taught. The lesson gives "industrial cleaning" instead (keyPoints[3].content).»

### above_gcse (5 items)

- p6-sound A0 | field: keyPoints[2].content | lesson text: «Below 20 Hz: <strong>infrasound</strong>. It is too low to hear. Earthquakes and whales make it.»
  - reason: «Infrasound is not in the specification sections. It adds a term the student is not required to know.»
- p6-sound A1 | field: keyPoints[2].content | lesson text: «Loudness is measured indirectly in decibels (dB).»
  - reason: «Decibels are not in the specification. "Measured indirectly" is unexplained and could confuse.»
- p6-sound A2 | field: keyPoints[2].content | lesson text: «These limits change with age. Older adults often cannot hear above 15,000–17,000 Hz.»
  - reason: «Not required, and it gives a second set of figures that could be confused with the required range of 20 Hz to 20 kHz.»
- p6-sound A3 | field: keyPoints[1].content | lesson text: «Approximate speeds: <strong>steel ~5000 m/s</strong>, <strong>water ~1500 m/s</strong>, <strong>air ~340 m/s</strong>.»
  - reason: «The specification sections do not require recall of speeds of sound in particular media.»
- p6-sound A4 | field: keyPoints[3].content | lesson text: «<strong>industrial cleaning</strong>: high-frequency vibrations shake dirt loose.»
  - reason: «Not in the specification. It stands where the specification requires industrial imaging.»

### wrong_terms (2 items; not fixed, for the planning chat)

- p6-sound W0 | field: keyPoints[3].content | lesson text: «<strong>sonar</strong>: ships send ultrasound pulses toward the seabed. They time the returning echo to measure the water depth.» | spec term: «echo sounding»
- p6-sound W1 | field: keyPoints[3].content | lesson text: «<strong>industrial cleaning</strong>: high-frequency vibrations shake dirt loose.» | spec term: «industrial imaging»

## p6-black-body

specRefs sent: 4.6.3.1, 4.6.3.2. Run 2026-11-29T09:27:16.306Z, lesson md5 ab7aa909cb3c847b009d38f3b8c73f63.

### missing_spec_content (1 items)

- p6-black-body M0 | field: none (absent from the lesson) | spec 4.6.3.2: «(HT only) Students should be able to use information, or draw/ interpret diagrams to show how radiation affects the temperature of the Earth's surface and atmosphere.»
  - reason: «The lesson describes the Earth's radiation balance in words only (keyPoints[2].content). Every key point has "diagram": null, and no task asks the student to draw or interpret a diagram, or to use given information, to show how radiation affects the temperature of the Earth's surface and atmosphere.»

### above_gcse (0 items)


### wrong_terms (0 items; not fixed, for the planning chat)


## Other open items for the triage (not from missing_spec_content or above_gcse)

- p6-sound speed of sound in air: the lesson says about 340 m/s (keyPoints[1].content, writeBullets[2], keyTerms[0].def, revisionCardBullets[3], examTips[4]); the spec gives 330 m/s as the typical value (4.5.6.1.2). Not changed (lesson-auditor 25b92ce-1 finding 6).
- p6-em-spectrum tables[0] wavelength ranges ("~1 mm – 1 m", "~700 nm – 1 mm", "~400 – 700 nm", "~10 – 400 nm", "~0.01 – 10 nm", "<0.01 nm") and keyTerms visible light "~400–700 nm": figures with no source in the lesson. The radio row's wrong "mm to km" (a factual error) became "Longer than microwaves", so no new figure was written.
- p6-em-spectrum examTips[3] "Higher frequency = more energy = more ionising" and keyPoints[3].memTip "the greater the energy and the risk": suggest ionisation rises smoothly across the spectrum; the spec names only X-rays and gamma rays as ionising.
- Higher-only content (house rule 4): recorded so far as higherOnly: true on p6-black-body keyPoints[2] (4.6.3.2 HT: constant temperature, the Earth) and p6-sound keyPoints[4] (4.6.1.5 HT: seismic waves, echo sounding). Partly Higher, not yet recorded (depends on what the triage keeps): p6-sound keyPoints[2] hearing range 20 Hz to 20 kHz (4.6.1.4 HT) and keyPoints[3] ultrasound uses and echo timing (4.6.1.5 HT); the explanation of refraction by a change of speed (4.6.2.2 HT) in p6-wave-properties keyPoints[3] and p6-light keyPoints[1].
- Older checkpoints with weak or uneven options, unchanged because each tests its key point (auditor finding 7): p6-em-spectrum "0" (the right option is much longer); p6-wave-properties "0" ("The wave travels faster than light") and "3" (uneven lengths); p6-sound "0" (the right option is much longer); p6-black-body "2" ("It falls to zero").
- p6-light uses "focal point" and "converging lens" where the spec says "principal focus" and "convex lens" (wrong_terms above; examiners name "focus point" as a common wrong answer, E161). Total internal reflection and the critical angle (p6-light keyPoints[2]) are not in the spec sections sent: see p6-light above_gcse.

