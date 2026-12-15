# Site test: p7-transformers (lesson, 2026-12-15)

**PASS** · cost $0.0522 (33 tool calls, 37 calls from the site; tutor claude-sonnet-5-5 $0.0202)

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

none

## Transcript

    Lesson p7-transformers (Physics › Magnetism & electromagnetism › Transformers and the National Grid).
    [screenshot 01-home-laptop.png] home
    [screenshot 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-lessons-p7-laptop.png] lessons-P7
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! This lesson is about transformers, and about why electricity is sent along cables at a very high potential difference.
    [screenshot 05-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (tapped "Next")
    T1: First, two quick questions from the last lesson. When is a potential difference induced across a coil?
    [side picture after T1: none; newest in the chat: none]
    S2 (try): when the magnetc field changes
    T2: Second: what is alternating current (AC)?
      [T2 shown first: Yes: a changing magnetic field induces a potential difference across the coil.]
    S3 (try, tapped the button): a current that keeps reversing direction
    T3: Now this lesson. A transformer is a device that changes the size of an alternating potential difference: one that keeps reversing direction, like AC.
    [screenshot 06-exchange-3-laptop.png] exchange-3
      [T3 shown first: Yes: AC keeps reversing direction, again and again.]
    S4 (tapped "Next")
    T4: A basic transformer has two coils of wire. The coil connected to the supply is called the primary coil.
    S5 (tapped "Next")
    T5: The other coil, which gives the output, is called the secondary coil.
    S6 (tapped "Next")
    T6: Both coils are wound round the same iron core: a ring of iron that links the two coils. The core carries the changing magnetic field from one coil to the other. Iron is used because it is easily magnetised: it becomes a strong magnet as soon as a field acts on it.
    [screenshot 07-exchange-6-laptop.png] exchange-6
    S7 (tapped "Next")
    T7: An alternating current in the primary coil makes a magnetic field in the iron core that keeps changing. This changing field passes through the secondary coil.
    S8 (tapped "Next")
    T8: No wire joins the two coils. Do you think anything happens in the secondary coil?
    S9 (ask): does the field go through it
    T9: If the secondary coil is part of a complete circuit, an alternating current flows in it too.
    [screenshot 08-exchange-9-laptop.png] exchange-9
      [T9 shown first: Not quite: yes, a potential difference is induced across it.]
    S10 (tapped "Next")
    T10: A current that flows one way only, like the current from a cell, is called direct current (DC).
    S11 (tapped "Next")
    T11: The primary coil is connected to a steady DC supply, such as a battery, instead. Is anything induced across the secondary coil?
    S12 (what): wdym
    T12: Now, the question again: The primary coil is connected to a steady DC supply, such as a battery, instead. Is anything induced across the secondary coil?
    [screenshot 09-exchange-12-laptop.png] exchange-12
      [T12 shown first: In other words: swapping the supply in the transformer. Imagine you swap the AC supply for a battery, which pushes a steady current in one direction that never changes.]
    S13 (try): no nothing induced
    T13: In one line: how does an alternating current in the primary coil make a potential difference across the secondary coil?
      [T13 shown first: Right: steady DC makes a steady field. With no change, nothing is induced. A transformer only works with AC.]
    S14 (try): changing field goes through
    T14: Each loop of wire in a coil is called a turn. The two coils can have different numbers of turns, and this sets the size of the output potential difference.
    [counter now "1/4 covered" after T14; AI calls from the site so far: 10, $0.0035]
      [T14 shown first: Partly there: your line makes 1 of the 2 points. Still needed: The alternating current in the primary coil makes a changing magnetic field in the iron core.]
    S15 (tapped "Next")
    T15: Here is why. The same changing field passes through every turn of both coils, so each turn, on either coil, has the same share of potential difference.
    [screenshot 10-exchange-15-laptop.png] exchange-15
    S16 (tapped "Next")
    T16: The input potential difference is shared out across the primary's turns. The output is the total across all the secondary's turns.
    S17 (tapped "Next")
    T17: Suppose the secondary has twice as many turns as the primary. How do you think the output potential difference compares with the input?
    S18 (idk): idk
    T18: Each turn has the same share. If the primary has 100 turns and the secondary 200, how do the totals compare?
    [screenshot 11-exchange-18-laptop.png] exchange-18
      [T18 easier step]
    S19 (try): its twice the input
    T19: If the secondary coil has more turns than the primary, the potential difference goes up. This is called a step-up transformer.
      [T19 shown first: Yes: each turn has the same share, so twice the turns give an output twice the input.]
    S20 (tapped "Next")
    T20: With fewer secondary turns than primary turns, the potential difference goes down instead: a step-down transformer.
    S21 (tapped "Next")
    T21: The transformer equation says the ratio of the potential differences equals the ratio of the turns: Vp/Vs = np/ns.
    [screenshot 12-exchange-21-laptop.png] exchange-21
    S22 (tapped "Next")
    T22: Vp is the input potential difference and Vs the output one, both in volts (V). np and ns are the numbers of turns: p for primary, s for secondary.
    S23 (tapped "Next")
    T23: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [side picture after T23: none; newest in the chat: worked or question card]
    [worked example under T23: buttons seen Show the first step → Next step → Next step → Next step; after the last step: Next]
    [screenshot 13-worked-23-laptop.png] worked-23
    S24 (tapped "Next")
    T24: Try one: Vp = 4000 V, np = 500 and ns = 25. What is the secondary potential difference, in V?
    [screenshot 14-exchange-24-laptop.png] exchange-24
    S25 (try): 200v
    T25: Is the transformer in that question step-up or step-down?
      [T25 shown first: Yes: Vs = Vp × (ns/np) = 4000 × (25 ÷ 500) = 200 V.]
    S26 (idk): idk
    T26: Did the potential difference go up or down?
      [T26 easier step]
    S27 (try): step down
    T27: In one line: what decides whether a transformer is step-up or step-down?
    [screenshot 15-exchange-27-laptop.png] exchange-27
      [T27 shown first: Yes: it has fewer turns on the secondary coil, so the potential difference goes down, from 4000 V to 200 V.]
    S28 (what): wdym
    T28: Have a go at the question: In one line: what decides whether a transformer is step-up or step-down?
      [T28 shown first: In other words: what feature of a transformer makes its output voltage go up or go down. Think about the two coils and what is different about them, and say which difference decides it.]
    S29 (idk): idk
    T29: Now power. A 100% efficient transformer wastes no energy, so its power output equals its power input.
    [counter now "2/4 covered" after T29; AI calls from the site so far: 16, $0.0068]
      [T29 shown first: No problem. A good line would be: a step-up transformer has more turns on the secondary coil than on the primary, and a step-down transformer has fewer.]
    S30 (tapped "Next")
    T30: Remember: power = potential difference × current, in watts (W).
    [screenshot 16-exchange-30-laptop.png] exchange-30
    S31 (tapped "Next")
    T31: For a 100% efficient transformer this gives Vs × Is = Vp × Ip. Ip is the primary (input) current and Is the secondary (output) current, in amperes (A).
    S32 (tapped "Next")
    T32: Suppose the output potential difference is 10 times the input. How do you think the output current compares with the input current?
    S33 (try): a tenth of the input current
    T33: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [screenshot 17-exchange-33-laptop.png] exchange-33
      [T33 shown first: Yes: the power is the same on both sides, so the output current is a tenth of the input current.]
    [worked example under T33: buttons seen Show the first step → Next step → Next step; after the last step: Next]
    [screenshot 18-worked-33-laptop.png] worked-33
    S34 (tapped "Next")
    T34: The power is the same on both sides. So where the potential difference is higher, on the secondary of a step-up transformer, the current is lower.
    S35 (tapped "Next")
    T35: To find the current drawn from the supply, the primary current Ip, divide the power by the supply's potential difference: Ip = (Vs × Is) ÷ Vp.
    S36 (tapped "Next")
    T36: A 100% efficient transformer is connected to the 230 V mains. It supplies 23 V to a heater, with a current of 20 A. What current is drawn from the supply, in A?
    [screenshot 19-exchange-36-laptop.png] exchange-36
    S37 (what): wdym
    T37: Back to the question: A 100% efficient transformer is connected to the 230 V mains. It supplies 23 V to a heater, with a current of 20 A. What current is drawn from the supply, in A?
      [T37 shown first: In other words: how much current the transformer pulls in from the wall socket, when it is giving a heater 23 V and 20 A. The wall supply is the 230 V side, which is the input.]
    S38 (idk): idk
    T38: The power drawn from the supply equals the power output. First find the power output: 23 V × 20 A.
      [T38 easier step]
    S39 (what): wdym
    T39: Now, the question again: A 100% efficient transformer is connected to the 230 V mains. It supplies 23 V to a heater, with a current of 20 A. What current is drawn from the supply, in A?
    [screenshot 20-exchange-39-laptop.png] exchange-39
      [T39 shown first: In other words: how much current flows into the transformer from the mains socket. The heater on the other side gets 23 V and 20 A, and the transformer's job is to pass on the same power it takes in.]
    S40 (try): 460 watts
    T40: Check your working and have one more go: A 100% efficient transformer is connected to the 230 V mains. It supplies 23 V to a heater, with a current of 20 A. What current is drawn from the supply, in A?
    S41 (try): 2 amps
    T41: Real transformers are not 100% efficient. In calculations, we assume they are, unless you are told otherwise.
      [T41 shown first: Yes: power output = 23 × 20 = 460 W, so Ip = 460 ÷ 230 = 2 A.]
    S42 (tapped "Next")
    T42: In one line: what happens to the current when a transformer steps up the potential difference, and why?
    [screenshot 21-exchange-42-laptop.png] exchange-42
    S43 (try): current goes down becuase power stays the same
    T43: Last, why transformers matter. In the lesson 'Energy resources and the National Grid', you met the National Grid: the system of cables and transformers that links power stations to homes.
    [counter now "3/4 covered" after T43; AI calls from the site so far: 26, $0.0153]
      [T43 shown first: Yes: your line makes every point.]
    S44 (tapped "Next")
    T44: The cables have resistance, so a current heats them. The power lost as heat is P = I²R. P is the power in watts (W), I the current in amperes (A), and R the resistance in ohms (Ω).
    S45 (tapped "Next")
    T45: The current in a cable is halved. What do you think happens to the power lost as heat?
    [screenshot 22-exchange-45-laptop.png] exchange-45
    S46 (try, tapped the button): it falls to a quarter
    T46: The same power can be sent with a very high potential difference and a small current, or a low potential difference and a large current.
      [T46 shown first: Yes: the current is squared, so half the current gives a quarter of the power lost.]
    S47 (tapped "Next")
    T47: Why do you think electricity is sent along the cables at a very high potential difference?
    S48 (idk): idk
    T48: Power = potential difference × current. For the same power, what does a higher potential difference do to the current?
    [screenshot 23-exchange-48-laptop.png] exchange-48
      [T48 easier step]
    S49 (try): the curent is smaller so less heat is lost
    T49: Step-up transformers at the power station raise the potential difference for the cables. Step-down transformers lower it again for homes.
      [T49 shown first: Yes: for the same power, a very high potential difference means a small current, and a small current wastes much less power as heat.]
    S50 (tapped "Next")
    T50: In one line: why does the National Grid use step-up and step-down transformers?
    [side picture after T50: none; newest in the chat: none]
    S51 (try): reduce power loss in cables
    T51: Now for a short quiz: six questions on the whole lesson. Take your time.
    [screenshot 24-exchange-51-laptop.png] exchange-51
      [T51 shown first: Partly there: your line makes 1 of the 2 points. Still needed: Step-down transformers lower it to 230 V, safe for homes.]
    S52 (tapped "Next")
    T52: Quiz, question 1 of 6: why is a transformer's core made of iron?
    S53 (try): iron is easilly magnetised
    T53: Quiz, question 2 of 6: what supply does a transformer need in order to work?
      [T53 shown first: Yes: iron is used because it is easily magnetised.]
    S54 (try): alternating curent
    T54: Quiz, question 3 of 6: a transformer has 100 turns on its primary coil and 600 on its secondary. The primary potential difference is 12 V. What is the secondary potential difference, in V?
    [screenshot 25-exchange-54-laptop.png] exchange-54
      [T54 shown first: Yes: only AC makes a changing field in the core.]
    S55 (try): 72 volts
    T55: Quiz, question 4 of 6: what does a step-down transformer have?
      [T55 shown first: Yes: Vs = 12 × (600 ÷ 100) = 72 V.]
    S56 (try, tapped the button): fewer turns on the secondary coil
    T56: Quiz, question 5 of 6: a 100% efficient transformer steps 400 V up to 2000 V. The primary current is 5 A. What is the secondary current, in A?
      [T56 shown first: Yes: fewer secondary turns give a smaller output potential difference.]
    S57 (what): wdym
    T57: Have a go at the question: Quiz, question 5 of 6: a 100% efficient transformer steps 400 V up to 2000 V. The primary current is 5 A. What is the secondary current, in A?
    [screenshot 26-exchange-57-laptop.png] exchange-57
      [T57 shown first: The question describes a transformer that takes in 400 V and gives out 2000 V, with 5 A flowing into it. It is asking how much current flows out of the other side, the secondary coil. Because the transformer is 100% efficient, no power is lost, so the power going in equals the power coming out.]
    S58 (try): 1 amp
    T58: Quiz, question 6 of 6: the current in a cable is doubled. How does the power lost as heat change?
      [T58 shown first: Yes: Is = (400 × 5) ÷ 2000 = 1 A.]
    S59 (try, tapped the button): It becomes 4 times bigger
    T59: That's the end of the quiz: you got 6 out of 6.
      [T59 shown first: Yes: P = I²R, so twice the current gives 2² = 4 times the power lost.]
    S60 (tapped "Next")
    T60: The lesson is finished. Tap a button to go on.
    [screenshot 27-exchange-60-laptop.png] exchange-60
      [T60 shown first: Summary, point 1 of 4: The alternating current in the primary coil makes a changing magnetic field in the iron core, and that changing field induces a potential difference across the secondary coil.]
      [T60 shown first: Summary, point 2 of 4: A step-up transformer has more turns on the secondary coil than on the primary, and a step-down transformer has fewer.]
      [T60 shown first: Summary, point 3 of 4: When a transformer steps up the potential difference the current goes down, because the power output equals the power input.]
      [T60 shown first: Summary, point 4 of 4: Step-up transformers raise the potential difference so the current in the cables is small and less energy is lost as heat, and step-down transformers lower it to 230 V for homes.]
    [counter now "4/4 covered" after T60; AI calls from the site so far: 37, $0.0209]
    S61 (closing): ok thx
    T61: You're welcome. Tap "Go to the slides" or "Home" when you are ready.
    S62 (closing, tapped the button): go to the slides
    [S62 left the lesson: the page is no longer the AI lesson (a button such as Home or the slides)]
    [screenshot 28-end-laptop.png] end
    [tutor-side time: 0.9 minutes over 61 exchanges]
