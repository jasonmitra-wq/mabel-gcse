# Site test: p4-half-life (lesson, 2026-12-12)

**PASS** · cost $0.0529 (37 tool calls, 21 calls from the site; tutor claude-sonnet-5-5 $0.0172)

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

    Lesson p4-half-life (Physics › Atomic structure › Half-life and uses of radiation).
    [screenshot 01-home-phone.png and 01-home-laptop.png] home
    [screenshot 02-subjects-phone.png and 02-subjects-laptop.png] subjects
    [screenshot 03-topics-physics-phone.png and 03-topics-physics-laptop.png] topics-physics
    [screenshot 04-lessons-p4-phone.png and 04-lessons-p4-laptop.png] lessons-P4
    [check] OK: AI lesson opens by default (in TEACH_ENABLED) — AI lesson opened
    T0: Welcome! This lesson is about how quickly a radioactive source dies away, how that is used in hospitals, and how to stay safe.
    [screenshot 05-ai-lesson-opening-phone.png and 05-ai-lesson-opening-laptop.png] ai-lesson-opening
    S1 (tapped "Next")
    T1: First, two quick questions from the last lesson. What is the activity of a radioactive source?
    [side picture after T1: none; newest in the chat: none]
    S2 (idk): idk
    T2: Activity is measured in becquerels, and 1 Bq is one decay each second.
      [T2 easier step]
    S3 (try): number of nuclei decay each second
    T3: Second: can you predict which nucleus in a source will decay next?
    [screenshot 06-exchange-3-phone.png and 06-exchange-3-laptop.png] exchange-3
      [T3 shown first: Yes: activity is the number of decays each second, in becquerels (Bq).]
    S4 (try, tapped the button): no
    T4: Now this lesson. Each decay is like one coin toss: you cannot predict it. But toss a million coins and almost exactly half land heads. In the same way, a sample holds billions of nuclei, so the overall rate of decay can be predicted.
      [T4 shown first: Right: decay is random, so no one can predict which nucleus goes next.]
    S5 (tapped "Next")
    T5: Remember: isotopes are atoms of the same element with different numbers of neutrons.
    S6 (tapped "Next")
    T6: A radioactive isotope is one whose nuclei are unstable, so they decay.
    [screenshot 07-exchange-6-phone.png and 07-exchange-6-laptop.png] exchange-6
    S7 (tapped "Next")
    T7: The half-life of a radioactive isotope is the time it takes for the number of unstable nuclei in a sample to halve.
    S8 (tapped "Next")
    T8: A detector, such as a Geiger-Muller tube, counts the radiation reaching it. The count rate is the number of decays it records each second.
    S9 (tapped "Next")
    T9: The activity and the count rate fall as the unstable nuclei are used up. So the half-life is also the time for the activity, or the count rate, to fall to half.
    [screenshot 08-exchange-9-phone.png and 08-exchange-9-laptop.png] exchange-9
    S10 (tapped "Next")
    T10: A sample has an activity of 800 Bq. Its half-life is 2 hours. What is its activity after 2 hours?
    S11 (ask): what does halve mean
    T11: Now, the question again: A sample has an activity of 800 Bq. Its half-life is 2 hours. What is its activity after 2 hours?
      [T11 shown first: To halve something means to cut it into two equal parts, so you are left with one half of what you started with. For example, halving 10 gives you 5. In this lesson, the activity gets cut to half of its value each time one half-life passes.]
    S12 (try, tapped the button): 400 bq
    T12: A₀ stands for the starting activity.
    [screenshot 09-exchange-12-phone.png and 09-exchange-12-laptop.png] exchange-12
      [T12 shown first: Yes: one half-life has passed, so the activity has halved: 800 ÷ 2 = 400 Bq.]
    S13 (tapped "Next")
    T13: After 1 half-life the activity is A₀ ÷ 2; after 2, A₀ ÷ 4; after 3, A₀ ÷ 8. After n half-lives, it is A₀ × (½)ⁿ.
    S14 (tapped "Next")
    T14: Here is a worked example. Tap "Show the first step" under it to see each step in turn.
    [side picture after T14: none; newest in the chat: worked or question card]
    [worked example under T14: buttons seen Show the first step → Next step → Next step; after the last step: Next]
    [screenshot 10-worked-14-phone.png and 10-worked-14-laptop.png] worked-14
    S15 (tapped "Next")
    T15: Your turn. A source starts at 960 Bq. Its half-life is 4 hours. What is its activity after 12 hours, in Bq?
    [screenshot 11-exchange-15-phone.png and 11-exchange-15-laptop.png] exchange-15
    S16 (try): 120 bq
    T16: You can also work backwards, from what is left to the number of half-lives. If a quarter of the activity is left, it has halved twice: that is 2 half-lives.
      [T16 shown first: Yes: 12 hours is 3 half-lives: 960 → 480 → 240 → 120 Bq.]
    S17 (tapped "Next")
    T17: An isotope has a half-life of 6 hours. How long until its activity is 1/8 of the start?
    S18 (try, tapped the button): 18 hours
    T18: The fall in activity can be given as a fraction of the start. After 2 half-lives, 1/4 is left, so the activity has fallen by 3/4. This fall is called the net decline.
    [screenshot 12-exchange-18-phone.png and 12-exchange-18-laptop.png] exchange-18
      [T18 shown first: Yes: 1/2, 1/4, 1/8 is 3 half-lives, and 3 × 6 = 18 hours.]
    S19 (tapped "Next")
    T19: After 3 half-lives, what is the net decline in activity?
    S20 (ask): whats net decline again
    T20: Have a go at the question: After 3 half-lives, what is the net decline in activity?
      [T20 shown first: Net decline in activity means how much the activity has dropped overall from the start, not what is left. In the lesson, after 2 half-lives the activity is 1/4 of the start, so the drop is the starting amount minus what remains.]
    S21 (try, tapped the button): 7/8 of the start
    T21: In one line: what is half-life?
    [screenshot 13-exchange-21-phone.png and 13-exchange-21-laptop.png] exchange-21
      [T21 shown first: Yes: 1/8 is left, so 7/8 has gone.]
    S22 (ask): time for nuclei to halve
    T22: A decay graph shows activity on the y-axis, up the side, and time on the x-axis, along the bottom.
    [counter now "1/4 covered" after T22; AI calls from the site so far: 8, $0.0052]
      [T22 shown first: Yes: your line makes the point.]
    S23 (tapped "Next")
    T23: The line curves down, steep at first and then flatter. It gets closer and closer to zero but never reaches it. This shape is called exponential decay.
    S24 (tapped "Next")
    T24: To find the half-life from a decay graph: pick a starting activity, then find half of it. Read the time at each. The half-life is the difference between the two times.
    [screenshot 14-exchange-24-phone.png and 14-exchange-24-laptop.png] exchange-24
    S25 (tapped "Next")
    T25: The picture shows a decay graph. Its labels show one way to read the half-life from it: two hours each time.
    [side picture after T25: "The activity halves every 2 hours, so the half-life is 2 hours."; newest in the chat: picture "The activity halves every 2 hours, so the half-life is 2 hours."]
    S26 (tapped "Next")
    T26: Readings from another decay graph: the activity is 900 Bq at 0 hours and 450 Bq at 5 hours. At what time will it be 225 Bq?
    S27 (idk): dont know
    T27: The half-life is 5 hours. 900 to 450 is one halving and 450 to 225 is another.
    [diagram shown in the conversation under T27: "The activity halves every 2 hours, so the half-life is 2 hours."]
    [screenshot 15-diagram-27-phone.png and 15-diagram-27-laptop.png] diagram-27
    [screenshot 16-exchange-27-phone.png and 16-exchange-27-laptop.png] exchange-27
      [T27 easier step]
    S28 (what): wdym
    T28: Back to the question: Readings from another decay graph: the activity is 900 Bq at 0 hours and 450 Bq at 5 hours. At what time will it be 225 Bq?
      [T28 shown first: In other words: to find how much time has gone by when the activity drops from 900 Bq down to 225 Bq. You already know it takes 5 hours for the activity to halve once, so you need to work out how many halvings it takes to reach 225 Bq, then use that to find the time.]
    S29 (try, tapped the button): 10 hours
    T29: To draw a decay graph, plot a point at each half-life, halving the activity each time. Then join the points with a smooth curve that never touches the x-axis.
      [T29 shown first: Yes: the half-life is 5 hours, and 225 Bq is two halvings from 900, so 10 hours.]
    S30 (tapped "Next")
    T30: You draw a decay graph starting at 600 Bq, with a half-life of 3 hours. What activity do you plot at 6 hours, in Bq?
    [screenshot 17-exchange-30-phone.png and 17-exchange-30-laptop.png] exchange-30
    S31 (what): what
    T31: Now, the question again: You draw a decay graph starting at 600 Bq, with a half-life of 3 hours. What activity do you plot at 6 hours, in Bq?
      [T31 shown first: In other words: to find a point for your graph: how much activity is left after 6 hours, when the sample starts at 600 Bq and its activity halves every 3 hours. You need to work out how many half-lives fit into 6 hours, then halve the starting activity that many times.]
    S32 (try): 150 bq
    T32: In one line: how do you find a half-life from a decay graph?
      [T32 shown first: Yes: 6 hours is 2 half-lives: 600 → 300 → 150 Bq.]
    S33 (try): find half activity read time
    T33: Radiation is not only a danger: hospitals use it. The type of radiation and the half-life decide which radioactive isotope suits each job.
    [screenshot 18-exchange-33-phone.png and 18-exchange-33-laptop.png] exchange-33
    [counter now "2/4 covered" after T33; AI calls from the site so far: 14, $0.0119]
      [T33 shown first: Your line doesn't make the points yet. A good line says: read the time at one activity and the time when it has fallen to half of it. The half-life is the time between these two readings.]
    [side picture after T33: none; newest in the chat: picture "The activity halves every 2 hours, so the half-life is 2 hours."]
    S34 (tapped "Next")
    T34: A tracer is a radioactive isotope put into the body, swallowed or injected, so doctors can see an organ working. A camera outside the body picks up its radiation.
    S35 (tapped "Next")
    T35: Which kind of radiation should a tracer give out?
    S36 (try, tapped the button): gamma
    T36: A dose is how much radiation a person receives.
    [screenshot 19-exchange-36-phone.png and 19-exchange-36-laptop.png] exchange-36
      [T36 shown first: Yes: gamma passes out through the body to the camera.]
    S37 (tapped "Next")
    T37: A tracer is only needed for a few hours. Why choose one with a short half-life?
    S38 (try, tapped the button): its activity soon falls
    T38: Cancer is a disease in which cells grow and divide out of control.
      [T38 shown first: Yes: its activity falls quickly after the scan, so the patient's total dose stays low.]
    S39 (tapped "Next")
    T39: A lump of these cells is called a tumour.
    [screenshot 20-exchange-39-phone.png and 20-exchange-39-laptop.png] exchange-39
    S40 (tapped "Next")
    T40: Using radiation to kill a tumour is called radiotherapy. A focused beam of gamma rays is aimed at the tumour from outside, or a radioactive source is placed inside the body, next to it.
    S41 (tapped "Next")
    T41: Remember: ionising radiation can damage healthy cells, so every medical use of radiation carries a risk.
    S42 (tapped "Next")
    T42: Why do doctors use radiotherapy, even though radiation can harm healthy cells?
    [screenshot 21-exchange-42-phone.png and 21-exchange-42-laptop.png] exchange-42
    [side picture after T42: none; newest in the chat: none]
    S43 (try): curing cancer worth risk
    T43: How dangerous people feel something is, called perceived risk, can be bigger or smaller than the real risk.
      [T43 shown first: Yes: the benefit is bigger than the risk. A scan can find an illness early, and radiotherapy can cure a cancer.]
    S44 (tapped "Next")
    T44: To judge a treatment, compare the data: how patients do with the treatment, and how they do without it.
    S45 (tapped "Next")
    T45: In one line: why does a medical tracer give out gamma, and have a short half-life?
    [screenshot 22-exchange-45-phone.png and 22-exchange-45-laptop.png] exchange-45
    S46 (try): gamma goes through body, short half life so activity falls quickly
    T46: Being exposed to radiation from a source is called irradiation. Standing near a radioactive rock irradiates you.
    [counter now "3/4 covered" after T46; AI calls from the site so far: 18, $0.0128]
      [T46 shown first: Yes: your line makes every point.]
    S47 (tapped "Next")
    T47: Contamination is unwanted radioactive atoms getting on or into something: on skin or clothes, or swallowed or breathed in.
    S48 (tapped "Next")
    T48: Contamination is harder to deal with. The radioactive atoms go wherever you go and keep decaying, so they keep irradiating you even when you walk away.
    [screenshot 23-exchange-48-phone.png and 23-exchange-48-laptop.png] exchange-48
    S49 (tapped "Next")
    T49: Fruit is irradiated with gamma rays to kill germs. Is the fruit radioactive afterwards?
    S50 (idk): idk
    T50: Irradiation is only exposure. No radioactive atoms were left on the fruit.
      [T50 easier step]
    S51 (try, tapped the button): no
    T51: Take an irradiating source away, or put a shield in between, and the irradiation stops.
    [screenshot 24-exchange-51-phone.png and 24-exchange-51-laptop.png] exchange-51
      [T51 shown first: Right: the fruit was exposed to radiation, but no radioactive atoms were left on it, so it is not radioactive.]
    S52 (tapped "Next")
    T52: Why is radiation dangerous? When it ionises atoms in the cells of your body, it can damage their DNA: the instructions inside each cell.
    S53 (try): damages dna in cells
    T53: A change in DNA is called a mutation. Some mutations make cells divide out of control: that is cancer. Mutations in eggs or sperm can be passed on to children.
    S54 (tapped "Next")
    T54: The risk grows with the dose, and with how ionising the radiation is.
    [screenshot 25-exchange-54-phone.png and 25-exchange-54-laptop.png] exchange-54
    S55 (tapped "Next")
    T55: Outside the body, alpha is stopped by the skin before it reaches living cells. Inside the body, it is stopped within the living tissue itself, so all its ionising happens there.
    S56 (tapped "Next")
    T56: Contamination with an alpha source is therefore the biggest danger.
    S57 (tapped "Next")
    T57: Half-lives vary hugely: from less than 1 × 10⁻³ s, a thousandth of a second, to more than 1 × 10⁹ years, a billion years.
    [screenshot 26-exchange-57-phone.png and 26-exchange-57-laptop.png] exchange-57
    S58 (tapped "Next")
    T58: Sample A has a half-life of 1 minute. Sample B has a half-life of 1000 years. They have the same number of nuclei. Which has the higher activity now?
    S59 (idk): idk
    T59: Half of A's nuclei decay in just 1 minute. Half of B's take 1000 years.
      [T59 easier step]
    S60 (try, tapped the button): sample a
    T60: For the same number of nuclei, a short half-life gives a high activity at first: very dangerous, but not for long. A tracer is safe because only a tiny amount is used and it soon dies away. A long half-life gives a lower activity that stays a hazard for a very long time.
    [screenshot 27-exchange-60-phone.png and 27-exchange-60-laptop.png] exchange-60
      [T60 shown first: Yes: a short half-life means many decays each second.]
    S61 (tapped "Next")
    T61: There are three ways to protect yourself from a source: keep your distance, use shielding such as lead or concrete, and keep your time near it short.
    S62 (tapped "Next")
    T62: You must move a radioactive source across a lab. Which way is safest?
    S63 (idk): idk
    T63: The three ways to stay safe are distance, shielding and short time.
    [screenshot 28-exchange-63-phone.png and 28-exchange-63-laptop.png] exchange-63
      [T63 easier step]
    S64 (idk): idk
    T64: To know how dangerous radiation is, scientists study its effects on people. They publish their results so other scientists can check them: this checking is called peer review.
      [T64 shown first: No problem. Long tongs keep the source at a distance and working quickly keeps the time short.]
    S65 (tapped "Next")
    T65: In one line: what is the difference between irradiation and contamination?
    S66 (idk): idk
    T66: Now for a short quiz: six questions on the whole lesson. Take your time.
    [screenshot 29-exchange-66-phone.png and 29-exchange-66-laptop.png] exchange-66
      [T66 shown first: A good line would be: irradiation is being exposed to radiation, which does not make you radioactive; contamination is radioactive atoms getting on or in you.]
    S67 (tapped "Next")
    T67: Quiz, question 1 of 6: a source starts at 1200 Bq with a half-life of 3 hours. What is its activity after 6 hours, in Bq?
    S68 (ask): whats bq
    T68: Have a go at the question: Quiz, question 1 of 6: a source starts at 1200 Bq with a half-life of 3 hours. What is its activity after 6 hours, in Bq?
      [T68 shown first: Bq is short for becquerel, the unit for measuring activity. One becquerel means one radioactive decay happening every second, so 1200 Bq means 1200 decays each second.]
    S69 (try): 300 bq
    T69: Quiz, question 2 of 6: what is half-life?
    [screenshot 30-exchange-69-phone.png and 30-exchange-69-laptop.png] exchange-69
      [T69 shown first: Yes: 6 hours is 2 half-lives: 1200 → 600 → 300 Bq.]
    S70 (try, tapped the button): the time for the number of unstable nuclei to halve
    T70: Quiz, question 3 of 6: which radiation should a medical tracer give out?
      [T70 shown first: Yes: the time for the number of unstable nuclei, or the activity, to halve.]
    S71 (idk): idk
    T71: Quiz, question 4 of 6: a lab coat has radioactive dust on it. What is this?
      [T71 shown first: OK. A tracer gives out gamma, which passes out of the body to the camera.]
    S72 (try, tapped the button): Contamination
    T72: Quiz, question 5 of 6: on a decay graph, what happens to the curve as time goes on?
    [screenshot 31-exchange-72-phone.png and 31-exchange-72-laptop.png] exchange-72
      [T72 shown first: Yes: radioactive atoms on the coat are contamination.]
    S73 (idk): dont know
    T73: Quiz, question 6 of 6: why is swallowing an alpha source so dangerous?
      [T73 shown first: The activity keeps halving, so the curve gets closer to zero but never reaches it.]
    S74 (idk): idk
    T74: That's the end of the quiz: you got 3 out of 6.
      [T74 shown first: Fair enough. Alpha is the most ionising radiation, and inside the body it is stopped within living tissue, so all its ionising happens there.]
    S75 (tapped "Next")
    T75: The lesson is finished. Tap a button to go on.
    [screenshot 32-exchange-75-phone.png and 32-exchange-75-laptop.png] exchange-75
      [T75 shown first: Summary, point 1 of 4: Half-life is the time it takes for the number of unstable nuclei in a sample, or its activity, to halve.]
      [T75 shown first: Summary, point 2 of 4: Pick an activity on the decay graph, find the time when it has fallen to half, and the time between the two is the half-life.]
      [T75 shown first: Summary, point 3 of 4: A medical tracer gives out gamma so it passes out of the body to the camera, and has a short half-life to keep the dose low.]
      [T75 shown first: Summary, point 4 of 4: Irradiation is being exposed to radiation, which does not make you radioactive; contamination is radioactive atoms getting on or in you.]
    [counter now "4/4 covered" after T75; AI calls from the site so far: 21, $0.0176]
    S76 (closing): ok thx
    T76: You're welcome. Tap "Go to the slides" or "Home" when you are ready.
    S77 (closing, tapped the button): go to the slides
    [S77 left the lesson: the page is no longer the AI lesson (a button such as Home or the slides)]
    [screenshot 33-end-phone.png and 33-end-laptop.png] end
    [tutor-side time: 0.5 minutes over 76 exchanges]
