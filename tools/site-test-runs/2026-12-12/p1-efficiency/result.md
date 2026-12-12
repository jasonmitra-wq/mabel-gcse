# Site test: p1-efficiency (lesson, 2026-12-12)

**PASS** · cost $0.0482 (32 tool calls, 30 calls from the site; tutor claude-sonnet-5-5 $0.0193)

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

- T43 [idk-harder, F7] after "no idea" to "Why does efficiency matter?", a new question: "Why does the new one cost less to run?"
- T46-first [own-multi-point, F15] In other words: to name one change that helps a machine waste less of its input energy, and then explain in a few words why that change helps.

## Transcript

    Lesson p1-efficiency (Physics › Energy › Efficiency — useful vs wasted energy).
    [screenshot 01-home-phone.png and 01-home-laptop.png] home
    [screenshot 02-subjects-phone.png and 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-phone.png and 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-lessons-p1-phone.png and 04-lessons-p1-laptop.png] lessons-P1
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! This lesson is about efficiency: how much of the energy put into a machine does the job you want, how to work it out, and how to make machines better at it.
    [screenshot 05-ai-lesson-opening-phone.png and 05-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (tapped "Next")
    T1: First, two quick questions from earlier lessons. Where does the energy a machine wastes usually end up?
    [side picture after T1: none; newest in the chat: none]
    S2 (try): thermal store
    T2: Second: which of these is true about energy?
      [T2 shown first: Yes: it is spread out (dissipated) into the thermal store of the surroundings, warming the air a tiny bit.]
    S3 (what): wdym
    T3: Now, the question again: Second: which of these is true about energy?
    [screenshot 06-exchange-3-phone.png and 06-exchange-3-laptop.png] exchange-3
      [T3 shown first: The tutor is asking you to pick one true statement about energy from a list of options. It wants you to think about what energy does when it moves from one place or form to another, like when a device uses it up or wastes some.]
    S4 (try): cannot be created or destroyed
    T4: Now this lesson. A lamp is supplied with 100 J (joules, the unit of energy) and gives out 20 J as light. The other 80 J warms the lamp and the air around it, and is wasted.
      [T4 shown first: Yes: energy cannot be created or destroyed, only moved from store to store. That rule matters a lot in this lesson.]
    S5 (tapped "Next")
    T5: The energy that does the job you want is called the useful output energy transfer. For the lamp it is the 20 J of light.
    S6 (tapped "Next")
    T6: All the energy supplied to a device is called the total input energy transfer: the useful part and the wasted part added together. For the lamp it is 100 J.
    [screenshot 07-exchange-6-phone.png and 07-exchange-6-laptop.png] exchange-6
    S7 (tapped "Next")
    T7: Efficiency is the share, or fraction, of the energy supplied that is transferred usefully.
    S8 (tapped "Next")
    T8: The equation is: efficiency = useful output energy transfer ÷ total input energy transfer. For the lamp, 20 ÷ 100 = 0.2.
    S9 (tapped "Next")
    T9: Efficiency has no unit, because it is joules divided by joules.
    [screenshot 08-exchange-9-phone.png and 08-exchange-9-laptop.png] exchange-9
    S10 (tapped "Next")
    T10: To give an efficiency as a percentage, multiply by 100: the lamp's 0.2 is 20%.
    S11 (tapped "Next")
    T11: A machine has an efficiency of 0.75. What does that mean?
    S12 (ask): what does transferred mean
    T12: Have a go at the question: A machine has an efficiency of 0.75. What does that mean?
    [screenshot 09-exchange-12-phone.png and 09-exchange-12-laptop.png] exchange-12
      [T12 shown first: Transferred means moved from one place or store to another, such as energy going from a battery into movement or light. So the question is asking about energy that gets moved into the form you want, as opposed to energy that gets moved somewhere you don't want it.]
    S13 (try, tapped the button): 75% of the energy supplied is transferred usefully
    T13: Which of these efficiencies is impossible?
      [T13 shown first: Yes: 0.75 is 75%, so 75% of the energy supplied is transferred usefully, and the other 25% is wasted.]
    S14 (try, tapped the button): 1.2
    T14: An electric heater is close to 100% efficient. In most devices the energy that is not useful ends up heating things; in a heater, heating is the useful job, so almost nothing is lost to waste.
      [T14 shown first: Yes: 1.2 would mean more useful energy out than energy in. Energy cannot be created, so efficiency is never more than 1 (100%).]
    S15 (tapped "Next")
    T15: In one line: what is efficiency?
    [screenshot 10-exchange-15-phone.png and 10-exchange-15-laptop.png] exchange-15
    S16 (what): wdym
    T16: Back to the question: In one line: what is efficiency?
      [T16 shown first: The tutor is asking you to sum up, in just one sentence, what the word "efficiency" means in this topic. Think about a device that is given some energy and how much of that energy ends up doing the job you wanted, then say that in your own words.]
    S17 (idk): not sure
    T17: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [counter now "1/4 covered" after T17; AI calls from the site so far: 10, $0.0069]
      [T17 shown first: No problem. A good line would be: efficiency is the useful output energy divided by the total input energy.]
    [side picture after T17: none; newest in the chat: worked or question card]
    [worked example under T17: buttons seen Show the first step → Next step → Next step; after the last step: Next]
    [screenshot 11-worked-17-phone.png and 11-worked-17-laptop.png] worked-17
    S18 (tapped "Next")
    T18: Your turn. A speaker is supplied with 80 J and gives out 4 J as sound. What is its efficiency, as a percentage?
    [screenshot 12-exchange-18-phone.png and 12-exchange-18-laptop.png] exchange-18
    S19 (idk): dont know
    T19: Divide the useful energy, 4, by the total, 80. Then multiply by 100.
      [T19 easier step]
    S20 (ask): why multiply by 100
    T20: Now, the question again: Your turn. A speaker is supplied with 80 J and gives out 4 J as sound. What is its efficiency, as a percentage?
      [T20 shown first: Dividing 4 by 80 gives a decimal, which is the efficiency as a plain ratio. Multiplying by 100 turns that ratio into a percentage, because a percentage just means "out of 100". The question asked for a percentage, so that last step is needed.]
    S21 (try): 5%
    T21: Power is the energy transferred each second.
    [screenshot 13-exchange-21-phone.png and 13-exchange-21-laptop.png] exchange-21
      [T21 shown first: Yes: 5%. 4 ÷ 80 = 0.05, and 0.05 × 100 = 5%.]
    S22 (tapped "Next")
    T22: Power is measured in watts (W). 1 watt is 1 joule each second.
    S23 (tapped "Next")
    T23: Efficiency can also be worked out from power: efficiency = useful power output ÷ total power input. Power is just energy each second, so this gives the same efficiency as using the energies.
    S24 (tapped "Next")
    T24: An electric motor takes in 10 W of power, and 9 W of that goes into making it turn. What is its efficiency, as a percentage?
    [screenshot 14-exchange-24-phone.png and 14-exchange-24-laptop.png] exchange-24
    S25 (idk): 90%
    T25: Sometimes you know the efficiency and need an energy. Put the numbers into the equation first, then rearrange.
      [T25 shown first: Yes: 90%. 9 ÷ 10 = 0.9, and 0.9 × 100 = 90%.]
    S26 (tapped "Next")
    T26: Here is a worked example. Its steps open one at a time.
    [worked example under T26: buttons seen Show the first step → Next step → Next step → Next step; after the last step: Next]
    [screenshot 15-worked-26-phone.png and 15-worked-26-laptop.png] worked-26
    S27 (tapped "Next")
    T27: A motor has an efficiency of 0.6. It is supplied with 500 J. How much energy does it transfer usefully, in joules?
    [screenshot 16-exchange-27-phone.png and 16-exchange-27-laptop.png] exchange-27
    S28 (try): 300 j
    T28: To use a percentage in the equation, change it back to a decimal first by dividing by 100. 80% is 0.8.
      [T28 shown first: Yes: 300 J. 0.6 = useful ÷ 500, so useful = 0.6 × 500 = 300 J.]
    S29 (tapped "Next")
    T29: Finding the total input is harder, because the unknown is on the bottom. Here is a worked example; its steps open one at a time.
    [worked example under T29: buttons seen Show the first step → Next step → Next step → Next step; after the last step: Next]
    [screenshot 17-worked-29-phone.png and 17-worked-29-laptop.png] worked-29
    S30 (tapped "Next")
    T30: A motor is 80% efficient and transfers 400 J usefully. What is the total input energy, in joules?
    [screenshot 18-exchange-30-phone.png and 18-exchange-30-laptop.png] exchange-30
    S31 (idk): not sure
    T31: Change 80% to 0.8. Put the numbers in: 0.8 = 400 ÷ total. Then total = 400 ÷ 0.8.
      [T31 easier step]
    S32 (try): 500 j
    T32: In one line: how do you find the useful output energy if you know the efficiency and the total input energy?
      [T32 shown first: Yes: 500 J. 0.8 = 400 ÷ total, so total = 400 ÷ 0.8 = 500 J.]
    S33 (try): multiply by eficiency
    T33: To compare two devices, work out the efficiency of each one. The one with the higher efficiency wastes less of the energy it is given.
    [screenshot 19-exchange-33-phone.png and 19-exchange-33-laptop.png] exchange-33
    [counter now "2/4 covered" after T33; AI calls from the site so far: 14, $0.0102]
      [T33 shown first: Yes: your line makes the point.]
    S34 (tapped "Next")
    T34: Old-style bulbs are called incandescent bulbs: a thin wire inside glows white hot. Most of their energy heats the room instead of making light.
    S35 (tapped "Next")
    T35: Modern bulbs are called LEDs. Given the same energy, an LED gives out much more light than an incandescent bulb, so LEDs are more efficient.
    S36 (tapped "Next")
    T36: Motor A takes in 200 W and gives out 150 W usefully. Motor B takes in 500 W and gives out 300 W usefully. Which is more efficient?
    [screenshot 20-exchange-36-phone.png and 20-exchange-36-laptop.png] exchange-36
    S37 (try): motor a it wastes a smaller share
    T37: Which is likely to be more efficient, a petrol engine or an electric motor?
      [T37 shown first: Yes: A is 150 ÷ 200 = 0.75, and B is 300 ÷ 500 = 0.6. A wastes a smaller share of its input.]
    S38 (try): the electric motor less wasted
    T38: In one line: how do you decide which of two devices is more efficient?
      [T38 shown first: Yes: the petrol engine wastes most of its fuel's energy heating the engine and exhaust, so the electric motor transfers a bigger share usefully.]
    S39 (try): work out eficiency of each
    T39: Lubrication, putting oil between moving parts, reduces friction, so less energy is wasted by heating, and the machine becomes more efficient.
    [screenshot 21-exchange-39-phone.png and 21-exchange-39-laptop.png] exchange-39
    [counter now "3/4 covered" after T39; AI calls from the site so far: 20, $0.0115]
      [T39 shown first: Your line doesn't make the point yet. A good line says: work out each efficiency and pick the higher one.]
    S40 (tapped "Next")
    T40: Insulating hot parts, by wrapping them in a material that slows energy escaping, also helps: a jacket round a boiler means less energy is wasted.
    S41 (tapped "Next")
    T41: Swapping in better parts helps too, like LEDs instead of incandescent bulbs.
    S42 (tapped "Next")
    T42: Why does efficiency matter? Every joule supplied has to come from somewhere, often from fuel burned in a power station.
    [screenshot 22-exchange-42-phone.png and 22-exchange-42-laptop.png] exchange-42
    S43 (idk): no idea
    T43: A family swaps an old fridge for a more efficient one that keeps food just as cold. Why does the new one cost less to run?
    S44 (what): wdym
    T44: Have a go at the question: A family swaps an old fridge for a more efficient one that keeps food just as cold. Why does the new one cost less to run?
      [T44 shown first: In other words: to think about how much electricity each fridge takes in to do the same job. Both keep food equally cold, so the useful output is the same. What differs is how much input energy each one needs, and why a more efficient fridge needs different amounts.]
    S45 (try): wastes less electricty
    T45: In one line: give one way to make a machine more efficient, and say why it works.
    [screenshot 23-exchange-45-phone.png and 23-exchange-45-laptop.png] exchange-45
      [T45 shown first: Yes: less is wasted, so less has to be supplied for the same cooling, and the family pays for less electricity.]
    S46 (what): wdym
    T46: Back to the question: In one line: give one way to make a machine more efficient, and say why it works.
      [T46 shown first: In other words: to name one change that helps a machine waste less of its input energy, and then explain in a few words why that change helps. You only need one idea and a short reason for it, all in a single line.]
    [side picture after T46: none; newest in the chat: none]
    S47 (try): lubricate it less friction
    T47: Now for a short quiz: six questions on the whole lesson. Take your time.
      [T47 shown first: Partly there: your line makes 1 of the 2 points. Still needed: so less energy is wasted.]
    S48 (tapped "Next")
    T48: Quiz, question 1 of 6: a device takes in 300 J and transfers 240 J usefully. What is its efficiency, as a percentage?
    [screenshot 24-exchange-48-phone.png and 24-exchange-48-laptop.png] exchange-48
    S49 (try): 80 percent
    T49: Quiz, question 2 of 6: what unit does efficiency have?
      [T49 shown first: Yes: 240 ÷ 300 = 0.8, which is 80%.]
    S50 (try, tapped the button): None
    T50: Quiz, question 3 of 6: a motor has a total power input of 50 W and a useful power output of 20 W. What is its efficiency, as a percentage?
      [T50 shown first: Yes: none. It is joules divided by joules (or watts by watts).]
    S51 (idk): idk
    T51: Quiz, question 4 of 6: a motor has an efficiency of 0.25 and is supplied with 800 J. How much energy does it transfer usefully, in joules?
    [screenshot 25-exchange-51-phone.png and 25-exchange-51-laptop.png] exchange-51
      [T51 shown first: 20 ÷ 50 = 0.4, which is 40%.]
    S52 (try): 200 joules
    T52: Quiz, question 5 of 6: which kind of bulb is more efficient at making light?
      [T52 shown first: Yes: useful = 0.25 × 800 = 200 J.]
    S53 (try, tapped the button): An LED
    T53: Quiz, question 6 of 6: someone gets an efficiency of 1.6. What did they most likely do?
      [T53 shown first: Yes: an LED gives out more light from the same energy.]
    S54 (idk): idk
    T54: That's the end of the quiz: you got 4 out of 6.
    [screenshot 26-exchange-54-phone.png and 26-exchange-54-laptop.png] exchange-54
      [T54 shown first: OK. An answer over 1 means the division was the wrong way round: useful output goes on top.]
    S55 (tapped "Next")
    T55: The lesson is finished. Tap a button to go on.
      [T55 shown first: Summary, point 1 of 4: Efficiency is the useful output energy divided by the total input energy.]
      [T55 shown first: Summary, point 2 of 4: Multiply the efficiency, as a decimal, by the total input energy.]
      [T55 shown first: Summary, point 3 of 4: Work out the efficiency of each device, and the higher one is more efficient.]
      [T55 shown first: Summary, point 4 of 4: Lubricate the moving parts, which reduces friction, so less energy is wasted by heating.]
    [counter now "4/4 covered" after T55; AI calls from the site so far: 30, $0.0198]
    S56 (closing): ok thx
    T56: You're welcome. Tap "Go to the slides" or "Home" when you are ready.
    S57 (closing, tapped the button): go to the slides
    [S57 left the lesson: the page is no longer the AI lesson (a button such as Home or the slides)]
    [screenshot 27-end-phone.png and 27-end-laptop.png] end
    [tutor-side time: 0.7 minutes over 56 exchanges]
