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
