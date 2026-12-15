# Review: p7-induction (2026-12-14)

Reviewer claude-fable-5-2, effort medium, 0 screenshots, 33 findings, cost $0.5160.

## Counts (made in code from the findings)

- new: 10
- F3: 4
- F8: 4
- F5: 3
- L3: 3
- F2: 2
- F7: 1
- F12: 1
- P6: 1
- M1: 1
- P16: 1
- P8: 1
- P14: 1

## Findings

- **1.1a don't know (first time)** [new, a teacher would correct it] "Think of what the last lesson was named after." — This lesson has not yet used the name "motor effect", so she must remember a lesson title. Even if she does, the name does not point to "a force".
- **1.3 don't know (first time)** [F7, a teacher would correct it] "Something is changing in the coil while the magnet moves." — This is not an easier step. She has not been told that a change near a coil does anything, so the hint gives her nothing to choose between the buttons.
- **1.5** [new, would confuse or mislead her] "When a wire moves relative to a magnetic field, a potential difference is made across its ends, with no cell." — She has just watched a magnet move while the coil stayed still, and the rule is now about a wire moving. "Relative to" is never explained (it does not matter which one moves), so the rule does not obviously fit what she saw.
- **1.6** [new, a teacher would correct it] "A potential difference is also induced if the magnetic field around a conductor changes, for example as a magnet moves in or out of a coil." — The magnet-and-coil is offered as a second, different way straight after 1.5, though it is also relative movement, so she cannot tell which rule the demonstration showed. "Wire" also becomes "conductor" with no comment.
- **1.7** [F5, a teacher would correct it] "Making a potential difference and a current in this way is called the generator effect. Another name for it is electromagnetic induction." — Two new names arrive in one message, straight after "induced" in 1.5, and the message also carries the complete-circuit idea.
- **1.8** [F12, minor] "No, as nothing moves or changes" — The right button carries the reason, so she can pick it without thinking. The reply to 1.4 ("when nothing moves, there is no current") had also just given the answer.
- **1.9 none** [F2, a teacher would correct it] "Here is what a good line says: When it moves relative to a magnetic field. When the magnetic field around it changes." — The model line is two fragments, and "it" has no referent in the message. It does not read as a sentence she could copy.
- **1.9 some** [new, minor] "Partly there: your line makes 1 of the 2 points. Still needed: When the magnetic field around it changes." — The feedback counts points and adds a fragment; a teacher would say what she got right and add the missing idea in a sentence. The same pattern recurs at 2.8, 3.10 and 4.7.
- **1.9 all** [new, minor] "Yes: your line makes every point." — The identical stock reply follows every own-words answer (1.9, 2.8, 3.10, 4.7). It tells her nothing about what she wrote.
- **2.2** [P6, a teacher would correct it] "Three things make the induced potential difference bigger: faster movement, a stronger magnetic field, and more turns on the coil." — Three ideas come in one message. Only speed was explored; a stronger field and more turns are simply told, with no question and no reason (the key point's reason, that more conductor cuts field lines, is left out).
- **2.2** [F3, would confuse or mislead her] "more turns on the coil" — "Turns" is never explained as the loops of wire in the coil. She could take it as turning the coil round, and 3.1 and 3.9 then use "turn" in exactly that sense.
- **2.4** [new, minor] "What do you think the ammeter shows now?" — She has not been told that this ammeter can show direction (the needle moves the other way), so "a current flowing the other way" is not something she knows a meter can show.
- **2.4 don't know (first time)** [F8, minor] "The movement has been reversed." — The hint is a statement that all but gives the answer, not an easier question for her to think about.
- **2.5** [F2, a teacher would correct it] "The direction depends on the direction of movement and the direction of the magnetic field." — "The direction" of what? The message does not say it means the induced current or potential difference until its last words.
- **2.6** [L3, would confuse or mislead her] "An induced current makes its own magnetic field. That field opposes the change that made it: the movement of the magnet, or the change in the field." — This assumes she remembers that a current in a coil makes a magnetic field; the lesson never recalls it. "Opposes the change that made it" is very abstract for a first meeting, with no concrete case until the next question.
- **2.7** [L3, a teacher would correct it] "The induced current makes the coil's near end a north pole too." — She has not been told in this lesson that a coil carrying a current has poles like a bar magnet. The sentence will not mean much to her.
- **2.7** [F8, minor] "That field opposes the change that made it: the movement of the magnet" — The message just before the question already says the field opposes the magnet's movement, so "It pushes back on the magnet" is given.
- **3.1** [F3, would confuse or mislead her] "In an alternator, a coil of wire is turned inside a magnetic field. As it turns, it keeps cutting through the field lines" — "Cutting through the field lines" was never taught in key point 1, though the lesson file has it there. "Alternator" is also used without saying it is a generator that makes AC.
- **3.2** [new, would confuse or mislead her] "Each half turn, the two sides of the coil swap places." — With no picture of the coil between the magnets, she cannot see what "sides" or "swap places" mean. I would not expect her to answer this from the words alone.
- **3.2 don't know (first time)** [F8, minor] "Reversing the direction of movement reverses what is induced." — The hint states the answer rather than asking a smaller question.
- **3.3 to 3.7** [M1, a teacher would correct it] "The alternator's output therefore keeps reversing." — Five tell-only messages follow in a row (AC, slip rings, the graph, the coil's plane, the dynamo) with nothing for her to do. She will tap Next without reading.
- **3.4** [F5, a teacher would correct it] "The coil connects to the circuit through slip rings and brushes." — Two new parts come in one message. "Brushes" is never explained at all, and slip rings are not described as rings that turn with the coil.
- **3.6** [F3, would confuse or mislead her] "The potential difference is greatest when the plane of the coil is parallel to the field lines. It is zero when the plane is at right angles to them." — "The plane of the coil" is not explained and no reason or picture is given. It is a bare fact to memorise, and it runs against what she would guess.
- **3.7** [F5, a teacher would correct it] "A dynamo has a split-ring commutator instead of slip rings. The commutator swaps the connections every half turn, so the output stays one way: direct current (DC)." — Three new terms (dynamo, split-ring commutator, direct current) come in one message, and it never says a dynamo is a generator.
- **3.9** [F3, a teacher would correct it] "Higher peaks and more cycles each second" — "Cycles" and "peaks" have not been explained. "The graph" is also ambiguous: the question does not say whether it is the alternator's or the dynamo's.
- **3.9 right** [P16, would confuse or mislead her] "Yes: faster movement gives a bigger potential difference, and more turns each second." — "More turns each second" clashes with "more turns on the coil" from key point 2. It should say the coil goes round more times each second, so there are more cycles each second.
- **3.9 wrong (both)** [new, minor] "Not quite: spinning faster gives higher peaks and more cycles each second." — Both wrong-answer replies restate the answer with no reason. They should link back to "faster movement gives a bigger potential difference".
- **4.1** [L3, minor] "It works the opposite way to a loudspeaker." — This lesson has not said how a loudspeaker works, so the comparison explains nothing to a first-time learner.
- **4.4 right and don't know** [new, a teacher would correct it] "Yes: the coil moves in a magnetic field, so a varying potential difference is induced." — The question turns on steady versus varying, but neither the hint ("What does that always do?") nor the right-answer reply says why it varies. Only the "steady" wrong-answer reply explains that the coil keeps changing direction.
- **4.6** [F8, minor] "How does a loudspeaker work the opposite way to a microphone?" — 4.1 already said a microphone turns sound into a varying current and works the opposite way to a loudspeaker. The answer is just that sentence turned round.
- **4.10 don't know (first time)** [P8, a teacher would correct it] "Faster, stronger, more turns." — The hint in a quiz question contains the right button's words, "more turns".
- **whole script** [P14, a teacher would correct it] "Connect a coil of wire to a sensitive ammeter, which shows even a tiny current." — The script has no circuit, widget or practical for her to try, and no picture is shown or built up anywhere. The magnet-and-coil is only described in words, when this topic is ideal for a try-it-yourself step.
- **The end (summary)** [new, minor] "Summary, point 2 of 4: Faster movement, a stronger magnetic field and more turns on the coil all make the induced potential difference bigger." — The four summary points are the own-words model lines repeated word for word. They leave out that no movement means nothing is induced, that reversing the movement reverses the current, and that the induced current opposes the change.

## Overall

Not as it is. Key points 1 and 2 are close: the magnet-and-coil predictions work, but "relative to", "turns" and the opposing-field step need plainer wording and a reason. Key point 3 would lose her: "cutting field lines", "plane of the coil", slip rings, brushes and the commutator arrive as told facts with no picture, several new terms to a message, and a question about coil sides she cannot picture. I would want a diagram or hands-on step for the coil and the alternator, and the hints that give the answer or do not help fixed, before she uses it.
