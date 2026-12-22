# P7 Magnetism — fix log

One line per change: lesson | field | decision or finding ID.

## Phase C C0 (2026-12-13, brief docs/briefs/2026-12-13-p7-continue.md, base 434ade9)

C0 missing checkpoints: recount 4, as the runbook (p7-magnets key point 1; p7-motor-effect, p7-induction,
p7-transformers key point 2). C0 existing checkpoints (runbook amendment 1): all 12 read against their key
points; 4 did not test their own key point:
- p7-magnets "2" tested turns × current (key point 3, and a proportionality the lesson never teaches): rewritten to test key point 2 (an iron core makes a solenoid's field stronger). New "1": field strongest near the poles.
- p7-motor-effect "0" tested Fleming's left-hand rule (key point 1) and "1" tested F = BIL (key point 2): "0" rewritten (reversing current and field together); the old "0" question now sits at "1", the old "1" at the new "2" with "at right angles" added. "3" options rebalanced in length.
- p7-induction "3" tested slip rings (key point 2): rewritten to test the moving-coil microphone (key point 3); new "2" is the slip-rings question with balanced options. "0" options rebalanced.
- p7-transformers: new "2" (Vp × Ip = Vs × Is: 230 V to 2300 V, 10 A gives 1 A; recomputed in code). "0" and "3" options rebalanced.
lesson-auditor run tools/audit-runs/434ade9-1.md (no high findings). Fixed in one round: M1 (induction "2" feedback no longer says slip rings stop the current switching round), M2 (magnets "1" "Think about", no picture exists), M3, M4, L1 (units in transformers "2" feedback), L3 (motor "3" correct option keeps "to keep it spinning"), L4 (transformers "0" option "than before" made specific), L6 (induction "1" now a magnet pushed into a coil, from key point 1; options rebalanced). Lesson text changed by the auditor round:
- p7-motor-effect | keyPoints[3].content | auditor M3 [own knowledge]: old «The problem: if the current direction stays the same, the forces reverse after half a turn, and the motor stops.» new «The problem: if the current direction stays the same, the turning effect reverses after half a turn. The coil rocks, then stops.» (checkpoint "3" correctFeedback changed to match)
- p7-motor-effect | keyPoints[2].content | auditor M4 (spec 4.7.2.2 "For a conductor at right angles to a magnetic field"): old «The size of the force on a current-carrying conductor is given by: <strong>F = BIL</strong>.» new «For a conductor at right angles to the magnetic field, the size of the force is given by: <strong>F = BIL</strong>.»
Not changed, with reasons (ESCALATIONS "P7 C0 and spec-check"): L2, L5, L7, L8-L11.

## Phase C B2 spec-check factual_errors (2026-12-13, one fix round)

spec-check run on p7-magnets, p7-motor-effect, p7-induction ($0.3697). p7-transformers not run: credit balance
too low (runbook STOP). checkpoint_mismatch 0 on the three. Each factual_error fixed once:
- p7-magnets | fact0 keyPoints[0].tutor_note | old: «Only iron, cobalt, nickel and steel are ferromagnetic.» | new: «The magnetic materials to know are iron, steel, cobalt and nickel.»
- p7-magnets | fact1 revisionCardBullets[3] | old: «Ferromagnetic materials: iron, steel, cobalt, nickel only» | new: «Ferromagnetic materials: iron, steel, cobalt, nickel»
- p7-magnets | fact2 keyPoints[0].content | old: «All other materials, like aluminium, copper, wood and plastic, are <strong>non-magnetic</strong>. Magnetic fields do not affect them.» | new: «Materials like aluminium, copper, wood and plastic are <strong>non-magnetic</strong>. A magnet does not noticeably attract them.»
- p7-magnets | fact2 keyPoints[0].writeBullets[5] | old: «Not affected by magnetic fields» | new: «Not noticeably attracted by a magnet»
- p7-magnets | fact3 keyPoints[1].content | old: «A field line shows the direction a free north pole would move.» | new: «A field line shows the direction of the force on a north pole placed at that point.»
- p7-magnets | fact4 tables[0].rows[2][2] | old: «Weaker than the inducing magnet» | new: «Only while it is in the field»
- p7-magnets | fact5 keyPoints[3].content | old: «strong enough to line up hydrogen atoms in the body» | new: «strong enough to line up the nuclei of hydrogen atoms in the body»
- p7-magnets | fact5 keyPoints[3].writeBullets[5] | old: «electromagnets line up hydrogen atoms in the body» | new: «electromagnets line up the nuclei of hydrogen atoms in the body»
- p7-motor-effect | fact0 keyPoints[0].memTip | old: «The three quantities (force, current, field) are always at right angles to each other.» | new: «The force is always at right angles to both the current and the field.»
- p7-motor-effect | fact1 examTip | old: «All three must be at right angles to» | new: «Hold all three fingers at right angles to»
- p7-motor-effect | fact2 keyPoints[0].keyTerms[1].def | old: «A region of space where a magnetic force acts on moving charged particles or current-carrying conductors» | new: «A region where a force acts on a magnet, a magnetic material or a wire carrying a current»
- p7-induction | fact0 intro | old: «where a turbine spins inside magnetic coils» | new: «where a turbine turns a generator, and a magnet spins inside coils of wire»
- p7-induction | fact1 keyPoints[2].keyTerms[1].def | old: «Continuous rings in an AC generator that allow the coil to rotate freely while maintaining electrical contact, producing AC output» | new: «Continuous rings in an AC generator that let the coil rotate freely while keeping electrical contact, passing the AC made in the coil to the circuit»
- p7-induction | fact1 revisionCardBullets | old: «Slip rings — allow free rotation and give an AC output» | new: «Slip rings — allow free rotation and pass on the AC made in the coil»

p7-transformers spec-check run 2026-12-13 after credits were added ($0.1050): factual_errors 4 fixed once; checkpoint_mismatch 0.
- p7-transformers | fact0 keyPoints[3].content | old: «So even a small cut in current hugely reduces the power lost as heat.» | new: «So cutting the current a lot cuts the power lost as heat by far more.»
- p7-transformers | fact1 keyPoints[3].content | old: «Stepping up to 400 kV makes the current tiny.» | new: «Stepping up to 400 kV makes the current much smaller than it would be at a low voltage.»
- p7-transformers | fact2 keyPoints[0].content | old: «Direct current (DC) makes a constant magnetic field that does not change. So no EMF is induced in the secondary.» | new: «Direct current (DC) makes a constant magnetic field that does not change. So once the DC is steady, no EMF is induced in the secondary.»
- p7-transformers | fact3 keyPoints[0].content | old: «it induces an alternating EMF in the secondary coil, and so an AC.» | new: «it induces an alternating EMF in the secondary coil. If the secondary is part of a complete circuit, an AC flows.»
- p7-transformers | fact1 keyPoints[3].memTip | old: «A tiny current = tiny losses.» | new: «A smaller current = much smaller losses.»

## 2026-12-13 triage

Brief: docs/briefs/2026-12-13-p7-triage.md (md5 79256eea918194b1be1c8eda481c6e09). Base bde2ca7. Every changed field of the four P7 lesson files is below, with its triage row. For lists, only the items removed and added are shown.

Other files:
- data/physics-syllabus.json: p7-transformers specRef ["4.2.4.3", "4.7.3.4"] → ["4.7.3.4"] (O2); names of p7-induction ("Electromagnetic induction — generators" → "The generator effect — induced potential difference", W2) and p7-transformers ("Transformers and the national grid" → "Transformers and the National Grid").
- O3 mark-scheme search: the Paper 2 mark schemes (data/exam/txt/AQA-84632*-MS-*) have one of the four figures, 400 kV: 2H JUN25 09.2, "Vs = 400 000 V", "Vp = 0.0575 × 400 000", "23 000 (V)". The question is a transformer sum ("Transformers are used to change alternating potential differences"), not a statement about the National Grid. So it does not source "the grid transmits at 400 kV", and all four grid figures are reworded. 25 kV, 33 kV and 11 kV: not found.
- Diagrams (12): added to the S4 list in docs/STATE.md, not drawn.

### p7-magnets

- **intro** — A1/A2 (MRI cut)
  - old: You rely on magnetism when you stick something to a fridge, use a compass or have an MRI scan. Magnetic fields are invisible, but their effects are real and powerful. They are also the base of how electricity generators and electric motors work. Understand magnets first, and the rest of electromagnetism makes sense.
  - new: You rely on magnetism when you stick something to a fridge, or use a compass. Magnetic fields are invisible, but their effects are real and powerful. They are also the base of how electricity generators and electric motors work. Understand magnets first, and the rest of electromagnetism makes sense.

- **keyPoints[0].content** — M0, M1 (attraction); W0 (ferromagnetic → magnetic materials); spec 4.7.1.1 wording "loses most/all of its magnetism quickly"
  - old: A <strong>permanent magnet</strong> is a material that is always magnetic. It does not need to be placed in a field to be magnetic. Permanent magnets are often made of steel, or of alloys containing cobalt, nickel or neodymium. ⏎  ⏎ Every permanent magnet has a <strong>north pole</strong> and a <strong>south pole</strong>. The basic rule is: <strong>unlike poles attract</strong> (N attracts S) and <strong>like poles repel</strong> (N repels N, S repels S). The force between magnets acts without touching. It is a <strong>non-contact force</strong> that acts through the magnetic field. ⏎  ⏎ An <strong>induced (temporary) magnet</strong> is a magnetic material that becomes magnetised when placed in a magnetic field. Take it out of the field, and it loses its magnetism. ⏎  ⏎ Iron is magnetically <strong>'soft'</strong>. It is easy to magnetise and easy to demagnetise. That makes it ideal for induced magnets and electromagnet cores. Steel is magnetically <strong>'hard'</strong>. It is harder to magnetise, but it keeps its magnetism. That makes it better for permanent magnets. ⏎  ⏎ <strong>Ferromagnetic materials</strong> can be strongly magnetised: iron, steel, cobalt and nickel. Materials like aluminium, copper, wood and plastic are <strong>non-magnetic</strong>. A magnet does not noticeably attract them.
  - new: A <strong>permanent magnet</strong> is a material that is always magnetic. It does not need to be placed in a field to be magnetic. Permanent magnets are often made of steel, or of alloys containing cobalt, nickel or neodymium. ⏎  ⏎ Every permanent magnet has a <strong>north pole</strong> and a <strong>south pole</strong>. The basic rule is: <strong>unlike poles attract</strong> (N attracts S) and <strong>like poles repel</strong> (N repels N, S repels S). The force between magnets acts without touching. It is a <strong>non-contact force</strong> that acts through the magnetic field. ⏎  ⏎ An <strong>induced (temporary) magnet</strong> is a magnetic material that becomes magnetised when placed in a magnetic field. Take it out of the field, and it loses most or all of its magnetism quickly. ⏎  ⏎ Induced magnetism always causes a force of <strong>attraction</strong>. The force between a magnet and a magnetic material is always one of attraction. It is never repulsion. ⏎  ⏎ Iron is magnetically <strong>'soft'</strong>. It is easy to magnetise and easy to demagnetise. That makes it ideal for induced magnets and electromagnet cores. Steel is magnetically <strong>'hard'</strong>. It is harder to magnetise, but it keeps its magnetism. That makes it better for permanent magnets. ⏎  ⏎ The <strong>magnetic materials</strong> are iron, steel, cobalt and nickel. Materials like aluminium, copper, wood and plastic are <strong>non-magnetic</strong>. A magnet does not noticeably attract them.

- **keyPoints[0].writeBullets** — W0; spec 4.7.1.1 wording
  - old: Induced magnet — magnetised by a field. It loses its magnetism when removed
  - old: Ferromagnetic materials — iron, steel, cobalt, nickel. Strongly affected by fields
  - new: Induced magnet — magnetised by a field. It loses most or all of its magnetism when removed
  - new: Magnetic materials — iron, steel, cobalt, nickel. A magnet always attracts them

- **keyPoints[0].keyTerms** — W1 (key term "Ferromagnetic" → "Magnetic material"); M1
  - old: {"term":"Ferromagnetic","def":"Materials that can be strongly magnetised: iron, steel, cobalt, nickel"}
  - new: {"term":"Magnetic material","def":"Iron, steel, cobalt or nickel. A magnet always attracts it"}

- **keyPoints[0].tutor_note** — W0
  - old: 'Magnetic' and 'ferromagnetic' are often mixed up. The magnetic materials to know are iron, steel, cobalt and nickel. Aluminium is often wrongly thought to be magnetic, because it is shiny and metal-coloured.
  - new: The magnetic materials to know are iron, steel, cobalt and nickel. Aluminium is often wrongly thought to be magnetic, because it is shiny and metal-coloured.

- **keyPoints[1].content** — M6 (field definition); W2 ("also called flux lines" cut); M2, M3 (compass, Earth's core); O3 ("thousands of years" cut); spec 4.7.1.2 "strongest at the poles", weaker with distance
  - old: A <strong>magnetic field</strong> is a region of space where a force acts on a magnetic material. It also acts on a wire carrying a current. We show magnetic fields using <strong>field lines</strong>, also called flux lines. ⏎  ⏎ A field line shows the direction of the force on a north pole placed at that point. So outside the magnet, field lines go from <strong>north to south</strong>. Inside the magnet, they go from south to north. Field lines always form unbroken closed loops. ⏎  ⏎ Key rules for field lines: ⏎ - Field lines <strong>never cross</strong>. If they did, that point would have two field directions, which is impossible. ⏎ - Where field lines are <strong>closer together</strong>, the field is stronger. Where they spread apart, the field is weaker. The field is strongest near the poles. ⏎ - Arrows on field lines always point from N to S (outside the magnet). ⏎  ⏎ To <strong>plot field lines</strong>, use a small plotting compass. Place it near the magnet. The compass needle lines up with the local field direction. Move the compass along, marking each position, to trace out the field lines. ⏎  ⏎ <strong>Earth's magnetic field</strong>: Earth acts like a giant bar magnet. Its field lines come out near the geographic South Pole and go in near the geographic North Pole. So Earth's magnetic south pole is near its geographic north pole. A compass needle's north pole is attracted to Earth's magnetic south. So compass needles point toward geographic north. People have used this for navigation for thousands of years.
  - new: A <strong>magnetic field</strong> is the region around a magnet where a force acts on another magnet or a magnetic material. The magnetic materials are iron, steel, cobalt and nickel. We show magnetic fields using <strong>magnetic field lines</strong>. ⏎  ⏎ A field line shows the direction of the force on a north pole placed at that point. So outside the magnet, field lines go from <strong>north to south</strong>. Inside the magnet, they go from south to north. Field lines always form unbroken closed loops. ⏎  ⏎ Key rules for field lines: ⏎ - Field lines <strong>never cross</strong>. If they did, that point would have two field directions, which is impossible. ⏎ - Where field lines are <strong>closer together</strong>, the field is stronger. Where they spread apart, the field is weaker. The field is strongest at the poles, and gets weaker further from the magnet. ⏎ - Arrows on field lines always point from N to S (outside the magnet). ⏎  ⏎ To <strong>plot field lines</strong>, use a small plotting compass. Place it near the magnet. The compass needle lines up with the local field direction. Move the compass along, marking each position, to trace out the field lines. ⏎  ⏎ <strong>Earth's magnetic field</strong>: Earth acts like a giant bar magnet. Its field lines come out near the geographic South Pole and go in near the geographic North Pole. So Earth's magnetic south pole is near its geographic north pole. A compass needle's north pole is attracted to Earth's magnetic south. So compass needles point toward geographic north. ⏎  ⏎ A <strong>compass</strong> contains a small bar magnet. Its needle points in the direction of the Earth's magnetic field. A compass needle lines up with this field wherever it is used, so the Earth has a magnetic field. This is evidence that the Earth's core must be magnetic.

- **keyPoints[1].writeBullets** — M6; M2, M3
  - old: Magnetic field — a region where a force acts on a magnetic material
  - new: Magnetic field — the region around a magnet where a force acts on another magnet or a magnetic material
  - new: A compass contains a small bar magnet. It points along the Earth's field: evidence that the Earth's core is magnetic

- **keyPoints[1].keyTerms** — M6; W2 ("Field lines" → "Magnetic field lines"); A0 ("Flux density" cut)
  - old: {"term":"Magnetic field","def":"A region where a force acts on a magnetic material or current-carrying wire"}
  - old: {"term":"Field lines","def":"Lines showing the direction and strength of a magnetic field; run N to S outside the magnet"}
  - old: {"term":"Flux density","def":"A measure of the strength of a magnetic field — stronger where field lines are closer"}
  - new: {"term":"Magnetic field","def":"The region around a magnet where a force acts on another magnet or on a magnetic material"}
  - new: {"term":"Magnetic field lines","def":"Lines showing the direction and strength of a magnetic field; run N to S outside the magnet"}

- **keyPoints[2].content** — O3 (Ørsted 1820 cut); M4 (demonstration); M5 (solenoid)
  - old: In 1820, Hans Ørsted discovered that a <strong>current-carrying wire produces a magnetic field</strong> around it. This was a huge step. It linked electricity and magnetism for the first time. ⏎  ⏎ The field around a straight wire forms <strong>concentric circles</strong> around the wire. Its direction follows the <strong>right-hand grip rule</strong>. Wrap your right hand around the wire, with your thumb pointing the way the <strong>conventional current</strong> flows (from + to −). Your fingers curl in the direction of the magnetic field. Reverse the current → the field reverses direction. ⏎  ⏎ What affects the strength of the field around a wire: ⏎ - <strong>Current</strong>: more current → a stronger magnetic field ⏎ - <strong>Distance from the wire</strong>: further away → a weaker field ⏎  ⏎ A <strong>solenoid</strong> is a coil of wire. When current flows through it, the field inside is uniform and strong. The overall field pattern is the same as a bar magnet's. There is a north pole at one end and a south pole at the other. The right-hand grip rule still applies. Grip the solenoid with your right hand, fingers curling the way the current flows round the coil. Your thumb points to the north pole. ⏎  ⏎ A soft <strong>iron core</strong> inside the solenoid makes the magnetic field much stronger, because iron concentrates the field lines. This is the basis of an electromagnet.
  - new: When a current flows through a wire, a <strong>magnetic field</strong> is produced around the wire. This links electricity and magnetism. ⏎  ⏎ To show the <strong>magnetic effect of a current</strong>, place small plotting compasses around a straight wire. You could also sprinkle iron filings on a card around it. Switch the current on, and the compasses turn to point in circles around the wire. Reverse the current, and the compasses reverse. ⏎  ⏎ The field around a straight wire forms <strong>concentric circles</strong> around the wire. Its direction follows the <strong>right-hand grip rule</strong>. Wrap your right hand around the wire, with your thumb pointing the way the <strong>conventional current</strong> flows (from + to −). Your fingers curl in the direction of the magnetic field. Reverse the current → the field reverses direction. ⏎  ⏎ What affects the strength of the field around a wire: ⏎ - <strong>Current</strong>: more current → a stronger magnetic field ⏎ - <strong>Distance from the wire</strong>: further away → a weaker field ⏎  ⏎ A <strong>solenoid</strong> is a coil of wire. Shaping a wire into a solenoid makes its magnetic field stronger, because the fields of all the turns add together. The field inside a solenoid is strong and uniform. The overall field pattern is the same as a bar magnet's. There is a north pole at one end and a south pole at the other. The right-hand grip rule still applies. Grip the solenoid with your right hand, fingers curling the way the current flows round the coil. Your thumb points to the north pole. ⏎  ⏎ A soft <strong>iron core</strong> inside the solenoid makes the magnetic field much stronger, because iron concentrates the field lines. This is the basis of an electromagnet.

- **keyPoints[2].writeBullets** — M4; M5
  - old: A solenoid (coil of wire) produces a field like a bar magnet, with N and S poles
  - new: Show the magnetic effect of a current: compasses around a wire turn when the current is switched on
  - new: A solenoid (a coil of wire) has a stronger field than a straight wire. The fields of the turns add together
  - new: The field of a solenoid is like a bar magnet's, with N and S poles

- **keyPoints[3].content** — A3 (loudspeaker moved to p7-motor-effect kp3); A1, A2 (MRI cut)
  - old: An <strong>electromagnet</strong> is a solenoid with a soft iron core. It is far stronger than a solenoid without a core, because the iron concentrates and strengthens the magnetic field. Most importantly, it can be <strong>switched on and off</strong> by controlling the current. This makes it hugely useful compared with permanent magnets. ⏎  ⏎ What affects the strength of an electromagnet: ⏎ - <strong>Number of coil turns</strong>: more turns → a stronger field ⏎ - <strong>Current</strong>: a larger current → a stronger field ⏎ - <strong>Iron core</strong>: much stronger than a solenoid with an air core ⏎  ⏎ Key uses of electromagnets: ⏎ - <strong>Electric bells</strong>: a current switches on the electromagnet → it attracts the iron striker → the striker hits the bell. This breaks the circuit → the electromagnet turns off → a spring returns the striker. The circuit closes again, and it repeats. ⏎ - <strong>Relays</strong>: switches controlled electrically. A small current in a control circuit switches on an electromagnet. This closes a switch in a separate high-current circuit. They are used where switching large currents by hand is dangerous. ⏎ - <strong>Circuit breakers</strong>: a fault current creates a large magnetic force. This trips a lever and breaks the circuit. Unlike fuses, they can be reset. ⏎ - <strong>Loudspeakers</strong>: a permanent magnet and an electromagnet (the voice coil) push on each other. This moves a cone back and forth, making sound waves. ⏎ - <strong>MRI scanners</strong>: extremely powerful superconducting electromagnets are cooled to near absolute zero. They make fields strong enough to line up the nuclei of hydrogen atoms in the body. ⏎ - <strong>Scrapyard cranes</strong>: large electromagnets lift and drop steel and iron scrap. Permanent magnets could not do this.
  - new: An <strong>electromagnet</strong> is a solenoid with a soft iron core. It is far stronger than a solenoid without a core, because the iron concentrates and strengthens the magnetic field. Most importantly, it can be <strong>switched on and off</strong> by controlling the current. This makes it hugely useful compared with permanent magnets. ⏎  ⏎ What affects the strength of an electromagnet: ⏎ - <strong>Number of coil turns</strong>: more turns → a stronger field ⏎ - <strong>Current</strong>: a larger current → a stronger field ⏎ - <strong>Iron core</strong>: much stronger than a solenoid with an air core ⏎  ⏎ Key uses of electromagnets: ⏎ - <strong>Electric bells</strong>: a current switches on the electromagnet → it attracts the iron striker → the striker hits the bell. This breaks the circuit → the electromagnet turns off → a spring returns the striker. The circuit closes again, and it repeats. ⏎ - <strong>Relays</strong>: switches controlled electrically. A small current in a control circuit switches on an electromagnet. This closes a switch in a separate high-current circuit. They are used where switching large currents by hand is dangerous. ⏎ - <strong>Circuit breakers</strong>: a fault current creates a large magnetic force. This trips a lever and breaks the circuit. Unlike fuses, they can be reset. ⏎ - <strong>Scrapyard cranes</strong>: large electromagnets lift and drop steel and iron scrap. Permanent magnets could not do this.

- **keyPoints[3].writeBullets** — A3; A1, A2
  - old: Loudspeakers — a voice coil and a permanent magnet push on each other to vibrate a cone
  - old: MRI scanners — superconducting electromagnets line up the nuclei of hydrogen atoms in the body

- **keyPoints[3].keyTerms** — A1, A2 ("Superconducting" cut)
  - old: {"term":"Superconducting","def":"Zero electrical resistance at very low temperatures — used for very powerful electromagnets in MRI"}

- **tables** — A1, A2 (MRI cut from the examples row)
  - old: {"title":"Permanent magnets vs induced magnets vs electromagnets","examFlag":true,"headers":["Property","Permanent magnet","Induced magnet","Electromagnet"],"rows":[["How produced","Material naturally retains magnetism","Placed in an external magnetic field","Current through a solenoid with iron core"],["Can be switched off","No","Yes — remove from field","Yes — switch off current"],["Field strength","Fixed (depends on material)","Only while it is in the field","Adjustable — varies with current and turns"],["Materials","Steel; alloys of cobalt, nickel or neodymium","Soft iron (mainly)","Soft iron core, copper coil"],["Examples","Fridge magnet, compass needle","Iron nail in a magnetic field","Relay, circuit breaker, MRI, crane"]]}
  - new: {"title":"Permanent magnets vs induced magnets vs electromagnets","examFlag":true,"headers":["Property","Permanent magnet","Induced magnet","Electromagnet"],"rows":[["How produced","Material naturally retains magnetism","Placed in an external magnetic field","Current through a solenoid with iron core"],["Can be switched off","No","Yes — remove from field","Yes — switch off current"],["Field strength","Fixed (depends on material)","Only while it is in the field","Adjustable — varies with current and turns"],["Materials","Steel; alloys of cobalt, nickel or neodymium","Soft iron (mainly)","Soft iron core, copper coil"],["Examples","Fridge magnet, compass needle","Iron nail in a magnetic field","Relay, circuit breaker, crane"]]}

- **commonMistakes** — W0
  - old: Thinking aluminium is magnetic because it is a shiny metal. Only ferromagnetic materials (iron, steel, cobalt, nickel) are attracted to magnets.
  - new: Thinking aluminium is magnetic because it is a shiny metal. Only magnetic materials (iron, steel, cobalt, nickel) are attracted to magnets.

- **revisionCardBullets** — W0; M1; M2, M3
  - old: Induced magnet — magnetised by a field. It loses its magnetism when removed
  - old: Ferromagnetic materials: iron, steel, cobalt, nickel
  - new: Induced magnet — magnetised by a field. It loses most or all of its magnetism when removed. It is always attracted
  - new: Magnetic materials: iron, steel, cobalt, nickel. A magnet always attracts them
  - new: A compass contains a small bar magnet. It points along the Earth's field: evidence that the Earth's core is magnetic

### p7-motor-effect

- **intro** — A2 (torque → turning effect); O3 house rule (unsourced "early 1800s" and "0 to 60 mph in under three seconds" cut)
  - old: Every electric motor in the world works because of a discovery from the early 1800s. That includes the tiny one in your phone's vibration alert and the huge ones driving electric trains. A wire carrying a current in a magnetic field feels a force. This is the motor effect. It is the bridge between electricity and motion. Once you understand it, you will see it everywhere: in electric vehicles, loudspeakers and factory machines. The force on a single wire is small. But put hundreds of turns of wire in a strong magnetic field. Then you get a lot of torque. It is enough to accelerate a car from 0 to 60 mph in under three seconds.
  - new: Every electric motor works because of the motor effect. That includes the tiny one in your phone's vibration alert and the large ones driving electric trains. A wire carrying a current in a magnetic field feels a force. This is the motor effect. It is the bridge between electricity and motion. Once you understand it, you will see it everywhere: in electric vehicles, loudspeakers and factory machines. The force on a single wire is small. But put many turns of wire in a strong magnetic field, and you get a large turning effect.

- **keyPoints[0].content** — M0 (magnet and conductor exert a force on each other); A0 (galvanometers cut); M1, M2 (headphones named)
  - old: When an electric current flows through a conductor inside a <strong>magnetic field</strong>, the conductor feels a <strong>force</strong>. This is called the <strong>motor effect</strong>. ⏎  ⏎ The force acts perpendicular to both the current direction and the magnetic field direction. The force is <strong>zero</strong> if the current flows parallel to the magnetic field. To feel a force, the conductor must run at least partly across the field. ⏎  ⏎ The direction of the force reverses if: ⏎ (a) the direction of the current is reversed, or ⏎ (b) the direction of the magnetic field is reversed. ⏎  ⏎ Reversing both at once keeps the force in the same direction. This effect is how electric motors, loudspeakers and galvanometers work.
  - new: When an electric current flows through a conductor inside a <strong>magnetic field</strong>, the conductor feels a <strong>force</strong>. This is called the <strong>motor effect</strong>. The magnet producing the field and the conductor exert a force on each other. ⏎  ⏎ The force acts perpendicular to both the current direction and the magnetic field direction. The force is <strong>zero</strong> if the current flows parallel to the magnetic field. To feel a force, the conductor must run at least partly across the field. ⏎  ⏎ The direction of the force reverses if: ⏎ (a) the direction of the current is reversed, or ⏎ (b) the direction of the magnetic field is reversed. ⏎  ⏎ Reversing both at once keeps the force in the same direction. This effect is how electric motors, loudspeakers and headphones work.

- **keyPoints[0].writeBullets** — M0; A0
  - old: The basis of electric motors, loudspeakers and galvanometers
  - new: The magnet and the conductor exert a force on each other
  - new: The basis of electric motors, loudspeakers and headphones

- **keyPoints[0].keyTerms** — A3 / O4 (field definition matched to p7-magnets M6)
  - old: {"term":"magnetic field","def":"A region where a force acts on a magnet, a magnetic material or a wire carrying a current"}
  - new: {"term":"magnetic field","def":"The region around a magnet where a force acts on another magnet or on a magnetic material"}

- **keyPoints[0].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[1].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[2].heading** — W0, W1 (F = B I l)
  - old: Factors affecting the size of the force: F = BIL
  - new: Factors affecting the size of the force: F = B I l

- **keyPoints[2].content** — W0, W1
  - old: For a conductor at right angles to the magnetic field, the size of the force is given by: <strong>F = BIL</strong>. ⏎ - <strong>F</strong> = force (N) ⏎ - <strong>B</strong> = magnetic flux density (tesla, T). This is how strong the magnetic field is. ⏎ - <strong>I</strong> = current (A) ⏎ - <strong>L</strong> = length of conductor in the field (m) ⏎  ⏎ The force increases if you: ⏎ - increase the current (I) ⏎ - use a stronger magnet (higher B) ⏎ - use a longer conductor in the field (L) ⏎  ⏎ Worked example: a wire of length 0.5 m carries a current of 3 A in a field of B = 0.2 T. Force = 0.2 × 3 × 0.5 = <strong>0.3 N</strong>. ⏎  ⏎ Rearrangements: <strong>B = F ÷ (IL)</strong>, <strong>I = F ÷ (BL)</strong>, <strong>L = F ÷ (BI)</strong>.
  - new: For a conductor at right angles to the magnetic field, the force is: <strong>F = B I l</strong>. ⏎ - <strong>F</strong> = force (N) ⏎ - <strong>B</strong> = magnetic flux density (tesla, T). This is how strong the magnetic field is. ⏎ - <strong>I</strong> = current (A) ⏎ - <strong>l</strong> = length of conductor in the field (m) ⏎  ⏎ The force increases if you: ⏎ - increase the current (I) ⏎ - use a stronger magnet (higher B) ⏎ - use a longer conductor in the field (l) ⏎  ⏎ Worked example: a wire of length 0.5 m carries a current of 3 A in a field of B = 0.2 T. Force = 0.2 × 3 × 0.5 = <strong>0.3 N</strong>. ⏎  ⏎ Rearrangements: <strong>B = F ÷ (I l)</strong>, <strong>I = F ÷ (B l)</strong>, <strong>l = F ÷ (B I)</strong>.

- **keyPoints[2].writeBullets** — W0, W1
  - old: F = BIL: Force (N) = magnetic flux density (T) × current (A) × length (m)
  - old: Larger L (a longer conductor in the field) → larger force
  - old: Rearrangements: B = F/(IL); I = F/(BL); L = F/(BI)
  - new: F = B I l: Force (N) = magnetic flux density (T) × current (A) × length (m)
  - new: Larger l (a longer conductor in the field) → larger force
  - new: Rearrangements: B = F/(I l); I = F/(B l); l = F/(B I)

- **keyPoints[2].keyTerms** — W0, W1
  - old: {"term":"F = BIL","def":"The equation for force on a current-carrying conductor: F = magnetic flux density × current × length in the field"}
  - new: {"term":"F = B I l","def":"The equation for force on a current-carrying conductor: F = magnetic flux density × current × length in the field"}

- **keyPoints[2].memTip** — W0, W1
  - old: F = BIL: 'Bill the force'. Force equals B times I times L.
  - new: F = B I l: 'Bill the force'. Force equals B times I times l.

- **keyPoints[2].tutor_note** — W0, W1
  - old: Be able to rearrange F = BIL for all three variables. It is a required calculation, and rearranging is often tested.
  - new: Be able to rearrange F = B I l for all three variables. It is a required calculation, and rearranging is often tested.

- **keyPoints[2].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[3].heading** — M1, M2 (headphones)
  - old: The electric motor and the loudspeaker
  - new: The electric motor, loudspeakers and headphones

- **keyPoints[3].content** — A2 (torque); M1, M2 and p7-magnets A3 (moving-coil loudspeaker and headphones, from spec 4.7.2.4)
  - old: An <strong>electric motor</strong> uses the motor effect to turn electrical energy into rotational kinetic energy. A coil of wire (the armature) sits in a magnetic field. When current flows, the two sides of the coil feel forces in <strong>opposite directions</strong>. This follows from Fleming's left-hand rule on each side. So the coil rotates. ⏎  ⏎ The problem: if the current direction stays the same, the turning effect reverses after half a turn. The coil rocks, then stops. The <strong>split-ring commutator</strong> solves this. It reverses the current direction in the coil every half turn. So the forces always push the same way round, and the motor keeps spinning. ⏎  ⏎ To increase motor speed or torque, increase the current or the field strength. Or add more turns of wire, or use an iron core. ⏎  ⏎ A <strong>loudspeaker</strong> also uses the motor effect. Alternating current flows through a coil in a magnetic field. This makes the coil move back and forth. The coil pushes a cone, which makes sound waves.
  - new: An <strong>electric motor</strong> uses the motor effect to turn electrical energy into rotational kinetic energy. A coil of wire (the armature) sits in a magnetic field. When current flows, the two sides of the coil feel forces in <strong>opposite directions</strong>. This follows from Fleming's left-hand rule on each side. So the coil rotates. ⏎  ⏎ The problem: if the current direction stays the same, the turning effect reverses after half a turn. The coil rocks, then stops. The <strong>split-ring commutator</strong> solves this. It reverses the current direction in the coil every half turn. So the forces always push the same way round, and the motor keeps spinning. ⏎  ⏎ To make the turning effect bigger, increase the current or the field strength. Or add more turns of wire, or use an iron core. ⏎  ⏎ A <strong>moving-coil loudspeaker</strong> also uses the motor effect. A coil of wire is fixed to a cone and sits in the field of a permanent magnet. A varying current in the coil gives a varying force on it. The force reverses each time the current reverses. So the coil and cone move back and forth. The cone pushes on the air and makes the pressure variations of a sound wave. ⏎  ⏎ <strong>Headphones</strong> work in the same way, but they are smaller.

- **keyPoints[3].writeBullets** — A2; M1, M2
  - old: To increase speed or torque: more current, a stronger field, more coil turns, an iron core
  - old: Loudspeaker — AC through a coil in a magnetic field → the coil oscillates → the cone vibrates → sound
  - new: To make the turning effect bigger: more current, a stronger field, more coil turns, an iron core
  - new: Loudspeaker — a varying current in the coil → a varying force → the coil and cone move back and forth → sound
  - new: Headphones work in the same way as a loudspeaker, but smaller

- **keyPoints[3].higherOnly** — O1
  - old: null
  - new: true

- **checkpoints[2].correctFeedback** — W0, W1
  - old: Correct! F = BIL = 0.3 × 5 × 0.4 = 0.6 N.
  - new: Correct! F = B I l = 0.3 × 5 × 0.4 = 0.6 N.

- **checkpoints[2].wrongFeedback** — W0, W1
  - old: Use F = BIL: force = 0.3 (T) × 5 (A) × 0.4 (m) = 0.6 N. Write the formula first, then substitute, then calculate.
  - new: Use F = B I l: force = 0.3 (T) × 5 (A) × 0.4 (m) = 0.6 N. Write the formula first, then substitute, then calculate.

- **commonMistakes** — A1 (right-hand mistake cut; later items move up one); W0, W1
  - old: Using the right hand instead of the left for the motor effect. Fleming's left-hand rule is for the motor effect. The right hand is for the generator effect (induction).
  - old: Forgetting units in F = BIL calculations. Force is in newtons, flux density in tesla, current in amps and length in metres.
  - new: Forgetting units in F = B I l calculations. Force is in newtons, flux density in tesla, current in amps and length in metres.

- **examTips** — W0, W1; M1, M2
  - old: For F = BIL questions, write the formula first. Then substitute values with units, then calculate. Method marks are available.
  - old: For loudspeaker questions, explain the chain: AC current → alternating force → oscillating coil → vibrating cone → sound wave.
  - new: For F = B I l questions, write the formula first. Then substitute values with units, then calculate. Method marks are available.
  - new: For loudspeaker questions, explain the chain. Varying current → varying force → the coil and cone move back and forth → a sound wave.

- **revisionCardBullets** — M0; W0, W1; M1, M2
  - old: F = BIL: Force (N) = flux density (T) × current (A) × length (m)
  - old: Loudspeaker — AC in a coil → an oscillating force → the cone vibrates → sound
  - new: The magnet and the conductor exert a force on each other
  - new: F = B I l: Force (N) = magnetic flux density (T) × current (A) × length (m)
  - new: Loudspeaker — a varying current in a coil → a varying force → the cone moves back and forth → sound
  - new: Headphones work in the same way as a loudspeaker, but smaller

- **videoLinks** — W0, W1 (link label)
  - old: {"searchQuery":"motor effect BIL equation GCSE physics cognito","label":"F = BIL Calculations","source":"Cognito","icon":"▶","url":"https://www.youtube.com/results?search_query=motor+effect+BIL+AQA+GCSE+physics+cognito"}
  - new: {"searchQuery":"motor effect BIL equation GCSE physics cognito","label":"F = B I l Calculations","source":"Cognito","icon":"▶","url":"https://www.youtube.com/results?search_query=motor+effect+BIL+AQA+GCSE+physics+cognito"}

### p7-induction

- **title** — W2
  - old: Electromagnetic induction — generators
  - new: The generator effect — induced potential difference

- **examTip** — W0, W1, W4 (EMF → induced potential difference); W2
  - old: Electromagnetic induction is the reverse of the motor effect. There are two ways to induce an EMF. Move a conductor through a magnetic field, OR change the magnetic field through a coil. No movement (or no change) = no induced EMF.
  - new: The generator effect is the reverse of the motor effect. There are two ways to induce a potential difference. Move a conductor through a magnetic field, OR change the magnetic field around a conductor. No movement (or no change) = no induced potential difference.

- **introTips** — W0, W1, W4; W3; A1 (right-hand rule cut); M0 (dynamo)
  - old: Electromagnetic induction is how almost all the electricity in the national grid is generated.
  - old: To induce an EMF, the conductor and the magnetic field must move relative to each other.
  - old: Faster movement, stronger magnets and more coil turns all increase the induced EMF.
  - old: An AC generator gives a sinusoidal (wave-shaped) output. The voltage reverses every half turn.
  - old: Fleming's right-hand rule is for generators. The left-hand rule is for motors. They are different.
  - new: The generator effect is how almost all the electricity in the National Grid is generated.
  - new: To induce a potential difference, the conductor and the magnetic field must move relative to each other. Or the field must change.
  - new: Faster movement, a stronger magnetic field and more coil turns all increase the induced potential difference.
  - new: An alternator (an AC generator) gives an output that goes above and below zero. The potential difference reverses every half turn.
  - new: A dynamo has a split-ring commutator, so its output always stays one way. This is direct current (DC).

- **intro** — O3 (Faraday 1831 cut); W2
  - old: When you switch on a light, its electricity was almost certainly made by electromagnetic induction. That happens in a power station, where a turbine turns a generator, and a magnet spins inside coils of wire. In 1831, Michael Faraday discovered that moving a magnet through a coil of wire makes an electric current. That discovery changed everything. Induction is at work in power station generators. It is in the microphone you speak into on a phone call. It powers a bicycle dynamo and regenerative braking on an electric car. It is the engine behind modern electrical life. Understanding it means understanding how the world gets its power.
  - new: When you switch on a light, its electricity was almost certainly made by the generator effect. That happens in a power station, where a turbine turns a generator, and a magnet spins inside coils of wire. Moving a magnet into a coil of wire induces a potential difference, and a current if the circuit is complete. The generator effect is at work in power station generators. It is in the microphone you speak into on a phone call. It powers a bicycle dynamo and regenerative braking on an electric car. Understanding it means understanding how the world gets its power.

- **keyPoints[0].heading** — W2
  - old: What is electromagnetic induction?
  - new: What is the generator effect?

- **keyPoints[0].content** — W0, W1, W4; W2 ("electromagnetic induction" kept once as another name); spec 4.7.3.1 wording
  - old: <strong>Electromagnetic induction</strong> is when an <strong>electromotive force (EMF)</strong> is produced by a <strong>changing magnetic field</strong> through a conductor (or coil). If the circuit is complete, a current flows too. ⏎  ⏎ This happens in two ways: ⏎ (1) <strong>Moving a conductor through a magnetic field</strong>. For example, moving a wire between two magnets. The wire 'cuts' through magnetic field lines. ⏎ (2) <strong>Changing the magnetic field through a stationary coil</strong>. For example, moving a magnet in and out of a coil. Or changing the current in a nearby coil, as in a transformer. ⏎  ⏎ Key point: with <strong>no relative motion</strong> and <strong>no change in magnetic field</strong>, there is <strong>no induced EMF</strong>. A stationary conductor in a constant magnetic field feels nothing. ⏎  ⏎ The induced EMF drives a current in the conductor. This is how generators make electricity.
  - new: If a conductor moves relative to a magnetic field, a <strong>potential difference is induced</strong> across the ends of the conductor. A potential difference is also induced if the magnetic field around a conductor changes. If the conductor is part of a <strong>complete circuit</strong>, a <strong>current is induced</strong> too. This is called the <strong>generator effect</strong>. Another name for it is electromagnetic induction. ⏎  ⏎ This happens in two ways: ⏎ (1) <strong>Moving a conductor through a magnetic field</strong>. For example, moving a wire between two magnets. The wire 'cuts' through magnetic field lines. ⏎ (2) <strong>Changing the magnetic field around a conductor</strong>. For example, moving a magnet in and out of a coil. Or changing the current in a nearby coil, as in a transformer. ⏎  ⏎ Key point: with <strong>no relative movement</strong> and <strong>no change in the magnetic field</strong>, there is <strong>no induced potential difference</strong>. A conductor held still in a steady magnetic field has nothing induced in it. ⏎  ⏎ In a complete circuit, the induced potential difference drives an induced current. This is how generators make electricity.

- **keyPoints[0].writeBullets** — W0, W1, W4; W2
  - old: An EMF is induced when a conductor moves through a magnetic field (cutting field lines)
  - old: An EMF is also induced when the magnetic field through a coil changes
  - old: No movement AND no field change = no induced EMF
  - old: If the circuit is complete, the induced EMF drives an induced current
  - old: This is the reverse of the motor effect. A generator turns kinetic energy into electrical energy
  - new: A potential difference is induced when a conductor moves relative to a magnetic field (cutting field lines)
  - new: A potential difference is also induced when the magnetic field around a conductor changes
  - new: No movement AND no field change = no induced potential difference
  - new: If the circuit is complete, a current is induced too
  - new: This is the generator effect: the reverse of the motor effect. A generator turns kinetic energy into electrical energy

- **keyPoints[0].keyTerms** — W0, W1, W4; W2
  - old: {"term":"electromagnetic induction","def":"The production of an EMF (and current if circuit is complete) when a conductor moves through a magnetic field or experiences a changing magnetic field"}
  - old: {"term":"induced EMF","def":"An electromotive force produced by electromagnetic induction; drives a current around a circuit if the circuit is complete"}
  - new: {"term":"generator effect","def":"Inducing a potential difference across a conductor that moves relative to a magnetic field, or that is in a changing magnetic field"}
  - new: {"term":"induced potential difference","def":"A potential difference produced by the generator effect; it drives a current if the circuit is complete"}

- **keyPoints[0].tutor_note** — W2
  - old: People often say 'the magnet creates electricity'. In fact, induction comes from relative movement between the conductor and the field. A stationary magnet next to a stationary wire produces nothing.
  - new: People often say 'the magnet creates electricity'. In fact, the generator effect needs relative movement between the conductor and the field, or a changing field. A magnet held still next to a wire held still produces nothing.

- **keyPoints[0].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[1].heading** — W0, W1, W4
  - old: Factors that increase the induced EMF
  - new: Factors that affect the induced potential difference

- **keyPoints[1].content** — W0, W1, W4; A0 (Lenz's law and energy argument cut, spec sentence kept); A1 (direction factors from 4.7.3.1 kept)
  - old: The size of the induced EMF depends on three things. So does the current, if the resistance stays the same. ⏎ (1) <strong>Speed of movement</strong>: move the conductor or magnet faster → a larger EMF. ⏎ (2) <strong>Strength of the magnetic field</strong>: a stronger magnet → a larger EMF. ⏎ (3) <strong>Number of turns in the coil</strong>: more turns → a larger EMF. This is because more conductor cuts through field lines. ⏎  ⏎ The <strong>direction of the induced EMF</strong> (and current) can be reversed. Reverse the direction of movement, or reverse the magnetic field by flipping the magnet. ⏎  ⏎ <strong>Lenz's law</strong> describes the direction. The induced current always flows in a direction that <strong>opposes the change</strong> that caused it. It works like magnetic braking. The induced current makes its own magnetic field, which resists the magnet's motion. This follows from conservation of energy.
  - new: The size of the induced potential difference depends on three things. So does the induced current, if the resistance stays the same. ⏎ (1) <strong>Speed of movement</strong>: move the conductor or magnet faster → a larger potential difference. ⏎ (2) <strong>Strength of the magnetic field</strong>: a stronger magnet → a larger potential difference. ⏎ (3) <strong>Number of turns in the coil</strong>: more turns → a larger potential difference. This is because more conductor cuts through field lines. ⏎  ⏎ Two things set the <strong>direction</strong> of the induced potential difference and current. They are the direction of movement and the direction of the magnetic field. Reverse the direction of movement, or flip the magnet to reverse the field. Then the induced current reverses. ⏎  ⏎ An induced current makes its own magnetic field. This field <strong>opposes the original change</strong>: either the movement of the conductor or the change in the magnetic field. So it pushes back against a magnet being moved into a coil.

- **keyPoints[1].writeBullets** — W0, W1, W4; A0; A1
  - old: Faster movement → larger induced EMF
  - old: Stronger magnetic field → larger induced EMF
  - old: More turns on the coil → larger induced EMF
  - old: Reverse the direction of movement OR flip the magnet → the induced current reverses
  - old: Lenz's law — the induced current opposes the change that caused it (energy conservation)
  - new: Faster movement → larger induced potential difference
  - new: Stronger magnetic field → larger induced potential difference
  - new: More turns on the coil → larger induced potential difference
  - new: The direction depends on the direction of movement and the direction of the field
  - new: Reverse the movement OR flip the magnet → the induced current reverses
  - new: The induced current makes a magnetic field that opposes the original change

- **keyPoints[1].keyTerms** — A0 ("Lenz's law" key term → "induced current")
  - old: {"term":"Lenz's law","def":"The induced current always flows in a direction that opposes the change producing it; a consequence of conservation of energy"}
  - new: {"term":"induced current","def":"A current produced by the generator effect in a complete circuit; its magnetic field opposes the change that made it"}

- **keyPoints[1].memTip** — W0, W1, W4
  - old: To increase the induced EMF: go Faster, use a Stronger field, use More turns. F-S-M.
  - new: To increase the induced potential difference: go Faster, use a Stronger field, use More turns. F-S-M.

- **keyPoints[1].tutor_note** — A0
  - old: Lenz's law often comes up as 'explain why it's hard to push the magnet into the coil'. The induced current creates a magnetic field. That field repels the approaching magnet.
  - new: A common question is 'explain why it is hard to push the magnet into the coil'. The induced current creates a magnetic field. That field opposes the movement of the approaching magnet.

- **keyPoints[1].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[2].heading** — W3; M0
  - old: The AC generator
  - new: The alternator and the dynamo

- **keyPoints[2].content** — W3 (alternator); W0, W1, W4; M0 (dynamo and split-ring commutator); M1 (graphs of p.d. against time)
  - old: An <strong>AC generator</strong> (alternator) turns <strong>kinetic energy</strong> into <strong>electrical energy</strong> using electromagnetic induction. A coil of wire is rotated inside a magnetic field. Or a magnet is rotated inside a fixed coil, which works the same way. As the coil rotates, it keeps cutting through magnetic field lines. This induces an EMF. ⏎  ⏎ The EMF reaches the outside circuit through <strong>slip rings</strong> and <strong>brushes</strong>. A DC motor uses a split-ring commutator instead. Slip rings let the coil rotate freely in one direction, while keeping electrical contact. ⏎  ⏎ The rate at which the coil cuts field lines rises and falls smoothly. It is greatest when the coil is parallel to the field, and zero when it is perpendicular. So the output is a <strong>sinusoidal alternating current (AC)</strong>. The voltage reverses direction every half turn. ⏎  ⏎ To increase the output voltage: spin faster, use a stronger magnet or add more turns.
  - new: An <strong>alternator</strong> (an AC generator) uses the generator effect to make <strong>alternating current (AC)</strong>. A coil of wire is rotated inside a magnetic field. Or a magnet is rotated inside a fixed coil, which works the same way. As the coil rotates, it keeps cutting through magnetic field lines. This induces a potential difference. ⏎  ⏎ The coil connects to the outside circuit through <strong>slip rings</strong> and <strong>brushes</strong>. Slip rings let the coil rotate freely while keeping electrical contact. They pass on the AC made in the coil. ⏎  ⏎ The induced potential difference is greatest when the coil is parallel to the field, and zero when it is perpendicular. It reverses direction every half turn. So a graph of potential difference against time is a wave that goes <strong>above and below zero</strong>. ⏎  ⏎ A <strong>dynamo</strong> uses the generator effect to make <strong>direct current (DC)</strong>. It has a <strong>split-ring commutator</strong> instead of slip rings. The commutator swaps the connections to the outside circuit every half turn. So the output always stays one way. A graph of potential difference against time is a series of humps, all on the same side of zero. ⏎  ⏎ Spin the coil faster, and the potential difference has a higher peak. There are also more cycles each second. A stronger magnet or more turns also gives a higher peak.

- **keyPoints[2].writeBullets** — W3; M0; M1
  - old: AC generator — a coil rotates in a magnetic field. Continuous induction → an alternating EMF
  - old: Slip rings and brushes — allow non-stop rotation while keeping electrical contact
  - old: The output is sinusoidal AC. The voltage reverses every half turn
  - old: Maximum EMF when the coil is parallel to the field (cutting field lines fastest)
  - old: Zero EMF when the coil is perpendicular to the field (for a moment, not cutting field lines)
  - new: Alternator — a coil rotates in a magnetic field, with slip rings → AC
  - new: Slip rings and brushes — keep electrical contact as the coil spins, and pass on the AC made in the coil
  - new: Alternator graph: a wave above and below zero. The potential difference reverses every half turn
  - new: Dynamo — a split-ring commutator swaps the connections every half turn → DC
  - new: Dynamo graph: humps, all on one side of zero
  - new: Spin faster → a higher peak and more cycles each second

- **keyPoints[2].keyTerms** — W3; M0 (dynamo added)
  - old: {"term":"AC generator (alternator)","def":"A device that converts kinetic energy to electrical energy by rotating a coil in a magnetic field, producing alternating current"}
  - old: {"term":"slip rings","def":"Continuous rings in an AC generator that let the coil rotate freely while keeping electrical contact, passing the AC made in the coil to the circuit"}
  - old: {"term":"alternating current (AC)","def":"Current that repeatedly reverses direction; the output of a generator; represented as a sinusoidal wave"}
  - new: {"term":"alternator","def":"An AC generator: a coil rotates in a magnetic field, with slip rings, and the output is alternating current"}
  - new: {"term":"dynamo","def":"A DC generator: a split-ring commutator swaps the connections every half turn, so the output stays one way"}
  - new: {"term":"slip rings","def":"Continuous rings in an alternator that let the coil rotate freely while keeping electrical contact, passing the AC made in the coil to the circuit"}
  - new: {"term":"alternating current (AC)","def":"Current that repeatedly reverses direction; on a graph it is a wave above and below zero"}

- **keyPoints[2].memTip** — M0
  - old: Generator = slip rings (free to spin) → AC output. Motor = split-ring commutator (reverses current) → DC input.
  - new: Alternator = slip rings → AC. Dynamo = split-ring commutator → DC.

- **keyPoints[2].tutor_note** — M0 (commutator not tied only to motors)
  - old: Slip rings (generators, AC) and split-ring commutators (motors, DC) are easy to mix up. Be able to explain what each one does, not just name it.
  - new: Slip rings (alternators, AC) and split-ring commutators (dynamos and motors, DC) are easy to mix up. Be able to explain what each one does, not just name it.

- **keyPoints[2].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[3].heading** — A1 (heading "The microphone")
  - old: The microphone and Fleming's right-hand rule
  - new: The microphone

- **keyPoints[3].content** — M2 (microphone from spec 4.7.3.3); A1 (right-hand rule cut)
  - old: A <strong>microphone</strong> works by electromagnetic induction. It is the reverse of a loudspeaker. Sound waves make a diaphragm vibrate. This moves a coil of wire within a magnetic field. As the coil moves back and forth, it induces an alternating EMF. The EMF copies the pattern of the sound wave. So it makes an electrical signal that represents the original sound. ⏎  ⏎ <strong>Fleming's right-hand rule</strong> gives the direction of the induced current in a conductor moving through a magnetic field. Use your <strong>right hand</strong>: ⏎ - the index finger points in the direction of the magnetic <strong>Field</strong> ⏎ - the thumb points in the direction of <strong>Motion</strong> ⏎ - the middle finger points in the direction of the induced <strong>Current</strong> ⏎  ⏎ Note: right hand = generator and induction. Left hand = motor effect. This difference is often tested directly.
  - new: A <strong>moving-coil microphone</strong> uses the generator effect. It turns the pressure variations in sound waves into variations in current. It works the opposite way to a loudspeaker. ⏎  ⏎ The pressure variations of a sound wave make a diaphragm move back and forth. A coil of wire is fixed to the diaphragm, so the coil moves too. The coil moves in the magnetic field of a permanent magnet. This induces a varying potential difference across the coil. So a varying current flows in the circuit. The current varies in the same pattern as the sound wave.

- **keyPoints[3].writeBullets** — M2; A1
  - old: Microphone — sound waves move a coil in a magnetic field → an induced AC electrical signal
  - old: The induced signal copies the pattern of the sound wave
  - old: Fleming's right-hand rule — for induction and generators (right hand = generator)
  - old: Right hand: index = Field, thumb = Motion, middle = induced Current
  - old: Left hand = motor effect. Right hand = generator and induction. Don't mix them up
  - new: Microphone — the pressure variations of sound move the diaphragm and the coil
  - new: The coil moves in a magnetic field → a varying induced potential difference
  - new: So a varying current flows in the circuit, in the same pattern as the sound wave
  - new: A microphone works the opposite way to a loudspeaker

- **keyPoints[3].keyTerms** — M2; A1
  - old: {"term":"microphone","def":"A device using electromagnetic induction to convert sound waves into electrical signals; the reverse of a loudspeaker"}
  - old: {"term":"Fleming's right-hand rule","def":"Used to find the direction of induced current when a conductor moves through a magnetic field: index=field, thumb=motion, middle=current"}
  - new: {"term":"microphone","def":"A device that uses the generator effect to turn the pressure variations in sound waves into variations in current"}
  - new: {"term":"diaphragm","def":"A thin sheet in a microphone that moves back and forth when sound waves reach it"}

- **keyPoints[3].memTip** — A1
  - old: Right hand = generator (makes electricity). Left hand = motor (uses electricity).
  - new: Microphone: sound in → current out. Loudspeaker: current in → sound out.

- **keyPoints[3].higherOnly** — O1
  - old: null
  - new: true

- **checkpoints[0].question** — W0, W1, W4 consistency; motor-effect A0 ("galvanometer" → "sensitive ammeter")
  - old: A bar magnet is held still next to a coil of wire. The coil is connected to a galvanometer (current meter). What does the galvanometer read?
  - new: A bar magnet is held still next to a coil of wire. The coil is connected to a sensitive ammeter. What does the ammeter read?

- **checkpoints[0].correctFeedback** — W0, W1, W4
  - old: Correct! Electromagnetic induction needs relative movement or a changing field. A stationary magnet by a stationary coil produces no change. So no EMF is induced.
  - new: Correct! The generator effect needs relative movement or a changing field. A magnet held still by a coil held still gives no change. So no potential difference is induced.

- **checkpoints[0].wrongFeedback** — W0, W1, W4
  - old: A stationary magnet next to a stationary coil induces no EMF. There is no relative motion, and no change in the magnetic field through the coil. You need movement or a changing field to induce an EMF.
  - new: A magnet held still next to a coil induces nothing. There is no relative movement, and no change in the field. You need movement or a changing field to induce a potential difference.

- **checkpoints[1].question** — W0, W1, W4
  - old: A magnet is pushed into a coil of wire. Which change would induce a larger EMF?
  - new: A magnet is pushed into a coil of wire. Which change would induce a larger potential difference?

- **checkpoints[1].correctFeedback** — W0, W1, W4
  - old: Correct! Moving the magnet faster makes the field through the coil change more quickly. So a larger EMF is induced.
  - new: Correct! Moving the magnet faster makes the field through the coil change more quickly. So a larger potential difference is induced.

- **checkpoints[1].wrongFeedback** — W0, W1, W4
  - old: To increase the induced EMF: move faster, use a stronger magnet or add more coil turns. Fewer turns or a weaker magnet would decrease the EMF.
  - new: To increase the induced potential difference: move faster, use a stronger magnet or add more coil turns. Fewer turns or a weaker magnet would make it smaller.

- **checkpoints[2].question** — W3
  - old: An AC generator uses slip rings, not a split-ring commutator. What do the slip rings do?
  - new: An alternator uses slip rings, not a split-ring commutator. What do the slip rings do?

- **checkpoints[2].options** — transformers W1–W3 ("voltage" → "potential difference")
  - old: Raise the output voltage as the coil turns faster
  - new: Raise the output potential difference as it turns faster

- **checkpoints[3].options** — W0, W1, W4
  - old: Sound moves a coil in a magnetic field, inducing an EMF
  - new: Sound moves a coil in a field, inducing a potential difference

- **checkpoints[3].correctFeedback** — W0, W1, W4; M2
  - old: Correct. Sound makes the diaphragm vibrate, which moves the coil in a magnetic field. This induces an alternating EMF that copies the sound wave.
  - new: Correct. Sound makes the diaphragm move, which moves the coil in a magnetic field. This induces a varying potential difference, so a varying current flows.

- **checkpoints[3].wrongFeedback** — W0, W1, W4; M2
  - old: In a microphone, sound waves make a diaphragm vibrate. This moves a coil within a magnetic field. So an alternating EMF is induced, which copies the sound.
  - new: In a microphone, sound waves make a diaphragm move back and forth. This moves a coil in a magnetic field. So a varying potential difference is induced, which copies the sound.

- **commonMistakes** — A1; M0; A0; W0, W1, W4
  - old: Saying a stationary magnet near a coil induces a current. Induction needs relative movement or a changing magnetic field. No movement = no EMF.
  - old: Using the left-hand rule instead of the right-hand rule for induction and generators. Left hand = motor effect. Right hand = generator and induction.
  - old: Mixing up slip rings (AC generators) and split-ring commutators (DC motors). They are different parts with different jobs.
  - old: Saying more coil turns increases the current directly. More turns increases the induced EMF. The current that results also depends on the circuit's resistance.
  - old: Describing Lenz's law wrongly. The induced current opposes the change (the magnet's motion), not the magnetic field itself.
  - new: Saying a magnet held still near a coil induces a current. The generator effect needs relative movement or a changing magnetic field. No movement = no induced potential difference.
  - new: Thinking only motors have a split-ring commutator. A dynamo has one too. It swaps the connections every half turn, so its output is DC.
  - new: Mixing up slip rings (alternators, AC) and split-ring commutators (dynamos and motors, DC). They are different parts with different jobs.
  - new: Saying more coil turns increases the current directly. More turns increases the induced potential difference. The current that results also depends on the circuit's resistance.
  - new: Saying the induced current's field opposes the magnetic field itself. It opposes the change: the movement of the conductor or the change in the field.

- **examTips** — W0, W1, W4; A0; M1
  - old: You may be asked how to increase a generator's induced EMF. Give three separate answers: faster rotation, a stronger magnet and more turns of wire.
  - old: For Lenz's law questions, say that the induced current creates a magnetic field that opposes the magnet's motion. That is why it takes force to push the magnet in.
  - old: Sketch the AC generator output as a sine wave. Show the voltage switching between positive and negative every half turn of the coil.
  - new: You may be asked how to increase a generator's induced potential difference. Give three separate answers: faster rotation, a stronger magnet and more turns of wire.
  - new: Why is it hard to push a magnet into a coil? Say that the induced current creates a magnetic field. That field opposes the magnet's movement.
  - new: Sketch an alternator's output as a wave above and below zero. Sketch a dynamo's output as humps on one side of zero. Spinning faster gives higher peaks and more cycles each second.

- **revisionCardBullets** — W0, W1, W4; A0; A1; M0; M1; M2
  - old: Electromagnetic induction — an EMF is induced when a conductor moves through a field, OR the field through a coil changes
  - old: No movement and no change → no induced EMF
  - old: Larger EMF: faster movement, a stronger field, more coil turns
  - old: Lenz's law — the induced current opposes the change that produces it (energy conservation)
  - old: AC generator — a coil rotating in a field, with slip rings. Sinusoidal AC output
  - old: Split-ring commutator (motor) — reverses the current to give non-stop rotation
  - old: Maximum EMF when the coil is parallel to the field. Zero EMF when it is perpendicular
  - old: Fleming's right-hand rule — for induction and generators: index=field, thumb=motion, middle=current
  - old: Microphone — an induction device. Sound → the coil moves in the field → an electrical signal
  - old: Motor (left hand) = electricity in. Generator (right hand) = electricity out
  - new: The generator effect — a potential difference is induced when a conductor moves in a field, OR the field changes
  - new: No movement and no change → no induced potential difference
  - new: Larger potential difference: faster movement, a stronger field, more coil turns
  - new: The induced current makes a magnetic field that opposes the original change
  - new: Alternator — a coil rotating in a field, with slip rings. AC output: a wave above and below zero
  - new: Dynamo — a split-ring commutator swaps the connections every half turn. DC output: humps on one side of zero
  - new: Split-ring commutators are also used in motors, to keep them turning
  - new: Spin faster → a higher peak and more cycles each second
  - new: Microphone — sound moves the diaphragm and coil in a field → a varying current
  - new: Motor = electricity in, movement out. Generator = movement in, electricity out

- **videoLinks** — W2, W3 (link labels)
  - old: {"searchQuery":"electromagnetic induction generators GCSE physics free science lessons","label":"Induction & Generators","source":"Free Science Lessons","icon":"▶","url":"https://www.youtube.com/results?search_query=electromagnetic+induction+generators+AQA+GCSE+physics+free+science+lessons"}
  - old: {"searchQuery":"electromagnetic induction GCSE physics bitesize","label":"Induction","source":"BBC Bitesize","icon":"▶","url":"https://www.bbc.co.uk/bitesize/search?q=electromagnetic+induction+gcse+physics"}
  - old: {"searchQuery":"electromagnetic induction AC generator GCSE physics cognito","label":"AC Generator","source":"Cognito","icon":"▶","url":"https://www.youtube.com/results?search_query=electromagnetic+induction+AC+generator+AQA+GCSE+physics+cognito"}
  - new: {"searchQuery":"electromagnetic induction generators GCSE physics free science lessons","label":"Generators","source":"Free Science Lessons","icon":"▶","url":"https://www.youtube.com/results?search_query=electromagnetic+induction+generators+AQA+GCSE+physics+free+science+lessons"}
  - new: {"searchQuery":"electromagnetic induction GCSE physics bitesize","label":"The Generator Effect","source":"BBC Bitesize","icon":"▶","url":"https://www.bbc.co.uk/bitesize/search?q=electromagnetic+induction+gcse+physics"}
  - new: {"searchQuery":"electromagnetic induction AC generator GCSE physics cognito","label":"Alternator (AC Generator)","source":"Cognito","icon":"▶","url":"https://www.youtube.com/results?search_query=electromagnetic+induction+AC+generator+AQA+GCSE+physics+cognito"}

### p7-transformers

- **title** — O2 ("National Grid" as in the spec)
  - old: Transformers and the national grid
  - new: Transformers and the National Grid

- **examTip** — W4; W1–W3
  - old: Transformers only work with AC. A changing current in the primary creates a changing magnetic field. This induces an EMF in the secondary. DC makes no change, so there is no induction. Always say this in transformer questions.
  - new: Transformers only work with AC. A changing current in the primary coil creates a changing magnetic field. This induces a potential difference across the secondary coil. DC makes no change, so nothing is induced. Always say this in transformer questions.

- **introTips** — W1–W3
  - old: A transformer changes the voltage of an alternating current. It does not work with DC.
  - old: Step-up transformer: more turns on the secondary → a higher output voltage.
  - old: Step-down transformer: fewer turns on the secondary → a lower output voltage.
  - old: The transformer equation is Vp/Vs = Np/Ns. The voltages are proportional to the numbers of turns.
  - old: The national grid sends electricity at very high voltage to reduce the current. Less current means less power wasted as heat.
  - new: A transformer changes the potential difference of an alternating current. It does not work with DC.
  - new: Step-up transformer: more turns on the secondary → a higher output potential difference.
  - new: Step-down transformer: fewer turns on the secondary → a lower output potential difference.
  - new: The transformer equation is Vp/Vs = Np/Ns. The potential differences are in the same ratio as the numbers of turns.
  - new: The National Grid sends electricity at a very high potential difference to reduce the current. Less current means less power wasted as heat.

- **intro** — O3 (25,000 V and 400,000 V reworded; 230 V kept, spec 4.2.3.1); O2 (pylons cut)
  - old: A power station might make electricity at around 25,000 V. By the time it reaches a pylon, it has been stepped up to 400,000 V. By the time it reaches your socket at home, it is back down to 230 V. Transformers manage that whole journey. The voltage changes are all about cutting waste. Sending electricity at high voltage keeps the current low. A low current means less energy is lost as heat in the cables. Without transformers, the national grid would waste so much energy that our electricity would cost far more. It would also be far less sustainable. Transformers are one of the most important practical uses of physics.
  - new: Power stations make electricity at one potential difference. It is stepped up to a very high value for the cables. Then it is stepped down to 230 V for your socket at home. Transformers manage that whole journey. The changes are all about cutting waste. Sending electricity at a high potential difference keeps the current low. A low current means less energy is lost as heat in the cables. Transformers are one of the most important practical uses of physics.

- **keyPoints[0].content** — M1, W0 (iron is easily magnetised); W4 (alternating p.d., current if complete); W1–W3
  - old: A transformer has two coils of wire, the <strong>primary coil</strong> and the <strong>secondary coil</strong>. Both are wound around a shared <strong>iron core</strong>. ⏎  ⏎ Alternating current (AC) in the primary coil creates a <strong>continuously changing magnetic field</strong> in the iron core. This changing field passes through the secondary coil. By <strong>electromagnetic induction</strong>, it induces an alternating EMF in the secondary coil. If the secondary is part of a complete circuit, an AC flows. ⏎  ⏎ The core is made of iron because iron is a good magnetic conductor. It carries the magnetic field efficiently from the primary to the secondary. ⏎  ⏎ <strong>Transformers only work with AC</strong>. Direct current (DC) makes a constant magnetic field that does not change. So once the DC is steady, no EMF is induced in the secondary. ⏎  ⏎ If the secondary has more turns than the primary, the output voltage is higher (step-up). If it has fewer turns, the voltage is lower (step-down).
  - new: A basic transformer has two coils of wire, the <strong>primary coil</strong> and the <strong>secondary coil</strong>. Both are wound on an <strong>iron core</strong>. ⏎  ⏎ An alternating current (AC) in the primary coil creates a <strong>continuously changing magnetic field</strong> in the iron core. This changing field passes through the secondary coil. It induces an alternating potential difference across the secondary coil. If the secondary coil is part of a complete circuit, an alternating current is induced too. ⏎  ⏎ The core is made of iron because iron is <strong>easily magnetised</strong>. ⏎  ⏎ <strong>Transformers only work with AC</strong>. Direct current (DC) makes a constant magnetic field that does not change. So once the DC is steady, no potential difference is induced across the secondary coil. ⏎  ⏎ If the secondary coil has more turns than the primary, the output potential difference is higher (step-up). If it has fewer turns, the output potential difference is lower (step-down).

- **keyPoints[0].writeBullets** — M1, W0; W4; W1–W3
  - old: The changing field induces an AC EMF in the secondary coil (electromagnetic induction)
  - old: Iron core — carries the magnetic field efficiently from the primary to the secondary
  - old: Only works with AC. DC gives no changing field, so no induction
  - old: More turns on the secondary → a higher voltage (step-up). Fewer → a lower voltage (step-down)
  - new: The changing field induces an alternating potential difference across the secondary coil
  - new: Iron core — iron is used because it is easily magnetised
  - new: Only works with AC. DC gives no changing field, so nothing is induced
  - new: More turns on the secondary → a higher potential difference (step-up). Fewer → a lower one (step-down)

- **keyPoints[0].keyTerms** — M1, W0; W1–W3
  - old: {"term":"transformer","def":"A device that uses electromagnetic induction to change the voltage of an AC supply; consists of primary and secondary coils on an iron core"}
  - old: {"term":"secondary coil","def":"The output coil of a transformer; carries the induced AC at a different voltage"}
  - old: {"term":"iron core","def":"The shared core of a transformer that channels the changing magnetic field between primary and secondary coils"}
  - new: {"term":"transformer","def":"A device that changes the potential difference of an AC supply; a primary coil and a secondary coil wound on an iron core"}
  - new: {"term":"secondary coil","def":"The output coil of a transformer; an alternating potential difference is induced across it"}
  - new: {"term":"iron core","def":"The core of a transformer that both coils are wound on; made of iron because iron is easily magnetised"}

- **keyPoints[0].memTip** — W1–W3
  - old: Transformer = primary coil (AC in) → changing field in the iron core → secondary coil (AC out at a new voltage). It must be AC. No change, no induction.
  - new: Transformer = primary coil (AC in) → changing field in the iron core → secondary coil (AC out at a new potential difference). It must be AC. No change, nothing induced.

- **keyPoints[0].tutor_note** — W4
  - old: People often say 'the transformer generates electricity'. It does not create electrical energy. It uses induction to pass energy from the primary to the secondary, at a different voltage.
  - new: People often say 'the transformer generates electricity'. It does not create electrical energy. It passes energy from the primary coil to the secondary coil, at a different potential difference.

- **keyPoints[0].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[1].content** — W1–W3; O3 (11,000 V in worked example 2 → 4000 V, so no grid-like figure stands unsourced)
  - old: The link between voltages and turns in a transformer is: <strong>Vp/Vs = Np/Ns</strong>. ⏎ - Vp = primary (input) voltage (V) ⏎ - Vs = secondary (output) voltage (V) ⏎ - Np = number of turns on the primary coil ⏎ - Ns = number of turns on the secondary coil ⏎  ⏎ Rearrangements: <strong>Vs = Vp × (Ns/Np)</strong> or <strong>Np/Ns = Vp/Vs</strong>. ⏎  ⏎ Worked example 1: primary voltage = 230 V, primary turns = 100, secondary turns = 1000 → Vs = 230 × (1000/100) = <strong>2300 V</strong> (step-up). ⏎  ⏎ Worked example 2: primary voltage = 11,000 V, primary turns = 500, secondary turns = 25 → Vs = 11,000 × (25/500) = <strong>550 V</strong> (step-down). ⏎  ⏎ A transformer with more secondary turns than primary turns is a <strong>step-up</strong> transformer. Fewer secondary turns = <strong>step-down</strong>.
  - new: The link between potential differences and turns in a transformer is: <strong>Vp/Vs = Np/Ns</strong>. ⏎ - Vp = potential difference across the primary coil (input) (V) ⏎ - Vs = potential difference across the secondary coil (output) (V) ⏎ - Np = number of turns on the primary coil ⏎ - Ns = number of turns on the secondary coil ⏎  ⏎ Rearrangements: <strong>Vs = Vp × (Ns/Np)</strong> or <strong>Np/Ns = Vp/Vs</strong>. ⏎  ⏎ Worked example 1: primary potential difference = 230 V, primary turns = 100, secondary turns = 1000 → Vs = 230 × (1000/100) = <strong>2300 V</strong> (step-up). ⏎  ⏎ Worked example 2: primary potential difference = 4000 V, primary turns = 500, secondary turns = 25 → Vs = 4000 × (25/500) = <strong>200 V</strong> (step-down). ⏎  ⏎ A transformer with more secondary turns than primary turns is a <strong>step-up</strong> transformer. Fewer secondary turns = <strong>step-down</strong>.

- **keyPoints[1].writeBullets** — W1–W3
  - old: Step-up: Ns > Np → Vs > Vp (the output voltage is higher than the input)
  - old: Step-down: Ns < Np → Vs < Vp (the output voltage is lower than the input)
  - old: Units: voltages in V. Turns have no unit (they are just a ratio)
  - new: Step-up: Ns > Np → Vs > Vp (the output potential difference is higher than the input)
  - new: Step-down: Ns < Np → Vs < Vp (the output potential difference is lower than the input)
  - new: Units: potential differences in V. Turns have no unit (they are just a ratio)

- **keyPoints[1].keyTerms** — W1–W3
  - old: {"term":"transformer equation","def":"Vp/Vs = Np/Ns — the ratio of voltages equals the ratio of turns; used to calculate output voltage or turns ratio"}
  - old: {"term":"step-up transformer","def":"A transformer where secondary turns > primary turns, giving a higher output voltage than input"}
  - old: {"term":"step-down transformer","def":"A transformer where secondary turns < primary turns, giving a lower output voltage than input"}
  - new: {"term":"transformer equation","def":"Vp/Vs = Np/Ns — the ratio of the potential differences equals the ratio of the turns"}
  - new: {"term":"step-up transformer","def":"A transformer where secondary turns > primary turns, so Vs > Vp"}
  - new: {"term":"step-down transformer","def":"A transformer where secondary turns < primary turns, so Vs < Vp"}

- **keyPoints[1].tutor_note** — W1–W3
  - old: It is easy to write the ratio upside down. Write it as Vp/Vs = Np/Ns. The same side of the transformer always goes together: primary voltage with primary turns, and secondary with secondary.
  - new: It is easy to write the ratio upside down. Write it as Vp/Vs = Np/Ns. The same side of the transformer always goes together: primary potential difference with primary turns, and secondary with secondary.

- **keyPoints[1].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[2].content** — M0 (current drawn from the supply, worked example); A0, A1 (eddy currents cut); W1–W3; spec 4.7.3.4 form Vs × Is = Vp × Ip
  - old: For an <strong>ideal (100% efficient) transformer</strong>, power in equals power out: <strong>VpIp = VsIs</strong>. Here Ip = primary current (A) and Is = secondary current (A). ⏎  ⏎ So if a step-up transformer increases the voltage, the current must decrease in proportion. That way the power is conserved. If a step-down transformer decreases the voltage, the current increases. ⏎  ⏎ Example: a transformer steps the voltage up from 230 V to 11,500 V (a 50× increase). The primary current is 20 A. Secondary current = (230 × 20) ÷ 11,500 = 4600 ÷ 11,500 = <strong>0.4 A</strong>. The current fell by a factor of 50 as the voltage rose by 50. Power is conserved. ⏎  ⏎ Real transformers are not perfectly efficient. Some energy is lost as thermal energy in the coils, and in the iron core because of eddy currents. But GCSE calculations assume 100% efficiency unless you are told otherwise.
  - new: For a <strong>100% efficient transformer</strong>, power in equals power out: <strong>Vs × Is = Vp × Ip</strong>. Here Ip = primary current (A) and Is = secondary current (A). Vs × Is is the power output, and Vp × Ip is the power input, in watts (W). ⏎  ⏎ So if a step-up transformer increases the potential difference, the current must decrease in proportion. If a step-down transformer decreases the potential difference, the current increases. ⏎  ⏎ Example 1: a transformer steps the potential difference up from 230 V to 11,500 V (a 50× increase). The primary current is 20 A. Secondary current = (230 × 20) ÷ 11,500 = 4600 ÷ 11,500 = <strong>0.4 A</strong>. The current fell by a factor of 50 as the potential difference rose by 50. ⏎  ⏎ Example 2: finding the <strong>current drawn from the supply</strong>. A transformer is connected to the 230 V mains. It supplies 23 V to a heater, with a current of 20 A. Power output = Vs × Is = 23 × 20 = 460 W. Power input = power output, so Ip = (Vs × Is) ÷ Vp = 460 ÷ 230 = <strong>2 A</strong>. ⏎  ⏎ Real transformers are not 100% efficient. In calculations, we assume they are, unless you are told otherwise.

- **keyPoints[2].writeBullets** — M0; A0, A1; W1–W3
  - old: Power equation (ideal transformer): VpIp = VsIs
  - old: Step-up voltage → the current decreases in proportion (power conserved)
  - old: Step-down voltage → the current increases in proportion
  - old: Rearrangement: Is = (VpIp) ÷ Vs
  - old: Real transformers lose some energy as heat (eddy currents in the core). GCSE assumes 100% efficiency
  - new: Power equation (100% efficient transformer): Vs × Is = Vp × Ip
  - new: Step-up potential difference → the current decreases in proportion
  - new: Step-down potential difference → the current increases in proportion
  - new: Current drawn from the supply: Ip = (Vs × Is) ÷ Vp
  - new: Real transformers are not 100% efficient. In calculations we assume they are

- **keyPoints[2].keyTerms** — spec 4.7.3.4 form of the equation
  - old: {"term":"VpIp = VsIs","def":"The power equation for an ideal transformer — input power equals output power; voltage and current change in opposite directions"}
  - new: {"term":"Vs × Is = Vp × Ip","def":"The power equation for a 100% efficient transformer: power output equals power input"}

- **keyPoints[2].memTip** — W1–W3
  - old: VpIp = VsIs. Both sides equal the same power (in watts). If the voltage goes up 10×, the current must go down 10× to keep the power the same.
  - new: Vs × Is = Vp × Ip. Both sides equal the same power (in watts). If the potential difference goes up 10×, the current must go down 10×.

- **keyPoints[2].tutor_note** — W1–W3
  - old: It is tempting to use VpIp = VsIs and Vp/Vs = Np/Ns both at once. Take each step separately. Find the voltage change first. Then use power conservation to find the current.
  - new: It is tempting to use Vs × Is = Vp × Ip and Vp/Vs = Np/Ns both at once. Take each step separately. Find the potential difference first. Then use power in = power out to find the current.

- **keyPoints[2].higherOnly** — O1
  - old: null
  - new: true

- **keyPoints[3].heading** — O2 (kp3 about why a high p.d.)
  - old: The national grid — why high voltage?
  - new: Why transmit at a high potential difference?

- **keyPoints[3].content** — O2 (pointer to p1-national-grid; network description cut); O3 (400 kV, 25 kV, 33 kV, 11 kV reworded); N0 (P = I²R kept); W1–W3
  - old: The <strong>national grid</strong> is the network of cables, pylons and substations. It carries electrical power from power stations to homes and businesses across the UK. ⏎  ⏎ Power is sent at very <strong>high voltage</strong> (around 400,000 V), and so at very <strong>low current</strong>. The reason is that power loss in cables is given by <strong>P = I²R</strong>. The current is squared. So cutting the current a lot cuts the power lost as heat by far more. For a cable with resistance R, halving the current cuts the power loss by a factor of 4. ⏎  ⏎ Stepping up to 400 kV makes the current much smaller than it would be at a low voltage. So the power lost in the cables drops hugely. This makes transmission far more efficient. ⏎ - <strong>Step-up transformers</strong> raise the voltage from the power station (~25 kV) to the grid (~400 kV). ⏎ - <strong>Step-down transformers</strong> at local substations lower the voltage for homes (230 V) and factories (for example, 33 kV or 11 kV).
  - new: You met the <strong>National Grid</strong> in the lesson 'Energy resources and the National Grid'. Here, transformers explain why it works the way it does. ⏎  ⏎ Power is sent through the cables at a very <strong>high potential difference</strong>, and so at a low <strong>current</strong>. For the same power, P = V × I, so a higher potential difference means a smaller current. The power lost as heat in the cables is given by <strong>P = I²R</strong>. The current is squared. So cutting the current a lot cuts the power lost as heat by far more. For a cable with resistance R, halving the current cuts the power loss by a factor of 4. ⏎  ⏎ - <strong>Step-up transformers</strong> raise the potential difference from the power station to a very high value for the cables. ⏎ - <strong>Step-down transformers</strong> lower it to a much lower value for use, such as 230 V for homes.

- **keyPoints[3].writeBullets** — O2; O3; W1–W3
  - old: The national grid sends power at ~400,000 V (very high voltage, very low current)
  - old: High voltage → low current → less power wasted as heat in the cables (P = I²R)
  - old: Step-up transformers at the power station: ~25 kV → ~400 kV
  - old: Step-down transformers at substations: ~400 kV → 230 V for homes
  - new: Power is sent at a very high potential difference, so at a low current
  - new: For the same power (P = V × I), a higher potential difference means a smaller current
  - new: Step-up transformers at the power station raise the potential difference
  - new: Step-down transformers lower it again, to 230 V for homes

- **keyPoints[3].keyTerms** — O2; W1–W3
  - old: {"term":"national grid","def":"The network of cables and transformers that transmits electrical power from power stations to consumers across the country"}
  - old: {"term":"P = I²R","def":"Power lost as heat in a conductor = current squared × resistance; explains why high voltage (low current) transmission wastes less energy"}
  - new: {"term":"National Grid","def":"The system of cables and transformers that links power stations to consumers"}
  - new: {"term":"P = I²R","def":"Power lost as heat in a conductor = current squared × resistance; explains why a high potential difference (low current) wastes less energy"}

- **keyPoints[3].memTip** — W1–W3
  - old: High voltage = low current = less power wasted (P = I²R). The grid uses high voltage because current is squared in the power loss equation. A smaller current = much smaller losses.
  - new: High potential difference = low current = less power wasted (P = I²R). The current is squared in the power loss equation. A smaller current = much smaller losses.

- **keyPoints[3].tutor_note** — W1–W3; O3 (unsourced "4–6 mark" cut)
  - old: This is a very common 4–6 mark question. Give the full chain: step-up transformer → high voltage → lower current → P=I²R → less power wasted as heat in cables. Link each step clearly.
  - new: This is a common longer question. Give the full chain: step-up transformer → high potential difference → lower current → P = I²R → less heating in the cables. Link each step clearly.

- **checkpoints[0].options** — W4
  - old: No EMF is induced, as the field in the core does not change
  - old: The secondary coil gives out a higher, steady DC voltage
  - new: Nothing is induced, as the field in the core does not change
  - new: The secondary coil gives out a higher, steady DC output

- **checkpoints[0].correctFeedback** — W4
  - old: Correct! Transformers only work with AC. DC makes a constant (unchanging) magnetic field in the core. No change means no electromagnetic induction, so no EMF in the secondary.
  - new: Correct! Transformers only work with AC. DC makes a constant magnetic field in the core. No change means nothing is induced across the secondary coil.

- **checkpoints[0].wrongFeedback** — W4
  - old: Transformers need AC. DC gives a constant magnetic field. With no change in the field, there is no induction in the secondary coil. Without a changing field, no EMF is induced.
  - new: Transformers need AC. DC gives a constant magnetic field. Without a changing field, no potential difference is induced across the secondary coil.

- **checkpoints[1].question** — W1–W3
  - old: A transformer has 200 turns on the primary and 1000 turns on the secondary. The primary voltage is 230 V. What is the secondary voltage?
  - new: A transformer has 200 turns on the primary and 1000 turns on the secondary. The primary potential difference is 230 V. What is the secondary potential difference?

- **checkpoints[1].wrongFeedback** — W1–W3
  - old: Use Vp/Vs = Np/Ns → Vs = Vp × (Ns/Np) = 230 × (1000/200) = 230 × 5 = 1150 V. More secondary turns = step-up = a higher voltage.
  - new: Use Vp/Vs = Np/Ns → Vs = Vp × (Ns/Np) = 230 × (1000/200) = 230 × 5 = 1150 V. More secondary turns = step-up = a higher potential difference.

- **checkpoints[2].question** — W1–W3; "ideal" → "100% efficient" (spec wording)
  - old: An ideal transformer steps the voltage up from 230 V to 2300 V. The primary current is 10 A. What is the secondary current?
  - new: A transformer is 100% efficient. It steps the potential difference up from 230 V to 2300 V. The primary current is 10 A. What is the secondary current?

- **checkpoints[2].correctFeedback** — W1–W3
  - old: Correct. Vp × Ip = Vs × Is, so Is = (230 × 10) ÷ 2300 = 1 A. The voltage went up 10 times, so the current went down 10 times.
  - new: Correct. Vs × Is = Vp × Ip, so Is = (230 × 10) ÷ 2300 = 1 A. The potential difference went up 10 times, so the current went down 10 times.

- **checkpoints[2].wrongFeedback** — W1–W3
  - old: Power in equals power out: Vp × Ip = Vs × Is. Power in = 230 V × 10 A = 2300 W. So Is = 2300 W ÷ 2300 V = 1 A.
  - new: Power in equals power out: Vs × Is = Vp × Ip. Power in = 230 V × 10 A = 2300 W. So Is = 2300 W ÷ 2300 V = 1 A.

- **checkpoints[3].question** — W1–W3; O2
  - old: Electricity is transmitted through the national grid at very high voltage. Why does this reduce energy waste?
  - new: Electricity is transmitted at a very high potential difference. Why does this reduce energy waste?

- **checkpoints[3].options** — W1–W3
  - old: A higher voltage means a lower current, so less heating in the cables
  - old: A higher voltage pushes the energy along faster, so less is lost
  - old: A higher voltage lowers the resistance of the cables, so less is lost
  - old: A higher voltage means homes use less electricity, so less is lost
  - new: It means a lower current, so less heating in the cables
  - new: It pushes the energy along faster, so less is lost
  - new: It lowers the resistance of the cables, so less is lost
  - new: It means homes use less electricity, so less is lost

- **checkpoints[3].correctFeedback** — W1–W3
  - old: Correct! P = I²R: the power wasted as heat is proportional to current squared. High voltage means low current. So I² is very small, and cable losses are kept low.
  - new: Correct! P = I²R: the power wasted as heat is proportional to current squared. A high potential difference means a low current. So I² is small, and cable losses are kept low.

- **checkpoints[3].wrongFeedback** — W1–W3
  - old: The key is P = I²R. High voltage → low current, because power is conserved (P = VI). A lower current → much lower power loss, because I is squared. This is why the grid uses high voltage.
  - new: The key is P = I²R. For the same power, a high potential difference means a low current. A lower current gives a much lower power loss, because I is squared.

- **commonMistakes** — W1–W3; W4
  - old: Thinking transformers work with DC. They do not. The changing magnetic field from AC is essential for electromagnetic induction in the secondary coil.
  - old: Writing the transformer ratio upside down. It is Vp/Vs = Np/Ns. The primary voltage always pairs with the primary turns, and secondary with secondary.
  - old: Forgetting that, for the same power, high voltage reduces the current. Power = voltage × current. If the voltage goes up, the current must come down to keep the power constant.
  - old: Saying 'high voltage reduces resistance in cables'. Voltage does not change the cable resistance. The benefit is a lower current, which reduces P = I²R losses.
  - old: Not linking the steps in a national grid explanation. Give the full chain: step-up transformer → high voltage → lower current → P = I²R → less power lost as heat in cables.
  - new: Thinking transformers work with DC. They do not. The changing magnetic field from AC is needed to induce a potential difference across the secondary coil.
  - new: Writing the transformer ratio upside down. It is Vp/Vs = Np/Ns. The primary potential difference always pairs with the primary turns, and secondary with secondary.
  - new: Forgetting that, for the same power, a high potential difference reduces the current. Power = potential difference × current. If one goes up, the other must come down.
  - new: Saying 'a high potential difference reduces the resistance of the cables'. It does not change the resistance. The benefit is a lower current, which reduces P = I²R losses.
  - new: Not linking the steps when explaining transmission. Give the full chain: step-up transformer → high potential difference → lower current → P = I²R → less heating in the cables.

- **examTips** — W1–W3; O3 (unsourced "4–6 mark" cut); W4
  - old: Power equation questions: VpIp = VsIs. Find which side has the known current, then solve for the unknown.
  - old: National grid 4–6 mark questions need a clear chain of reasoning. Power station → step-up transformer → high voltage and low current → cables → P=I²R → less heating → step-down transformer → consumers.
  - old: Always say that transformers only work with AC, and explain why. A changing field induces an EMF. A constant DC field does not change.
  - old: In a step-up transformer, the voltage goes up and the current goes down. In a step-down transformer, the voltage goes down and the current goes up. Check your answer makes sense.
  - new: Power equation questions: Vs × Is = Vp × Ip. Find which side has the known current, then solve for the unknown.
  - new: Longer transmission questions need a clear chain of reasoning. Power station → step-up transformer → high potential difference and low current → cables → P = I²R → less heating → step-down transformer → consumers.
  - new: Always say that transformers only work with AC, and explain why. A changing field induces a potential difference. A constant DC field does not change.
  - new: In a step-up transformer, the potential difference goes up and the current goes down. In a step-down transformer, the potential difference goes down and the current goes up. Check your answer makes sense.

- **revisionCardBullets** — M1; M0; A0, A1; O3; W1–W3
  - old: Transformer — primary coil (AC) → a changing field in the iron core → an EMF induced in the secondary coil
  - old: Only works with AC. DC gives a constant field, so no induction
  - old: Step-up: Ns > Np → Vs > Vp (a higher output voltage)
  - old: Step-down: Ns < Np → Vs < Vp (a lower output voltage)
  - old: Power equation (ideal transformer): VpIp = VsIs
  - old: Step-up voltage → the current decreases (power conserved)
  - old: The national grid sends power at ~400,000 V: very high voltage, very low current
  - old: P = I²R: power wasted in cables ∝ current squared. High voltage keeps the current low
  - old: Step-up at the power station (~25 kV → ~400 kV). Step-down at a substation (→ 230 V for homes)
  - old: Real transformers lose some energy as heat. GCSE calculations assume 100% efficiency
  - new: Transformer — primary coil (AC) → a changing field in the iron core → a potential difference induced across the secondary coil
  - new: Iron core — iron is used because it is easily magnetised
  - new: Only works with AC. DC gives a constant field, so nothing is induced
  - new: Step-up: Ns > Np → Vs > Vp (a higher output potential difference)
  - new: Step-down: Ns < Np → Vs < Vp (a lower output potential difference)
  - new: Power equation (100% efficient transformer): Vs × Is = Vp × Ip
  - new: Current drawn from the supply: Ip = (Vs × Is) ÷ Vp
  - new: Step-up potential difference → the current decreases
  - new: Power is transmitted at a very high potential difference, so a low current
  - new: P = I²R: power wasted in cables ∝ current squared. A high potential difference keeps the current low
  - new: Step-up at the power station. Step-down again (to 230 V for homes)

- **videoLinks** — O2 (link label)
  - old: {"searchQuery":"transformers national grid GCSE physics free science lessons","label":"Transformers & National Grid","source":"Free Science Lessons","icon":"▶","url":"https://www.youtube.com/results?search_query=transformers+national+grid+AQA+GCSE+physics+free+science+lessons"}
  - new: {"searchQuery":"transformers national grid GCSE physics free science lessons","label":"Transformers & the National Grid","source":"Free Science Lessons","icon":"▶","url":"https://www.youtube.com/results?search_query=transformers+national+grid+AQA+GCSE+physics+free+science+lessons"}


### Lesson-auditor round (tools/audit-runs/bde2ca7-1.md)

- **p7-motor-effect checkpoints[3].options[1]** — auditor bde2ca7-1 finding 1 (medium): W1–W3 spec term
  - old: To raise the voltage supplied to the coil on each turn
  - new: To raise the potential difference across the coil each turn
- **p7-induction checkpoints[1].wrongFeedback** — auditor finding 6: wrongFeedback no longer names other options
  - old: To increase the induced potential difference: move faster, use a stronger magnet or add more coil turns. Fewer turns or a weaker magnet would make it smaller.
  - new: To increase the induced potential difference: move faster, use a stronger magnet or add more coil turns.
- **p7-induction checkpoints[0].correctFeedback** — auditor finding 8: plain English
  - old: Correct! The generator effect needs relative movement or a changing field. A magnet held still by a coil held still gives no change. So no potential difference is induced.
  - new: Correct! The generator effect needs relative movement or a changing field. Here the magnet and the coil are both still, so nothing changes. So no potential difference is induced.
- **p7-induction commonMistakes[3]** — auditor finding 8: grammar
  - old: Saying more coil turns increases the current directly. More turns increases the induced potential difference. The current that results also depends on the circuit's resistance.
  - new: Saying more coil turns increase the current directly. More turns increase the induced potential difference. The current that results also depends on the circuit's resistance.
- **p7-transformers keyPoints[1].content** — auditor finding 8: two brackets in a row
  - old: - Vp = potential difference across the primary coil (input) (V) ⏎ - Vs = potential difference across the secondary coil (output) (V)
  - new: - Vp = input potential difference, across the primary coil (V) ⏎ - Vs = output potential difference, across the secondary coil (V)

Reasons logged for cuts the auditor found unlogged (no text change):
- p7-induction kp2 (finding 3): the kp2 content was rewritten for W3, M0 and M1 around the alternator and the dynamo. The kinetic → electrical energy sentence is still in kp0 writeBullets and examTips[1]; "greatest when parallel, zero when perpendicular" is still in kp2 content. The bullets were replaced by the M1 graph bullets to keep kp2 to six bullets.
- p7-transformers intro (finding 4): "Without transformers, the national grid would waste so much energy that our electricity would cost far more. It would also be far less sustainable." cut as an unsourced claim (O3 house rule) and because it describes the grid, whose home is p1-national-grid (O2).

Not changed (ESCALATIONS): findings 2, 5, 7, 9, 10.


### Confirming spec-check (2026-12-13, $0.3946): factual errors fixed

- **p7-magnets tables[0].rows[2][2]** — confirming spec-check factual_errors 0 (spec 4.7.1.1); also auditor bde2ca7-1 finding 5
  - old: Only while it is in the field
  - new: Loses most or all of it quickly when removed
- **p7-motor-effect keyPoints[1].writeBullets[3]** — confirming spec-check factual_errors 0
  - old: Thumb → Thrust (the direction of force or motion)
  - new: Thumb → Thrust (the direction of the force on the conductor)
- **p7-motor-effect keyPoints[0].tutor_note** — confirming spec-check factual_errors 1
  - old: People often think the force acts along the current or the field. It is always perpendicular to both. That is why a wire moves sideways out of a magnetic field.
  - new: People often think the force acts along the current or the field. It is always perpendicular to both. That is why the wire is pushed sideways.
- **p7-transformers keyPoints[1].writeBullets[4]** — confirming spec-check factual_errors 0
  - old: Units: potential differences in V. Turns have no unit (they are just a ratio)
  - new: Units: potential differences in V. A number of turns is a count, so it has no unit
- **p7-transformers examTip** — confirming spec-check factual_errors 1
  - old: Transformers only work with AC. A changing current in the primary coil creates a changing magnetic field. This induces a potential difference across the secondary coil. DC makes no change, so nothing is induced. Always say this in transformer questions.
  - new: Transformers only work with AC. A changing current in the primary coil creates a changing magnetic field. This induces a potential difference across the secondary coil. Steady DC makes no change, so nothing is induced. Always say this in transformer questions.


## 2026-12-14 pre-B3 fixes

Brief: docs/briefs/2026-12-14-p7-b3.md. Base fe75358.

- **p7-induction keyPoints[2].content** — brief 2026-12-14 (spec-check induction A0: plane of the coil)
  - old: An <strong>alternator</strong> (an AC generator) uses the generator effect to make <strong>alternating current (AC)</strong>. A coil of wire is rotated inside a magnetic field. Or a magnet is rotated inside a fixed coil, which works the same way. As the coil rotates, it keeps cutting through magnetic field lines. This induces a potential difference. ⏎  ⏎ The coil connects to the outside circuit through <strong>slip rings</strong> and <strong>brushes</strong>. Slip rings let the coil rotate freely while keeping electrical contact. They pass on the AC made in the coil. ⏎  ⏎ The induced potential difference is greatest when the coil is parallel to the field, and zero when it is perpendicular. It reverses direction every half turn. So a graph of potential difference against time is a wave that goes <strong>above and below zero</strong>. ⏎  ⏎ A <strong>dynamo</strong> uses the generator effect to make <strong>direct current (DC)</strong>. It has a <strong>split-ring commutator</strong> instead of slip rings. The commutator swaps the connections to the outside circuit every half turn. So the output always stays one way. A graph of potential difference against time is a series of humps, all on the same side of zero. ⏎  ⏎ Spin the coil faster, and the potential difference has a higher peak. There are also more cycles each second. A stronger magnet or more turns also gives a higher peak.
  - new: An <strong>alternator</strong> (an AC generator) uses the generator effect to make <strong>alternating current (AC)</strong>. A coil of wire is rotated inside a magnetic field. Or a magnet is rotated inside a fixed coil, which works the same way. As the coil rotates, it keeps cutting through magnetic field lines. This induces a potential difference. ⏎  ⏎ The coil connects to the outside circuit through <strong>slip rings</strong> and <strong>brushes</strong>. Slip rings let the coil rotate freely while keeping electrical contact. They pass on the AC made in the coil. ⏎  ⏎ The induced potential difference is greatest when the plane of the coil is parallel to the field lines, and zero when it is at right angles to them. It reverses direction every half turn. So a graph of potential difference against time is a wave that goes <strong>above and below zero</strong>. ⏎  ⏎ A <strong>dynamo</strong> uses the generator effect to make <strong>direct current (DC)</strong>. It has a <strong>split-ring commutator</strong> instead of slip rings. The commutator swaps the connections to the outside circuit every half turn. So the output always stays one way. A graph of potential difference against time is a series of humps, all on the same side of zero. ⏎  ⏎ Spin the coil faster, and the potential difference has a higher peak. There are also more cycles each second. A stronger magnet or more turns also gives a higher peak.
- **p7-motor-effect examTip** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: Fleming's left-hand rule is for the motor effect: a current-carrying conductor in a magnetic field. Thumb = thrust (force), index finger = field, middle finger = current. Hold all three fingers at right angles to each other.
  - new: Fleming's left-hand rule is for the motor effect: a current-carrying conductor in a magnetic field. Thumb = force, index finger = magnetic field, middle finger = current. Hold all three fingers at right angles to each other.
- **p7-motor-effect keyPoints[1].content** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: <strong>Fleming's left-hand rule</strong> gives the direction of the force (motion) on a current-carrying conductor in a magnetic field. Use your <strong>left hand</strong>: ⏎ - point your <strong>index finger</strong> in the direction of the magnetic <strong>Field</strong> (from the N to the S pole) ⏎ - point your <strong>middle finger</strong> in the direction of conventional <strong>Current</strong> (from + to −, the way positive charges would flow) ⏎ - your <strong>thumb</strong> then points in the direction of the <strong>Thrust</strong> (the force on the conductor) ⏎  ⏎ All three fingers must be held at right angles to each other. ⏎  ⏎ Memory aid: <strong>FBI</strong>. Force (thumb), B-field (index) and Current (middle; think 'I' for current). Always use conventional current (from + to −), not electron flow.
  - new: <strong>Fleming's left-hand rule</strong> gives the direction of the force on a current-carrying conductor in a magnetic field. Use your <strong>left hand</strong>: ⏎ - point your <strong>index finger</strong> in the direction of the magnetic <strong>Field</strong> (from the N to the S pole) ⏎ - point your <strong>middle finger</strong> in the direction of conventional <strong>Current</strong> (from + to −, the way positive charges would flow) ⏎ - your <strong>thumb</strong> then points in the direction of the <strong>Thrust</strong> (the force on the conductor) ⏎  ⏎ All three fingers must be held at right angles to each other. ⏎  ⏎ Memory aid: <strong>FBI</strong>. Force (thumb), B-field (index) and Current (middle; think 'I' for current). Always use conventional current (from + to −), not electron flow.
- **p7-motor-effect keyPoints[1].content** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: <strong>Fleming's left-hand rule</strong> gives the direction of the force on a current-carrying conductor in a magnetic field. Use your <strong>left hand</strong>: ⏎ - point your <strong>index finger</strong> in the direction of the magnetic <strong>Field</strong> (from the N to the S pole) ⏎ - point your <strong>middle finger</strong> in the direction of conventional <strong>Current</strong> (from + to −, the way positive charges would flow) ⏎ - your <strong>thumb</strong> then points in the direction of the <strong>Thrust</strong> (the force on the conductor) ⏎  ⏎ All three fingers must be held at right angles to each other. ⏎  ⏎ Memory aid: <strong>FBI</strong>. Force (thumb), B-field (index) and Current (middle; think 'I' for current). Always use conventional current (from + to −), not electron flow.
  - new: <strong>Fleming's left-hand rule</strong> gives the direction of the force on a current-carrying conductor in a magnetic field. Use your <strong>left hand</strong>: ⏎ - point your <strong>index finger</strong> in the direction of the magnetic <strong>Field</strong> (from the N to the S pole) ⏎ - point your <strong>middle finger</strong> in the direction of conventional <strong>Current</strong> (from + to −, the way positive charges would flow) ⏎ - your <strong>thumb</strong> then points in the direction of the <strong>Force</strong> on the conductor ⏎  ⏎ All three fingers must be held at right angles to each other. ⏎  ⏎ Memory aid: <strong>FBI</strong>. Force (thumb), B-field (index) and Current (middle; think 'I' for current). Always use conventional current (from + to −), not electron flow.
- **p7-motor-effect keyPoints[1].content** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: <strong>Fleming's left-hand rule</strong> gives the direction of the force on a current-carrying conductor in a magnetic field. Use your <strong>left hand</strong>: ⏎ - point your <strong>index finger</strong> in the direction of the magnetic <strong>Field</strong> (from the N to the S pole) ⏎ - point your <strong>middle finger</strong> in the direction of conventional <strong>Current</strong> (from + to −, the way positive charges would flow) ⏎ - your <strong>thumb</strong> then points in the direction of the <strong>Force</strong> on the conductor ⏎  ⏎ All three fingers must be held at right angles to each other. ⏎  ⏎ Memory aid: <strong>FBI</strong>. Force (thumb), B-field (index) and Current (middle; think 'I' for current). Always use conventional current (from + to −), not electron flow.
  - new: <strong>Fleming's left-hand rule</strong> gives the direction of the force on a current-carrying conductor in a magnetic field. Use your <strong>left hand</strong>: ⏎ - point your <strong>index finger</strong> in the direction of the magnetic <strong>Field</strong> (from the N to the S pole) ⏎ - point your <strong>middle finger</strong> in the direction of conventional <strong>Current</strong> (from + to −, the way positive charges would flow) ⏎ - your <strong>thumb</strong> then points in the direction of the <strong>Force</strong> on the conductor ⏎  ⏎ All three fingers must be held at right angles to each other. ⏎  ⏎ Memory aid: <strong>FBI</strong>. Force (thumb), B for the magnetic field (index) and I for current (middle). Always use conventional current (from + to −), not electron flow.
- **p7-motor-effect keyPoints[1].writeBullets[3]** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: Thumb → Thrust (the direction of the force on the conductor)
  - new: Thumb → Force (the direction of the force on the conductor)
- **p7-motor-effect keyPoints[1].memTip** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: FBI left hand: Force (thumb), B-field (index finger), I-current (middle finger). Left hand = motor effect.
  - new: FBI left hand: Force (thumb), B for magnetic field (index finger), I for current (middle finger). Left hand = motor effect.
- **p7-motor-effect checkpoints[1].correctFeedback** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: Correct! Index finger = Field (B). Thumb = Force (thrust). Middle finger = Current (I). Remember: FBI.
  - new: Correct! Index finger = Field (B). Thumb = Force. Middle finger = Current (I). Remember: FBI.
- **p7-motor-effect checkpoints[1].wrongFeedback** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: In Fleming's left-hand rule: index finger = Field, middle finger = Current, thumb = Force (thrust). FBI: Force, B-field, I-current.
  - new: In Fleming's left-hand rule: index finger = Field, middle finger = Current, thumb = Force. FBI: Force, B (magnetic field), I (current).
- **p7-motor-effect checkpoints[3].wrongFeedback** — brief 2026-12-14: "thrust", "B-field", "motor force" → force / magnetic field
  - old: The split-ring commutator reverses the current direction in the coil every half turn. This keeps the motor force pushing the same way round. So the coil keeps spinning.
  - new: The split-ring commutator reverses the current direction in the coil every half turn. This keeps the force pushing the same way round. So the coil keeps spinning.
- **p7-motor-effect keyPoints[3].content** — brief 2026-12-14: "armature" → "coil"
  - old: An <strong>electric motor</strong> uses the motor effect to turn electrical energy into rotational kinetic energy. A coil of wire (the armature) sits in a magnetic field. When current flows, the two sides of the coil feel forces in <strong>opposite directions</strong>. This follows from Fleming's left-hand rule on each side. So the coil rotates. ⏎  ⏎ The problem: if the current direction stays the same, the turning effect reverses after half a turn. The coil rocks, then stops. The <strong>split-ring commutator</strong> solves this. It reverses the current direction in the coil every half turn. So the forces always push the same way round, and the motor keeps spinning. ⏎  ⏎ To make the turning effect bigger, increase the current or the field strength. Or add more turns of wire, or use an iron core. ⏎  ⏎ A <strong>moving-coil loudspeaker</strong> also uses the motor effect. A coil of wire is fixed to a cone and sits in the field of a permanent magnet. A varying current in the coil gives a varying force on it. The force reverses each time the current reverses. So the coil and cone move back and forth. The cone pushes on the air and makes the pressure variations of a sound wave. ⏎  ⏎ <strong>Headphones</strong> work in the same way, but they are smaller.
  - new: An <strong>electric motor</strong> uses the motor effect to turn electrical energy into rotational kinetic energy. A coil of wire sits in a magnetic field. When current flows, the two sides of the coil feel forces in <strong>opposite directions</strong>. This follows from Fleming's left-hand rule on each side. So the coil rotates. ⏎  ⏎ The problem: if the current direction stays the same, the turning effect reverses after half a turn. The coil rocks, then stops. The <strong>split-ring commutator</strong> solves this. It reverses the current direction in the coil every half turn. So the forces always push the same way round, and the motor keeps spinning. ⏎  ⏎ To make the turning effect bigger, increase the current or the field strength. Or add more turns of wire, or use an iron core. ⏎  ⏎ A <strong>moving-coil loudspeaker</strong> also uses the motor effect. A coil of wire is fixed to a cone and sits in the field of a permanent magnet. A varying current in the coil gives a varying force on it. The force reverses each time the current reverses. So the coil and cone move back and forth. The cone pushes on the air and makes the pressure variations of a sound wave. ⏎  ⏎ <strong>Headphones</strong> work in the same way, but they are smaller.
- **p7-motor-effect keyPoints[3].keyTerms** — brief 2026-12-14: "armature" key term cut
  - old: {"term":"armature","def":"The rotating coil in an electric motor"}
  - new: (removed)
- **p7-magnets introTips[1]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1)
  - old: Iron is magnetically 'soft'. It is easy to magnetise and demagnetise. Steel is 'hard'. It keeps its magnetism.
  - new: Iron is used for induced magnets: it loses most or all of its magnetism quickly. Steel is used for permanent magnets: it keeps its magnetism.
- **p7-magnets keyPoints[0].content** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1)
  - old: A <strong>permanent magnet</strong> is a material that is always magnetic. It does not need to be placed in a field to be magnetic. Permanent magnets are often made of steel, or of alloys containing cobalt, nickel or neodymium. ⏎  ⏎ Every permanent magnet has a <strong>north pole</strong> and a <strong>south pole</strong>. The basic rule is: <strong>unlike poles attract</strong> (N attracts S) and <strong>like poles repel</strong> (N repels N, S repels S). The force between magnets acts without touching. It is a <strong>non-contact force</strong> that acts through the magnetic field. ⏎  ⏎ An <strong>induced (temporary) magnet</strong> is a magnetic material that becomes magnetised when placed in a magnetic field. Take it out of the field, and it loses most or all of its magnetism quickly. ⏎  ⏎ Induced magnetism always causes a force of <strong>attraction</strong>. The force between a magnet and a magnetic material is always one of attraction. It is never repulsion. ⏎  ⏎ Iron is magnetically <strong>'soft'</strong>. It is easy to magnetise and easy to demagnetise. That makes it ideal for induced magnets and electromagnet cores. Steel is magnetically <strong>'hard'</strong>. It is harder to magnetise, but it keeps its magnetism. That makes it better for permanent magnets. ⏎  ⏎ The <strong>magnetic materials</strong> are iron, steel, cobalt and nickel. Materials like aluminium, copper, wood and plastic are <strong>non-magnetic</strong>. A magnet does not noticeably attract them.
  - new: A <strong>permanent magnet</strong> is a material that is always magnetic. It does not need to be placed in a field to be magnetic. Permanent magnets are often made of steel, or of alloys containing cobalt, nickel or neodymium. ⏎  ⏎ Every permanent magnet has a <strong>north pole</strong> and a <strong>south pole</strong>. The basic rule is: <strong>unlike poles attract</strong> (N attracts S) and <strong>like poles repel</strong> (N repels N, S repels S). The force between magnets acts without touching. It is a <strong>non-contact force</strong> that acts through the magnetic field. ⏎  ⏎ An <strong>induced (temporary) magnet</strong> is a magnetic material that becomes magnetised when placed in a magnetic field. Take it out of the field, and it loses most or all of its magnetism quickly. ⏎  ⏎ Induced magnetism always causes a force of <strong>attraction</strong>. The force between a magnet and a magnetic material is always one of attraction. It is never repulsion. ⏎  ⏎ <strong>Iron</strong> makes a good induced magnet. Out of the field, it loses most or all of its magnetism quickly. That makes it ideal for electromagnet cores. <strong>Steel</strong> is used for permanent magnets, because once magnetised it keeps its magnetism. ⏎  ⏎ The <strong>magnetic materials</strong> are iron, steel, cobalt and nickel. Materials like aluminium, copper, wood and plastic are <strong>non-magnetic</strong>. A magnet does not noticeably attract them.
