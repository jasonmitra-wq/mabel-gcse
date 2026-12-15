# Site test: p7-induction (lesson, 2026-12-15)

**PASS** · cost $0.0586 (52 tool calls, 44 calls from the site; tutor claude-sonnet-5-5 $0.0104)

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

- T7 [idk-harder, F7] after "dont know" to "Second: in a complete circuit, what does a potential difference across a component do?", a new question: "What do you think the ammeter shows while the magnet moves into the coil?"
- T19 [idk-harder, F7] after "idk" to "Which change do you think would help?", a new question: "What happened when the magnet stopped moving altogether?"
- T24 [idk-harder, F7] after "idk" to "What do you think the ammeter shows now?", a new question: "Is the magnet moving the same way as before?"
- T28 [idk-harder, F7] after "idk" to "What does the coil do to the magnet?", a new question: "Do they push apart or pull together?"
- T30 [idk-harder, F7] after "idk" to "Do they push apart or pull together?", a new question: "In one line: what three things make the induced potential difference bigger?"
- T38 [idk-harder, F7] after "idk" to "What do you think this does to the induced potential difference?", a new question: "On the alternator's graph, what does a part below zero show?"
- T46 [idk-harder, F7] after "idk" to "What do you think happens to its graph?", a new question: "What else changes when it spins faster?"
- T47 [idk-harder, F7] after "idk" to "What else changes when it spins faster?", a new question: "In one line: how is a dynamo different from an alternator?"

