# Site test: p5-forces-motion (lesson, 2026-12-17)

**FAIL** · cost $0.0094 (12 tool calls, 8 calls from the site; tutor claude-sonnet-5-5 $0.0007)

## Judge

```json
{
  "broken": [
    {
      "what": "test could not finish: HTTP 401 {\"type\":\"error\",\"error\":{\"type\":\"authentication_error\",\"message\":\"invalid x-api-key\"},\"request_id\":\"req_011Ci7TnqfnzJUpxMgivq7kN\"}",
      "step": ""
    }
  ],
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
    S12 (try): 500 m northeast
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
    [console error] Failed to load resource: the server responded with a status of 401 ()
    T25: A train travels 3 km at 30 m/s. How long does it take, in s? (1 km = 1000 m.)
      [T25 shown first: Yes: v = s ÷ t = 1000 ÷ 125 = 8 m/s.]
    [test stopped: HTTP 401 {"type":"error","error":{"type":"authentication_error","message":"invalid x-api-key"},"request_id":"req_011Ci7TnqfnzJUpxMgivq7kN"}]