- **p7-magnets keyPoints[0].writeBullets[3]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1)
  - old: Iron is 'soft' (easy to magnetise and demagnetise). Steel is 'hard' (keeps its magnetism)
  - new: Iron is an induced magnet: it loses its magnetism quickly. Steel keeps its magnetism: it is used for permanent magnets
- **p7-magnets keyPoints[0].keyTerms** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1)
  - old: {"term":"Magnetically soft","def":"Easy to magnetise and demagnetise — iron is the classic example"}
  - new: (removed)
- **p7-magnets keyPoints[0].memTip** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1)
  - old: Iron is SOFT: easy in, easy out. Steel is HARD: once it's in, it stays.
  - new: Iron: a magnet in the field, not out of it. Steel: once magnetised, it stays magnetised.
- **p7-magnets checkpoints[0]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1); old checkpoint 0 tested "magnetically hard", now tests kp0 (induced magnetism, attraction)
  - old: {"question":"A student puts a steel paperclip near a bar magnet, and the paperclip is attracted. When it is taken out of the field, it stays slightly magnetic. Which statement best explains this?","options":["Steel is magnetically hard. It keeps its magnetism after being taken out of a field","Steel is magnetically soft. It loses its magnetism easily when taken out of a field","The paperclip became a permanent magnet, because steel cannot be demagnetised","The paperclip was already magnetic before it was put near the bar magnet"],"correct":0,"correctFeedback":"Correct. Steel is magnetically hard. It is harder to magnetise than iron, but once magnetised it keeps its magnetism. This is why steel is used for permanent magnets.","wrongFeedback":"Think about what 'magnetically hard' and 'magnetically soft' mean. Iron is soft: easy to magnetise and easy to demagnetise. Steel is hard: it holds on to its magnetism."}
  - new: {"question":"An unmagnetised iron nail is placed near one pole of a bar magnet. What happens to the nail?","options":["It becomes an induced magnet and is attracted","It is repelled if it faces the same pole","It is only attracted once it touches the magnet","It becomes a permanent magnet and keeps its magnetism"],"correct":0,"correctFeedback":"Correct. The nail becomes an induced magnet. Induced magnetism always causes a force of attraction.","wrongFeedback":"Iron is a magnetic material, so the nail becomes an induced magnet in the field. Induced magnetism always causes attraction, never repulsion."}
