# Site test: p5-moments (lesson, 2026-12-17)

**PASS** · cost $0.0343 (26 tool calls, 14 calls from the site; tutor claude-sonnet-5-5 $0.0099)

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

    Lesson p5-moments (Physics › Forces › Moments, levers and gears).
    [screenshot 01-home-laptop.png] home
    [screenshot 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-lessons-p5-laptop.png] lessons-P5
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! This lesson is about forces that make things turn.
    [screenshot 05-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (tapped "Next")
    T1: First, two quick questions from the last lesson. A force of 8 N stretches a spring by 0.04 m. What is its spring constant?
    [side picture after T1: none; newest in the chat: none]
    S2 (try, tapped the button): 200 n/m
    T2: Second: which kind of deformation leaves an object changed for good?
      [T2 shown first: Yes: spring constant = force ÷ extension = 8 ÷ 0.04 = 200 N/m.]
    S3 (try, tapped the button): inelastic deformation
    T3: Now this lesson. A force can make an object turn, or rotate. Pushing a door open, turning a nut with a spanner and riding a see-saw all use forces that cause rotation.
    [screenshot 06-exchange-3-laptop.png] exchange-3
      [T3 shown first: Yes: after inelastic deformation, the object does not go back to its first shape.]
    S4 (tapped "Next")
    T4: The fixed point that an object turns about is called the pivot. For a door, it is the hinge.
    S5 (tapped "Next")
    T5: The turning effect of a force is called the moment of the force.
    S6 (tapped "Next")
    T6: The equation is M = F d: moment = force × distance. M is the moment in newton-metres (Nm), F is the force in newtons (N), the unit of force, and d is the distance from the pivot in metres (m).
    [screenshot 07-exchange-6-laptop.png] exchange-6
    S7 (tapped "Next")
    T7: The distance d is measured from the pivot to the line the force acts along, meeting that line at right angles. This is called the perpendicular distance.
    S8 (tapped "Next")
    T8: If you push a door at right angles to it, d is simply the distance from the hinge to where you push. Pushing at a slant makes the perpendicular distance shorter, so the moment is smaller.
    [side picture after T8: "Pushing a door with 20 N, 0.8 m from the hinge, gives a moment of 16 Nm."; newest in the chat: picture "Pushing a door with 20 N, 0.8 m from the hinge, gives a moment of 16 Nm."]
    S9 (tapped "Next")
    T9: A bigger force, or the same force further from the pivot, gives a bigger moment.
    [screenshot 08-exchange-9-laptop.png] exchange-9
    S10 (tapped "Next")
    T10: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [side picture after T10: none; newest in the chat: worked or question card]
    [worked example under T10: buttons seen Show the first step → Next step → Next step; after the last step: Next]
    [screenshot 09-worked-10-laptop.png] worked-10
    S11 (tapped "Next")
    T11: Your turn. A spanner is pushed with 50 N, 25 cm from the nut, which is the pivot. What is the moment, in Nm? (100 cm = 1 m.)
    S12 (ask): is 25cm the perpendicular distance
    T12: Now, the question again: Your turn. A spanner is pushed with 50 N, 25 cm from the nut, which is the pivot. What is the moment, in Nm? (100 cm = 1 m.)
    [diagram shown in the conversation under T12: "Pushing a door with 20 N, 0.8 m from the hinge, gives a moment of 16 Nm."]
    [screenshot 10-diagram-12-laptop.png] diagram-12
    [screenshot 11-exchange-12-laptop.png] exchange-12
      [T12 shown first: In this spanner problem, the 25 cm is the distance from the nut (the pivot) to where you push, so that is the distance d in the equation. The lesson only needs it as given here, because the force is pushed straight across the spanner.]
    S13 (idk): not sure
    T13: Change 25 cm into metres first: 100 cm = 1 m. Then M = F d.
      [T13 easier step]
    S14 (try): 0.25 m
    T14: Check your working and have one more go: Your turn. A spanner is pushed with 50 N, 25 cm from the nut, which is the pivot. What is the moment, in Nm? (100 cm = 1 m.)
    S15 (try): 12.5 nm
    T15: A nut is stuck. You can push no harder. Which change gives a bigger moment?
    [screenshot 12-exchange-15-laptop.png] exchange-15
      [T15 shown first: Yes: 25 cm = 0.25 m, and M = 50 × 0.25 = 12.5 Nm.]
    S16 (try, tapped the button): use a longer spanner and push at its end
    T16: In one line: what is the moment of a force?
      [T16 shown first: Yes: the same force further from the pivot gives a bigger moment.]
    S17 (try): turning effect of force
    T17: A moment can turn an object one of two ways: clockwise, the way a clock's hands turn, or anticlockwise, the other way.
    [counter now "1/3 covered" after T17; AI calls from the site so far: 4, $0.0026]
      [T17 shown first: Yes: your line makes the point.]
    S18 (tapped "Next")
    T18: If an object is balanced, it does not turn either way: the total clockwise moment about the pivot equals the total anticlockwise moment about that pivot.
    [screenshot 13-exchange-18-laptop.png] exchange-18
    S19 (tapped "Next")
    T19: If there are several forces on one side, add their moments to get the total for that side.
    S20 (tapped "Next")
    T20: On a see-saw, each person's weight, the pull of gravity on them in newtons, pushes their side down.
    S21 (tapped "Next")
    T21: A weight left of the pivot turns the see-saw anticlockwise. A weight on the right turns it clockwise.
    [screenshot 14-exchange-21-laptop.png] exchange-21
    [side picture after T21: "The see-saw balances: 400 N × 1.5 m anticlockwise equals 600 N × 1.0 m clockwise."; newest in the chat: picture "The see-saw balances: 400 N × 1.5 m anticlockwise equals 600 N × 1.0 m clockwise."]
    S22 (tapped "Next")
    T22: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [side picture after T22: none; newest in the chat: worked or question card]
    [worked example under T22: buttons seen Show the first step → Next step → Next step → Next step; after the last step: Next]
    [screenshot 15-worked-22-laptop.png] worked-22
    S23 (tapped "Next")
    T23: Your turn. A child weighing 300 N sits 2 m from the pivot of a see-saw. How far from the pivot must a child weighing 500 N sit on the other side to balance it, in m?
    S24 (try): 1.2 m
    T24: Two people sit on a balanced see-saw. Which is true of where the heavier person sits?
    [diagram shown in the conversation under T24: "The see-saw balances: 400 N × 1.5 m anticlockwise equals 600 N × 1.0 m clockwise."]
    [screenshot 16-diagram-24-laptop.png] diagram-24
    [screenshot 17-exchange-24-laptop.png] exchange-24
      [T24 shown first: Yes: 300 × 2 = 600 Nm, and 600 ÷ 500 = 1.2 m.]
    S25 (try, tapped the button): closer to the pivot
    T25: A metre ruler balances at its middle. An object weighing 2 N hangs 30 cm to the left of the pivot. What force must hang 20 cm to the right to balance it, in N?
      [T25 shown first: Yes: a bigger force needs a smaller distance to give the same moment.]
    S26 (try): 3 n
    T26: In one line: when is an object balanced?
      [T26 shown first: Yes: 2 × 0.3 = 0.6 Nm, and 0.6 ÷ 0.2 = 3 N.]
    S27 (idk): not sure
    T27: A bar that turns about a pivot is called a lever. A crowbar, a spanner and a wheelbarrow are all levers. For a wheelbarrow, the pivot is the wheel.
    [screenshot 18-exchange-27-laptop.png] exchange-27
    [counter now "2/3 covered" after T27; AI calls from the site so far: 4, $0.0026]
      [T27 shown first: No problem. A good line would be: an object is balanced when the total clockwise moment about a pivot equals the total anticlockwise moment about it.]
    S28 (tapped "Next")
    T28: The load is the thing a lever moves or lifts. You push far from the pivot, so your small force makes a big moment.
    S29 (tapped "Next")
    T29: The lever passes your moment on to the load. The load is close to the pivot, so the same moment means a big force on it.
    S30 (tapped "Next")
    T30: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [screenshot 19-exchange-30-laptop.png] exchange-30
    [worked example under T30: buttons seen Show the first step → Next step → Next step; after the last step: Next]
    [screenshot 20-worked-30-laptop.png] worked-30
    S31 (tapped "Next")
    T31: Your turn. You push down with 100 N on a lever, 1.5 m from the pivot. The load is 0.3 m from the pivot. What force does the lever put on the load, in N?
    S32 (try): 500 n
    T32: A wheel with teeth that fit into the teeth of another wheel is called a gear. When one gear turns, its teeth push the next gear round the opposite way.
      [T32 shown first: Yes: 100 × 1.5 = 150 Nm, and 150 ÷ 0.3 = 500 N.]
    S33 (tapped "Next")
    T33: Touching gear teeth push on each other with the same force. A bigger gear's teeth are further from its centre, so that force gives it a bigger moment.
    [screenshot 21-exchange-33-laptop.png] exchange-33
    S34 (tapped "Next")
    T34: A bigger gear also has more teeth, so it goes round fewer times than a small gear turning it: it turns more slowly.
    [side picture after T34: "Lever: a small force becomes a large one. A small gear turns a larger gear the other way, more slowly."; newest in the chat: picture "Lever: a small force becomes a large one. A small gear turns a larger gear the other way, more slowly."]
    S35 (tapped "Next")
    T35: A large gear turns a small gear. Which is true of the small gear?
    S36 (ask): why does it turn faster
    T36: Have a go at the question: A large gear turns a small gear. Which is true of the small gear?
    [screenshot 22-exchange-36-laptop.png] exchange-36
      [T36 shown first: The lesson only says that a large gear driving a small gear makes the small one turn faster, not why. The reason comes later in the course. What it does say is that gears are wheels with teeth that fit together, so when one turns, its teeth push on the next gear's teeth and turn it the other way.]
    S37 (ask): is that the same as levers
    T37: Back to the question: A large gear turns a small gear. Which is true of the small gear?
      [T37 shown first: Levers and gears are alike because both pass on the turning effect of a force, but they work differently. A lever is a single bar that turns about one pivot. Gears are wheels with teeth that fit together, so when one turns, it pushes the next one round the opposite way.]
    S38 (ask): turns faster right
    T38: In one line: what do levers and gears do?
      [T38 shown first: Yes: the small gear turns faster, the opposite way, with a smaller moment.]
    S39 (idk): dont know
    T39: Now for a short quiz: six questions on the whole lesson. Take your time.
    [screenshot 23-exchange-39-laptop.png] exchange-39
      [T39 shown first: A good line would be: levers and gears pass on the turning effect of a force: a lever makes a small force into a big one, and a bigger gear turns more slowly with a bigger moment.]
    S40 (tapped "Next")
    T40: Quiz, question 1 of 6: what is the unit of a moment?
    S41 (idk): idk
    T41: Moment = force × distance. Multiply their units.
      [T41 easier step]
    S42 (idk): dont know
    T42: Quiz, question 2 of 6: a 10 N force acts 0.5 m from a pivot. What is its moment?
    [screenshot 24-exchange-42-laptop.png] exchange-42
      [T42 shown first: OK. A moment is force (N) × distance (m), so its unit is the newton-metre, Nm.]
    S43 (try, tapped the button): 5 nm
    T43: Quiz, question 3 of 6: a child weighing 200 N sits 3 m from a see-saw's pivot. Where must an adult weighing 600 N sit to balance it?
      [T43 shown first: Yes: 10 × 0.5 = 5 Nm.]
    S44 (try, tapped the button): 1 m from the pivot
    T44: Quiz, question 4 of 6: which is true when an object is balanced on a pivot?
      [T44 shown first: Yes: 200 × 3 = 600 Nm, and 600 ÷ 600 = 1 m.]
    S45 (try, tapped the button): total clockwise moment = total anticlockwise moment
    T45: Quiz, question 5 of 6: why does a long spanner make a stuck nut easier to turn?
    [screenshot 25-exchange-45-laptop.png] exchange-45
      [T45 shown first: Yes: the turning effects cancel.]
    S46 (try): same force further
    T46: Quiz, question 6 of 6: why does a crowbar help you lift a heavy stone?
      [T46 shown first: Yes: a bigger distance gives a bigger moment from the same force.]
    S47 (try): small force far from pivot
    T47: That's the end of the quiz: you got 5 out of 6.
      [T47 shown first: Yes: your small force far away makes a big moment, which gives a big force on the stone near the pivot.]
    S48 (tapped "Next")
    T48: The lesson is finished. Tap a button to go on.
    [screenshot 26-exchange-48-laptop.png] exchange-48
      [T48 shown first: Summary, point 1 of 3: The moment of a force is its turning effect: force × perpendicular distance from the pivot.]
      [T48 shown first: Summary, point 2 of 3: An object is balanced when the total clockwise moment about a pivot equals the total anticlockwise moment about it.]
      [T48 shown first: Summary, point 3 of 3: Levers and gears pass on the turning effect of a force: a lever makes a small force into a big one, and a bigger gear turns more slowly with a bigger moment.]
    [counter now "3/3 covered" after T48; AI calls from the site so far: 14, $0.0101]
    [side picture after T48: none; newest in the chat: none]
    S49 (closing): ok thx
    T49: You're welcome. Tap "Go to the slides" or "Home" when you are ready.
    S50 (closing, tapped the button): go to the slides
    [S50 left the lesson: the page is no longer the AI lesson (a button such as Home or the slides)]
    [screenshot 27-end-laptop.png] end
    [tutor-side time: 0.3 minutes over 49 exchanges]
