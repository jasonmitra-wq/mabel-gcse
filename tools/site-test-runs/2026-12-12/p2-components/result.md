# Site test: p2-components (lesson, 2026-12-12)

**PASS** · cost $0.0606 (44 tool calls, 29 calls from the site; tutor claude-sonnet-5-5 $0.0199)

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

    Lesson p2-components (Physics › Electricity › Components — symbols, thermistors and LDRs).
    [screenshot 01-home-phone.png and 01-home-laptop.png] home
    [screenshot 02-subjects-phone.png and 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-phone.png and 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-quick-check-offer-phone.png and 04-quick-check-offer-laptop.png] quick-check-offer
    [the quick check is offered on its own screen] tapped "Not now: show the lessons"
    [screenshot 05-lessons-p2-phone.png and 05-lessons-p2-laptop.png] lessons-P2
    [screenshot 06-earlier-words-card-phone.png and 06-earlier-words-card-laptop.png] earlier-words-card
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! In this lesson you will learn how circuits are drawn, and meet two components whose resistance changes: one with how hot it is, and one with light.
    [screenshot 07-ai-lesson-opening-phone.png and 07-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (tapped "Next")
    T1: First, three quick questions from the last lesson, on current and resistance. What is electric current?
    [side picture after T1: none; newest in the chat: none]
    S2 (idk): idk
    T2: Current is about how much charge flows past a point each second. Which button says how fast the charge flows?
      [T2 easier step]
    S3 (try, tapped the button): the rate of flow of charge
    T3: Second: for the same potential difference, what does a bigger resistance do to the current?
    [screenshot 08-exchange-3-phone.png and 08-exchange-3-laptop.png] exchange-3
      [T3 shown first: Yes: current is the rate of flow of charge, measured in amperes.]
    S4 (try, tapped the button): it makes the current smaller
    T4: Third: why does a filament lamp's I-V graph curve?
      [T4 shown first: Yes: a bigger resistance makes the current smaller, and a smaller resistance makes it bigger. You will need that later in this lesson.]
    S5 (try): its resistence increases as it gets hotter
    T5: Now, this lesson. People draw circuits so that anyone can build them. Instead of drawing a real lamp or meter, they use simple shapes that everyone agrees on, called circuit symbols.
      [T5 shown first: Yes: as the filament gets hotter, its resistance increases, so each extra volt adds less current than the one before.]
    S6 (tapped "Next")
    T6: A drawing of a circuit made from circuit symbols, with straight lines for the wires, is called a circuit diagram.
    [screenshot 09-exchange-6-phone.png and 09-exchange-6-laptop.png] exchange-6
    S7 (tapped "Next")
    T7: Here is a chart of the first symbols. Keep it in view: the next messages go through them one at a time.
    [side picture after T7: "Circuit symbols: cell, battery, switches, lamp, resistor and the two meters."; newest in the chat: picture "Circuit symbols: cell, battery, switches, lamp, resistor and the two meters."]
    S8 (tapped "Next")
    T8: A cell, the part that pushes charge round a circuit, is drawn as a long thin line next to a short thick one. A lamp is a circle with a cross in it.
    S9 (tapped "Next")
    T9: Two or more cells joined together are called a battery, drawn as two or more cell symbols side by side.
    [screenshot 10-exchange-9-phone.png and 10-exchange-9-laptop.png] exchange-9
    S10 (tapped "Next")
    T10: Which symbol is a long thin line next to a short thick one?
    S11 (try, tapped the button): a cell
    T11: A resistor, a part that makes it harder for current to flow, is drawn as a small rectangle.
    [diagram shown in the conversation under T11: "Circuit symbols: cell, battery, switches, lamp, resistor and the two meters."]
    [screenshot 11-diagram-11-phone.png and 11-diagram-11-laptop.png] diagram-11
      [T11 shown first: Yes: a cell.]
    S12 (tapped "Next")
    T12: A switch, which opens or closes a gap in the circuit, is drawn open, with a gap, or closed, with no gap. When it is closed, current flows; when it is open, no current flows.
    [screenshot 12-exchange-12-phone.png and 12-exchange-12-laptop.png] exchange-12
    S13 (tapped "Next")
    T13: To read a circuit diagram, follow the wire from one side of the cell round to the other. Components joined one after another in a single loop are in series, and the same current flows through each of them.
    S14 (tapped "Next")
    T14: If the wire splits, the circuit has branches: separate paths for the current. Components on separate branches are in parallel.
    S15 (tapped "Next")
    T15: In a torch, a cell, a switch and a lamp make one loop with no branches. Are the switch and the lamp in series or in parallel?
    [screenshot 13-exchange-15-phone.png and 13-exchange-15-laptop.png] exchange-15
    S16 (try, tapped the button): in series
    T16: An ammeter, the meter that measures the current, is a circle with A in it. It goes in series, in the loop with the other parts.
      [T16 shown first: Yes: in series, so the same current flows through the switch and the lamp.]
    S17 (tapped "Next")
    T17: A voltmeter, the meter that measures the potential difference across a component, is a circle with V in it. It goes in parallel: across the component, on its own short branch.
    S18 (tapped "Next")
    T18: Which meter measures the current?
    [screenshot 14-exchange-18-phone.png and 14-exchange-18-laptop.png] exchange-18
    S19 (idk): idk
    T19: Current is measured in amperes. Which meter has the letter for amperes?
      [T19 easier step]
    S20 (try): the ammeter
    T20: Here is a second chart, with four more symbols to meet.
    [diagram shown in the conversation under T20: "More symbols: diode, LED, variable resistor and fuse."]
    [screenshot 15-diagram-20-phone.png and 15-diagram-20-laptop.png] diagram-20
      [T20 shown first: Yes: the ammeter, a circle with A in it.]
    [side picture after T20: "More symbols: diode, LED, variable resistor and fuse."; newest in the chat: picture "More symbols: diode, LED, variable resistor and fuse."]
    S21 (tapped "Next")
    T21: A diode, a component that lets current flow in one direction only, is drawn as a triangle pointing the way the current can flow, with a bar across its tip.
    [screenshot 16-exchange-21-phone.png and 16-exchange-21-laptop.png] exchange-21
    S22 (tapped "Next")
    T22: A diode with two arrows coming out of it is a light-emitting diode (LED), a diode that gives out light.
    S23 (tapped "Next")
    T23: A variable resistor, a resistor whose resistance can be changed, is drawn as a resistor with an arrow through it.
    S24 (tapped "Next")
    T24: A fuse, a safety part that melts and breaks the circuit if the current gets too big, is drawn as a rectangle with a line through it.
    [screenshot 17-exchange-24-phone.png and 17-exchange-24-laptop.png] exchange-24
    S25 (tapped "Next")
    T25: Which symbol is a resistor with an arrow through it?
    S26 (try, tapped the button): a variable resistor
    T26: Predict first: answer the question in the box below. Then tap Draw it another way to test your answer. Tap Next when you are done.
    [widget 1 in the chat, under the message "Predict first: answer the question in the box below. Then ta"]
    [check] OK: each widget appears once, under its own message — 1 widget(s)
    [predict-first widget's prediction first has text after T26: "PREDICT FIRST"]
    [screenshot 18-widget-26-phone.png and 18-widget-26-laptop.png] widget-26
      [T26 shown first: Yes: a variable resistor. The arrow shows that its resistance can be changed.]
    [side picture after T26: none; newest in the chat: widget]
    [widget under T26: prediction "Two circuit diagrams show the same cell, switch, lamp and ammeter joined in one " tapped; then shown: yes, ammeters 1, controls Draw it another way; "Now explain it" before a control was used: no, after: yes]
    [widget text under T26: PREDICT FIRST Two circuit diagrams show the same cell, switch, lamp and ammeter joined in one loop. In one, the lamp is drawn on the right; in the other, on the left. What can you say? The lamp drawn nearer the cell gets more current The lamp drawn on the right is brighter They are different circuits They are the same circuit Now test your prediction. Tap Draw it another way, and watch the ammeter and the lamp. They are the same circuit. The parts moved on the page, but the ammeter reading and the lamp did not change. lamp A 0.21 A switch Draw it another way Ammeter: 0.21 A NOW EXPLAIN IT In one line: why do you think the two drawings are the same circuit? Check my line cell switch lamp ammeter]
    [check] OK: predict-first widget 1 works and matches its words — opened after the prediction true; ammeters 1 (words: -); controls match true; prediction first true
    [screenshot 19-widget-26-phone.png and 19-widget-26-laptop.png] widget-26
    S27 (tapped "Next")
    T27: In one line: how can you tell whether two components are in series or in parallel?
    [screenshot 20-exchange-27-phone.png and 20-exchange-27-laptop.png] exchange-27
    S28 (try): single loop or branched
    T28: What does a diode do?
      [T28 shown first: Yes: your line makes every point.]
    S29 (ask): only the led gives light
    T29: In the last lesson, the filament lamp and the diode did not keep a fixed resistance. Two more components change their resistance because of the world around them: one reacts to temperature, how hot it is, and one reacts to light.
    [counter now "1/4 covered" after T29; AI calls from the site so far: 8, $0.0014]
      [T29 shown first: Not quite: a diode lets current flow in one direction only. A diode that also gives out light is an LED.]
    S30 (tapped "Next")
    T30: The first is the thermistor, a component whose resistance depends on its temperature.
    [screenshot 21-exchange-30-phone.png and 21-exchange-30-laptop.png] exchange-30
    S31 (tapped "Next")
    T31: Have a guess: as a thermistor gets warmer, what do you think happens to its resistance?
    S32 (try, tapped the button): it goes down
    T32: The graph shows it: the hotter the thermistor, the lower its resistance. When it cools, its resistance goes back up.
      [T32 shown first: Yes: as a thermistor gets warmer, its resistance goes down.]
    [side picture after T32: "A thermistor: hotter means lower resistance."; newest in the chat: picture "A thermistor: hotter means lower resistance."]
    S33 (tapped "Next")
    T33: A thermistor has the same potential difference across it all the time. It warms up. What happens to the current through it?
    [screenshot 22-exchange-33-phone.png and 22-exchange-33-laptop.png] exchange-33
    S34 (try, tapped the button): it goes up
    T34: A thermistor makes a good temperature sensor, a part that detects a change around it.
      [T34 shown first: Yes. Its resistance falls, and a smaller resistance makes the current bigger.]
    S35 (tapped "Next")
    T35: In a thermostat, the control that keeps a room or an oven at a set temperature, a thermistor senses how warm it is.
    S36 (tapped "Next")
    T36: When the room warms, the thermistor's resistance falls and the current through it rises. The thermostat's circuit detects that bigger current and switches the heater off. When the room cools, the current falls and the heater comes back on.
    [screenshot 23-exchange-36-phone.png and 23-exchange-36-laptop.png] exchange-36
    S37 (tapped "Next")
    T37: A thermistor cools down. What happens to its resistance?
    S38 (idk, tapped the button): it goes up
    T38: The thermistor's symbol is a resistor with a diagonal line through it that ends in a short flat tail.
      [T38 shown first: Yes: a cooler thermistor has a higher resistance.]
    [side picture after T38: "The resistor symbol, and the thermistor symbol beside it."; newest in the chat: picture "The resistor symbol, and the thermistor symbol beside it."]
    S39 (tapped "Next")
    T39: In one line: what does a thermistor do, and what is it used for?
    [screenshot 24-exchange-39-phone.png and 24-exchange-39-laptop.png] exchange-39
    S40 (try): resistence changes with temprature
    T40: Which symbol is a diode with two arrows coming out of it?
      [T40 shown first: Your line doesn't make the points yet. A good line says: as it gets hotter, its resistance decreases. It senses temperature, for example in a thermostat.]
    S41 (idk, tapped the button): an led
    T41: Some street lights come on by themselves as it gets dark. They use a light-dependent resistor, or LDR, a component whose resistance depends on the light falling on it.
    [counter now "2/4 covered" after T41; AI calls from the site so far: 10, $0.0019]
      [T41 shown first: Yes: an LED, a diode that gives out light. The arrows show the light coming out.]
    [side picture after T41: none; newest in the chat: picture "The resistor symbol, and the thermistor symbol beside it."]
    S42 (tapped "Next")
    T42: Light intensity means how bright the light falling on something is.
    [screenshot 25-exchange-42-phone.png and 25-exchange-42-laptop.png] exchange-42
    S43 (tapped "Next")
    T43: Have a guess: as the light on an LDR gets brighter, what do you think happens to its resistance?
    S44 (what): wdym
    T44: Now, the question again: Have a guess: as the light on an LDR gets brighter, what do you think happens to its resistance?
      [T44 shown first: In other words: an LDR, a part that reacts to light. Imagine shining a torch on it, then making the light stronger and stronger.]
    S45 (try, tapped the button): it goes down
    T45: Tap LDR below, then slide the light from dark to bright and watch the resistance and the current. Then try the thermistor with the temperature. Tap Next when you are done.
    [screenshot 26-exchange-45-phone.png and 26-exchange-45-laptop.png] exchange-45
      [T45 shown first: Noted. Now test your guess.]
    [side picture after T45: none; newest in the chat: widget]
    [widget under T45: prediction "" tapped; then shown: yes, ammeters 0, controls Thermistor, LDR; "Now explain it" before a control was used: no, after: no]
    [widget text under T45: Thermistor LDR Light intensity (0 is dark, 100 is bright): 10 Potential difference: 6 V Resistance: 2,381 Ω Current: 0.0025 A thermistor LDR temperature light intensity]
    [check] OK: predict-first widget 2 works and matches its words — opened after the prediction true; ammeters 0 (words: -); controls match true; prediction first true
    [screenshot 27-widget-45-phone.png and 27-widget-45-laptop.png] widget-45
    S46 (tapped "Next")
    T46: The graph shows what you saw: in the dark, an LDR's resistance is high, and it falls as the light intensity rises.
    [side picture after T46: "An LDR: brighter light means lower resistance."; newest in the chat: picture "An LDR: brighter light means lower resistance."]
    S47 (tapped "Next")
    T47: Which component would you use to switch a fan on when a room gets too hot?
    S48 (try, tapped the button): a thermistor
    T48: In an automatic street light, as evening comes the LDR's resistance rises; the circuit detects that change and switches the light on. In the morning, the resistance falls and the light switches off.
    [diagram shown in the conversation under T48: "An LDR: brighter light means lower resistance."]
    [screenshot 28-diagram-48-phone.png and 28-diagram-48-laptop.png] diagram-48
    [screenshot 29-exchange-48-phone.png and 29-exchange-48-laptop.png] exchange-48
      [T48 shown first: Yes: a thermistor, because it senses temperature.]
    S49 (tapped "Next")
    T49: An LDR and a thermistor are easy to mix up. Remember what each one senses: an LDR responds to light, a thermistor to temperature.
    S50 (tapped "Next")
    T50: The symbol for an LDR is a resistor in a circle, with two arrows pointing in to show light falling on it.
    [side picture after T50: "The resistor symbol, and the LDR symbol beside it."; newest in the chat: picture "The resistor symbol, and the LDR symbol beside it."]
    S51 (tapped "Next")
    T51: In one line: what does an LDR do, and how is it different from a thermistor?
    [screenshot 30-exchange-51-phone.png and 30-exchange-51-laptop.png] exchange-51
    S52 (try): ldr senses light thermistor senses temprature
    T52: In a circuit diagram, which symbol is a resistor in a circle with two arrows pointing in?
      [T52 shown first: Partly there: your line makes 1 of the 2 points. Still needed: brighter light means a lower resistance.]
    S53 (idk, tapped the button): an ldr
    T53: You can measure how a thermistor's resistance changes with temperature in class. It works the same way as for any component: measure the current and the potential difference, then find the resistance.
    [counter now "3/4 covered" after T53; AI calls from the site so far: 14, $0.0060]
      [T53 shown first: Yes: an LDR. The arrows point in, to show light falling on it.]
    [side picture after T53: none; newest in the chat: picture "The resistor symbol, and the LDR symbol beside it."]
    S54 (tapped "Next")
    T54: Before the practical, a quick check. Where does the voltmeter go when you test a component?
    [screenshot 31-exchange-54-phone.png and 31-exchange-54-laptop.png] exchange-54
    S55 (ask): whats in parallel
    T55: Have a go at the question: Before the practical, a quick check. Where does the voltmeter go when you test a component?
      [T55 shown first: Components in parallel are on separate branches of a circuit, side by side, so the current can split and go down different paths. This is different from series, where everything sits on one single path. To tell which is which, follow the wire round from one side of the cell to the other and see whether it splits.]
    S56 (idk): idk
    T56: The voltmeter measures the potential difference across one component. Does that need it in the loop, or on its own branch beside the component?
      [T56 easier step]
    S57 (try, tapped the button): in parallel across the component
    T57: And why does the ammeter go in series with the thermistor?
    [screenshot 32-exchange-57-phone.png and 32-exchange-57-laptop.png] exchange-57
      [T57 shown first: Yes: in parallel across the component, to measure the potential difference across it.]
    S58 (try): so the same curent flows through both
    T58: Here is the circuit: the cell, a switch and an ammeter in one loop with the thermistor, all in series, and a voltmeter in parallel across the thermistor, on its own short branch.
      [T58 shown first: Yes: in series, the same current flows through the ammeter and the thermistor, so the ammeter reads the thermistor's current.]
    [side picture after T58: "Testing a thermistor: ammeter in series, voltmeter in parallel across it."; newest in the chat: picture "Testing a thermistor: ammeter in series, voltmeter in parallel across it."]
    S59 (tapped "Next")
    T59: When you draw a circuit diagram yourself, use the correct symbol for every part, draw the wires as straight lines, and leave no gap where two wires should join: a gap means the circuit is broken there.
    S60 (tapped "Next")
    T60: A student draws the ammeter in this circuit as a circle with V in it. What is wrong?
    [screenshot 33-exchange-60-phone.png and 33-exchange-60-laptop.png] exchange-60
    S61 (idk): idk
    T61: Every part needs its correct symbol. Which letter goes in the ammeter's circle?
      [T61 easier step]
    S62 (try): a circle with a in it
    T62: Put the thermistor in a beaker of water and measure the water's temperature with a thermometer. Record the current and the potential difference. Then change the temperature, for example by adding hot water (carefully), and repeat.
      [T62 shown first: Yes: a circle with V in it is a voltmeter. The ammeter is a circle with A in it.]
    S63 (tapped "Next")
    T63: How would you test an LDR instead?
    [screenshot 34-exchange-63-phone.png and 34-exchange-63-laptop.png] exchange-63
    S64 (what): wdym
    T64: Back to the question: How would you test an LDR instead?
      [T64 shown first: Testing an LDR means setting up the same circuit you used for the thermistor, but this time asking what you would change to see its resistance change. The thermistor reacts to temperature, so you changed that.]
    S65 (idk): no idea
    T65: An LDR reacts to light. What would you change around it?
      [T65 easier step]
    S66 (idk): idk
    T66: From the last lesson: V = I R, potential difference = current × resistance. V is the potential difference in volts (V), I is the current in amperes (A) and R is the resistance in ohms (Ω).
    [screenshot 35-exchange-66-phone.png and 35-exchange-66-laptop.png] exchange-66
      [T66 shown first: No problem. Change the light on the LDR, for example by moving a lamp closer, and record the readings each time.]
    S67 (tapped "Next")
    T67: To find the resistance at each reading, divide the potential difference by the current: R = V ÷ I.
    S68 (tapped "Next")
    T68: Here is a worked example. Tap "Show the first step" under it to see how it is done, one step at a time. Use a calculator for the division.
    [side picture after T68: none; newest in the chat: worked or question card]
    [worked example under T68: buttons seen Show the first step → Next step → Next step → Next step; after the last step: Next]
    [screenshot 36-worked-68-phone.png and 36-worked-68-laptop.png] worked-68
    S69 (tapped "Next")
    T69: And here is the same thermistor after the water is heated. Tap "Show the first step" under it.
    [screenshot 37-exchange-69-phone.png and 37-exchange-69-laptop.png] exchange-69
    [worked example under T69: buttons seen Show the first step → Next step → Next step; after the last step: Next]
    [screenshot 38-worked-69-phone.png and 38-worked-69-laptop.png] worked-69
    S70 (tapped "Next")
    T70: Your turn. In the practical, the voltmeter reads 6 V and the ammeter reads 0.05 A. What is the thermistor's resistance, in ohms?
    S71 (try): 120 ohms
    T71: When you have all your readings, plot a graph: the temperature (or the light intensity) along the bottom, and the resistance up the side. For both sensors the graph is a downward curve.
      [T71 shown first: Yes: 120 Ω. R = V ÷ I = 6 ÷ 0.05 = 120.]
    S72 (tapped "Next")
    T72: In one line: how do you find how a thermistor's resistance changes with temperature?
    [screenshot 39-exchange-72-phone.png and 39-exchange-72-laptop.png] exchange-72
    S73 (idk): idk
    T73: Why do you put the thermistor in water for this test?
      [T73 shown first: A good line would be: ammeter in series and voltmeter in parallel across it; change the temperature and work out V ÷ I each time.]
    S74 (idk): idk
    T74: The test is about how the resistance changes with temperature. What does the water let you control?
      [T74 easier step]
    S75 (idk, tapped the button): so you can set and measure its temperature
    T75: To finish, a short quiz on the whole lesson: 7 questions.
    [screenshot 40-exchange-75-phone.png and 40-exchange-75-laptop.png] exchange-75
      [T75 shown first: Yes: the water lets you set the thermistor's temperature and measure the temperature with a thermometer.]
    S76 (tapped "Next")
    T76: Quiz, question 1 of 7: How is a battery drawn in a circuit diagram?
    S77 (idk): idk
    T77: Quiz, question 2 of 7: Which symbol is a fuse?
      [T77 shown first: OK. A battery is two or more cells side by side.]
    S78 (try): rectangle with a line through it
    T78: Quiz, question 3 of 7: Components on separate branches of a circuit are…
    [screenshot 41-exchange-78-phone.png and 41-exchange-78-laptop.png] exchange-78
      [T78 shown first: Yes. A fuse is a rectangle with a line through it.]
    S79 (try, tapped the button): in parallel
    T79: Quiz, question 4 of 7: What happens to the resistance of a thermistor as it cools down?
      [T79 shown first: Yes. Separate branches are in parallel.]
    S80 (try, tapped the button): it increases
    T80: Quiz, question 5 of 7: What happens to the resistance of an LDR as the light gets brighter?
      [T80 shown first: Yes. As a thermistor cools, its resistance increases.]
    S81 (try): it decreses
    T81: Quiz, question 6 of 7: Which is a good use for a thermistor?
    [screenshot 42-exchange-81-phone.png and 42-exchange-81-laptop.png] exchange-81
      [T81 shown first: Yes. As the light gets brighter, an LDR's resistance decreases.]
    S82 (try, tapped the button): in a thermostat
    T82: Quiz, question 7 of 7: a thermistor has 12 V across it and a current of 0.004 A through it. What is its resistance, in ohms?
      [T82 shown first: Yes. A thermistor senses temperature, so it suits a thermostat.]
    S83 (what): wdym
    T83: Now, the question again: Quiz, question 7 of 7: a thermistor has 12 V across it and a current of 0.004 A through it. What is its resistance, in ohms?
      [T83 shown first: In other words: to work out how much a thermistor holds back the current, which is its resistance, in ohms. You're told the potential difference across it (12 V) and the current flowing through it (0. 004 A). In the lesson, you find resistance by using those two readings together, just as you would for any component.]
    S84 (idk): idk
    T84: That's the end of the quiz: you got 5 out of 7.
    [screenshot 43-exchange-84-phone.png and 43-exchange-84-laptop.png] exchange-84
      [T84 shown first: The resistance is 3000 Ω: R = V ÷ I = 12 ÷ 0.004 = 3000.]
    [side picture after T84: none; newest in the chat: none]
    S85 (tapped "Next")
    T85: You have finished this lesson: circuit symbols, thermistors, LDRs, and how to test them.
      [T85 shown first: Summary, point 1 of 4: In series they are one after another in a single loop; in parallel they are on separate branches.]
      [T85 shown first: Summary, point 2 of 4: As a thermistor gets hotter, its resistance decreases, so it can sense temperature, for example in a thermostat.]
      [T85 shown first: Summary, point 3 of 4: Brighter light means a lower resistance; an LDR senses light, and a thermistor senses temperature.]
      [T85 shown first: Summary, point 4 of 4: Ammeter in series and voltmeter in parallel across it; change the temperature and work out V ÷ I each time.]
    [counter now "4/4 covered" after T85; AI calls from the site so far: 29, $0.0204]
    S86 (closing): ok thx
    T86: You're welcome. Tap "Go to the slides" or "Home" when you are ready.
    S87 (closing, tapped the button): go to the slides
    [S87 left the lesson: the page is no longer the AI lesson (a button such as Home or the slides)]
    [screenshot 44-end-phone.png and 44-end-laptop.png] end
    [tutor-side time: 0.6 minutes over 86 exchanges]