- **p7-magnets commonMistakes[2]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1)
  - old: Mixing up magnetically soft and hard. Iron is SOFT (easy to magnetise and demagnetise). Steel is HARD (keeps its magnetism). Soft iron is used for cores, and steel for permanent magnets.
  - new: Mixing up iron and steel. Iron loses most or all of its magnetism quickly out of a field, so it is used for electromagnet cores. Steel keeps its magnetism, so it is used for permanent magnets.
- **p7-magnets revisionCardBullets[2]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1)
  - old: Iron = magnetically soft (easy to magnetise and demagnetise). Steel = hard (keeps its magnetism)
  - new: Iron loses its magnetism quickly (electromagnet cores). Steel keeps its magnetism (permanent magnets)
- **p7-magnets keyPoints[2].content** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1) ("soft iron" → "iron", as the spec writes it)
  - old: When a current flows through a wire, a <strong>magnetic field</strong> is produced around the wire. This links electricity and magnetism. ⏎  ⏎ To show the <strong>magnetic effect of a current</strong>, place small plotting compasses around a straight wire. You could also sprinkle iron filings on a card around it. Switch the current on, and the compasses turn to point in circles around the wire. Reverse the current, and the compasses reverse. ⏎  ⏎ The field around a straight wire forms <strong>concentric circles</strong> around the wire. Its direction follows the <strong>right-hand grip rule</strong>. Wrap your right hand around the wire, with your thumb pointing the way the <strong>conventional current</strong> flows (from + to −). Your fingers curl in the direction of the magnetic field. Reverse the current → the field reverses direction. ⏎  ⏎ What affects the strength of the field around a wire: ⏎ - <strong>Current</strong>: more current → a stronger magnetic field ⏎ - <strong>Distance from the wire</strong>: further away → a weaker field ⏎  ⏎ A <strong>solenoid</strong> is a coil of wire. Shaping a wire into a solenoid makes its magnetic field stronger, because the fields of all the turns add together. The field inside a solenoid is strong and uniform. The overall field pattern is the same as a bar magnet's. There is a north pole at one end and a south pole at the other. The right-hand grip rule still applies. Grip the solenoid with your right hand, fingers curling the way the current flows round the coil. Your thumb points to the north pole. ⏎  ⏎ A soft <strong>iron core</strong> inside the solenoid makes the magnetic field much stronger, because iron concentrates the field lines. This is the basis of an electromagnet.
  - new: When a current flows through a wire, a <strong>magnetic field</strong> is produced around the wire. This links electricity and magnetism. ⏎  ⏎ To show the <strong>magnetic effect of a current</strong>, place small plotting compasses around a straight wire. You could also sprinkle iron filings on a card around it. Switch the current on, and the compasses turn to point in circles around the wire. Reverse the current, and the compasses reverse. ⏎  ⏎ The field around a straight wire forms <strong>concentric circles</strong> around the wire. Its direction follows the <strong>right-hand grip rule</strong>. Wrap your right hand around the wire, with your thumb pointing the way the <strong>conventional current</strong> flows (from + to −). Your fingers curl in the direction of the magnetic field. Reverse the current → the field reverses direction. ⏎  ⏎ What affects the strength of the field around a wire: ⏎ - <strong>Current</strong>: more current → a stronger magnetic field ⏎ - <strong>Distance from the wire</strong>: further away → a weaker field ⏎  ⏎ A <strong>solenoid</strong> is a coil of wire. Shaping a wire into a solenoid makes its magnetic field stronger, because the fields of all the turns add together. The field inside a solenoid is strong and uniform. The overall field pattern is the same as a bar magnet's. There is a north pole at one end and a south pole at the other. The right-hand grip rule still applies. Grip the solenoid with your right hand, fingers curling the way the current flows round the coil. Your thumb points to the north pole. ⏎  ⏎ An <strong>iron core</strong> inside the solenoid makes the magnetic field much stronger, because iron concentrates the field lines. This is the basis of an electromagnet.
