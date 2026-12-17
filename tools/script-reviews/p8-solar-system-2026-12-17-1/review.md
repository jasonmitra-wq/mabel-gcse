# Review: p8-solar-system (2026-12-17)

Reviewer claude-fable-5-2, effort medium, 0 screenshots, 43 findings, cost $0.5927.

## Counts (made in code from the findings)

- new: 16
- F8: 6
- F2: 3
- F5: 3
- F15: 3
- L3: 2
- F1: 2
- F3: 1
- P6: 1
- P8: 1
- F9: 1
- L1: 1
- F12: 1
- P14: 1
- M1: 1

## Findings

- **1.1a** [L3, a teacher would correct it] "First, a quick question from an earlier lesson. What is gravity?" — The first thing she meets is a recall question on another lesson, with the option "A force of attraction between masses". She is new to this and may not have the word "masses" in this sense.
- **1.1a still doesn't know** [new, minor] "Gravity is a force of attraction between masses." — The final reply just states the definition, with no link to the dropped ball from the hint and no reason. The script promises "the answer and why".
- **1.2** [F2, minor] "Gravity acts in space as well, even where there is no air." — "As well" as what? If she answered correctly, nothing has mentioned the Earth or air, so the line hangs. It only makes sense after the wrong answer about air.
- **1.6** [F5, a teacher would correct it] "Many planets have moons going round them. A moon is a natural satellite: a natural object that travels round a planet." — Two new terms, "moon" (as a general word) and "natural satellite", arrive in one message. "Satellite" on its own is never explained.
- **1.7** [F8, a teacher would correct it] "What do you think the Moon travels round?" — The message just before said a moon "travels round a planet" and "The Earth has one moon, called the Moon". The answer has been handed to her, so "what do you think" is not a real question.
- **1.8** [F5, minor] "a much bigger group of stars: a galaxy. Our galaxy is called the Milky Way." — Two new terms, "galaxy" and "Milky Way", in one message.
- **1.9** [F8, a teacher would correct it] "Which of these is our solar system a small part of?" — The message immediately before said the solar system "is only a small part of" a galaxy called the Milky Way. She only has to copy it.
- **1.9 don't know (first time)** [new, minor] "Our galaxy is the much bigger group of stars." — This is not an easier question, just a statement that all but gives the answer. It reads oddly on its own ("the much bigger group", bigger than what?).
- **1.10** [new, a teacher would correct it] "In one line: what is in our solar system?" — She is asked to fit a star, eight planets, dwarf planets and moons into one line. She is then marked by a count ("your line makes 1 of the 3 points. Still needed: The eight planets..."), which reads like a machine, not a teacher.
- **1.10 don't know** [F15, a teacher would correct it] "A good line would be: our solar system has one star, the Sun, the eight planets and the dwarf planets that travel round it, and the moons, natural satellites, that travel round the planets." — Three points are strung into one long sentence full of commas. "one star, the Sun, the eight planets" is hard to parse as a list.
- **2.1** [L3, would confuse or mislead her] "An earlier lesson showed that an object in orbit is in continuous free fall" — This leans on a lesson she may not have had. As a first-time learner she is being reminded of something rather than taught it.
- **2.1** [F3, would confuse or mislead her] "continuous free fall" — "Free fall" is used without being explained, in the same message that introduces "orbit" and "larger body". That is too many new ideas at once.
- **2.1** [new, a teacher would correct it] "it moves sideways so fast that it keeps missing the planet" — "The planet" has not been mentioned in this message, and the very next question is about planets going round the Sun. She will not know what is missing what.
- **2.2** [F8, a teacher would correct it] "Which force do you think keeps the planets moving round the Sun?" — 2.1 has just said "gravity keeps pulling it in" and 1.2 said gravity "is what holds our solar system together". The answer was given before the question.
- **2.2** [new, a teacher would correct it] "keeps the planets moving round the Sun" — This wording suggests a force is needed to keep something moving, a well-known misconception. Gravity keeps the planets in orbit by turning them; it does not keep them going.
- **2.5** [new, minor] "Artificial satellites are used for things like weather pictures, phone signals and TV." — Ordinary mobile phone signals go through masts, not satellites. Satnav would be a safer example than "phone signals".
- **2.6** [P6, a teacher would correct it] "Each one orbits a larger body. Gravity provides the force that keeps it in orbit. Its orbit is close to circular." — Three separate similarities are told in one message as a list, with nothing for her to do.
- **2.6** [F1, minor] "Gravity provides the force that keeps it in orbit." — That gravity keeps things in orbit has already been said at 2.1, in the 2.2 reply and at 2.3. This is the fourth time in six steps.
- **2.7** [F8, minor] "Now the differences. What does a planet orbit?" — She was told at 1.4 that the planets travel round the Sun, and the 2.2 reply said "their orbits round the Sun". This is copying, and "the differences" are never actually set out before she is asked.
- **2.7 wrong answer (Another planet)** [new, a teacher would correct it] "an object that orbits a planet is a moon or a satellite" — Muddled: she has just been taught that a moon is a satellite. It should say "a moon or an artificial satellite".
- **2.8** [P8, a teacher would correct it] "A weather satellite was built by people and sent into orbit round the Earth. What kind of satellite is it?" — The question says "built by people", and 2.4 said "Artificial means made by people". The answer is in the question.
- **2.9** [new, would confuse or mislead her] ""Both orbit a larger body, kept there by gravity"" — She is asked for "one way" they are alike, and 2.6 taught three. If she writes "both have nearly circular orbits", which is correct, the check will tell her a point is "Still needed". The reply would not fit her answer.
- **2.9 don't know** [F15, minor] "A good line would be: a moon and an artificial satellite both orbit a larger body, kept in orbit by gravity, but a moon is a natural satellite and an artificial satellite is made by people." — Several points are joined into one long sentence.
- **3.1** [F9, a teacher would correct it] "Remember: speed is how fast something moves." — "Remember" treats her as revising. She may be meeting velocity and vectors for the first time.
- **3.1** [L1, a teacher would correct it] "Velocity is speed in a given direction. Velocity is a vector: it has a size and a direction." — Speed, velocity and vector all come in one short message at the start of the hardest key point. "Vector" is not needed for what follows.
- **3.2** [F12, minor] ""Yes, because its direction keeps changing"" — The right option carries the whole explanation and is the only "Yes"; the two wrong options say almost the same thing as each other. She can pick it without thinking.
- **3.2 don't know (first time)** [new, would confuse or mislead her] "Does the car's direction stay the same?" — The answer to this hint is "No", but the buttons are for the original question, where the right answer begins "Yes". A girl who is already unsure is likely to press a "No" button.
- **3.3** [new, a teacher would correct it] "Gravity always pulls it towards the centre of the orbit, the middle of the circle." — It never says that the Earth sits at the centre and that this is the Earth's pull. "The centre of the orbit" is left as an abstract point.
- **3.4** [new, would confuse or mislead her] "The pull of gravity is at right angles to the way the satellite is moving. A force at right angles does not speed it up or slow it down. It only turns it." — This is the hardest idea in the lesson and it is simply asserted, with no picture and no reason. A 15-year-old cannot picture "at right angles to the way it is moving" from words alone.
- **3.5** [F8, a teacher would correct it] "So, for a satellite in a circular orbit, what do you think stays the same?" — 3.4 has just said the force "does not speed it up or slow it down". The answer, speed, was given in the message before.
- **3.5** [F2, minor] "So, for a satellite in a circular orbit" — The message opens with "So", leaning on the previous message. Read on its own it follows from nothing.
- **3.5 don't know (first time)** [new, minor] "Gravity only turns it. Does turning change how fast it goes?" — A yes/no hint is asked, but the buttons offered are "Its direction / Its velocity / Its speed". She cannot answer the hint with them.
- **3.6** [F5, minor] "a stable orbit is an orbit at a steady radius. The radius is the distance from the centre of the orbit." — Two new terms, "stable orbit" and "radius", in one message. The radius is also not said to be the distance from the centre out to the satellite.
- **3.7** [new, would confuse or mislead her] "For an orbit to stay stable, the radius must change if the speed changes. A faster object needs a smaller orbit, closer in." — 3.6 has just said stable means a steady radius; now the radius "must change" to "stay stable". No reason is given for faster meaning closer in (gravity is stronger nearer the Earth), and it clashes with 2.1, where moving fast is what stops it falling in.
- **3.8** [F8, a teacher would correct it] "Satellite A orbits much further out than satellite B. Which one moves more slowly?" — 3.7 has just said "A slower object needs a larger orbit, further out". She only has to match the words.
- **3.8 still doesn't know** [new, a teacher would correct it] "In stable orbits, the satellite further out moves more slowly." — The final reply states the rule again with no reason, so a girl who did not follow is no further on.
- **3.9 don't know** [F15, minor] "A good line would be: gravity acts towards the centre, at right angles to the motion, so it changes the direction but not the speed, and a change of direction is a change of velocity." — Three or four points are joined in one sentence.
- **3.16 wrong answer (It is the same)** [new, a teacher would correct it] "for a stable orbit, the radius changes if the speed changes" — The same muddled sentence as 3.7. It does not tell her why further out means slower.
- **The end (summary points 1 to 3)** [F1, a teacher would correct it] "Summary, point 2 of 3: A moon and an artificial satellite both orbit a larger body, kept in orbit by gravity, but a moon is a natural satellite and an artificial satellite is made by people." — The three summary points are the three "good line" model answers repeated word for word. Each is a long multi-point sentence rather than a short summary.
- **The end (summary point 3)** [F2, a teacher would correct it] "Gravity acts towards the centre, at right angles to the motion, so it changes the direction but not the speed" — The sentence never says what is moving or the centre of what. Out of its question it has no subject (a satellite in a circular orbit).
- **The end (summary)** [new, a teacher would correct it] "Summary, point 3 of 3" — The summary leaves out the Milky Way, that planets orbit the Sun, and the whole stable-orbit idea (further out means slower). All of these were taught and quizzed.
- **whole script (most plainly 3.3 to 3.7)** [P14, would confuse or mislead her] "Button: Next" — There is no picture, no diagram of the solar system or an orbit, and nothing to try. It is tell, Next, tell, Next, then a copy-back question. Orbits and right-angle forces need a picture.
- **key points 1 and 2** [M1, a teacher would correct it] "Which of these is our solar system a small part of?" — Nearly every question can be answered by repeating the message before it, so there is nothing to think about. She would be bored well before key point 3.

## Overall

No, not as it is. Key points 1 and 2 are accurate and gentle, but almost every question is answered by the message just before it, so she is copying rather than thinking, and there is not a single picture or hands-on step. Key point 3 is the real problem: the right-angle force is asserted with no diagram, "the radius must change" for an orbit to "stay stable" contradicts the definition one message earlier and gives no reason, and 2.1 leans on "continuous free fall" from a lesson she may not have had. I would want a diagram for orbits, a proper explanation of why further out means slower, the hint questions fixed so they match the buttons (3.2, 3.5), and questions that make her predict before she is told.
