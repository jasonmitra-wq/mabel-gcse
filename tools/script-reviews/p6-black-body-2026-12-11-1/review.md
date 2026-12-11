# Review: p6-black-body (2026-12-11)

Reviewer claude-fable-5-2, effort medium, 0 screenshots, 48 findings, cost $0.6422.

## Counts (made in code from the findings)

- new: 22
- F8: 5
- F5: 4
- F3: 3
- L3: 2
- P16: 2
- P6: 2
- F1: 2
- F2: 1
- F7: 1
- M1: 1
- P10: 1
- P8: 1
- P14: 1

## Findings

- **1.1** [new, minor] "the radiation that every object gives out, and how it decides whether things warm up or cool down" — "Radiation" is used in the very first line with nothing to say what it is, and "it decides" is loose: it is the balance of radiation absorbed and emitted that matters.
- **1.1a** [L3, would confuse or mislead her] "First, two quick questions from earlier lessons." — The lesson opens by testing her on earlier lessons. A girl meeting this for the first time has nothing to answer from, so her first experience is a question she cannot do.
- **1.1a** [F3, would confuse or mislead her] "Which type of EM wave has a slightly lower frequency than visible light?" — "EM wave", "frequency" and "visible light" are all used with no explanation anywhere in this lesson.
- **1.1a don't know (first time)** [new, would confuse or mislead her] "The Martians: Raging Martians Invaded Venus. What comes before Visible?" — The hint is a cut-off mnemonic she has never been given and which is not explained; "The Martians:" reads as garbled. It cannot help anyone who does not already know the spectrum order.
- **1.1a right** [F3, minor] "infrared comes just below visible light in the spectrum" — "Spectrum" is used without being explained.
- **1.1b** [F8, minor] "What does it give out that transfers the energy?" — The answer, infrared, was the answer to the question immediately before and has just been named in its reply, so she can pick it without thinking.
- **1.1b don't know (first time)** [L3, would confuse or mislead her] "Which EM wave was listed for heaters and cooking?" — The hint points to a list she has not seen in this lesson, so it is no easier than the question.
- **1.1b right** [new, minor] "Yes: electrical heaters are a use of infrared." — This is awkward revision-note wording. Say plainly that the heater gives out infrared, which carries the energy to the room.
- **1.1b "Ultraviolet"** [new, minor] "ultraviolet is used for lamps and tanning" — "Lamps" is misleading: ordinary lamps are for visible light. It also brings in uses of ultraviolet she has not been taught.
- **1.2** [F5, a teacher would correct it] "All bodies, which means all objects, emit and absorb infrared radiation, whatever their temperature." — "Emit" and "absorb" are both new and neither is explained as give out and take in. Infrared radiation itself is never described, for example as the warmth you feel from a fire.
- **1.3** [F3, minor] "the more infrared radiation it radiates in a given time" — "Radiates" is a third word for the same thing, after "gives out" and "emit", and is not explained.
- **1.4** [F8, a teacher would correct it] "Which of these emits infrared radiation?" — She was told "Even ice emits infrared radiation" two messages earlier, so the question only asks her to repeat it.
- **1.4** [new, minor] "Which of these emits infrared radiation?" — The tea and the ice appear only on the buttons; the question never names the objects, so it does not stand alone if she types.
- **1.4 don't know (first time)** [F2, minor] "Does it say all bodies, or only hot ones?" — "It" has nothing to refer to in the message; she has to guess it means an earlier bubble.
- **1.5** [P16, a teacher would correct it] "The intensity of the radiation means how much power arrives on each square metre." — For a body that is emitting, intensity is the power given out per square metre of its surface, not power that "arrives". The lesson file gives no such definition, so this is the script's own wording.
- **1.5** [F5, would confuse or mislead her] "The intensity, and the spread of wavelengths, both depend on the temperature of the body." — Intensity, power and "spread of wavelengths" all arrive in one message. Wavelength is never explained anywhere, yet the rest of key point 1 depends on it.
- **1.7** [new, would confuse or mislead her] "because more of its radiation moves to shorter wavelengths" — She has not been told that visible light has shorter wavelengths than infrared, or that colour depends on wavelength, so this explains nothing to her. "Radiation moves to shorter wavelengths" is also muddled wording.
- **1.8** [F8, a teacher would correct it] "A metal bar is heated more and more. Which is true of the radiation it emits?" — The two messages just before it gave the answer, the last one about this same piece of metal: "more of its radiation moves to shorter wavelengths".
- **1.8 don't know (first time)** [F7, would confuse or mislead her] "is yellow a shorter or longer wavelength than red?" — After "don't know" she is asked a new fact she has never been told, the order of colours by wavelength. That is harder than the original question, not easier.
- **1.8 "More of it is at longer wavelengths"** [P16, a teacher would correct it] "Yellow-white light has a shorter wavelength than red" — Yellow-white is a mixture of colours, not one wavelength. The correct point is that the glow contains more of the shorter wavelengths as well as red.
- **1.9** [new, minor] "what does a higher temperature change?" — The prompt is vague. She cannot tell that it wants both "emits more" and "more at shorter wavelengths".
- **1.9 All of them** [new, minor] "Yes: your line makes every point. You have this: All objects emit infrared radiation, whatever their temperature. You have this: A hotter object emits more, and more at shorter wavelengths." — "You have this:" twice in a row reads like a machine checklist, not a teacher's reply.
- **2.2** [F5, a teacher would correct it] "It does not reflect any radiation, and it does not transmit any." — "Perfect black body" and "transmit" are both new in one message, and "transmit" (let through) is never explained.
- **2.3** [new, a teacher would correct it] "A good absorber is also a good emitter. So a perfect black body would be the best possible emitter of radiation." — A surprising idea is simply asserted, with no reason or example. Most pupils expect something that absorbs everything to give out nothing, and she is given nothing to help her accept the opposite.
- **2.4** [F8, a teacher would correct it] "Which is true of a perfect black body?" — The right option, "It is the best possible emitter", is word for word what the message before it said.
- **2.4 don't know (first time)** [new, minor] "Good absorber, good ..." — This is a fragment to complete, not a question, and it does not connect to the three buttons she is shown again.
- **2.5** [new, a teacher would correct it] "Still needed: It is the best possible emitter." — The question asked only "what is a perfect black body?". A correct definition (absorbs all incident radiation) gets marked "Partly there" for missing something it did not ask for.
- **2.5 All of them** [new, minor] "Yes: your line makes every point. You have this: It absorbs all the radiation incident on it. You have this: It is the best possible emitter." — The same mechanical "You have this: … You have this: …" reply again.
- **3.3** [F8, a teacher would correct it] "For a while, more radiation goes into the drink than comes out of it. What happens to its temperature?" — The message just before said that absorbing faster than emitting makes the temperature increase, and the question hands her the "more goes in than comes out" step. Ask only about the cold drink in the warm room and let her work out the rest.
- **3.3 don't know (first time)** [new, minor] "More energy coming in than going out." — This is a statement fragment, not an easier question, and it switches from "radiation" to "energy" without saying they are linked.
- **3.4** [P6, minor] "A hot drink in a room does the opposite: it emits radiation faster than it absorbs it. This is one reason it cools down. When it reaches room temperature, the two rates are equal, and its temperature stays the same." — There are three ideas in one bubble: emitting faster, that this is only one reason it cools, and what happens at room temperature. It also opens with "does the opposite", which leans on the previous message.
- **3.4 to 3.8** [M1, a teacher would correct it] "The temperature of the Earth depends on many factors." — Five told messages in a row, each with only a Next button, cover the whole Earth section before she is asked anything. She will be tapping Next without reading.
- **3.5** [new, minor] "These include the rates of absorption and emission of radiation, and the reflection of radiation into space." — This is textbook-specification wording, with three abstract nouns in one sentence. A 15-year-old would not take anything from it.
- **3.8** [new, a teacher would correct it] "A diagram of the Earth often shows an arrow for each flow of radiation. To use one, compare the radiation absorbed with the radiation emitted" — She is told how to read a diagram that the script never shows her. Without the picture in front of her this means nothing.
- **3.8** [F1, minor] "more absorbed means the temperature rises, more emitted means it falls" — This is the same rule already stated in 3.2 and again in the reply to 3.3.
- **3.10** [new, a teacher would correct it] "The temperature then rises until the rates balance again." — She is not told why the rates would balance again (a warmer Earth emits more). The idea is told after the question and never checked.
- **4.1** [P10, a teacher would correct it] "Last, a required practical. It investigates how the nature of a surface affects how much infrared radiation it emits or absorbs." — The practical starts cold with no readiness questions. "Required practical" is exam jargon she has not met, and "the nature of a surface" is stiff wording for what the surface is like.
- **4.4 don't know (first time)** [new, a teacher would correct it] "Think of the perfect black body: the best emitter." — This invites her to treat matt black paint as a perfect black body, mixing up colour with the idealised object. The hint should say that a good absorber is a good emitter and ask which face would absorb best.
- **4.5** [F1, minor] "The result: the matt black face emits the most infrared, and the shiny silver face emits the least." — She has just read exactly this in the reply to 4.4 ("shiny silver emits the least. Matt black emits the most"), so the result is said twice in a row.
- **4.6** [new, a teacher would correct it] "Surfaces absorb infrared in the same order." — No order has been given. She was told the best and the worst, but the white face is never placed, so "the same order" is incomplete, and white later appears as a quiz option.
- **4.7** [new, minor] "put containers with different surfaces the same distance from a heater, and measure the temperature rise of each" — The description is too thin to picture: containers of what, measured with what, for how long? She could not describe this experiment afterwards.
- **4.8** [P8, minor] "which is the dependent variable: the thing you measure?" — With "the thing you measure" in the question and "The infrared detector reading" on a button, the answer is given away. Teach the term in a message first, then ask.
- **4.8 wrong answers** [F5, a teacher would correct it] "the surface is what you change, the independent variable" — "Independent variable" and "control variable" ("the distance is kept the same, a control variable") are introduced only in the wrong-answer replies. A girl who answers correctly never meets them, and one who answers wrongly meets them without being taught them.
- **4.9** [P6, minor] "Keep the water temperature, the distance and the detector the same. The hot water and the hot cube can scald or burn you, so handle them with care." — Two unrelated ideas, the fair test and safety, share one message. It also does not say why those things are kept the same.
- **4.10 All of them** [new, minor] "Yes: your line makes every point. You have this: Matt black is the best emitter and absorber. You have this: Shiny silver is the worst." — The same mechanical "You have this: … You have this: …" reply a third time.
- **4.14 don't know (first time)** [new, minor] "Black: it takes everything in." — This is a fragment that leans on the colour black, when a perfect black body is defined by absorbing everything, not by its colour.
- **4.16 "A white surface"** [new, minor] "Not quite: in the practical, shiny silver was worst at both emitting and absorbing." — The reply does not say where white comes or why. The lesson never told her, so choosing white was a fair guess that goes unexplained.
- **whole script** [P14, a teacher would correct it] "Button: Next" — As laid out, the whole lesson is Next buttons, three-option questions and four typed lines. There is no picture, no diagram for the Earth section and nothing to try, even in the practical.

## Overall

No, not as it is. The opening tests her on earlier lessons she has not had, with a broken mnemonic as the only help, and key point 1 rests on frequency, wavelength, intensity and power, none of which is explained, so the glowing-metal explanation and its hint would lose her. Several questions (1.4, 1.8, 2.4, 3.3) only ask her to repeat the sentence before them, and the black body idea that a good absorber is a good emitter is asserted with no reason. Key points 3 and 4 are sounder physics, but they are long runs of Next with a diagram that is described and never shown, and a practical with nothing to do. I would want the opening rewritten for a first-time learner, wavelength and emit/absorb taught properly, and the give-away questions fixed before she uses it.