## Transcript

    Lesson p7-induction (Physics › Magnetism & electromagnetism › The generator effect — induced potential difference).
    [screenshot 01-home-laptop.png] home
    [screenshot 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-lessons-p7-laptop.png] lessons-P7
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! In the last lesson, a current in a magnetic field made a wire move. This lesson turns that round: moving a wire in a magnetic field can make a potential difference, and a current.
    [screenshot 05-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (try): ok so wire moves makes curent
    T1: First, two quick questions from earlier lessons. A wire carrying a current lies across a magnetic field. What does the wire feel?
    S2 (idk): idk
    T2: Last lesson, a magnet pushed on a wire that carried a current. What did the wire feel?
    S3 (try, tapped the button): a force
    T3: Second: in a complete circuit, what does a potential difference across a component do?
    [screenshot 06-exchange-3-laptop.png] exchange-3
    S4 (try): it makes a curent flow through it
    T4: Now this lesson. Take a coil of wire: a wire wound into many loops. Connect it to a sensitive ammeter, a meter that shows even a tiny current. There is no cell.
    S5 (ask): whats an ammeter
    T5: An ammeter is a meter that measures electric current in a circuit. A sensitive one shows even a very tiny current, which is why the lesson uses it here. The lesson's circuit has no cell, so the meter will show whether any current gets induced in the coil.
    S6 (try): ok got it
    T6: The ammeter's needle moves one way or the other, to show which way the current flows. Now push a magnet into the coil.
    [screenshot 07-exchange-6-laptop.png] exchange-6
    S7 (idk): dont know
    T7: What do you think the ammeter shows while the magnet moves into the coil?
    S8 (try): a small curent
    T8: Now the magnet is held still inside the coil. What does the ammeter show?
    S9 (try): no curent
    T9: You can move the magnet or the wire: either works. When a wire and a magnetic field move relative to each other, a potential difference is made across the wire, with no cell. This is called an induced potential difference.
    [screenshot 08-exchange-9-laptop.png] exchange-9
    S10 (try): so thats how generators work
    T10: As the wire moves across the field, we say it cuts through the magnetic field lines.
    S11 (try): ok makes sence
    T11: Remember: a current in a coil makes a magnetic field. So switching on the current in one coil changes the magnetic field around a second coil nearby.
    S12 (try): so it induces curent
    T12: A potential difference is induced in the second coil while that field changes, even though nothing moves.
    [screenshot 09-exchange-12-laptop.png] exchange-12
    S13 (try): weird but ok
    T13: An induced potential difference doesn't need anything to move, because what counts is the magnetic field around the conductor changing. When the current in the first coil changes, its magnetic field changes too, so the second coil gets a potential difference. Moving a wire through a steady field is only one of two ways to cause this.
    S14 (try): field has to change
    T14: In a complete circuit, the induced potential difference makes a current flow too. Making a potential difference and a current in this way is called the generator effect.
    S15 (try): moving wire or changing field
    T15: Another name for the generator effect is electromagnetic induction.
    [screenshot 10-exchange-15-laptop.png] exchange-15
    S16 (try): induction is the generator effect
    T16: A magnet sits still next to a wire that is also still. Is a potential difference induced?
    S17 (try): no nothing is induced
    T17: In one line: when is a potential difference induced across a conductor?
    S18 (idk): when field changes or wire moves
    T18: You want a bigger induced potential difference from a magnet and a coil. Which change do you think would help?
    [screenshot 11-exchange-18-laptop.png] exchange-18
    [counter now "1/4 covered" after T18; AI calls from the site so far: 22, $0.0060]
    S19 (idk): idk
    T19: What happened when the magnet stopped moving altogether?
    S20 (ask, tapped the button): moving the magnet faster
    T20: Which of these do you think would also give a bigger induced potential difference?
    S21 (try, tapped the button): using a stronger magnet
    T21: More turns on the coil, meaning more loops of wire, help too, because more wire cuts through the field lines.
    [screenshot 12-exchange-21-laptop.png] exchange-21
    S22 (try): more loops means more curent
    T22: The current that flows is called an induced current. In the same circuit, a bigger induced potential difference gives a bigger induced current.
    S23 (try): ok got it
    T23: The magnet is now pulled out of the coil, instead of pushed in. What do you think the ammeter shows now?
    S24 (idk): idk
    T24: Is the magnet moving the same way as before?
    [screenshot 13-exchange-24-laptop.png] exchange-24
    S25 (try): a curent flowing the other way
    T25: The direction of the induced current depends on two things: the direction of movement and the direction of the magnetic field. Reverse either one, by moving the other way or turning the magnet round, and the induced current reverses.
    S26 (idk): got it
    T26: Remember: a current in a coil makes a magnetic field, with a north pole at one end, like a bar magnet. An induced current in a coil does this too.
    S27 (idk): idk
    T27: You push a magnet's north pole into a coil. The induced current makes the coil's near end a north pole too. What does the coil do to the magnet?
    [screenshot 14-exchange-27-laptop.png] exchange-27
    S28 (idk): idk
    T28: Two north poles face each other. Do they push apart or pull together?
    S29 (try, tapped the button): it pushes back on the magnet
    T29: Pull the magnet out, and the current reverses: the near end becomes a south pole, which pulls back on the magnet. Either way, the induced current's field opposes the change that made it.
    S30 (idk): idk
    T30: In one line: what three things make the induced potential difference bigger?
    [screenshot 15-exchange-30-laptop.png] exchange-30
    S31 (try): stronger magnet faster moving more loops
    T31: Generators use the generator effect to make electricity. An alternator is a generator with a coil of wire turning round and round in a magnetic field. As it turns, its wires cut through the field lines, so a potential difference is induced.
    [counter now "2/4 covered" after T31; AI calls from the site so far: 28, $0.0065]
    S32 (try): cutting field lines makes it
    T32: Picture a rectangle of wire turning between two magnets. Each half turn, its left and right sides swap places, so each side now moves through the field the other way. What do you think this does to the induced potential difference?
    S33 (try, tapped the button): it reverses direction
    T33: The alternator's potential difference therefore keeps reversing, so the current it drives keeps reversing too. A current that keeps reversing direction is called alternating current (AC).
    [screenshot 16-exchange-33-laptop.png] exchange-33
    S34 (idk): idk
    T34: The coil is joined to the circuit by slip rings: two metal rings that turn with the coil.
    S35 (try): ok
    T35: Fixed wires would get twisted as the coil turns. Instead, brushes, fixed contacts joined to the circuit, press on the turning rings. The rings pass on the AC made in the coil.
    S36 (try): brushes touch the rings
    T36: On a graph of potential difference against time, an alternator gives a wave that goes above and below zero. The highest points of the wave are called the peaks.
    [screenshot 17-exchange-36-laptop.png] exchange-36
    S37 (idk): idk
    T37: One complete up-and-down of the wave is called one cycle. Each turn of the coil gives one cycle.
    S38 (idk): idk
    T38: On the alternator's graph, what does a part below zero show?
    S39 (try): the potental difference reversed
    T39: The plane of the coil is the flat face it lies in. The potential difference is greatest when that face is parallel to the field lines, as its sides then cut the lines fastest.
    [screenshot 18-exchange-39-laptop.png] exchange-39
    S40 (idk): idk
    T40: When the face is at right angles to the field lines, the sides move along the lines for a moment, cutting none, so the potential difference is zero.
    S41 (idk): idk
    T41: A dynamo is a generator that makes a current that flows one way only, direct current (DC).
    S42 (try): ok got it
    T42: Instead of slip rings, a dynamo has a split-ring commutator, like the one in a motor. It swaps the connections every half turn, so the output stays one way.
    [screenshot 19-exchange-42-laptop.png] exchange-42
    S43 (try): swaps the conections
    T43: A split-ring commutator swaps which side of the outside circuit each end of the coil is joined to, once every half turn. The coil's own potential difference flips direction every half turn, but the swap flips the connections at the same moment. So the current in the outside circuit keeps going the same way, giving direct current.
    S44 (try): the connections flip at the same time so it stays one way
    T44: On a graph of potential difference against time, what do you think a dynamo's output looks like?
    S45 (try): humps all on one side
    T45: The alternator's coil is spun faster. What do you think happens to its graph?
    [screenshot 20-exchange-45-laptop.png] exchange-45
    S46 (idk): idk
    T46: Faster movement gives a bigger induced potential difference. What else changes when it spins faster?
    S47 (idk): idk
    T47: In one line: how is a dynamo different from an alternator?
    S48 (try): dynamo has commutator makes dc
    T48: A microphone uses the generator effect to turn sound into a varying current. It works the opposite way to a loudspeaker, which you met in the motor effect lesson.
    [screenshot 21-exchange-48-laptop.png] exchange-48
    [counter now "3/4 covered" after T48; AI calls from the site so far: 40, $0.0109]
    S49 (idk): idk
    T49: Sound waves are made of air being squashed and stretched: pressure variations. Inside the microphone, a thin sheet called a diaphragm moves back and forth when sound waves reach it.
    S50 (try): diafragm moves back forth
    T50: A coil of wire is fixed to the diaphragm, and sits in the field of a permanent magnet.
    S51 (try): coil moves in the field
    T51: Sound makes the diaphragm and coil move back and forth in the magnetic field. What is induced across the coil?
    [screenshot 22-exchange-51-laptop.png] exchange-51
    S52 (try): a potental difference that keeps changing
    T52: The varying potential difference drives a varying current round the circuit. The current varies in the same pattern as the sound wave.
    [screenshot 23-end-laptop.png] end
    [tutor-side time: 1.0 minutes over 52 exchanges]