- **p7-magnets keyPoints[3].content** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1) ("soft iron" → "iron", as the spec writes it)
  - old: An <strong>electromagnet</strong> is a solenoid with a soft iron core. It is far stronger than a solenoid without a core, because the iron concentrates and strengthens the magnetic field. Most importantly, it can be <strong>switched on and off</strong> by controlling the current. This makes it hugely useful compared with permanent magnets. ⏎  ⏎ What affects the strength of an electromagnet: ⏎ - <strong>Number of coil turns</strong>: more turns → a stronger field ⏎ - <strong>Current</strong>: a larger current → a stronger field ⏎ - <strong>Iron core</strong>: much stronger than a solenoid with an air core ⏎  ⏎ Key uses of electromagnets: ⏎ - <strong>Electric bells</strong>: a current switches on the electromagnet → it attracts the iron striker → the striker hits the bell. This breaks the circuit → the electromagnet turns off → a spring returns the striker. The circuit closes again, and it repeats. ⏎ - <strong>Relays</strong>: switches controlled electrically. A small current in a control circuit switches on an electromagnet. This closes a switch in a separate high-current circuit. They are used where switching large currents by hand is dangerous. ⏎ - <strong>Circuit breakers</strong>: a fault current creates a large magnetic force. This trips a lever and breaks the circuit. Unlike fuses, they can be reset. ⏎ - <strong>Scrapyard cranes</strong>: large electromagnets lift and drop steel and iron scrap. Permanent magnets could not do this.
  - new: An <strong>electromagnet</strong> is a solenoid with an iron core. It is far stronger than a solenoid without a core, because the iron concentrates and strengthens the magnetic field. Most importantly, it can be <strong>switched on and off</strong> by controlling the current. This makes it hugely useful compared with permanent magnets. ⏎  ⏎ What affects the strength of an electromagnet: ⏎ - <strong>Number of coil turns</strong>: more turns → a stronger field ⏎ - <strong>Current</strong>: a larger current → a stronger field ⏎ - <strong>Iron core</strong>: much stronger than a solenoid with an air core ⏎  ⏎ Key uses of electromagnets: ⏎ - <strong>Electric bells</strong>: a current switches on the electromagnet → it attracts the iron striker → the striker hits the bell. This breaks the circuit → the electromagnet turns off → a spring returns the striker. The circuit closes again, and it repeats. ⏎ - <strong>Relays</strong>: switches controlled electrically. A small current in a control circuit switches on an electromagnet. This closes a switch in a separate high-current circuit. They are used where switching large currents by hand is dangerous. ⏎ - <strong>Circuit breakers</strong>: a fault current creates a large magnetic force. This trips a lever and breaks the circuit. Unlike fuses, they can be reset. ⏎ - <strong>Scrapyard cranes</strong>: large electromagnets lift and drop steel and iron scrap. Permanent magnets could not do this.
