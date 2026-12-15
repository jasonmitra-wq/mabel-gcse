# Site test: p7-motor-effect (lesson, 2026-12-15)

**PASS** · cost $0.0584 (52 tool calls, 37 calls from the site; tutor claude-sonnet-5-5 $0.0141)

## Judge

```json
{
  "broken": [],
  "looks_wrong": [],
  "would_quit": false,
  "fixes": []
}
```

## Transcript checks (tools/check-transcript.js)

- T1 [two-new-terms, F5] motor effect, magnetic field: The motor effect means that a wire carrying a current, placed inside a magnetic field, gets pushed by a force. The wire 
- T5 [idk-harder, F7] after "idk" to "What does the current make around the wire?", a new question: "What turns a compass?"
- T7 [idk-harder, F7] after "idk" to "What turns a compass?", a new question: "What do you think happens to the wire?"
- T16 [idk-harder, F7] after "idk" to "What do you think happens to the force?", a new question: "If the current flows the other way, would you expect the push to stay the same way?"
- T20 [idk-harder, F7] after "idk" to "Which way does the force point?", a new question: "In one line: what is the motor effect, and how can you reverse the force?"
- T34 [term-before-explained, F3] "F = B I l" used without saying what it is: "It is the B in the formula F = B I l."
- T35 [repeat-fact, F1] "The unit of magnetic flux density is the tesla (T)." (said before at T34: "Magnetic flux density is a measure of how strong the magnetic field is, and it is measured in tesla (T).")
- T36 [repeat-fact, F1] "For a wire at 90° to the field, the force is F = B I l, which means B × I × l." (said before at T1: "The motor effect means that a wire carrying a current, placed inside a magnetic field, gets pushed by a force.")
- T42 [repeat-fact, F1] "Magnetic flux density (the "flux" in B) is how strong a magnetic field is at a point." (said before at T34: "Magnetic flux density is a measure of how strong the magnetic field is, and it is measured in tesla (T).")
- T52 [answer-before-question, F8] Which way do the forces now turn the coil?
- T52 [repeat-fact, F1] "After half a turn the sides have swapped places." (said before at T51: "But after half a turn the sides swap places, and with the current unchanged, the push on each side now works against the spin, so the coil rocks an

## Transcript

    Lesson p7-motor-effect (Physics › Magnetism & electromagnetism › The motor effect — force on a current-carrying wire).
    [screenshot 01-home-laptop.png] home
    [screenshot 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-lessons-p7-laptop.png] lessons-P7
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! This lesson is about what happens to a wire carrying a current between the poles of a magnet, and how that makes motors and loudspeakers work.
    [screenshot 05-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (what): wdym
    T1: The motor effect means that a wire carrying a current, placed inside a magnetic field, gets pushed by a force. The wire and the magnet push on each other. That pushing is what makes motors spin and loudspeakers move.
    S2 (try): so wire moves
    T2: First, two quick questions from the last lesson. What do we call the region around a magnet where its force acts?
    S3 (idk): idk
    T3: A compass needle turns anywhere in this region round a magnet.
    [screenshot 06-exchange-3-laptop.png] exchange-3
    S4 (try): its magnetic feild
    T4: Second: a current flows in a straight wire. What does the current make around the wire?
    S5 (idk): idk
    T5: Last lesson, small compasses round the wire turned when the current was switched on. What turns a compass?
    S6 (try): a magnetic feild
    T6: Now this lesson. A wire carrying a current is placed between the poles of a magnet, across the magnet's field.
    [screenshot 07-exchange-6-laptop.png] exchange-6
    S7 (idk): idk
    T7: What do you think happens to the wire?
    S8 (try, tapped the button): a force pushes on it
    T8: A conductor is something a current can flow through, such as a metal wire.
    S9 (try): ok
    T9: A conductor carrying a current in a magnetic field feels a force: this is called the motor effect. The magnet and the conductor exert a force on each other.
    [screenshot 08-exchange-9-laptop.png] exchange-9
    S10 (idk): ok got it
    T10: A magnetic field has a direction: from the N (north) pole to the S (south) pole.
    S11 (try): north to south
    T11: The force on the wire acts at right angles to both the current and the field.
    S12 (idk): idk
    T12: For example, if the field runs from left to right and the current runs away from you, the force is either up or down.
    [screenshot 09-exchange-12-laptop.png] exchange-12
    S13 (try): perpendicular to both
    T13: The wire is turned so the current flows along the field lines, parallel to them. What do you think happens to the force?
    S14 (try, tapped the button): it becomes zero
    T14: To feel a force, the wire must run at least partly across the field. The force is biggest when the wire crosses the field squarely, at 90°.
    S15 (idk): got it
    T15: The wire is turned back across the field. Then the current in it is reversed. What do you think happens to the force?
    [screenshot 10-exchange-15-laptop.png] exchange-15
    S16 (idk): idk
    T16: If the current flows the other way, would you expect the push to stay the same way?
    S17 (try, tapped the button): it reverses
    T17: Reversing the magnetic field, by turning the magnet round, also reverses the force.
    S18 (try): makes sence
    T18: Both the current and the field are reversed at once. Which way is the force now?
    [screenshot 11-exchange-18-laptop.png] exchange-18
    S19 (idk): idk
    T19: Reverse the force once, then reverse it again. Which way does the force point?
    S20 (idk): idk
    T20: In one line: what is the motor effect, and how can you reverse the force?
    S21 (idk): idk
    T21: Fleming's left-hand rule gives the direction of the force. Hold the thumb and first two fingers of your left hand all at right angles to each other.
    [screenshot 12-exchange-21-laptop.png] exchange-21
    [counter now "1/4 covered" after T21; AI calls from the site so far: 11, $0.0026]
    S22 (idk): idk
    T22: Point your index finger along the magnetic field, from N to S, the way the field lines go.
    S23 (ask): whats index finger
    T23: Your index finger is the one right next to your thumb, the one you use for pointing at things. On your left hand, hold it out straight along the direction of the magnetic field, from the N pole towards the S pole.
    S24 (try): ok got it
    T24: Point your middle finger along the current. The rule uses conventional current: round the circuit from the + end of the cell to the − end.
    [screenshot 13-exchange-24-laptop.png] exchange-24
    S25 (try): middle finger is curent
    T25: Your thumb then points the way the force acts on the wire. Physicists use the letter B for the magnetic field and I for current.
    S26 (idk): ok
    T26: A memory aid is FBI: thumb for Force, first finger for B, middle finger for I.
    S27 (idk): got it
    T27: Now the current reverses, so your middle finger must point the other way. What happens to the direction your thumb points?
    [screenshot 14-exchange-27-laptop.png] exchange-27
    S28 (try, tapped the button): it reverses
    T28: Try it. The field points to the right and the current points away from you. Point your index finger right and your middle finger away from you. Which way does the force act?
    S29 (try, tapped the button): upwards
    T29: Now the field still points to the right, but the current flows downwards. Which way does the force act?
    S30 (try, tapped the button): towards you
    T30: In one line: what does each finger show in Fleming's left-hand rule?
    [screenshot 15-exchange-30-laptop.png] exchange-30
    S31 (try): thumb force index field middle curent
    T31: Now the size of the force. Which change do you think makes the force on the wire bigger?
    [counter now "2/4 covered" after T31; AI calls from the site so far: 17, $0.0049]
    S32 (try): bigger curent
    T32: Three things make the force bigger: a bigger current, a stronger magnetic field, and a longer length of wire in the field.
    S33 (try): ok got it
    T33: The strength of the magnetic field is called the magnetic flux density, B.
    [screenshot 16-exchange-33-laptop.png] exchange-33
    S34 (try): whats that mean
    T34: Magnetic flux density is a measure of how strong the magnetic field is, and it is measured in tesla (T). A bigger value of B means a stronger field, so a conductor carrying current in it feels a bigger force. It is the B in the formula F = B I l.
    S35 (try): f equals b i l
    T35: The unit of magnetic flux density is the tesla (T).
    S36 (try): ok
    T36: For a wire at 90° to the field, the force is F = B I l, which means B × I × l.
    [screenshot 17-exchange-36-laptop.png] exchange-36
    S37 (idk): ok
    T37: F is the force in newtons (N), I the current in amperes (A), and l the length of wire in the field, in metres (m).
    S38 (try): f newtons i amps l metres
    T38: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    S39 (try): show first step
    T39: A wire 0.5 m long carries a current of 4 A at right angles to a field of flux density 0.3 T. What is the force, in N?
    [screenshot 18-exchange-39-laptop.png] exchange-39
    S40 (idk): dont know
    T40: Multiply the flux density, the current and the length: 0.3 × 4 × 0.5.
    S41 (try): 0.6 n
    T41: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    S42 (ask): whats a flux
    T42: Magnetic flux density (the "flux" in B) is how strong a magnetic field is at a point. It's measured in tesla (T), and in the force equation F = B I l, a bigger B gives a bigger force. What "flux" means on its own comes later in the course.
    [screenshot 19-exchange-42-laptop.png] exchange-42
    S43 (try): ok so stronger field
    T43: Rearranged for B or l instead: B = F ÷ (I l), and l = F ÷ (B I).
    S44 (try): got it
    T44: The force on a 0.4 m wire at 90° to a 0.25 T field is 0.5 N. What is the current, in A?
    S45 (try): rearrange for i
    T45: In one line: what three things make the force on a wire bigger, as F = B I l shows?
    [screenshot 20-exchange-45-laptop.png] exchange-45
    S46 (idk): bigger b bigger i longer wire
    T46: An electric motor uses the motor effect to make something turn. A coil of wire sits in a magnetic field, and a current flows round the coil.
    [counter now "3/4 covered" after T46; AI calls from the site so far: 31, $0.0110]
    S47 (idk): ok
    T47: Picture the coil as a flat rectangle of wire between two magnets. The current goes along one long side, across the end, and back along the other long side.
    S48 (try): ok so rectangle coil
    T48: On the two sides of the coil, the current flows in opposite directions. What does this mean for the forces on the two sides?
    [screenshot 21-exchange-48-laptop.png] exchange-48
    S49 (idk): dont know
    T49: Reversing the current reverses the force. Here the two sides carry opposite currents.
    S50 (try): opposite directions
    T50: There is a problem. The side that starts on the left is always pushed up, and the other side always pushed down.
    S51 (what): wdym
    T51: The two sides of the coil carry current in opposite directions, so the field pushes one side up and the other side down. That makes the coil turn. But after half a turn the sides swap places, and with the current unchanged, the push on each side now works against the spin, so the coil rocks and stops.
    [screenshot 22-exchange-51-laptop.png] exchange-51
    S52 (try): need to change current
    T52: After half a turn the sides have swapped places. The side now on the right is still pushed up. Which way do the forces now turn the coil?
    [screenshot 23-end-laptop.png] end
    [tutor-side time: 0.9 minutes over 52 exchanges]
