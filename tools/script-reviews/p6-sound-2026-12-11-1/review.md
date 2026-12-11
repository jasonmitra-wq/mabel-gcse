# Review: p6-sound (2026-12-11)

Reviewer claude-fable-5-2, effort medium, 0 screenshots, 51 findings, cost $0.6603.

## Counts (made in code from the findings)

- F3: 16
- new: 14
- F8: 5
- F10: 3
- F7: 3
- L3: 2
- F1: 2
- P6: 2
- F5: 1
- F2: 1
- M1: 1
- P14: 1

## Findings

- **1.1a** [L3, would confuse or mislead her] "First, two quick questions from earlier lessons. A sound wave has a frequency of 110 Hz and a wavelength of 3 m. What is its speed?" — The lesson opens with a calculation that assumes she already knows the wave equation. A first-time learner is tested and may be told she is wrong before she has been taught anything.
- **1.1a** [F10, would confuse or mislead her] "Yes: v = f λ = 110 × 3 = 330 m/s." — The equation v = f λ is used without ever being stated with what v, f and λ stand for or their units.
- **1.1a don't know (first time)** [F10, would confuse or mislead her] "Use v = f λ." — The help for 'don't know' is a bare equation in symbols she has not been given. It is no easier than the question.
- **1.1a** [F3, a teacher would correct it] "a frequency of 110 Hz and a wavelength of 3 m" — Frequency, wavelength and Hz are used in the second message of the lesson and none of them is explained here or anywhere later.
- **1.1b** [L3, would confuse or mislead her] "Second: light passes from air into glass at an angle. Which way does it bend?" — This is a refraction-of-light question with 'the normal' in the options, assumed from earlier work. It has nothing to do with the sound lesson that follows and she can only guess.
- **1.1b don't know (first time)** [F7, a teacher would correct it] "The normal is the line at right angles to the surface." — The hint defines a word but gives her nothing to decide which way the light bends. She is no closer to the answer than before.
- **1.3** [F5, a teacher would correct it] "Sound is a mechanical wave: a wave that needs a medium of particles to travel." — Two new terms arrive in one sentence, 'mechanical wave' and 'medium'. 'Medium' is never explained, although it is used again in 2.1 and as 'media' in 4.5.
- **1.4** [F3, would confuse or mislead her] "Sound is a longitudinal wave: the particles oscillate parallel to the direction the sound travels." — 'Oscillate' is not explained, and 'longitudinal' is defined in one abstract line with nothing to compare it with. She would not be able to picture this.
- **1.6** [new, a teacher would correct it] "Where the particles are spread apart there is a rarefaction, a region of low pressure." — The script never says the compressions and rarefactions travel outward from the source while the particles only move to and fro. Without that she has no idea what the 'wave' actually is.
- **1.7** [F3, a teacher would correct it] "Why can sound not travel through a vacuum, such as space?" — 'Vacuum' has not been explained, and she has not yet been told that sound cannot travel through one (that comes in 1.8). The question assumes the fact it is about.
- **1.7** [F3, a teacher would correct it] "It is a transverse wave" — 'Transverse' is offered as an option, and the reply to it only says 'sound is longitudinal'. Transverse is never explained anywhere in the lesson.
- **1.8** [F1, minor] "Space has no particles, so there is no sound there." — This repeats what the reply to 1.7 has just told her ('a vacuum has none').
- **1.9** [F8, a teacher would correct it] "In one line: why can sound not travel through a vacuum?" — This is the same question as 1.7, which was answered in full two messages earlier and again in 1.8. She only has to copy the reply back.
- **1.9** [new, minor] "Yes: your line makes every point. You have this: Sound needs particles to vibrate. You have this: A vacuum has no particles." — The feedback reads like a marking checklist, not a teacher. 'You have this:' twice in a row is stilted.
- **2.1** [F3, a teacher would correct it] "It does not depend on the frequency or the amplitude." — Frequency and amplitude have not been explained (amplitude has not been mentioned at all). The sentence means nothing to her yet.
- **2.4** [F8, minor] "Sound travels through steel, water and air. Which order is fastest to slowest?" — The rule 'fastest through solids, slower through liquids and slowest through gases' was given two messages earlier. She only has to match steel, water and air to it.
- **2.6** [F8, a teacher would correct it] "In a storm, why do you see lightning before you hear its thunder?" — The message just before said 'Light travels at about 3 × 10⁸ m/s, far faster', which is the answer.
- **2.7** [F3, a teacher would correct it] "Sound can be reflected and refracted, just like other waves." — 'Refracted' is not explained, and 'just like other waves' assumes she has studied other waves. The line is dropped in with no example and no link to what is around it.
- **2.8** [new, minor] "Yes: your line makes every point. You have this: Sound travels fastest in solids. You have this: Sound travels slowest in gases." — The same stilted checklist feedback as in 1.9.
- **3.1** [F3, would confuse or mislead her] "A higher frequency gives a higher pitch" — Pitch is now tied to frequency, but frequency has still never been explained (how many vibrations each second) or given its unit. She is linking one new word to an unknown one.
- **3.1** [P6, minor] "Two properties of a sound wave decide how it sounds. How high or low a sound is, is called the pitch. A higher frequency gives a higher pitch: a piccolo makes high-frequency sound, and a bass guitar low-frequency sound." — Several ideas sit in one message. It promises 'two properties' and names only one, and many 15-year-olds will not know what a piccolo is.
- **3.2** [F3, a teacher would correct it] "A larger amplitude gives a louder sound: a shout has a bigger amplitude than a whisper." — Amplitude is never explained (how far the particles move from their rest position), so the rule is just words to memorise.
- **3.2** [new, minor] "How loud a sound is, is called the loudness." — This defines a word by itself and tells her nothing.
- **3.6** [F2, a teacher would correct it] "The change can go the other way too." — 'The change' has no referent. Nothing before this message called anything a change, so she cannot tell what is going the other way.
- **3.6** [new, would confuse or mislead her] "In a microphone, incoming sound makes a small part inside move back and forth." — A microphone is offered as an example of 'the other way', but it works the same way as the ear drum: sound makes a solid vibrate. Only the loudspeaker is the reverse, so the message is muddled.
- **3.7** [F3, a teacher would correct it] "normal human hearing runs from 20 Hz to 20 kHz, which is 20,000 Hz" — The lesson never says hertz is the unit of frequency or what 1 Hz means, yet the hearing range and two later questions depend on it.
- **3.10** [new, minor] "Yes: your line makes every point. You have this: Frequency sets the pitch. You have this: Amplitude sets the loudness." — The same stilted checklist feedback as in 1.9.
- **4.1** [new, minor] "An echo is a sound wave reflecting off a hard surface." — This is imprecise. An echo is the reflected sound that you hear a moment after the original, and saying so would set up the timing idea that follows.
- **4.2** [F10, a teacher would correct it] "Echo timing gives distances: distance = speed × time. The sound travels there and back, so the distance to the reflecting surface = (speed × time) ÷ 2." — Two equations appear in one message with no units, and it never says which time is meant (from making the sound to hearing the echo).
- **4.4** [new, a teacher would correct it] "You shout at a cliff and hear the echo 2.0 s later. The speed of sound in air is 330 m/s. How far away is the cliff, in m?" — With 2.0 s the ×2 and ÷2 cancel, so the answer is 330 m, the same number as the speed. She can get it right by copying a number, and the answer makes the method look pointless.
- **4.5** [F3, a teacher would correct it] "Ultrasound waves are partially reflected when they meet a boundary between two different media." — 'Media' (and 'boundary') are not explained. 'Deeper boundaries' is used before any setting, such as the body, has been given.
- **4.5 to 4.9** [M1, a teacher would correct it] "In industrial imaging, ultrasound finds hidden flaws, such as cracks, inside materials." — Five told messages in a row have only a Next button. There are similar runs at 1.2 to 1.6 and 3.4 to 3.7, and she would tap through without reading.
- **whole script** [P14, a teacher would correct it] "Button: Next" — There is nothing hands-on anywhere in the script: no wave to watch or control, and no picture of compressions and rarefactions. A longitudinal wave is very hard to grasp from words alone.
- **4.8** [new, minor] "A crack reflects part of the pulse back early." — 'Early' compared with what? It does not say the echo comes back sooner than the one from the far side of the material. 'Pulse' is also unexplained.
- **4.10** [new, would confuse or mislead her] "Why is ultrasound used instead of X-rays to scan a baby in the womb?" — Nothing in the lesson has told her about X-rays or the safety of ultrasound. She cannot answer this from what she has been taught and can only guess.
- **4.10** [F3, would confuse or mislead her] "Ultrasound is not ionising" — 'Ionising' is the right answer and appears in every reply, but it is never explained. Even after being told the answer she does not know why X-rays are harmful.
- **4.10 don't know (first time)** [F7, would confuse or mislead her] "Which kind of radiation can cause mutation of genes?" — After 'don't know' she gets a harder question on untaught material (radiation, mutation of genes), not an easier step.
- **4.11** [new, minor] "Yes: your line makes every point. You have this: It is partially reflected at each boundary. You have this: The rest carries on to deeper boundaries." — The same stilted checklist feedback as in 1.9.
- **5.1** [P6, minor] "Waves can be absorbed or reflected at boundaries, and they change speed from one material to another." — Three ideas (absorbed, reflected, change speed) come in one sentence after another idea in the same message. 'Absorbed' is not explained.
- **5.4** [F3, a teacher would correct it] "S-waves are transverse seismic waves." — 'Transverse' is used as if she knows it, but the lesson has never said what a transverse wave is.
- **5.5** [F8, a teacher would correct it] "Which kind of seismic wave cannot travel through a liquid?" — The message immediately before said of S-waves, 'They cannot travel through a liquid.' She only has to read it back.
- **5.7** [F3, would confuse or mislead her] "S-waves are absorbed by the liquid outer core and cannot travel through it." — 'Outer core' appears with no account of the Earth's layers. She has not been told the Earth has a core, let alone an outer one.
- **5.7** [new, a teacher would correct it] "This absorption is evidence that the outer core is liquid." — The reasoning is circular as written: it says the liquid core absorbs the waves, then calls that the evidence the core is liquid. The observation (no S-waves on the far side) should lead to the conclusion.
- **5.8** [new, would confuse or mislead her] "P-waves change speed at the boundary of the core, so their paths bend. Where they arrive shows the size of the core." — This is too big a jump. It does not say why a change of speed bends the path or how the arrival places give a size, so she would be lost. It is never checked afterwards.
- **5.9** [F8, a teacher would correct it] "What does the missing S-wave signal on the far side tell scientists?" — 5.7 has already said 'This absorption is evidence that the outer core is liquid', so the conclusion was given before she is asked to draw it.
- **5.10** [F1, minor] "The study of seismic waves gave new evidence about parts of the Earth that cannot be observed directly." — This says again what 5.1 said ('explore structures they cannot see directly') and adds nothing.
- **5.11** [new, minor] "Yes: your line makes every point. You have this: S-waves cannot travel through a liquid. You have this: S-waves are not detected on the far side of the Earth." — The same stilted checklist feedback as in 1.9.
- **5.14** [F3, a teacher would correct it] "Not quite: that is the speed of EM waves in a vacuum." — 'EM waves' is never explained. The lesson itself called this number the speed of light, so the reply should too.
- **5.15** [F3, minor] "A longer wavelength" — Wavelength is offered as an option though this lesson never explains it.
- **5.18** [F3, a teacher would correct it] "Not quite: seismic waves are not EM waves. P-waves are longitudinal." — 'Electromagnetic' as an option and 'EM waves' in the reply are terms the lesson has not taught.
- **5.18 don't know (first time)** [F7, a teacher would correct it] "P-waves travel through solids and liquids." — The hint does not help her decide between longitudinal and transverse. It is a different fact, not an easier step.

## Overall

No, I would not let her use it as it is. It opens with two questions on earlier work (v = f λ and refraction of light) that a first-time learner cannot do, and it never explains frequency, amplitude, hertz, medium, vacuum, transverse or ionising. The X-ray question at 4.10 cannot be answered from anything she has been told and its hint is harder than the question; several other questions (1.9, 2.6, 5.5, 5.9) are answered just before they are asked. The 3.6 microphone line and the 5.7 to 5.8 core argument are muddled or too compressed, and there are long runs of Next-only messages with nothing to see or try.