- **p7-magnets keyPoints[3].writeBullets[0]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1) ("soft iron" → "iron", as the spec writes it)
  - old: Electromagnet = a solenoid with a soft iron core. It can be switched, and is much stronger than an air core
  - new: Electromagnet = a solenoid with an iron core. It can be switched, and is much stronger than an air core
- **p7-magnets tables[0].rows[3][2]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1) ("soft iron" → "iron", as the spec writes it)
  - old: Soft iron (mainly)
  - new: Iron (mainly)
- **p7-magnets tables[0].rows[3][3]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1) ("soft iron" → "iron", as the spec writes it)
  - old: Soft iron core, copper coil
  - new: Iron core, copper coil
- **p7-magnets checkpoints[2].options[0]** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1) ("soft iron" → "iron", as the spec writes it)
  - old: Putting a soft iron core inside the coil
  - new: Putting an iron core inside the coil
- **p7-magnets checkpoints[2].correctFeedback** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1) ("soft iron" → "iron", as the spec writes it)
  - old: Correct. A soft iron core makes the field of a solenoid much stronger. Iron concentrates the field lines.
  - new: Correct. An iron core makes the field of a solenoid much stronger. Iron concentrates the field lines.
- **p7-magnets checkpoints[2].wrongFeedback** — brief 2026-12-14: magnetically soft/hard → spec wording (4.7.1.1) ("soft iron" → "iron", as the spec writes it)
  - old: A soft iron core inside a solenoid makes its field much stronger, because iron concentrates the field lines. A solenoid with an iron core is an electromagnet.
  - new: An iron core inside a solenoid makes its field much stronger, because iron concentrates the field lines. A solenoid with an iron core is an electromagnet.
