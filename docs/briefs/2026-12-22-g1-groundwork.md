Geography G1, step 1: groundwork. No lesson file, script or app code changes. No API calls. One commit.

STEPS
1. In C:\dev\mabel-gcse (or a worktree of it), run git status --porcelain. The only thing it may show is tools/site-test-runs/2026-12-15/p7-magnets/. Leave that folder alone. If anything else shows, STOP and report. Run git pull; HEAD should be a0185eb.
2. Copy C:\Users\jason\OneDrive - Sephira Investment Advisors\Documents\Claude Projects\Mabel\2026-12-22-g1-plan.md to docs/briefs/2026-12-22-g1-plan.md. Its md5 must be b1e8df72c808eee945d77c62dbbc5f6e. If it differs, STOP. Read it in full. Save this prompt, word for word, as docs/briefs/2026-12-22-g1-groundwork.md.
3. Specification. In data/spec/geography.md (local, gitignored) lay out section 3.1.1 under the headings 3.1.1.1 to 3.1.1.4, as was done for 3.2.2, from the PDF already in data/spec/src/. Check the PDF's md5 against data/spec/MANIFEST.md first. Add a dated note to MANIFEST.md. Then check section 2 and section 4 of the plan against the specification text, line by line. Report every content point the plan misses, adds or words wrongly. Do not edit the plan.
4. Exam evidence. Download the Geography Paper 1 (80351) question papers, mark schemes and examiner reports, specimen to the latest published, from the exam board's own site to data/exam/ (gitignored). List each in data/exam/MANIFEST.md with its URL and md5, as for Paper 2. If a download is blocked, list the exact URLs for Jason and carry on with the rest. From Section A write data/exam/g1-outcomes.md (local): the question types with marks; the points the mark schemes credit for each content point; the errors examiners name, numbered on from the last E-number.
5. Answer these from the mark schemes, quoting paper, question and at most 14 words each:
   a. What is credited for why plates move: convection, ridge push, slab pull?
   b. Is a collision margin, or the Himalayas, ever credited?
   c. Are the names Hadley cell, Ferrel cell, ITCZ, Coriolis effect, wind shear, or the names of the orbital cycles ever needed for a mark?
   d. How is storm surge explained?
   e. Which scale is used for earthquake size?
   f. How are the tectonic and storm named examples marked: how much specific detail earns the top level?
   If the mark schemes do not settle one, say so. Do not fill the gap from memory.
6. Figures. Write tools/pilot/g1-figures.md in the shape of tools/pilot/g5-figures.md. For each fact below, open a primary source in this session (USGS, the Japanese government, the UN or its agencies, the Philippine disaster agency, the Met Office, the Environment Agency, the IPCC, the World Bank or similar), and record the figure, year, source, URL and the date opened. Where sources disagree, record both. Where none can be opened, write "no source opened": never estimate.
   - Haiti 2010: magnitude, deaths, people made homeless, buildings damaged, main immediate and long-term responses.
   - Japan 2011: magnitude, deaths and how many from the tsunami, buildings damaged, main immediate and long-term responses.
   - Typhoon Haiyan 2013: wind speed (say over what time it is averaged), deaths, people displaced, homes damaged or destroyed, storm surge height at Tacloban, main immediate and long-term responses.
   - Somerset Levels floods 2013-14: rainfall, homes flooded, land flooded and for how long, cost, management before and since.
   - UK: the 2022 temperature record; evidence that UK weather is becoming more extreme.
   - Climate: when the Quaternary began; warming to date; sea level rise; the length of the ice core record; the cooling after Pinatubo in 1991; what the IPCC says about human influence and about tropical storms.
   - The World Bank income group today of Haiti, Japan and the Philippines.
   Do not research Hurricane Katrina.
7. Misconceptions. Add G1 rows to tools/pilot/misconceptions.md, numbered on from the last M-number, each with a source opened in this session.
8. docs/STATE.md: set the runbook position to "Geography G1, step 1 groundwork done; planning chat decides the open points (docs/briefs/2026-12-22-g1-plan.md)". In the Next list, mark Physics P4 to P8 as scripted with diagrams drawn, not finished: teach-sim and one real session are still open.
9. Run node tools/check-versions.js and node tools/audit-lessons.js. Expect ok; and exit 1 with errors 114 / 29 / 5 and warnings 142 / 106 / 34 / 6, unchanged.
10. Stage only the files you changed, by name; never git add -A. None may be in lessons/, js/, css/, data/spec/src/ or tools/site-test-runs/. No exam paper, mark scheme or specification text may be committed beyond the short quotes in step 5. Commit as ONE commit:
   Geography G1 groundwork: plan, exam evidence, sourced figures
   Push with git push origin HEAD:main, then git fetch and confirm origin/main is your commit.
11. Report: the commit hash; the differences from step 3; the answers to step 5 in full; the full text of tools/pilot/g1-figures.md; anything blocked or not found.

STOP there. Do not start writing lessons.
