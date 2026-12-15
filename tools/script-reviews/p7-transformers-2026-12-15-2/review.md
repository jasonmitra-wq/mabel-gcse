# Review: p7-transformers (2026-12-15)

Reviewer claude-fable-5-2, effort medium, 0 screenshots, 26 findings, cost $0.6191.

## Counts (made in code from the findings)

- new: 15
- F8: 3
- P7: 2
- P4: 1
- F3: 1
- F1: 1
- P6: 1
- P14: 1
- M1: 1

## Findings

- **3.5** [new, would confuse or mislead her] "In a circuit, a bigger potential difference pushes a bigger current. A transformer is different: it cannot make extra power, so if it raises the potential difference, the current must go down." — Muddled physics. A bigger potential difference across the heater on the secondary side still pushes a bigger current through it, so the transformer is not an exception to that rule. The comparison should be between the secondary and primary currents at the same power; as written she may think the circuit rule stops applying.
- **2.7 first step** [new, would confuse or mislead her] "Flip both sides of Vp/Vs = np/ns, then multiply both sides by Vp: Vs = Vp × (ns/np)." — Two algebra moves are packed into one step, and "flip both sides" is jargon. Many 15-year-olds will not follow how the equation became Vs = Vp × (ns/np), yet every later calculation depends on it. Show each move on its own line.
- **2.2** [new, a teacher would correct it] "Each turn of the secondary has the same potential difference induced across it, so more turns give a bigger total." — Nothing links this to the input: she is not told that each primary turn has the same share of potential difference as each secondary turn. So she cannot reason from this to "twice the turns gives twice the input", which the next question asks for.
- **2.3** [F8, a teacher would correct it] "so more turns give a bigger total. … Suppose the secondary has twice as many turns as the primary. How do you think the output potential difference compares with the input?" — The message just before has already said more turns give a bigger total, and only one option is bigger. The prediction is given away.
- **2.3 right answer (also both wrong replies and still doesn't know)** [new, a teacher would correct it] "Yes: twice the turns give twice the output potential difference." — Imprecise: twice the output of what? It should say the output potential difference is twice the input potential difference.
- **2.3 "It is the same"** [new, minor] "Not quite: each turn adds to the total, so twice the turns give twice the output." — This is the identical reply given for "It is half as big". It does not address why she thought the output would be the same or smaller.
- **2.8** [new, minor] "Next: np = 500, ns = 25 and Vp = 4000 V. What is the secondary potential difference, in V?" — The first practice question is bare symbols with no transformer described in words. She met these symbols only two messages earlier and has to decode them before she can start.
- **2.8 first wrong number** [new, minor] "Check your working and have one more go: Next: np = 500, ns = 25 and Vp = 4000 V." — The question is pasted back with its "Next:" still on the front, so it reads as a glitch.
- **2.8 first wrong number** [P7, a teacher would correct it] "Check your working and have one more go" — After a wrong answer she gets the same question with no hint. The useful diagnosis (the ratio is upside down) only arrives together with the answer after her second wrong try, when she can no longer use it.
- **3.6 first wrong number** [P7, a teacher would correct it] "Check your working and have one more go: A transformer is connected to the 230 V mains." — Again a wrong answer earns only a repeat of the question with no easier step. The hint to find the power output first is held back until the answer is given.
- **3.6** [new, a teacher would correct it] "What current is drawn from the supply, in A?" — She has not been told that "current drawn from the supply" means the primary current Ip. The worked example only found Is, so this needs a rearrangement she has never been shown.
- **3.7** [new, minor] "Real transformers are not 100% efficient. In calculations, we assume they are, unless you are told otherwise." — This comes after question 3.6, which never said the transformer was 100% efficient. The assumption she needed is given one step too late.
- **3.8 none** [new, minor] "Here is what a good line says: The current goes down. Power output equals power input." — The model line is two disconnected sentences with no "because", so it does not show the reasoning the question asked for ("and why").
- **4.4** [new, a teacher would correct it] "Power stations send out a huge power. The cables need a current as small as possible." — Awkward and clipped. "Send out a huge power" is not natural English, and it does not say why the cables need a small current (to waste less as heat) or how a huge power can go with a small current.
- **4.5** [F8, a teacher would correct it] "The cables need a current as small as possible. … Why is electricity sent along the cables at a very high potential difference?" — The message just before says the current must be small, and only one option mentions current. She can pick it without thinking about potential difference at all.
- **4.5 right answer** [P4, a teacher would correct it] "Yes: a smaller current means much less power is lost as heat in the cables." — The key step of key point 4 is that, for the same power, a higher potential difference means a smaller current. On the main path this is never said in key point 4; it appears only in the wrong-answer and don't-know branches.
- **4.7** [F8, a teacher would correct it] "Step-up transformers at the power station raise the potential difference to a very high value for the cables. Step-down transformers lower it again, to 230 V for homes." — The own-words question straight after asks exactly this, so she only has to copy the previous message.
- **1.5** [F3, minor] "Iron is used because it is easily magnetised." — "Easily magnetised" is not explained, and she is not told what the core is for (to carry the changing field from one coil to the other). That appears only as a hint in the quiz.
- **1.2b** [F1, minor] "A current that flows one way only, like the current from a cell, is called direct current (DC)." — This breaks the flow between "a transformer is…" and the coils. It repeats what the wrong-answer reply at 1.1b already said, and DC is glossed again at 1.9. It belongs just before 1.9.
- **1.9** [new, minor] "The transformer is connected to a steady direct current (DC) instead." — You connect a transformer to a supply, not to a current. It should say the primary coil is connected to a steady DC supply, such as a battery.
- **2.6** [P6, minor] "Vp/Vs = np/ns. Vp is the input potential difference and Vs the output one, both in volts (V). np and ns are the numbers of turns: p for primary, s for secondary." — The idea of a ratio, the equation and four new symbols all arrive in one bubble. It should be split so the equation and its symbols come in two steps.
- **1.10 (same at 2.10, 3.8, 4.7)** [new, minor] "Partly there: your line makes 1 of the 2 points. Still needed:" — The own-words feedback is a mechanical tally, identical at all four own-words steps. "Yes: your line makes every point." tells her nothing about what she actually wrote.
- **1.1a onwards (every wrong-answer reply)** [new, minor] "Not quite:" — Every wrong-answer reply in the lesson opens with the same two words, and every right one with "Yes:". This is the same stock-opener problem as F14 and she will stop reading them.
- **1.3 to 2.6** [P14, a teacher would correct it] "Both coils are wound round the same iron core: a ring of iron that links the two coils." — The script shows no picture built up of the two coils on the core and nothing hands-on, such as changing the turns and watching the output. She has to imagine a transformer from words alone.
- **1.2 to 1.6** [M1, minor] "Button: Next" — Six telling messages in a row (1.2, 1.2b, 1.3, 1.4, 1.5, 1.6) with only Next to tap before she is asked anything. She is likely to drift.
- **Summary** [new, minor] "Summary, point 2 of 4: A step-up transformer has more turns on the secondary coil than on the primary, and a step-down transformer has fewer." — The summary leaves out both equations (Vp/Vs = np/ns and Vs × Is = Vp × Ip). Point 4 also never says why the grid uses a high potential difference (smaller current, less heat lost), which is the main idea of key point 4.

## Overall

Not quite as it is. The order is sensible and most of the physics is sound, but I would fix three things before she uses it: the misleading line at 3.5 that a transformer is "different" from a circuit, the compressed "flip both sides" rearrangement at 2.7 that every calculation relies on, and the missing main-path link in key point 4 between high potential difference and small current for the same power. Several questions are answered by the message just before them (2.3, 4.5, 4.7), and a wrong number earns only a repeat of the question with no help. It is also a long run of Next buttons with no picture or hands-on step in the script, so I would expect her attention to drop in key point 1.