- **p7-magnets examTip** — brief 2026-12-14: field lines inside a magnet cut
  - old: Know the difference between permanent and induced magnets. Be able to describe field line patterns, with the direction from N to S outside the magnet.
  - new: Know the difference between permanent and induced magnets. Be able to describe field line patterns, with the direction from N to S.
- **p7-magnets keyPoints[1].content** — brief 2026-12-14: field lines inside a magnet cut
  - old: A <strong>magnetic field</strong> is the region around a magnet where a force acts on another magnet or a magnetic material. The magnetic materials are iron, steel, cobalt and nickel. We show magnetic fields using <strong>magnetic field lines</strong>. ⏎  ⏎ A field line shows the direction of the force on a north pole placed at that point. So outside the magnet, field lines go from <strong>north to south</strong>. Inside the magnet, they go from south to north. Field lines always form unbroken closed loops. ⏎  ⏎ Key rules for field lines: ⏎ - Field lines <strong>never cross</strong>. If they did, that point would have two field directions, which is impossible. ⏎ - Where field lines are <strong>closer together</strong>, the field is stronger. Where they spread apart, the field is weaker. The field is strongest at the poles, and gets weaker further from the magnet. ⏎ - Arrows on field lines always point from N to S (outside the magnet). ⏎  ⏎ To <strong>plot field lines</strong>, use a small plotting compass. Place it near the magnet. The compass needle lines up with the local field direction. Move the compass along, marking each position, to trace out the field lines. ⏎  ⏎ <strong>Earth's magnetic field</strong>: Earth acts like a giant bar magnet. Its field lines come out near the geographic South Pole and go in near the geographic North Pole. So Earth's magnetic south pole is near its geographic north pole. A compass needle's north pole is attracted to Earth's magnetic south. So compass needles point toward geographic north. ⏎  ⏎ A <strong>compass</strong> contains a small bar magnet. Its needle points in the direction of the Earth's magnetic field. A compass needle lines up with this field wherever it is used, so the Earth has a magnetic field. This is evidence that the Earth's core must be magnetic.
  - new: A <strong>magnetic field</strong> is the region around a magnet where a force acts on another magnet or a magnetic material. The magnetic materials are iron, steel, cobalt and nickel. We show magnetic fields using <strong>magnetic field lines</strong>. ⏎  ⏎ A field line shows the direction of the force on a north pole placed at that point. So field lines go from the <strong>north</strong> pole to the <strong>south</strong> pole. ⏎  ⏎ Key rules for field lines: ⏎ - Field lines <strong>never cross</strong>. If they did, that point would have two field directions, which is impossible. ⏎ - Where field lines are <strong>closer together</strong>, the field is stronger. Where they spread apart, the field is weaker. The field is strongest at the poles, and gets weaker further from the magnet. ⏎ - Arrows on field lines always point from N to S (outside the magnet). ⏎  ⏎ To <strong>plot field lines</strong>, use a small plotting compass. Place it near the magnet. The compass needle lines up with the local field direction. Move the compass along, marking each position, to trace out the field lines. ⏎  ⏎ <strong>Earth's magnetic field</strong>: Earth acts like a giant bar magnet. Its field lines come out near the geographic South Pole and go in near the geographic North Pole. So Earth's magnetic south pole is near its geographic north pole. A compass needle's north pole is attracted to Earth's magnetic south. So compass needles point toward geographic north. ⏎  ⏎ A <strong>compass</strong> contains a small bar magnet. Its needle points in the direction of the Earth's magnetic field. A compass needle lines up with this field wherever it is used, so the Earth has a magnetic field. This is evidence that the Earth's core must be magnetic.
