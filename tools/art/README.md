# Home School drawings

Original line engravings, drawn by code. `engrave.py` is the engine (surfaces are shaded by ruled lines);
`car.py` draws the carriage, `kit.py` the house, dial, chapter instruments and scale tubes, `decay.py` the half-life figure.
`subjects.py` draws the pictures for the subject and topic pages (the globe, the abacus and the twelve topic pictures).
Each saves a daytime PNG and an evening one (`_n`). Needs Python 3 with numpy, opencv-python and pillow.
The app uses the copies in `img/home-school/`; nothing here runs in the app.

## diagrams.py (stage 2)
Draws the Home School day and evening copies of the lesson diagrams from the originals in `diagrams/physics` and `diagrams/geography`.
After changing or adding an original there, run `python3 tools/art/diagrams.py --write`, then `--check`, and look at the result. Biology is not converted: its diagrams are to be redrawn when its topics come up.
