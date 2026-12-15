# Site test: p7-transformers (lesson, 2026-12-15)

**PASS** · cost $0.0875 (52 tool calls, 60 calls from the site; tutor claude-sonnet-5-5 $0.0378)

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

- T1 [two-new-terms, F5] primary coil, secondary coil: Yes, high voltage means high potential difference, which is the same thing. A transformer can raise the potential differ
- T1 [term-before-explained, F3] "primary coil" used without saying what it is: "A transformer can raise the potential difference if its secondary coil has more turns than the primary coil."
- T6 [echo, F6] she said "keeps reversing direction"; the tutor: "A transformer is a device that changes the size of an alternating potential difference: one that keeps reversing direction, like AC."
- T13 [idk-harder, F7] after "idk" to "Do you think anything happens in the secondary coil?", a new question: "Remember the last lesson: what does a changing magnetic field through a coil do?"
- T37 [stock-praise, F12] perfect
- T42 [idk-harder, F7] after "idk" to "How do you think the output current compares with the input current?", a new question: "What current is drawn from the supply, in A?"
- T51 [idk-harder, F7] after "idk" to "What do you think happens to the power lost as heat?", a new question: "Why do you think electricity is sent along the cables at a very high potential difference?"

## Transcript

    Lesson p7-transformers (Physics › Magnetism & electromagnetism › Transformers and the National Grid).
    [screenshot 01-home-laptop.png] home
    [screenshot 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-lessons-p7-laptop.png] lessons-P7
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! This lesson is about transformers, and about why electricity is sent along cables at a very high potential difference.
    [screenshot 05-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (try): ok so like high voltaje?
    T1: Yes, high voltage means high potential difference, which is the same thing. A transformer can raise the potential difference if its secondary coil has more turns than the primary coil. That is called step-up. Why cables use such a high potential difference comes later in this lesson.
    S2 (try): more turns means higher voltaje
    T2: First, two quick questions from the last lesson. When is a potential difference induced across a coil?
    S3 (ask): whats induced mean
    T3: Now, the question again: First, two quick questions from the last lesson. When is a potential difference induced across a coil?
    [screenshot 06-exchange-3-laptop.png] exchange-3
    S4 (what): wdym
    T4: Have a go at the question: First, two quick questions from the last lesson. When is a potential difference induced across a coil?
    S5 (try): when magnetic field changes
    T5: Second: what is alternating current (AC)?
    S6 (try): keeps reversing direction
    T6: Now this lesson. A transformer is a device that changes the size of an alternating potential difference: one that keeps reversing direction, like AC.
    [screenshot 07-exchange-6-laptop.png] exchange-6
    S7 (idk): ok
    T7: A basic transformer has two coils of wire. The coil connected to the supply is called the primary coil.
    S8 (try): primary is the input
    T8: The other coil, which gives the output, is called the secondary coil.
    S9 (try): secundary is output
    T9: Both coils are wound round the same iron core: a ring of iron that links the two coils. The core carries the changing magnetic field from one coil to the other. Iron is used because it is easily magnetised: it becomes a strong magnet as soon as a field acts on it.
    [screenshot 08-exchange-9-laptop.png] exchange-9
    S10 (idk): ok got it
    T10: An alternating current in the primary coil makes a magnetic field in the iron core that keeps changing. This changing field passes through the secondary coil.
    S11 (try): changing field induces voltaje
    T11: No wire joins the two coils. Do you think anything happens in the secondary coil?
    S12 (what): wdym
    T12: Back to the question: No wire joins the two coils. Do you think anything happens in the secondary coil?
    [screenshot 09-exchange-12-laptop.png] exchange-12
    S13 (idk): idk
    T13: Remember the last lesson: what does a changing magnetic field through a coil do?
    S14 (try): induces voltaje
    T14: If the secondary coil is part of a complete circuit, an alternating current flows in it too.
    S15 (what): wdym
    T15: The secondary coil gets a potential difference across it whenever the magnetic field through it changes. That alone gives a push on the charges, but no current yet. If the coil is joined into a complete loop, such as to a lamp, that push drives charge round the loop, so an alternating current flows.
    [screenshot 10-exchange-15-laptop.png] exchange-15
    S16 (idk): idk
    T16: A current that flows one way only, like the current from a cell, is called direct current (DC).
    S17 (what): wdym
    T17: Direct current (DC) is current that flows in one direction only, like the current from a cell, always pushing the same way round the circuit. Alternating current (AC) is different, because it keeps changing direction back and forth. That difference matters for transformers, since only a current that keeps changing can make the changing magnetic field they need.
    S18 (try): ac keeps changing
    T18: The primary coil is connected to a steady DC supply, such as a battery, instead. Is anything induced across the secondary coil?
    [screenshot 11-exchange-18-laptop.png] exchange-18
    S19 (try): no nothing induced
    T19: In one line: how does an alternating current in the primary coil make a potential difference across the secondary coil?
    S20 (try): changing magnetic field
    T20: Each loop of wire in a coil is called a turn. The two coils can have different numbers of turns, and this sets the size of the output potential difference.
    [counter now "1/4 covered" after T20; AI calls from the site so far: 28, $0.0147]
    S21 (try): more turns means higher
    T21: Here is why. The same changing field passes through every turn of both coils, so each turn, on either coil, has the same share of potential difference.
    [screenshot 12-exchange-21-laptop.png] exchange-21
    S22 (idk): idk
    T22: The input potential difference is shared out across the primary's turns. The output is the total across all the secondary's turns.
    S23 (try): so more turns higher output
    T23: Suppose the secondary has twice as many turns as the primary. How do you think the output potential difference compares with the input?
    S24 (try): twice the input
    T24: If the secondary coil has more turns than the primary, the potential difference goes up. This is called a step-up transformer.
    [screenshot 13-exchange-24-laptop.png] exchange-24
    S25 (try): output is bigger
    T25: With fewer secondary turns than primary turns, the potential difference goes down instead: a step-down transformer.
    S26 (try): output gets smaller
    T26: The transformer equation says the ratio of the potential differences equals the ratio of the turns: Vp/Vs = np/ns.
    S27 (try): got it
    T27: Vp is the input potential difference and Vs the output one, both in volts (V). np and ns are the numbers of turns: p for primary, s for secondary.
    [screenshot 14-exchange-27-laptop.png] exchange-27
    S28 (try): ok understnad
    T28: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    S29 (what): wdym
    T29: The worked example is a fully solved sum, shown one step at a time so you can follow how the answer is reached. It uses the transformer formula to find the output potential difference, and tapping "Show the first step" reveals the first line of that working, then you can tap on for the next.
    S30 (try): ok ill tap it
    T30: Try one: Vp = 4000 V, np = 500 and ns = 25. What is the secondary potential difference, in V?
    [screenshot 15-exchange-30-laptop.png] exchange-30
    S31 (try): 200 v
    T31: Is the transformer in that question step-up or step-down?
    S32 (try): step down
    T32: In one line: what decides whether a transformer is step-up or step-down?
    S33 (try): number of turns
    T33: Now power. A 100% efficient transformer wastes no energy, so its power output equals its power input.
    [screenshot 16-exchange-33-laptop.png] exchange-33
    [counter now "2/4 covered" after T33; AI calls from the site so far: 42, $0.0183]
    S34 (idk): ok
    T34: Remember: power = potential difference × current, in watts (W).
    S35 (try): power equals voltage times curent
    T35: For a 100% efficient transformer this gives Vs × Is = Vp × Ip. Ip is the primary (input) current and Is the secondary (output) current, in amperes (A).
    S36 (what): wdym
    T36: The equation Vs × Is = Vp × Ip says that the power going into a transformer equals the power coming out. Vp × Ip is the power in on the primary coil, and Vs × Is is the power out on the secondary coil.
    [screenshot 17-exchange-36-laptop.png] exchange-36
    S37 (ask): why does power stay same
    T37: A transformer's power stays the same because the lesson assumes a 100% efficient transformer, one that wastes no energy, so all the power going in comes out. If the potential difference goes up, the current must go down by the same factor to keep power the same. Real transformers aren't perfect, but we assume they are unless told otherwise.
    S38 (try): so if voltage ups current downs
    T38: Suppose the output potential difference is 10 times the input. How do you think the output current compares with the input current?
    S39 (ask): tenth of input current
    T39: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [screenshot 18-exchange-39-laptop.png] exchange-39
    S40 (try): ok ill tap it
    T40: The power is the same on both sides. So where the potential difference is higher, on the secondary of a step-up transformer, the current is lower.
    S41 (try): curent goes down
    T41: To find the current drawn from the supply, the primary current Ip, divide the power by the supply's potential difference: Ip = (Vs × Is) ÷ Vp.
    S42 (idk): idk
    T42: A 100% efficient transformer is connected to the 230 V mains. It supplies 23 V to a heater, with a current of 20 A. What current is drawn from the supply, in A?
    [screenshot 19-exchange-42-laptop.png] exchange-42
    S43 (try): 2 a
    T43: Real transformers are not 100% efficient. In calculations, we assume they are, unless you are told otherwise.
    S44 (idk): ok
    T44: In one line: what happens to the current when a transformer steps up the potential difference, and why?
    S45 (try): curent goes down becuase power same
    T45: Last, why transformers matter. In the lesson 'Energy resources and the National Grid', you met the National Grid: the system of cables and transformers that links power stations to homes.
    [screenshot 20-exchange-45-laptop.png] exchange-45
    [counter now "3/4 covered" after T45; AI calls from the site so far: 54, $0.0265]
    S46 (try): ok
    T46: The cables have resistance, so a current heats them. The power lost as heat is P = I²R. P is the power in watts (W), I the current in amperes (A), and R the resistance in ohms (Ω).
    S47 (idk): ok
    T47: The current in a cable is halved. What do you think happens to the power lost as heat?
    S48 (ask): what does i squared mean
    T48: Now, the question again: The current in a cable is halved. What do you think happens to the power lost as heat?
    [screenshot 21-exchange-48-laptop.png] exchange-48
    S49 (try, tapped the button): it falls to a quarter
    T49: The same power can be sent with a very high potential difference and a small current, or a low potential difference and a large current.
    S50 (what): wdym
    T50: The power sent along a cable is potential difference times current (P = V × I), so you can reach the same power in two ways. A very high V needs only a small I, while a low V needs a big I.
    S51 (idk): idk
    T51: Why do you think electricity is sent along the cables at a very high potential difference?
    [screenshot 22-exchange-51-laptop.png] exchange-51
    S52 (what): wdym
    T52: Have a go at the question: Why do you think electricity is sent along the cables at a very high potential difference?
    [screenshot 23-end-laptop.png] end
    [tutor-side time: 1.5 minutes over 52 exchanges]