- **p7-magnets keyPoints[1].content** — brief 2026-12-14: field lines inside a magnet cut
  - old: A <strong>magnetic field</strong> is the region around a magnet where a force acts on another magnet or a magnetic material. The magnetic materials are iron, steel, cobalt and nickel. We show magnetic fields using <strong>magnetic field lines</strong>. ⏎  ⏎ A field line shows the direction of the force on a north pole placed at that point. So field lines go from the <strong>north</strong> pole to the <strong>south</strong> pole. ⏎  ⏎ Key rules for field lines: ⏎ - Field lines <strong>never cross</strong>. If they did, that point would have two field directions, which is impossible. ⏎ - Where field lines are <strong>closer together</strong>, the field is stronger. Where they spread apart, the field is weaker. The field is strongest at the poles, and gets weaker further from the magnet. ⏎ - Arrows on field lines always point from N to S (outside the magnet). ⏎  ⏎ To <strong>plot field lines</strong>, use a small plotting compass. Place it near the magnet. The compass needle lines up with the local field direction. Move the compass along, marking each position, to trace out the field lines. ⏎  ⏎ <strong>Earth's magnetic field</strong>: Earth acts like a giant bar magnet. Its field lines come out near the geographic South Pole and go in near the geographic North Pole. So Earth's magnetic south pole is near its geographic north pole. A compass needle's north pole is attracted to Earth's magnetic south. So compass needles point toward geographic north. ⏎  ⏎ A <strong>compass</strong> contains a small bar magnet. Its needle points in the direction of the Earth's magnetic field. A compass needle lines up with this field wherever it is used, so the Earth has a magnetic field. This is evidence that the Earth's core must be magnetic.
  - new: A <strong>magnetic field</strong> is the region around a magnet where a force acts on another magnet or a magnetic material. The magnetic materials are iron, steel, cobalt and nickel. We show magnetic fields using <strong>magnetic field lines</strong>. ⏎  ⏎ A field line shows the direction of the force on a north pole placed at that point. So field lines go from the <strong>north</strong> pole to the <strong>south</strong> pole. ⏎  ⏎ Key rules for field lines: ⏎ - Field lines <strong>never cross</strong>. If they did, that point would have two field directions, which is impossible. ⏎ - Where field lines are <strong>closer together</strong>, the field is stronger. Where they spread apart, the field is weaker. The field is strongest at the poles, and gets weaker further from the magnet. ⏎ - Arrows on field lines always point from N to S. ⏎  ⏎ To <strong>plot field lines</strong>, use a small plotting compass. Place it near the magnet. The compass needle lines up with the local field direction. Move the compass along, marking each position, to trace out the field lines. ⏎  ⏎ <strong>Earth's magnetic field</strong>: Earth acts like a giant bar magnet. Its field lines come out near the geographic South Pole and go in near the geographic North Pole. So Earth's magnetic south pole is near its geographic north pole. A compass needle's north pole is attracted to Earth's magnetic south. So compass needles point toward geographic north. ⏎  ⏎ A <strong>compass</strong> contains a small bar magnet. Its needle points in the direction of the Earth's magnetic field. A compass needle lines up with this field wherever it is used, so the Earth has a magnetic field. This is evidence that the Earth's core must be magnetic.
