# Site test: p5-forces-motion (lesson, 2026-12-17)

**PASS** · cost $0.0617 (50 tool calls, 23 calls from the site; tutor claude-sonnet-5-5 $0.0139)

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

    Lesson p5-forces-motion (Physics › Forces › Forces and motion — speed, velocity, acceleration).
    [screenshot 01-home-laptop.png] home
    [screenshot 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-lessons-p5-laptop.png] lessons-P5
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! This lesson is about how things move: how far they go, how fast, and how quickly they speed up or slow down. It is the first lesson on forces.
    [screenshot 05-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (tapped "Next")
    T1: First, two quick questions from earlier lessons. Which unit is energy measured in?
    [side picture after T1: none; newest in the chat: none]
    S2 (idk): idk
    T2: Power is measured in watts and force in newtons. Energy has a unit of its own.
      [T2 easier step]
    S3 (try, tapped the button): joules
    T3: Second: a car speeds up. What happens to the energy in its kinetic store?
    [screenshot 06-exchange-3-laptop.png] exchange-3
      [T3 shown first: Yes: energy is measured in joules (J).]
    S4 (try, tapped the button): it increases
    T4: Now this lesson. A quantity is anything you can measure, such as a mass or a length. Every quantity has a size: a number with a unit, such as 5 kg or 20 m.
      [T4 shown first: Yes: a faster object has more kinetic energy.]
    S5 (tapped "Next")
    T5: Some quantities need only a size. Mass is one: a mass of 5 kg has no direction. A quantity that has only a size is called a scalar.
    S6 (tapped "Next")
    T6: Other quantities also need a direction. Walking 10 m to the left does not take you to the same place as walking 10 m to the right. A quantity with a size and a direction is called a vector.
    [screenshot 07-exchange-6-laptop.png] exchange-6
    S7 (tapped "Next")
    T7: Energy, speed and temperature are scalars. Velocity, force and weight are vectors.
    S8 (tapped "Next")
    T8: A room is at a temperature of 20 °C. Is temperature a scalar or a vector?
    S9 (idk): idk
    T9: Ask yourself: does 20 °C point in any direction?
    [screenshot 08-exchange-9-laptop.png] exchange-9
      [T9 easier step]
    S10 (try): a scalar
    T10: Now think about a walk. You walk 300 m east, then 400 m north. The distance you walk is how far you go along your path: 300 + 400 = 700 m. Distance is a scalar.
      [T10 shown first: Yes: 20 °C has a size but no direction, so temperature is a scalar.]
    S11 (tapped "Next")
    T11: But where do you end up? The two parts of the walk make a right-angled triangle, so Pythagoras gives the straight line: √(300² + 400²) = 500 m, in a direction between north and east. The straight-line distance from start to finish, with its direction, is called the displacement.
    [side picture after T11: "Walk 300 m east then 400 m north: you travel 700 m, but end up 500 m from the start."; newest in the chat: picture "Walk 300 m east then 400 m north: you travel 700 m, but end up 500 m from the start."]
    S12 (try): so displacement is a vector
    T12: Displacement has a size and a direction, so it is a vector.
    [diagram shown in the conversation under T12: "Walk 300 m east then 400 m north: you travel 700 m, but end up 500 m from the start."]
    [screenshot 09-diagram-12-laptop.png] diagram-12
    [screenshot 10-exchange-12-laptop.png] exchange-12
    S13 (tapped "Next")
    T13: You walk 50 m to a shop, then 50 m back home. What is your displacement?
    S14 (idk): idk
    T14: Displacement is measured in a straight line from where you start to where you finish. Where do you finish?
      [T14 easier step]
    S15 (idk): idk
    T15: Speed is how far something travels each second, in metres per second (m/s). Speed is a scalar: it has no direction.
    [screenshot 11-exchange-15-laptop.png] exchange-15
      [T15 shown first: No problem. You finish where you started, so the displacement is 0 m, even though the distance walked is 100 m.]
    S16 (tapped "Next")
    T16: Velocity is speed in a given direction, so velocity is a vector. 20 m/s is a speed. 20 m/s due north is a velocity.
    S17 (tapped "Next")
    T17: A runner goes round a circular track at a steady 5 m/s. Is the runner's velocity steady too?
    S18 (idk): idk
    T18: Velocity is speed in a given direction. On a circular track, which way is the runner heading?
    [screenshot 12-exchange-18-laptop.png] exchange-18
      [T18 easier step]
    S19 (try): no direction keeps changing
    T19: In one line: what is the difference between a scalar and a vector?
      [T19 shown first: Right: the speed stays the same, but the direction changes all the way round. A change of direction is a change of velocity.]
    S20 (try): vector has direction
    T20: The speed on a journey often changes. You can still work out one speed for the whole trip. The total distance divided by the total time is called the average speed.
    [counter now "1/6 covered" after T20; AI calls from the site so far: 7, $0.0008]
      [T20 shown first: Partly there: your line makes 1 of the 2 points. Still needed: A scalar has a size only.]
    [side picture after T20: none; newest in the chat: picture "Walk 300 m east then 400 m north: you travel 700 m, but end up 500 m from the start."]
    S21 (tapped "Next")
    T21: The equation is v = s ÷ t: speed = distance ÷ time. Here v is the speed in m/s, s is the distance in metres (m) and t is the time in seconds. Careful: the unit symbol for seconds is also s.
    [screenshot 13-exchange-21-laptop.png] exchange-21
    S22 (tapped "Next")
    T22: Rearranged for distance: s = v t. Rearranged for time: t = s ÷ v.
    S23 (tapped "Next")
    T23: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [side picture after T23: none; newest in the chat: worked or question card]
    [worked example under T23: buttons seen Show the first step → Next step → Next step; after the last step: Next]
    [screenshot 14-worked-23-laptop.png] worked-23
    S24 (tapped "Next")
    T24: Your turn. A bus travels 1000 m in 125 s. What is its average speed, in m/s?
    [screenshot 15-exchange-24-laptop.png] exchange-24
    S25 (try): 8 m/s
    T25: A train travels 3 km at 30 m/s. How long does it take, in s? (1 km = 1000 m.)
      [T25 shown first: Yes: v = s ÷ t = 1000 ÷ 125 = 8 m/s.]
    S26 (try): 100 s
    T26: Some everyday speeds are worth knowing. Walking is about 1.5 m/s, running about 3 m/s and cycling about 6 m/s. Sound travels through air at about 330 m/s.
      [T26 shown first: Yes: 3 km = 3000 m, and t = s ÷ v = 3000 ÷ 30 = 100 s.]
    S27 (tapped "Next")
    T27: A person walks at about 1.5 m/s. About how far do they walk in 10 s, in metres?
    [screenshot 16-exchange-27-laptop.png] exchange-27
    S28 (try): 15 m
    T28: A distance-time graph shows how far something has gone at each moment. Time runs along the bottom and distance goes up the side.
      [T28 shown first: Yes: s = v t = 1.5 × 10 = 15 m.]
    S29 (tapped "Next")
    T29: A flat line means the distance is not changing: the object is standing still. A straight line sloping up means it covers the same distance each second, at a steady speed.
    [side picture after T29: "On a distance-time graph, the gradient is the speed: flat means stopped, steeper means faster."; newest in the chat: picture "On a distance-time graph, the gradient is the speed: flat means stopped, steeper means faster."]
    S30 (tapped "Next")
    T30: The steepness of a line is called the gradient. To find it, divide how far the line rises by how far it runs along. On a distance-time graph, the gradient is the speed.
    [screenshot 17-exchange-30-laptop.png] exchange-30
    S31 (tapped "Next")
    T31: On a distance-time graph, line A is steeper than line B. What does that tell you?
    S32 (idk): idk
    T32: On a distance-time graph, the gradient is the speed. What does a steeper gradient mean?
      [T32 easier step]
    S33 (try, tapped the button): a is moving faster than b
    T33: A graph of distance against time rises 60 m in 12 s. What speed does it show, in m/s?
    [screenshot 18-exchange-33-laptop.png] exchange-33
      [T33 shown first: Yes: a steeper gradient means a faster speed.]
    S34 (try): 5 m/s
    T34: A curved line means the speed is changing. If the curve gets steeper, the object is speeding up. If it flattens out, the object is slowing down.
      [T34 shown first: Yes: gradient = 60 ÷ 12 = 5 m/s.]
    S35 (tapped "Next")
    T35: To find the speed at one moment on a curve, draw a straight line that just touches the curve there. That line is a tangent, and its gradient is the speed at that moment.
    S36 (tapped "Next")
    T36: In one line: what does the gradient of a distance-time graph tell you?
    [screenshot 19-exchange-36-laptop.png] exchange-36
    S37 (try): the speed
    T37: Now, changing speed. How quickly the velocity changes is called the acceleration. A car that goes from standing still to fast in a few seconds has a large acceleration.
    [counter now "2/6 covered" after T37; AI calls from the site so far: 11, $0.0009]
      [T37 shown first: Yes: your line makes the point.]
    [side picture after T37: none; newest in the chat: picture "On a distance-time graph, the gradient is the speed: flat means stopped, steeper means faster."]
    S38 (tapped "Next")
    T38: The equation is a = Δv ÷ t: acceleration = change in velocity ÷ time taken. Here a is the acceleration in metres per second squared (m/s²), Δv is the change in velocity in m/s and t is the time in seconds (s).
    S39 (tapped "Next")
    T39: An acceleration of 3 m/s² means the velocity goes up by 3 m/s every second.
    [screenshot 20-exchange-39-laptop.png] exchange-39
    S40 (tapped "Next")
    T40: Δv means the final velocity minus the starting velocity. Always find that change first, rather than using just one of the velocities.
    S41 (tapped "Next")
    T41: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [side picture after T41: none; newest in the chat: worked or question card]
    [worked example under T41: buttons seen Show the first step → Next step → Next step → Next step; after the last step: Next]
    [screenshot 21-worked-41-laptop.png] worked-41
    S42 (tapped "Next")
    T42: Your turn. A motorbike speeds up from 5 m/s to 25 m/s in 4 s. What is its acceleration, in m/s²?
    [screenshot 22-exchange-42-laptop.png] exchange-42
    S43 (try): 5 m/s²
    T43: Slowing down is also a change in velocity. Acceleration that makes something slow down is called deceleration. The change in velocity is then negative.
      [T43 shown first: Yes: Δv = 25 − 5 = 20 m/s, and a = 20 ÷ 4 = 5 m/s².]
    S44 (tapped "Next")
    T44: A cyclist slows from 8 m/s to 2 m/s in 3 s. What is the acceleration, in m/s²?
    S45 (try): -2 m/s²
    T45: Check your working and have one more go: A cyclist slows from 8 m/s to 2 m/s in 3 s. What is the acceleration, in m/s²?
    [screenshot 23-exchange-45-laptop.png] exchange-45
    S46 (try): minus 2
    T46: A velocity-time graph has velocity up the side and time along the bottom.
      [T46 shown first: Nearly: the size is right, but the velocity falls, so Δv = 2 − 8 = −6 m/s and a = −2 m/s². The minus sign shows it is a deceleration.]
    S47 (tapped "Next")
    T47: The gradient of a velocity-time graph is the acceleration. A flat line means the velocity is steady: there is no acceleration.
    [side picture after T47: "On a velocity-time graph, the gradient is the acceleration and the area under the line is the distance."; newest in the chat: picture "On a velocity-time graph, the gradient is the acceleration and the area under the line is the distance."]
    S48 (tapped "Next")
    T48: On a velocity-time graph, a straight line slopes down to zero. What is the object doing?
    [screenshot 24-exchange-48-laptop.png] exchange-48
    S49 (try, tapped the button): slowing down steadily to a stop
    T49: Distance = speed × time. A flat line at 10 m/s for 5 s marks out a rectangle under it: 10 × 5 = 50, the distance in metres. So the area under a velocity-time graph is the distance travelled.
      [T49 shown first: Yes: the velocity falls by the same amount each second until it reaches zero.]
    S50 (tapped "Next")
    T50: A straight line rising from zero marks out a triangle instead: its area is ½ × base × height.
    S51 (tapped "Next")
    T51: If the line is curved, count the squares under it instead. Multiply the number of squares by the distance one square stands for.
    [screenshot 25-exchange-51-laptop.png] exchange-51
    S52 (tapped "Next")
    T52: Under a curved velocity-time graph there are 40 squares, and each square stands for 5 m. How far does the object travel, in metres?
    S53 (try): 200 m
    T53: A car speeds up steadily from 0 to 20 m/s in 10 s. Using the area under its velocity-time graph, how far does it travel, in metres?
      [T53 shown first: Yes: 40 × 5 = 200 m.]
    S54 (try): 100 m
    T54: In one line: what is acceleration?
    [screenshot 26-exchange-54-laptop.png] exchange-54
      [T54 shown first: Yes: the triangle's area is ½ × 10 × 20 = 100 m.]
    S55 (idk): how fast velocity changes
    T55: Sometimes you know the velocities and the distance, but not the time. When the acceleration is steady, one equation links them.
    [counter now "3/6 covered" after T55; AI calls from the site so far: 16, $0.0011]
      [T55 shown first: Yes: your line makes the point.]
    [side picture after T55: none; newest in the chat: picture "On a velocity-time graph, the gradient is the acceleration and the area under the line is the distance."]
    S56 (tapped "Next")
    T56: The equation is v² − u² = 2 a s. v is the final velocity and u the starting velocity, both in m/s; a is the acceleration in m/s² and s is the distance in metres (m).
    S57 (tapped "Next")
    T57: Starting "from rest" means starting still, at 0 m/s, so then u = 0.
    [screenshot 27-exchange-57-laptop.png] exchange-57
    S58 (tapped "Next")
    T58: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [side picture after T58: none; newest in the chat: worked or question card]
    [worked example under T58: buttons seen Show the first step → Next step → Next step → Next step; after the last step: Next]
    [screenshot 28-worked-58-laptop.png] worked-58
    S59 (tapped "Next")
    T59: Your turn. A car starts from rest and speeds up at 4 m/s² over 50 m. What is its final velocity, in m/s?
    S60 (try): 20 m/s
    T60: Here is a second worked example, this time finding the acceleration of a braking car. Tap "Show the first step" under it.
    [screenshot 29-exchange-60-laptop.png] exchange-60
      [T60 shown first: Yes: v² = 2 × 4 × 50 = 400, so v = √400 = 20 m/s.]
    [worked example under T60: buttons seen Show the first step → Next step → Next step → Next step; after the last step: Next]
    [screenshot 30-worked-60-laptop.png] worked-60
    S61 (tapped "Next")
    T61: A cyclist speeds up from 4 m/s to 6 m/s over 10 m. What is the acceleration, in m/s²?
    S62 (try): 0.2 m/s²
    T62: Check your working and have one more go: A cyclist speeds up from 4 m/s to 6 m/s over 10 m. What is the acceleration, in m/s²?
    S63 (idk): idk
    T63: Square each velocity: 6² = 36 and 4² = 16. Subtract, then divide by 2 × 10.
    [screenshot 31-exchange-63-laptop.png] exchange-63
      [T63 easier step]
    S64 (try): 36 minus 16 is 20, divide by 20 is 1
    T64: In one line: when would you use v² − u² = 2 a s rather than another equation?
      [T64 shown first: Yes: 6² − 4² = 36 − 16 = 20, and 20 = 2 × a × 10, so a = 1 m/s².]
    S65 (idk): dont know
    T65: Acceleration that stays the same is called uniform: the velocity changes by the same amount every second. On a velocity-time graph, uniform acceleration is a straight sloping line.
    [counter now "4/6 covered" after T65; AI calls from the site so far: 19, $0.0012]
      [T65 shown first: A good line would be: you use v² − u² = 2 a s when you know velocities, acceleration or distance, but not the time.]
    S66 (tapped "Next")
    T66: When the acceleration changes, the velocity-time graph is a curve. To find the acceleration at one moment, draw a tangent to the curve there and find its gradient.
    [screenshot 32-exchange-66-laptop.png] exchange-66
    S67 (tapped "Next")
    T67: The pull of gravity on an object is its weight.
    S68 (tapped "Next")
    T68: Air pushes back on anything moving through it: that push is air resistance. If it is small enough to ignore, an object falls with only its weight acting. Falling under gravity alone is called free fall.
    S69 (tapped "Next")
    T69: Near the Earth's surface, anything in free fall accelerates at about 9.8 m/s².
    [screenshot 33-exchange-69-laptop.png] exchange-69
    S70 (tapped "Next")
    T70: With no air, a hammer and a feather are dropped together from the same height. Which lands first?
    S71 (try, tapped the button): they land at the same time
    T71: In air it is different. Air resistance pushes up while the weight pulls down. As a falling object gets faster, the air resistance gets bigger, so the overall force down, and the acceleration, get smaller.
      [T71 shown first: Yes: with no air resistance, everything falls with the same acceleration, whatever its mass.]
    S72 (tapped "Next")
    T72: A skydiver keeps speeding up, and the air resistance keeps growing. When does the skydiver stop speeding up?
    [screenshot 34-exchange-72-laptop.png] exchange-72
    S73 (idk): idk
    T73: The weight stays the same, and air resistance keeps growing as the speed rises. Think of the moment the two forces cancel.
      [T73 easier step]
    S74 (try, tapped the button): when air resistance equals the weight
    T74: With the forces cancelling, a moving object keeps the same speed: it does not stop. That steady falling speed is called the terminal velocity.
      [T74 shown first: Yes: once air resistance is as big as the weight, the up and down forces are equal and cancel.]
    [side picture after T74: "A skydiver speeds up to terminal velocity, slows when the parachute opens, then falls at a lower terminal velocity."; newest in the chat: picture "A skydiver speeds up to terminal velocity, slows when the parachute opens, then falls at a lower terminal velocity."]
    S75 (tapped "Next")
    T75: When a skydiver opens a parachute, the air resistance jumps up, becomes bigger than the weight, and the skydiver slows down. As the speed falls, so does the air resistance, until it equals the weight again: a new, lower terminal velocity.
    [screenshot 35-exchange-75-laptop.png] exchange-75
    S76 (tapped "Next")
    T76: In one line: why does a falling skydiver reach a steady speed?
    S77 (idk): idk
    T77: A force is a push or a pull on an object, measured in newtons (N). It always comes from the object interacting with another object.
    [counter now "5/6 covered" after T77; AI calls from the site so far: 19, $0.0012]
      [T77 shown first: OK. A good line would be: a falling skydiver's air resistance grows as the speed increases until it equals the weight, so the forces cancel and the speed stays steady.]
    [side picture after T77: none; newest in the chat: picture "A skydiver speeds up to terminal velocity, slows when the parachute opens, then falls at a lower terminal velocity."]
    S78 (tapped "Next")
    T78: Some forces need the objects to touch. A force between objects that are touching is called a contact force.
    [screenshot 36-exchange-78-laptop.png] exchange-78
    S79 (tapped "Next")
    T79: Friction is one: the force that resists one surface sliding over another. Air resistance is another.
    S80 (tapped "Next")
    T80: Tension is a contact force too: the pull in a stretched rope or string.
    S81 (tapped "Next")
    T81: The push up from a surface on whatever rests on it, such as a floor on your feet, is the normal contact force.
    [screenshot 37-exchange-81-laptop.png] exchange-81
    S82 (tapped "Next")
    T82: Other forces act across a gap. A force between objects that are apart is called a non-contact force. Gravity is one.
    S83 (tapped "Next")
    T83: Magnetic force, from a magnet, and electrostatic force, between objects with an electric charge, are non-contact forces too.
    S84 (tapped "Next")
    T84: Which of these is a contact force?
    [screenshot 38-exchange-84-laptop.png] exchange-84
    S85 (idk): idk
    T85: A contact force needs the objects to touch. Which of these only works by touching?
      [T85 easier step]
    S86 (try, tapped the button): a foot kicking a ball
    T86: Forces come in pairs. A book on a table pushes down on the table, and the table pushes up on the book. Each object in the pair has a force on it.
      [T86 shown first: Yes: the foot must touch the ball to push it, so that is a contact force.]
    S87 (tapped "Next")
    T87: Force is a vector, so it has a size and a direction. Draw a force as an arrow: its length shows the size, and it points the way the force acts.
    [screenshot 39-exchange-87-laptop.png] exchange-87
    S88 (tapped "Next")
    T88: On a diagram, a 10 N force is drawn as an arrow 2 cm long. How long should the arrow for a 20 N force be?
    S89 (try, tapped the button): 4 cm
    T89: In one line: what is the difference between a contact force and a non-contact force?
      [T89 shown first: Yes: twice the force, so twice the length: 4 cm.]
    S90 (idk): idk
    T90: Now for a short quiz: six questions on the whole lesson. Take your time.
    [screenshot 40-exchange-90-laptop.png] exchange-90
      [T90 shown first: A good line would be: a contact force acts between objects that touch, but a non-contact force acts between objects that are apart.]
    S91 (tapped "Next")
    T91: Quiz, question 1 of 6: which of these is a vector?
    S92 (idk): idk
    T92: A vector has a size and a direction. Which one includes a direction?
      [T92 easier step]
    [side picture after T92: none; newest in the chat: none]
    S93 (try, tapped the button): velocity
    T93: Quiz, question 2 of 6: a ball starts from rest and speeds up at 2 m/s² over 9 m. What is its final velocity?
    [screenshot 41-exchange-93-laptop.png] exchange-93
      [T93 shown first: Yes: velocity has a size and a direction.]
    S94 (idk): idk
    T94: From rest, u = 0, so v² = 2 × a × s.
      [T94 easier step]
    S95 (ask): whats the v
    T95: Now, the question again: Quiz, question 2 of 6: a ball starts from rest and speeds up at 2 m/s² over 9 m. What is its final velocity?
      [T95 shown first: In this equation, v stands for the final velocity, which is how fast the ball is moving at the end, after it has sped up over the distance. It's measured in metres per second (m/s). The ball starts at rest, so u is 0, and v is the speed you're working out.]
    S96 (try, tapped the button): 6 m/s
    T96: Quiz, question 3 of 6: on a distance-time graph, what does a flat line show?
    [screenshot 42-exchange-96-laptop.png] exchange-96
      [T96 shown first: Yes: v² = 2 × 2 × 9 = 36, so v = 6 m/s.]
    S97 (try, tapped the button): the object is standing still
    T97: Quiz, question 4 of 6: a car goes from 10 m/s to 30 m/s in 5 s. What is its acceleration?
      [T97 shown first: Yes: the distance is not changing, so the object is still.]
    S98 (idk): idk
    T98: Find the change in velocity first, then divide by the time.
      [T98 easier step]
    S99 (idk): idk
    T99: Quiz, question 5 of 6: with no air resistance, which falling objects accelerate fastest?
    [screenshot 43-exchange-99-laptop.png] exchange-99
      [T99 shown first: Fair enough. a = Δv ÷ t = (30 − 10) ÷ 5 = 4 m/s².]
    S100 (what): wdym
    T100: Have a go at the question: Quiz, question 5 of 6: with no air resistance, which falling objects accelerate fastest?
      [T100 shown first: In other words: to imagine dropping different things, like a heavy ball and a light feather, somewhere with no air pushing back on them. It wants you to say which of those falling things would speed up the quickest as they drop.]
    S101 (try, tapped the button): they all accelerate at the same rate
    T101: Quiz, question 6 of 6: which is a non-contact force?
      [T101 shown first: Yes: in free fall everything accelerates at about 9.8 m/s².]
    S102 (try, tapped the button): magnetic force
    T102: That's the end of the quiz: you got 5 out of 6.
    [screenshot 44-exchange-102-laptop.png] exchange-102
      [T102 shown first: Yes: a magnet can pull without touching.]
    S103 (tapped "Next")
    T103: The lesson is finished. Tap a button to go on.
      [T103 shown first: Summary, point 1 of 6: A scalar has only a size, but a vector has a size and a direction.]
      [T103 shown first: Summary, point 2 of 6: The gradient of a distance-time graph is the speed, so a steeper line means a faster speed.]
      [T103 shown first: Summary, point 3 of 6: Acceleration is how quickly the velocity changes: the change in velocity divided by the time taken.]
      [T103 shown first: Summary, point 4 of 6: You use v² − u² = 2 a s when you know velocities, acceleration or distance, but not the time.]
      [T103 shown first: Summary, point 5 of 6: A falling skydiver's air resistance grows as the speed increases until it equals the weight, so the forces cancel and the speed stays steady.]
      [T103 shown first: Summary, point 6 of 6: A contact force acts between objects that touch, but a non-contact force acts between objects that are apart.]
    [counter now "6/6 covered" after T103; AI calls from the site so far: 23, $0.0145]
    S104 (closing, tapped the button): go to the slides
    [S104 left the lesson: the page is no longer the AI lesson (a button such as Home or the slides)]
    [screenshot 45-end-laptop.png] end
    [tutor-side time: 0.5 minutes over 103 exchanges]
