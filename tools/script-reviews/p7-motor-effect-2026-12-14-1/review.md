# Review: p7-motor-effect (2026-12-14)

Reviewer claude-fable-5-2, effort medium, 0 screenshots, 34 findings, cost $0.5998.

## Counts (made in code from the findings)

- new: 12
- F3: 7
- F7: 3
- P6: 3
- P16: 2
- F5: 2
- P8: 1
- L3: 1
- F1: 1
- F2: 1
- P13: 1

## Findings

- **2.6** [P16, would confuse or mislead her] "the field points to the right and the current points away from you. Your thumb points up." — This is wrong physics. With the left index finger pointing right and the middle finger pointing away from you, the thumb points down, so the force is downwards. A girl who tries it with her hand will get the opposite of what the script says, and every reply on this step repeats "upwards".
- **2.6** [P8, a teacher would correct it] "Your thumb points up. Which way is the force?" — The question gives its own answer: she is told the thumb points up and then asked which way the force is. She never has to use the rule to work out a direction.
- **2.6** [new, a teacher would correct it] "Which way is the force?" — Key point 2 never has her apply the rule herself to find a direction from a given field and current. The only application gives the thumb direction for her, so the skill the rule exists for goes unpractised.
- **1.1a** [L3, a teacher would correct it] "First, two quick questions from the last lesson." — The lesson opens by testing magnetic field, field lines and the field round a wire, none of which this lesson has told her. A first-time learner can only guess.
- **1.1a don't know (first time)** [F3, would confuse or mislead her] "Field lines are drawn to show this region." — "Field lines" has not been explained, and the hint steers her towards the wrong button "Its field line" rather than "Its magnetic field".
- **1.1b don't know (first time)** [F3, a teacher would correct it] "Think of the plotting compasses around the wire." — Plotting compasses and the experiment they refer to are never explained in this lesson, so the hint only helps if she remembers a lesson she may not have had. The same unexplained term is in the "Nothing at all" reply.
- **1.3 don't know (first time)** [F7, a teacher would correct it] "The wire has a magnetic field of its own. What happens when two magnetic fields meet?" — After "don't know" she gets a new and harder question. Nothing has told her what happens when two fields meet.
- **1.4** [F1, minor] "A conductor carrying a current in a magnetic field feels a force" — This is the same fact she was given in the reply to 1.3 a moment earlier ("the wire feels a force"), said again with "conductor" in place of "wire".
- **1.4** [F5, minor] "A conductor carrying a current in a magnetic field feels a force: this is called the motor effect." — Two new terms arrive in one message. "Conductor" replaces "wire" with no explanation that the wire is the conductor, alongside the new name "motor effect".
- **1.5** [new, would confuse or mislead her] "The force acts at right angles to both the current and the magnetic field." — This is a three-dimensional idea given in one bare sentence, with no picture, example or check, and the direction of a field has not yet been said. Most 15-year-olds would not be able to picture it and would be lost here.
- **1.6 don't know (first time)** [F7, a teacher would correct it] "Does a wire that runs along the field lines cut across the field at all?" — The hint relies on the idea that a wire must cut across the field to feel a force, which is only taught in 1.7, after this question. It is another question, not an easier step.
- **1.6 "It gets bigger"** [new, minor] "Not quite: when the current flows along the field lines, the force is zero." — The reply to a wrong answer just states the right answer with no reason, so she learns nothing about why her idea was wrong.
- **1.8 don't know (first time)** [new, a teacher would correct it] "The wire's own field reverses when the current does." — She has not been taught this, and it does not lead her to the answer unless she already understands how the two fields interact. It is not an easier step.
- **1.11 None** [F2, a teacher would correct it] "Here is what a good line says: A conductor carrying a current in a magnetic field feels a force. Reverse the current or reverse the magnetic field." — The second sentence is a bare instruction with nothing saying it reverses the force, so the model answer does not read as an answer. It also ignores whatever she actually wrote.
- **1.11 Some** [new, minor] "Partly there: your line makes 1 of the 2 points. Still needed: Reverse the current or reverse the magnetic field." — The feedback counts points mechanically and hands her the missing one as a fragment instead of prompting her to add it. The same pattern is used at 2.7, 3.9 and 4.10, with the same stock "Yes: your line makes every point."
- **2.2** [new, a teacher would correct it] "The rule uses conventional current: the direction from + to −, the way positive charges would flow." — It does not say + and − of what (the terminals of the cell, round the circuit). "The way positive charges would flow" will puzzle a beginner who has not been told what actually flows. It also comes before she knows which finger is the current.
- **2.3** [F3, a teacher would correct it] "Point your index finger along the magnetic field, from N to S." — She has never been told that a field has a direction, or that it runs from the north pole to the south pole. N and S are not spelled out.
- **2.4** [F3, minor] "index finger for B, the magnetic field, and middle finger for I, the current" — The symbols B and I are used in the memory aid before the lesson has introduced them (B is not explained until 3.3). The letters are arbitrary to her at this point.
- **2.5 don't know (first time)** [new, minor] "keep your index finger still and turn your middle finger round" — You cannot turn the middle finger round on its own. She has to rotate the whole hand about the index finger, and the instruction should say so.
- **3.1 don't know (first time)** [F7, a teacher would correct it] "Which of these makes the wire's own field stronger?" — The hint is a new question that depends on something not taught (that a bigger current gives a stronger field round the wire). It is not an easier step.
- **3.3** [F5, minor] "The strength of the magnetic field is called the magnetic flux density, B. It is measured in tesla (T)." — A hard new term, its symbol and a new unit all arrive in one message.
- **3.4** [new, minor] "the equation for the force is F = B I l" — It never says that B I l means the three quantities multiplied together. She only finds that out from the numbers in the worked example. The message is also very dense, with four symbols and four units.
- **3.6 first wrong number** [new, minor] "Check your working and have one more go: Your turn. A wire 0.25 m long carries a current of 4 A" — After a wrong answer she gets no hint at all, only the whole question pasted again with a stray "Your turn." in the middle of the sentence.
- **3.6** [new, minor] "a field of flux density 0.5 T. What is the force, in N?" — The answer, 0.5 N, is the same number as the flux density. She can land on it by copying a value, and the match could suggest force equals flux density. The numbers need changing.
- **3.7** [P6, a teacher would correct it] "To find the current, I = F ÷ (B l). To find the flux density, B = F ÷ (I l). To find the length, l = F ÷ (B I)." — Three rearranged equations are given in one message with no explanation of how they come from F = B I l. It is a list to memorise, not teaching.
- **3.8** [P13, a teacher would correct it] "The force on it is 0.3 N. What is the current, in A?" — She is asked to do a rearranged, two-step calculation without ever seeing one worked through. The only worked example was the straight multiplication.
- **4.3** [new, would confuse or mislead her] "After half a turn, the two sides have swapped places, so the turning effect reverses." — The reasoning skips the key step: each side is still pushed the same way, but it is now on the other side of the coil, so the push turns the coil backwards. "Turning effect" is also new and unexplained, and there is no picture, so she would not follow this.
- **4.4** [F3, a teacher would correct it] "The fix is a split-ring commutator." — The name is given with no description of what it is (a ring cut into two halves that the coil's ends touch), so it is just a label to her.
- **4.5** [F3, minor] "Fewer turns of wire" — "Turns of wire" appears as an option before the lesson has said that the number of turns matters. That is taught in 4.6.
- **4.6** [P6, a teacher would correct it] "A stronger magnetic field, more turns of wire and an iron core also make the turning effect bigger. A motor turns electrical energy into kinetic energy." — Three factors and an unrelated energy statement are packed into one message.
- **4.6** [F3, minor] "an iron core" — "Iron core" is not explained: nothing says what it is or where it goes.
- **4.8 "It spins round and round"** [P16, would confuse or mislead her] "Not quite: there is no commutator and only one coil. It moves back and forth." — The reason is muddled. The motor she has just met also has one coil. The coil does not spin because the force pushes the whole coil in and out along its axis, not up on one side and down on the other.
- **4.9** [P6, minor] "Its movement makes the pressure variations of a sound wave. Headphones work in the same way, but they are smaller." — Three ideas are in one message, and "the pressure variations of a sound wave" is not wording a 15-year-old would follow without sound waves having been explained.
- **Summary, point 4 of 4** [new, a teacher would correct it] "The varying current gives a varying force on the coil, so the coil and cone move back and forth and make the pressure variations of a sound wave." — The summary of key point 4 covers only the loudspeaker. The motor and the split-ring commutator, the main content of that key point, are left out, and "the coil" has no context. Point 3 likewise leaves out F = B I l.

## Overall

No, not as it stands. Step 2.6 gets Fleming's left-hand rule wrong (field to the right and current away from you gives a force downwards, not upwards) and also gives its own answer in the question, so the one application of the rule would mislead her. The lesson opens on a previous lesson she may not have had, leaves field lines, the N-to-S direction, the commutator and the half-turn reversal unexplained, and several "don't know" hints are new questions on untaught ideas. The equation section and the quiz are mostly sound, but I would want 2.6 corrected, real practice of the rule added, and the direction ideas in 1.5 and 4.3 properly explained before she uses it.