- **p7-magnets keyPoints[1].writeBullets[1]** — brief 2026-12-14: field lines inside a magnet cut
  - old: Field lines run from N to S outside the magnet (and S to N inside)
  - new: Field lines run from the N pole to the S pole
- **p7-magnets keyPoints[1].keyTerms[1].def** — brief 2026-12-14: field lines inside a magnet cut
  - old: Lines showing the direction and strength of a magnetic field; run N to S outside the magnet
  - new: Lines showing the direction and strength of a magnetic field; they run from N to S
- **p7-magnets keyPoints[1].memTip** — brief 2026-12-14: field lines inside a magnet cut
  - old: Field lines: never cross, north to south (outside), closer = stronger.
  - new: Field lines: never cross, north to south, closer = stronger.
- **p7-magnets commonMistakes[3]** — brief 2026-12-14: field lines inside a magnet cut
  - old: Saying field lines go from S to N outside the magnet. Outside the magnet, field lines always go from N to S. That is the direction a north pole would move.
  - new: Saying field lines go from S to N. Field lines always go from N to S. That is the direction of the force on a north pole.
- **p7-magnets examTips[0]** — brief 2026-12-14: field lines inside a magnet cut
  - old: When describing a magnetic field, always give the direction of the field lines (N to S outside). Also say that closer lines mean a stronger field.
  - new: When describing a magnetic field, always give the direction of the field lines (N to S). Also say that closer lines mean a stronger field.
- **p7-magnets revisionCardBullets[4]** — brief 2026-12-14: field lines inside a magnet cut
  - old: Magnetic field lines: N to S outside the magnet. They never cross. Closer = a stronger field
  - new: Magnetic field lines: N to S. They never cross. Closer = a stronger field
- **p7-magnets keyPoints[3].content** — brief 2026-12-14: one relay described in words
  - old: An <strong>electromagnet</strong> is a solenoid with an iron core. It is far stronger than a solenoid without a core, because the iron concentrates and strengthens the magnetic field. Most importantly, it can be <strong>switched on and off</strong> by controlling the current. This makes it hugely useful compared with permanent magnets. ⏎  ⏎ What affects the strength of an electromagnet: ⏎ - <strong>Number of coil turns</strong>: more turns → a stronger field ⏎ - <strong>Current</strong>: a larger current → a stronger field ⏎ - <strong>Iron core</strong>: much stronger than a solenoid with an air core ⏎  ⏎ Key uses of electromagnets: ⏎ - <strong>Electric bells</strong>: a current switches on the electromagnet → it attracts the iron striker → the striker hits the bell. This breaks the circuit → the electromagnet turns off → a spring returns the striker. The circuit closes again, and it repeats. ⏎ - <strong>Relays</strong>: switches controlled electrically. A small current in a control circuit switches on an electromagnet. This closes a switch in a separate high-current circuit. They are used where switching large currents by hand is dangerous. ⏎ - <strong>Circuit breakers</strong>: a fault current creates a large magnetic force. This trips a lever and breaks the circuit. Unlike fuses, they can be reset. ⏎ - <strong>Scrapyard cranes</strong>: large electromagnets lift and drop steel and iron scrap. Permanent magnets could not do this.
  - new: An <strong>electromagnet</strong> is a solenoid with an iron core. It is far stronger than a solenoid without a core, because the iron concentrates and strengthens the magnetic field. Most importantly, it can be <strong>switched on and off</strong> by controlling the current. This makes it hugely useful compared with permanent magnets. ⏎  ⏎ What affects the strength of an electromagnet: ⏎ - <strong>Number of coil turns</strong>: more turns → a stronger field ⏎ - <strong>Current</strong>: a larger current → a stronger field ⏎ - <strong>Iron core</strong>: much stronger than a solenoid with an air core ⏎  ⏎ Key uses of electromagnets: ⏎ - <strong>Electric bells</strong>: a current switches on the electromagnet → it attracts the iron striker → the striker hits the bell. This breaks the circuit → the electromagnet turns off → a spring returns the striker. The circuit closes again, and it repeats. ⏎ - <strong>Relays</strong>: switches controlled electrically. A small current in a control circuit switches on an electromagnet. This closes a switch in a separate high-current circuit. They are used where switching large currents by hand is dangerous. ⏎  ⏎ How a relay works, step by step. A small current flows through the relay's coil. The coil becomes an electromagnet and attracts a small iron piece on a pivot. The iron piece moves and pushes two contacts together. This completes the second circuit, so a large current flows, for example to a car's starter motor. When the small current stops, a spring pulls the iron piece back. The contacts open again. ⏎ - <strong>Circuit breakers</strong>: a fault current creates a large magnetic force. This trips a lever and breaks the circuit. Unlike fuses, they can be reset. ⏎ - <strong>Scrapyard cranes</strong>: large electromagnets lift and drop steel and iron scrap. Permanent magnets could not do this.
- **p7-transformers keyPoints[1].content** — brief 2026-12-14: why the ratio follows the turns (spec-check transformers M0)
  - old: The link between potential differences and turns in a transformer is: <strong>Vp/Vs = Np/Ns</strong>. ⏎ - Vp = input potential difference, across the primary coil (V) ⏎ - Vs = output potential difference, across the secondary coil (V) ⏎ - Np = number of turns on the primary coil ⏎ - Ns = number of turns on the secondary coil ⏎  ⏎ Rearrangements: <strong>Vs = Vp × (Ns/Np)</strong> or <strong>Np/Ns = Vp/Vs</strong>. ⏎  ⏎ Worked example 1: primary potential difference = 230 V, primary turns = 100, secondary turns = 1000 → Vs = 230 × (1000/100) = <strong>2300 V</strong> (step-up). ⏎  ⏎ Worked example 2: primary potential difference = 4000 V, primary turns = 500, secondary turns = 25 → Vs = 4000 × (25/500) = <strong>200 V</strong> (step-down). ⏎  ⏎ A transformer with more secondary turns than primary turns is a <strong>step-up</strong> transformer. Fewer secondary turns = <strong>step-down</strong>.
  - new: The link between potential differences and turns in a transformer is: <strong>Vp/Vs = Np/Ns</strong>. ⏎ - Vp = input potential difference, across the primary coil (V) ⏎ - Vs = output potential difference, across the secondary coil (V) ⏎ - Np = number of turns on the primary coil ⏎ - Ns = number of turns on the secondary coil ⏎  ⏎ Why the turns matter: the same changing magnetic field passes through every turn of the secondary coil. So each turn has the same potential difference induced across it, and more turns give a bigger total. ⏎  ⏎ Rearrangements: <strong>Vs = Vp × (Ns/Np)</strong> or <strong>Np/Ns = Vp/Vs</strong>. ⏎  ⏎ Worked example 1: primary potential difference = 230 V, primary turns = 100, secondary turns = 1000 → Vs = 230 × (1000/100) = <strong>2300 V</strong> (step-up). ⏎  ⏎ Worked example 2: primary potential difference = 4000 V, primary turns = 500, secondary turns = 25 → Vs = 4000 × (25/500) = <strong>200 V</strong> (step-down). ⏎  ⏎ A transformer with more secondary turns than primary turns is a <strong>step-up</strong> transformer. Fewer secondary turns = <strong>step-down</strong>.
- **p7-transformers introTips[3]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: The transformer equation is Vp/Vs = Np/Ns. The potential differences are in the same ratio as the numbers of turns.
  - new: The transformer equation is Vp/Vs = np/ns. The potential differences are in the same ratio as the numbers of turns.
- **p7-transformers keyPoints[1].content** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: The link between potential differences and turns in a transformer is: <strong>Vp/Vs = Np/Ns</strong>. ⏎ - Vp = input potential difference, across the primary coil (V) ⏎ - Vs = output potential difference, across the secondary coil (V) ⏎ - Np = number of turns on the primary coil ⏎ - Ns = number of turns on the secondary coil ⏎  ⏎ Why the turns matter: the same changing magnetic field passes through every turn of the secondary coil. So each turn has the same potential difference induced across it, and more turns give a bigger total. ⏎  ⏎ Rearrangements: <strong>Vs = Vp × (Ns/Np)</strong> or <strong>Np/Ns = Vp/Vs</strong>. ⏎  ⏎ Worked example 1: primary potential difference = 230 V, primary turns = 100, secondary turns = 1000 → Vs = 230 × (1000/100) = <strong>2300 V</strong> (step-up). ⏎  ⏎ Worked example 2: primary potential difference = 4000 V, primary turns = 500, secondary turns = 25 → Vs = 4000 × (25/500) = <strong>200 V</strong> (step-down). ⏎  ⏎ A transformer with more secondary turns than primary turns is a <strong>step-up</strong> transformer. Fewer secondary turns = <strong>step-down</strong>.
  - new: The link between potential differences and turns in a transformer is: <strong>Vp/Vs = np/ns</strong>. ⏎ - Vp = input potential difference, across the primary coil (V) ⏎ - Vs = output potential difference, across the secondary coil (V) ⏎ - np = number of turns on the primary coil ⏎ - ns = number of turns on the secondary coil ⏎  ⏎ Why the turns matter: the same changing magnetic field passes through every turn of the secondary coil. So each turn has the same potential difference induced across it, and more turns give a bigger total. ⏎  ⏎ Rearrangements: <strong>Vs = Vp × (ns/np)</strong> or <strong>np/ns = Vp/Vs</strong>. ⏎  ⏎ Worked example 1: primary potential difference = 230 V, primary turns = 100, secondary turns = 1000 → Vs = 230 × (1000/100) = <strong>2300 V</strong> (step-up). ⏎  ⏎ Worked example 2: primary potential difference = 4000 V, primary turns = 500, secondary turns = 25 → Vs = 4000 × (25/500) = <strong>200 V</strong> (step-down). ⏎  ⏎ A transformer with more secondary turns than primary turns is a <strong>step-up</strong> transformer. Fewer secondary turns = <strong>step-down</strong>.
- **p7-transformers keyPoints[1].writeBullets[0]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Transformer equation: Vp/Vs = Np/Ns
  - new: Transformer equation: Vp/Vs = np/ns
- **p7-transformers keyPoints[1].writeBullets[1]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Step-up: Ns > Np → Vs > Vp (the output potential difference is higher than the input)
  - new: Step-up: ns > np → Vs > Vp (the output potential difference is higher than the input)
- **p7-transformers keyPoints[1].writeBullets[2]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Step-down: Ns < Np → Vs < Vp (the output potential difference is lower than the input)
  - new: Step-down: ns < np → Vs < Vp (the output potential difference is lower than the input)
- **p7-transformers keyPoints[1].writeBullets[3]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Rearrangement: Vs = Vp × (Ns/Np)
  - new: Rearrangement: Vs = Vp × (ns/np)
- **p7-transformers keyPoints[1].keyTerms[0].def** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Vp/Vs = Np/Ns — the ratio of the potential differences equals the ratio of the turns
  - new: Vp/Vs = np/ns — the ratio of the potential differences equals the ratio of the turns
- **p7-transformers keyPoints[1].memTip** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Vp/Vs = Np/Ns. Think of it as 'primary over secondary = primary turns over secondary turns'.
  - new: Vp/Vs = np/ns. Think of it as 'primary over secondary = primary turns over secondary turns'.
- **p7-transformers keyPoints[1].tutor_note** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: It is easy to write the ratio upside down. Write it as Vp/Vs = Np/Ns. The same side of the transformer always goes together: primary potential difference with primary turns, and secondary with secondary.
  - new: It is easy to write the ratio upside down. Write it as Vp/Vs = np/ns. The same side of the transformer always goes together: primary potential difference with primary turns, and secondary with secondary.
- **p7-transformers keyPoints[2].tutor_note** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: It is tempting to use Vs × Is = Vp × Ip and Vp/Vs = Np/Ns both at once. Take each step separately. Find the potential difference first. Then use power in = power out to find the current.
  - new: It is tempting to use Vs × Is = Vp × Ip and Vp/Vs = np/ns both at once. Take each step separately. Find the potential difference first. Then use power in = power out to find the current.
- **p7-transformers checkpoints.1.correctFeedback** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Correct! Vs = Vp × (Ns/Np) = 230 × (1000/200) = 230 × 5 = 1150 V. This is a step-up transformer, with more secondary turns.
  - new: Correct! Vs = Vp × (ns/np) = 230 × (1000/200) = 230 × 5 = 1150 V. This is a step-up transformer, with more secondary turns.
- **p7-transformers checkpoints.1.wrongFeedback** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Use Vp/Vs = Np/Ns → Vs = Vp × (Ns/Np) = 230 × (1000/200) = 230 × 5 = 1150 V. More secondary turns = step-up = a higher potential difference.
  - new: Use Vp/Vs = np/ns → Vs = Vp × (ns/np) = 230 × (1000/200) = 230 × 5 = 1150 V. More secondary turns = step-up = a higher potential difference.
- **p7-transformers commonMistakes[1]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Writing the transformer ratio upside down. It is Vp/Vs = Np/Ns. The primary potential difference always pairs with the primary turns, and secondary with secondary.
  - new: Writing the transformer ratio upside down. It is Vp/Vs = np/ns. The primary potential difference always pairs with the primary turns, and secondary with secondary.
- **p7-transformers examTips[0]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: For transformer equation questions, write Vp/Vs = Np/Ns. Work out what you know and what you need to find. Then rearrange. Don't try to do it in your head.
  - new: For transformer equation questions, write Vp/Vs = np/ns. Work out what you know and what you need to find. Then rearrange. Don't try to do it in your head.
- **p7-transformers revisionCardBullets[3]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Step-up: Ns > Np → Vs > Vp (a higher output potential difference)
  - new: Step-up: ns > np → Vs > Vp (a higher output potential difference)
- **p7-transformers revisionCardBullets[4]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Step-down: Ns < Np → Vs < Vp (a lower output potential difference)
  - new: Step-down: ns < np → Vs < Vp (a lower output potential difference)
- **p7-transformers revisionCardBullets[5]** — brief 2026-12-14: Np/Ns → np/ns, as the spec writes them
  - old: Transformer equation: Vp/Vs = Np/Ns
  - new: Transformer equation: Vp/Vs = np/ns
- **p7-induction keyPoints[2].content** — the same change split in two (audit-lessons: sentence over 20 words)
  - old: ...greatest when the plane of the coil is parallel to the field lines, and zero when it is at right angles to them.
  - new: ...greatest when the plane of the coil is parallel to the field lines. It is zero when the plane is at right angles to them.
- **p7-magnets keyPoints[3].content** — the relay paragraph above moved from inside the list of uses to the end of the key point (same text)


## 2026-12-14 B5: basics added (the lessons become teach-enabled; Jason approved TEACH_ENABLED for P7 in chat 2026-12-14)
- **p7-magnets basics** (new): Non-contact forces: A non-contact force acts without the objects touching. Gravity is one. | Current: An electric current is a flow of electric charge, measured in amperes (A).
- **p7-motor-effect basics** (new): Magnetic field: The magnetic field is the region around a magnet where a force acts on another magnet or a magnetic material. | Field around a wire: A current in a wire makes a magnetic field around the wire. | Force: Force is measured in newtons (N).
- **p7-induction basics** (new): The motor effect: A wire carrying a current across a magnetic field feels a force: the motor effect. | Potential difference: A potential difference across a component makes a current flow through it, if the circuit is complete.
- **p7-transformers basics** (new): Induced potential difference: A potential difference is induced across a coil when the magnetic field through it changes. | Alternating current: Alternating current (AC) keeps reversing direction. | Power: Power = potential difference × current, in watts (W).

## 2026-12-22 P7 diagrams (brief docs/briefs/2026-12-22-p7-diagrams.md)
12 drawings (tools/draw-p7-diagrams.js, helpers in tools/lib-draw.js). Lesson files: `diagram`, `diagramCaption` and `pictures` added to magnets kp1, kp2 (two) and kp3; motor-effect kp1 and kp3 (two); induction kp0, kp2 (two) and kp3; transformers kp0. Scripts: one `picture` on steps magnets 2.6b, 3.7, 3.10, 4.7b; motor-effect 2.4b, 4.4, 4.9; induction 1.5, 3.6, 3.8b, 4.5; transformers 1.8.
One script step added: p7-induction 3.8b (say), after the question on the dynamo's graph, because the picture would give that answer away any earlier: "A dynamo's graph is a row of humps. Each hump rises from zero and falls back to it, and none goes below zero." The lesson file already says this (kp2). No other words changed.
The list of 13 (triage 2026-12-13 and brief 2026-12-14): all covered. The two graphs of potential difference against time are drawn under their machines, so 13 became 11; added: a magnet moving into a coil.
