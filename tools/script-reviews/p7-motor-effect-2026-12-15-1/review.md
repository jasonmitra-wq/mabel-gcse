# Review: p7-motor-effect (2026-12-15)

Reviewer claude-fable-5-2, effort medium, 0 screenshots, 29 findings, cost $0.6302.

## Counts (made in code from the findings)

- new: 14
- F8: 3
- P6: 3
- L3: 2
- F3: 2
- F2: 2
- F1: 2
- F5: 1

## Findings

- **1.1a** [L3, a teacher would correct it] "First, two quick questions from the last lesson. What do we call the region around a magnet where its force acts?" — The lesson opens by testing her on an earlier lesson. A first-time learner has not been told this here, so she can only guess.
- **1.1a don't know (first time)** [new, minor] "A compass needle turns anywhere in this region round a magnet." — The hint does not make the question easier. It gives another fact about the region but nothing that helps her choose its name.
- **1.1b** [L3, a teacher would correct it] "Second: a current flows in a straight wire. What does the current make around the wire?" — Nothing in this lesson has told her that a current makes a magnetic field. The whole lesson builds on this idea, yet it is treated as revision.
- **1.1b** [F3, minor] "A permanent magnet" — 'Permanent magnet' is used as an answer choice, and again in 1.3, before anything says what one is.
- **1.3** [F8, minor] "What do you think happens to the wire?" — The welcome in 1.1 already said 'a magnet can push on a wire that carries a current', so this prediction has been given away.
- **1.3 don't know (first time)** [new, a teacher would correct it] "The current makes the wire a bit like a magnet. What does a magnet do to another magnet nearby?" — Saying the wire is 'a bit like a magnet' steers her towards the wrong button 'It becomes a permanent magnet'. The hint's own question (attract or repel) is also not what the buttons offer.
- **1.4a** [new, minor] "The wire is a conductor: a material that a current can flow through." — A wire is an object, not a material. Better: a conductor is something a current can flow through, such as a metal wire.
- **1.5** [P6, a teacher would correct it] "A magnetic field has a direction: from the N (north) pole to the S (south) pole. The force on the wire acts at right angles to both the current and the field." — Two new ideas in one message: the field's direction and the force's direction. The second is a hard three-dimensional idea and needs its own step and a picture.
- **1.6 don't know (first time)** [new, a teacher would correct it] "Picture the wire lying along the field lines, crossing none of them." — The hint relies on the idea that the wire must cross the field to feel a force, which is not taught until 1.7. It gives her nothing to reason from.
- **1.8** [new, would confuse or mislead her] "The current in the wire is reversed. What do you think happens to the force?" — In 1.6 the wire was turned parallel to the field and the force was zero, and nothing says it has been turned back. A careful girl would say the force 'stays the same' (zero) or 'becomes zero' and be told she is wrong.
- **1.10 don't know (first time)** [F2, minor] "Reverse it once, then reverse it again. Where does it point?" — 'It' is the force, but the force is not named anywhere in the message.
- **1.11** [new, minor] "In one line: what is the motor effect, and how can you reverse the force?" — Two separate questions are squeezed into 'one line'. The replies are also mechanical ('Yes: your line makes every point', 'your line makes 1 of the 2 points') and the same stock wording returns at 2.7, 3.9 and 4.10.
- **2.4** [F5, a teacher would correct it] "A memory aid is FBI: thumb for Force, index finger for B, the symbol for the magnetic field, and middle finger for I, the symbol for current." — Two new symbols, B and I, arrive in the same message as the thumb rule and the memory aid. B is called 'the symbol for the magnetic field' here but 'magnetic flux density' in 3.3.
- **2.6b** [F1, minor] "Yes: reversing the current reverses the force, so it now acts upwards." — 'Reversing the current reverses the force' has already been asked and told at 1.8, 1.11 and 2.5. This third question on it needs no use of the hand, coming straight after 2.5 and 2.6.
- **3.1 don't know (first time)** [F8, minor] "A bigger current makes a stronger field round the wire. Would that give more push or less?" — The hint names the right button ('A bigger current'), so the question that follows is already answered.
- **3.4** [P6, a teacher would correct it] "F is the force in newtons (N), B the magnetic flux density in tesla (T), I the current in amperes (A), and l the length of wire in the field, in metres (m). B I l means B × I × l." — The equation, four symbols, four units and the meaning of 'B I l' all come in one bubble of nearly 60 words. That is a lot for a first meeting and would be better built up.
- **3.6 first wrong number** [new, minor] "Check your working and have one more go:" — Even when her number shows a known slip (1.2 for leaving out the length, 4.8 for adding), the first reply gives no pointer at all. She only gets help after a second wrong answer.
- **3.7** [F1, minor] "Here is a worked example. Tap "Show the first step" under it to see each step in turn." — The message is word for word the same as 3.5. Nothing in the bubble says this example is a new kind, finding the current.
- **3.7 first step** [new, a teacher would correct it] "Start from F = B I l. Divide both sides by B × l: I = F ÷ (B l)." — The rearrangement is done in one jump. Many 15-year-olds need to see F ÷ (B l) = I written out, or the numbers put in first, before this makes sense.
- **3.7b** [F2, minor] "In the same way, B = F ÷ (I l), and l = F ÷ (B I)." — 'In the same way' points back to a card that is no longer in the message. Two more rearrangements are stated with no example or practice.
- **3.8 first wrong number** [new, minor] "Check your working and have one more go: Next, a wire is 0.4 m long, the flux density is 0.25 T and the force is 0.5 N." — The repeated question keeps its opening word 'Next,', so the retry reads oddly: 'have one more go: Next, a wire…'.
- **3.8** [new, minor] "Next, a wire is 0.4 m long, the flux density is 0.25 T and the force is 0.5 N. What is the current, in A?" — The question does not say the wire is at right angles to the field, though 3.4 said F = B I l only applies then. Every other calculation says it.
- **4.2** [new, a teacher would correct it] "On the two sides of the coil, the current flows in opposite directions. What does this mean for the forces on the two sides?" — With no picture described, she has to imagine a coil, its two sides and why the current is opposite in them. This step is likely to lose her.
- **4.3** [P6, would confuse or mislead her] "Each side keeps being pushed the same way: one side up, the other down. After half a turn the two sides have swapped places, so these pushes now turn the coil backwards. It would rock back and forth, then stop." — This is the hardest idea in the lesson, and it is told in a single bubble with several steps of reasoning and no question. In words alone, most first-time learners would not follow it.
- **4.5** [F8, minor] "Which change do you think gives a motor a bigger turning effect?" — This is the same question as 3.1, with the same right answer ('A bigger current') and the same wrong choice ('A weaker magnet'). She has been told the answer several times in key point 3.
- **4.7** [F3, minor] "A coil of wire is fixed to a cone, and sits in the field of a permanent magnet." — 'Cone' and 'permanent magnet' are used without saying what they are. She may not know that the cone is the part of the speaker that moves the air.
- **4.15 don't know (first time)** [new, minor] "Flux density is the B in F = B I l." — The hint does not help her find the unit. Knowing which letter it is gets her no nearer to 'tesla'.
- **Summary, point 4 of 4** [new, a teacher would correct it] "The varying current gives a varying force on the coil, so the coil and cone move back and forth and make the pressure variations of a sound wave." — The summary of key point 4 never says this is a loudspeaker. It also leaves out the motor and the split-ring commutator, which were the main part of that key point.
- **Summary, point 3 of 4** [new, minor] "A bigger current, a stronger magnetic field and a longer length of wire in the field all make the force bigger." — The summary leaves out the equation F = B I l and the tesla, which she spent most of key point 3 using.

## Overall

Not quite as it is. The physics and arithmetic are sound (the left-hand-rule directions and all the calculations check out), but I would fix three things before she uses it. First, 1.8 can mark a careful answer wrong because the wire was left parallel to the field in 1.6. Second, the lesson opens with two recall questions she has not been taught here. Third, the motor section (4.2 to 4.4) explains the coil and commutator in dense text with no picture described, and the closing summary then leaves the motor out altogether. The rest is tidying: hints that do not make the question easier, the reversal fact asked three times, and stock feedback on her own-words lines.
