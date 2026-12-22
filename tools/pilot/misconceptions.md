# Electricity pilot: known misconceptions

Brief docs/briefs/2026-10-19-evidence-layer.md, step 1c. Every item comes from a
published physics-education source that was opened and read on 2026-10-24 (not
from memory). The wording below is ours. The ids (M1 to M14) are used by the
lessons' "predict first" items, the quick check, the post-test and the delayed
test, and by tools/pilot/analyse.js.

Main source: the Institute of Physics' IOPSpark misconceptions database,
Electricity and Magnetism (https://spark.iop.org/misconceptions, filtered to
Electricity and Magnetism, 31 entries). Each entry cites the research it rests on;
the main studies are named below.

## In scope for the two pilot lessons

| Id | Misconception (our words) | Where it bites | Source (opened) |
|---|---|---|---|
| M1 | A lamp only needs one wire from the cell (the cell "gives" something to the lamp); a complete loop is not needed. | Q = I t key point; closed circuit | IOPSpark, "Some students hold a 'consumer-source' model of the simple circuit": https://spark.iop.org/some-students-hold-consumer-source-model-simple-circuit (cites Arnold and Millar 1987; Osborne 1983) |
| M2 | Current is partly used up by a lamp or other component, so less comes back to the cell. Very resistant to change. | current the same everywhere in one loop | IOPSpark, "Some students have differing ideas about what is happening in the wires of an electric circuit when it is working": https://spark.iop.org/some-students-have-differing-ideas-about-what-happening-wires-electric-circuit-when-it-working (cites Küçüközer and Kocakülah 2007, 2008) |
| M3 | Current flows out of both ends of the cell and the two currents "clash" or meet in the lamp. | current round one loop | same page as M2 |
| M4 | Sequential reasoning: a change affects only the parts "after" it in the loop, or only the component that was changed. | where an ammeter or a resistor sits in the loop | IOPSpark, "Many students see circuit behaviour as a sequence of causes and effects, rather than seeing the whole circuit as an interacting system": https://spark.iop.org/many-students-see-circuit-behaviour-sequence-causes-and-effects-rather-seeing-whole-circuit |
| M5 | A cell or battery always gives the same current, whatever circuit it is in. | adding a cell; adding a resistor | IOPSpark, "Many students think that a battery supplies the same current, regardless of the circuit in which it is used": https://spark.iop.org/many-students-think-battery-supplies-same-current-regardless-circuit-which-it-used (cites Küçüközer and Kocakülah 2007) |
| M6 | A battery stores charge or current (or "electricity"), not energy, and that is what runs out. | E = Q V key point | IOPSpark, "Many students think that electric current or electric charge (or 'electricity'), rather than energy, is stored in a battery": https://spark.iop.org/many-students-think-electric-current-or-electric-charge-or-electricity-rather-energy-stored-battery (cites Dupin and Johsua 1987) |
| M7 | "Electricity" or "energy" used for everything; effects explained by energy or "electricity" instead of current. | current versus energy transferred | IOPSpark, "Many students offer explanations of electrical effects in terms of energy, rather than electric current": https://spark.iop.org/many-students-offer-explanations-electrical-effects-terms-energy-rather-electric-current and "Students often struggle to define 'electricity' precisely": https://spark.iop.org/students-often-struggle-define-electricity-precisely |
| M8 | Potential difference is a result of the current, not its cause; "voltage flows" through the circuit; charge, current and pd not told apart. | potential difference key point | IOPSpark, "Few students can clearly distinguish the ideas of electric current and potential difference": https://spark.iop.org/few-students-can-clearly-distinguish-ideas-electric-current-and-potential-difference (cites Küçüközer and Kocakülah 2007, 2008); also "Students often consider the behaviour of a circuit in terms of current and much less often in terms of potential difference": https://spark.iop.org/students-often-consider-behaviour-circuit-terms-current-and-much-less-often-terms-potential |
| M9 | Cannot say what a voltmeter measures, especially across a lamp or resistor rather than across the cell. | voltmeter across a component; 1 V = 1 J per C | IOPSpark, "Few students can say in words what the physical quantity measured by a voltmeter is": https://spark.iop.org/few-students-can-say-words-what-physical-quantity-measured-voltmeter (cites Psillos, Tiberghien and Koumaras) |
| M10 | Not sure how to connect an ammeter to measure the current at a point (it must go in the loop, in series). | ammeter key point; both practicals | IOPSpark, "Many students are unable to connect an ammeter in a circuit correctly": https://spark.iop.org/many-students-are-unable-connect-ammeter-circuit-correctly (cites McDermott and Shaffer 1992) |
| M11 | Where a component is drawn on a circuit diagram matters (top or side), so two drawings of the same loop are taken as different circuits. | circuit symbols and reading diagrams | IOPSpark, "Many students cannot identify reliably when two different circuit diagrams are/are not showing the same circuit": https://spark.iop.org/many-students-cannot-identify-reliably-when-two-different-circuit-diagrams-areare-not-showing-same (cites Millar and King 1993) |
| M12 | Because R = V / I, the resistance of an ohmic resistor depends on the pd across it and the current through it (double the pd, double the resistance). | ohmic conductor key point | Li, J. and Singh, C., "Students' difficulties with equations involving circuit elements", University of Pittsburgh, arXiv:1602.04872, https://arxiv.org/pdf/1602.04872 (25% of introductory students chose "depends on current and pd only"); Garcia, J. C. and Herrera, M. U. (2004) "Detection of students' misconceptions regarding capacitance and resistance", Proceedings of the 22nd Samahang Pisika ng Pilipinas Physics Congress, https://proceedings.spp-online.org/article/view/SPP-2004-3G-01 (about one third of respondents) |
| M13 | The resistance at a point on an I-V graph is its gradient (rather than V ÷ I at that point); matters most for the filament lamp. | filament lamp; resistance from a graph | IOPSpark, "Episode 109: Electrical characteristics" (teaching notes): https://spark.iop.org/episode-109-electrical-characteristics |
| M14 | I-V and V-I graphs mixed up (which quantity is on which axis). | reading I-V graphs | same IOPSpark page as M13 |

## Found but outside these two lessons

These came up in the same sources but belong to other lessons or to no GCSE
statement in these sections. They are not used in the quick check or the tests.

- Two resistors in parallel are thought to have a larger resistance than one;
  the pd across each parallel branch; the pd across each resistor in series;
  spotting parallel resistors drawn in an unfamiliar way; the
  voltage-resistance-current model of a series circuit. All series and parallel
  circuits: p2-series-parallel. (IOPSpark misconceptions database, Electricity and
  Magnetism.)
- Conventional current flows the opposite way to electrons. The pilot lessons do
  not teach the direction of electron flow (not in these specification sections).
  (https://spark.iop.org/many-students-are-confused-idea-conventional-current)
- "A charge" used to mean "a charged particle". The lessons say "particles that
  carry charge" and never "a charge" for a particle, so nothing to correct.
  (https://spark.iop.org/some-students-may-conflate-charge-charged-particle)
- Most students see the battery as the source of all electrical effects in a
  circuit (an entry with references but no description).
  (https://spark.iop.org/most-students-see-battery-source-electrical-effects-circuit)

## Not found

No published misconception research on thermistors or LDRs turned up in the
sources reached (IOPSpark's database has none; a search found only revision
sites). For these components the evidence is the examiner reports
(tools/pilot/outcomes.md, errors 21 and 22). A blog post of an interview study on
"resistance is current over voltage" (science-education-research.com) could not be
opened here and is not used.

## Phase B, P2 rest (series and parallel, mains, power and energy, static)

Brief docs/briefs/2026-11-15-script-four-topics.md, step B1. Sources opened on
2026-11-15; the wording is ours. These ids are outside the pilot: they are not
in the "In scope" table above, so the pilot's quick check, tests and
js/pilot/misconceptions.js are unchanged. In the scripts they are the reasons
behind the named wrong options (a tap option's branch says which, in the
script's own words). Examiner errors E29 to E44 are in
data/exam/p2-rest-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M15 | Two resistors in parallel have a bigger total resistance than either one alone (resistances always add). | p2-series-parallel | IOPSpark, "Many students predict incorrectly that two resistors in parallel will have a larger resistance than each resistor alone": https://spark.iop.org/many-students-predict-incorrectly-two-resistors-parallel-will-have-larger-resistance-each-resistor ; examiner report 1H-NOV20 8.4 (E30) |
| M16 | The potential difference across each branch of a parallel circuit is a share of the supply, not the whole supply pd. | p2-series-parallel | IOPSpark, "Many students do not recognise that the potential difference across each resistor in a simple parallel circuit is the potential difference across the battery": https://spark.iop.org/many-students-do-not-recognise-potential-difference-across-each-resistor-simple-parallel-circuit |
| M17 | In series, the supply pd is shared equally whatever the resistances (or not shared at all); the bigger resistor does not get the bigger share. | p2-series-parallel | IOPSpark, "Many students cannot correctly predict the potential difference across each resistor in a series circuit…": https://spark.iop.org/many-students-cannot-correctly-predict-potential-difference-across-each-resistor-series-circuit ; examiner report 1F-JUN24 2.5, 2.6 (E29) |
| M18 | Adding a resistor in series leaves the current the same (the cell gives a fixed current); current is not set by the supply pd and the whole circuit's resistance together. | p2-series-parallel | IOPSpark, "Few students use the Voltage-Resistance-Current (VRI) model of a series circuit": https://spark.iop.org/few-students-use-voltage-resistance-current-vri-model-series-circuit (with M5 above) |
| M19 | Two resistors are only "in parallel" when drawn side by side as a ladder; the same circuit drawn another way is not recognised. | p2-series-parallel | IOPSpark, "Many students cannot identify reliably from a diagram whether or not two resistors in a circuit are in parallel when they are drawn in an unfamiliar format": https://spark.iop.org/many-students-cannot-identify-reliably-diagram-whether-or-not-two-resistors-circuit-are-parallel ; examiner report 1F-JUN22 6.1 (35% saw parallel) |
| M20 | Static charging happens because positive charges (protons) move, or an object becomes positive by gaining protons. | p2-static | The Physics Classroom, "Triboelectric Charging, Help 2" (names gaining protons as a common misconception): https://www.physicsclassroom.com/minds-on/static-electricity/mission-se3-triboelectric-charging/help/qg2help ; mark schemes 1F/1H-JUN18 10.1/01.1 ("mention of positive charge moving negates both marks"); examiner report 1H-JUN24 4.1 (E39) |
| M21 | Electric (static) forces are magnetic: charged objects have poles, or a magnet attracts a charged rod. | p2-static | IOPSpark, "Some students conflate magnetic and electrostatic effects": https://spark.iop.org/some-students-conflate-magnetic-and-electrostatic-effects ; examiner report 1F-JUN22 3.3 ("discussed magnetic poles") |
| M22 | Touching a charged object gives you the opposite charge (so you are attracted), rather than the same charge. | p2-static | examiner report 1H-JUN24 4.1 and 1F-JUN24 1.1 (38% knew a person touching a negative dome becomes negative) (E39) |

## Not found (P2 rest)

No published misconception research on mains wiring (live, neutral, earth),
ac and dc, or electrical power turned up in the sources reached (IOPSpark's
Electricity and Magnetism entries, 31, list none). For these the evidence is
the examiner reports (data/exam/p2-rest-outcomes.md, errors E31 to E38):
"direct" taken to mean the current or charge flows one way (the specification
asks about the potential difference); 240 V; live and neutral colours mixed;
the danger of a live wire with the switch open put in terms of current, not
potential; power taken as proportional to pd for a lamp; E = P t with time
or power not converted.

## Phase B, P1 Energy (stores, Ek/Ep/Ee, conservation, efficiency, power, heating, resources)

Brief docs/briefs/2026-11-15-script-four-topics.md, step B1. Sources opened on
2026-11-17 (IOPSpark pages read in the browser pane; the site refuses plain
fetches); the wording is ours. Outside the pilot, as for M15–M22. Examiner
errors E45 to E66 are in data/exam/p1-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M23 | Energy gets used up or lost (a flat battery has "no energy left"); it is the fuel or store that runs down, while the total energy stays the same. | p1-energy-stores, p1-conservation | IOPSpark, "The Law of Conservation of Energy" (14-16): https://spark.iop.org/collections/law-conservation-energy ; IOPSpark, "Energy: common knowledge, hard concept": https://spark.iop.org/energy-common-knowledge-hard-concept ; examiner reports 1F-JUN22 9.4, 1H-JUN22 1.4 ("saving energy", "waste no energy") (E56) |
| M24 | Energy disappears when an object stops for a moment (a ball at the top of its throw has no energy); the gravitational potential store is not seen. | p1-energy-stores, p1-kinetic-potential | IOPSpark, "Students may think that energy disappears when an object is thrown upwards": https://spark.iop.org/students-may-think-energy-disappears-when-object-thrown-upwards ; examiner report 1H-JUN23 7.2 |
| M25 | A moving object "has force"; force and energy are the same thing, so it stops when its force runs out. | p1-energy-stores, p1-kinetic-potential | IOPSpark, "Is force the same as energy?": https://spark.iop.org/force-same-energy |
| M26 | Energy belongs to living things (needed for life and activity), not to a raised book or a hot cup. | p1-energy-stores | IOPSpark, "Many students associate 'energy' with humans and other living things": https://spark.iop.org/many-students-associate-energy-humans-and-other-living-things |
| M27 | Heat is a substance (or "cold" is) that flows in and out of objects; heat and temperature are the same thing. | p1-heating | IOPSpark, "Many students think of heat as an intangible substance that can flow into and out of objects": https://spark.iop.org/many-students-think-heat-intangible-substance-can-flow-and-out-objects ; IOPSpark digest of Kautz et al. (2005): https://spark.iop.org/kautz-et-al-2005-parts-1-and-2 |
| M28 | Temperature measures how much energy an object holds (a bath and a cup of its water at the same temperature hold the same energy); specific heat capacity confused with heat capacity, conductivity or insulation. | p1-heating | IOPSpark digest of Harrison et al. (1999): https://spark.iop.org/harrison-et-al-1999 ; IOPSpark, "Some students see the more obvious 'heat' of very hot objects…": https://spark.iop.org/some-students-see-more-obvious-heat-very-hot-objects-different-objects-lower-temperatures ; examiner report 1H-JUN25 5.3 (E52) |
| M29 | Power and energy are the same thing (a more powerful kettle "has more energy"), rather than power being energy transferred each second. | p1-power | IOPSpark, "Energy: common knowledge, hard concept" (power as the rate of transfer of energy, a hard term): https://spark.iop.org/energy-common-knowledge-hard-concept ; examiner reports 1F-JUN23 4.4, 1F-JUN24 10.3 (E47) |
| M30 | Renewable means "can be used again" or "never runs out"; energy resources are conserved like energy. Resources are used up; renewable ones are replenished as they are used. | p1-national-grid | IOPSpark, "Resources, stores, pathways": https://spark.iop.org/resources-stores-pathways ; examiner reports 1F-JUN25 8.1, 1H-JUN25 1.1 (E61) |

## Not found (P1)

No published misconception research on efficiency calculations turned up in
the sources reached; the evidence is the examiner reports (E55 to E57:
multiplying by 100 when a decimal is asked, "saves energy", lubrication
answered as "rotates faster"). A diagnostic worksheet on calculating energy
(stem.org.uk, BEST) was found but is a download, so not opened or used.

## Phase B, P3 Particle model (states, density, changes of state, gas pressure)

Brief docs/briefs/2026-11-15-script-four-topics.md, step B1. Sources opened on
2026-11-17 (IOPSpark misconception pages, Properties of Matter domain, read in
the browser pane); the wording is ours. Outside the pilot, as for M15–M30.
Examiner errors E67 to E81 are in data/exam/p3-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M31 | Particles have the properties of the material: they get hot, expand, melt, are hard or coloured; heating a solid makes its particles bigger. | p3-particle-model, p3-pressure | IOPSpark, "Some students think that particles possess the same properties as the materials they compose": https://spark.iop.org/some-students-think-particles-possess-same-properties-materials-they-compose ; IOPSpark, "Many students attribute macroscopic properties (like hot, cold, expansion) to particles…": https://spark.iop.org/many-students-attribute-macroscopic-properties-hot-cold-expansion-particles-when-using-particulate |
| M32 | The particles in a solid do not move at all (they are packed tight in the diagram), rather than vibrating about fixed positions. | p3-particle-model | IOPSpark, "Many students think that atoms do not move in a solid": https://spark.iop.org/many-students-think-atoms-do-not-move-solid |
| M33 | There is air (or more of the substance) in the gaps between particles, rather than nothing. | p3-particle-model, p3-pressure | IOPSpark, "Some students think that there is air between air molecules": https://spark.iop.org/some-students-think-there-air-between-air-molecules |
| M34 | Mass is lost when a substance evaporates or melts; a gas weighs nothing or less than the same substance as a solid. Mass is conserved in a change of state. | p3-particle-model, p3-changes-of-state | IOPSpark, "Some students think that during evaporation mass is lost": https://spark.iop.org/some-students-think-during-evaporation-mass-lost ; "Some students think that gases do not have mass": https://spark.iop.org/some-students-think-gases-do-not-have-mass ; "…for the same mass of a substance, the liquid will weigh less than the solid": https://spark.iop.org/some-students-think-same-mass-substance-liquid-will-weigh-less-solid |
| M35 | Heavy objects sink and light ones float, whatever their size: density (mass per volume) not separated from mass. | p3-density | IOPSpark, "Some students think that heavy objects sink and light object float regardless of shape and size": https://spark.iop.org/some-students-think-heavy-objects-sink-and-light-object-float-regardless-shape-and-size |
| M36 | A change of state is not tied to a fixed temperature: the temperature keeps rising while ice melts or water boils; the energy supplied during melting raises the particles' kinetic energy. | p3-changes-of-state, p3-particle-model | IOPSpark, "Some students do not regard a change of state as being related to a specific temperature": https://spark.iop.org/some-students-do-not-regard-change-state-being-related-specific-temperature ; examiner reports 1H-JUN25 8.2, 1F-JUN25 4.8 (E74) |
| M37 | A heated gas has higher pressure because its particles expand (get bigger), not because they move faster and hit the walls harder and more often. | p3-pressure | IOPSpark, "Some students think that when air is heated the particles expand and cause high pressure": https://spark.iop.org/some-students-think-when-air-heated-particles-expand-and-cause-high-pressure ; examiner reports 1H-NOV20 10.3, 1H-JUN23 9.3 (E78) |
| M38 | A still gas exerts no pressure; pressure only comes from moving or squeezed air, or from particles hitting each other rather than the walls. | p3-pressure | IOPSpark, "Many students think that static gas does not apply pressure": https://spark.iop.org/many-students-think-static-gas-does-not-apply-pressure ; examiner reports 1H-NOV20 10.3, 1H-JUN25 8.3 (E78) |

## Not found (P3)

No published misconception research on the density required practical or on
p V = constant turned up in the sources reached; the evidence is the examiner
reports (E67 to E72, E79, E80: "weigh it on a scale", the mean of two
cylinder readings for a volume, p ÷ V = constant, kinetic energy said to rise
when a gas is compressed at constant temperature).

## Phase B, G5 The changing economic world (development, Nigeria, the UK economy)

Brief docs/briefs/2026-11-15-script-four-topics.md, step B1. Sources opened on 2026-11-19 (Gapminder pages read in
the browser pane); the wording is ours. Outside the pilot, as for M15–M38. Examiner errors E82 to E95 are in
data/exam/g5-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M39 | The world is split into two groups, rich and poor, with a gap between; in fact most countries are in the middle, and a single line such as the Brandt Line misleads. | g5-development | Gapminder, "The Gap Instinct" (Factfulness rule 1): https://www.gapminder.org/factfulness/gap/ |
| M40 | Poorer countries are not getting better; in fact health and incomes have improved fast in many of them, which people systematically underestimate (worse than chance). | g5-development, g5-nigeria | Gapminder, "Ignorance" (the Ignorance Project and the "Chimpanzee Test"): https://www.gapminder.org/ignorance/ |
| M41 | Debt relief is a loan; it cancels money owed. | g5-development | examiner report 8035/2 June 2023, 02.9 (E82) |
| M42 | Aid is the same as microfinance, tourism or a TNC's investment. | g5-development, g5-nigeria | examiner report 8035/2 June 2022, 02.10 (E83) |
| M43 | A rate (birth, death, infant mortality) is a total number of people, not a number per 1,000 each year. | g5-development | examiner report 8035/2 June 2022, 02.8 (E84) |

## Not found (G5)

No published research on misconceptions about Nigeria, TNCs or the UK economy turned up in the sources reached; the
evidence is the examiner reports (E85, E90, E92 to E95: generic TNC answers, "traditional industries" not understood,
"regional" not understood, the "jobs and money" catch-all, figures ignored or copied).

## Phase C, P4 Atomic structure (nuclear model, radioactivity, half-life, fission and fusion)

Brief docs/briefs/2026-11-27-phase-c-physics.md, step B1. Sources opened on
2026-11-27 (IOPSpark misconception pages, found through its sitemap and read in
the browser pane); the wording is ours. Outside the pilot, as for M15–M38.
Examiner errors E96 to E111 are in data/exam/p4-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M39 | An irradiated object becomes radioactive (irradiated food is radioactive); radiation itself is "radioactive" and is given out again later. Irradiation not told apart from contamination. | p4-half-life | IOPSpark, "Many students do not clearly distinguish between irradiation and contamination of an object": https://spark.iop.org/many-students-do-not-clearly-distinguish-between-irradiation-and-contamination-object ; examiner reports 1H-JUN23 05.5, 1H-JUN25 07.2 (E101) |
| M40 | After one half-life the sample has half its mass or volume, as if the decayed atoms vanish; in fact each decayed nucleus becomes a different nucleus and stays. | p4-half-life | IOPSpark, "Students may think that a sample of radioactive material would have half its original mass or volume after one half-life": https://spark.iop.org/students-may-think-sample-radioactive-material-would-have-half-its-original-mass-or-volume-after |
| M41 | Only large, heavy nuclei (uranium, plutonium) can be radioactive; a light isotope such as carbon-14 cannot be. | p4-radioactivity | IOPSpark, "Some students think only large nuclei can be radioactive": https://spark.iop.org/some-students-think-only-large-nuclei-can-be-radioactive |
| M42 | Radiation is artificial: it comes only from nuclear power stations, bombs and hospitals, not from rocks, the air or space. | p4-radioactivity | IOPSpark, "Some students think that (ionising) radiation only stems from nuclear power plants": https://spark.iop.org/some-students-think-ionising-radiation-only-stems-nuclear-power-plants ; "Many students are confused by the nature of radiation in general and some think it is artificial": https://spark.iop.org/many-students-are-confused-nature-radiation-general-and-some-think-it-artificial ; examiner reports 1F-JUN24 06.1, 1H-NOV20 05.1 (E108) |
| M43 | All radiation is harmful and useful only for weapons or power; the medical uses (tracers, radiotherapy) and the idea of weighing benefit against risk are unknown. | p4-half-life | IOPSpark, "Many students are aware that radiation can cause cancer but few are aware of beneficial uses": https://spark.iop.org/many-students-are-aware-radiation-can-cause-cancer-few-are-aware-beneficial-uses ; "Students' views about the risk of radiation and radioactive materials are based more strongly on everyday information than scientific ideas": https://spark.iop.org/students-views-about-risk-radiation-and-radioactive-materials-are-based-more-strongly-everyday |
| M44 | Atom models mixed together: electrons inside the nucleus, a Bohr model with no nucleus, a plum pudding with a centre; the order and evidence of the models confused. | p4-nuclear-model | IOPSpark, "Many students hold a range of atom models, including hybrid models consisting of combinations of different models and incorrect ideas": https://spark.iop.org/many-students-hold-range-atom-models-including-hybrid-models-consisting-combinations-different ; examiner reports 1H-JUN23 08.5, 1F-JUN23 02.7 (E106) |
| M45 | Ionising and non-ionising radiation not told apart; "radiation" means only nuclear radiation, so light and radio waves are not radiation, and ionisation is something that happens to cells. | p4-radioactivity, p4-half-life | IOPSpark, "Many students are unable to distinguish between non-ionising and ionising radiation and many do not think of light as 'radiation'": https://spark.iop.org/many-students-are-unable-distinguish-between-non-ionising-and-ionising-radiation-and-many-do-not ; examiner reports 1H-JUN22 07.3, 1H-JUN23 05.6 (E102) |
| M46 | A nuclear power station is as dangerous as a nuclear bomb: controlled and uncontrolled chain reactions not told apart. | p4-nuclear-fission | IOPSpark, "Students' views about the risk of radiation…" (example given there): https://spark.iop.org/students-views-about-risk-radiation-and-radioactive-materials-are-based-more-strongly-everyday ; examiner report 1H-JUN25 05.4 (E109) |

## Not found (P4)

No IOPSpark misconception page was found on fission, fusion, nuclear equations,
energy levels or the alpha scattering experiment itself; the evidence there is
the examiner reports (E105 to E107, E109, E110: electrons said to deflect alpha
particles, absorption and emission the wrong way round, a neutron that "hits"
rather than is absorbed, "atoms fuse").


## Phase C, P5 Forces (forces and motion, Newton's laws, stopping, momentum, gravity, springs, moments, pressure)

Brief docs/briefs/2026-11-27-phase-c-physics.md, step B1. Sources opened on
2026-11-28 (IOPSpark misconception pages, found through its sitemap and read in
the browser pane); the wording is ours. Outside the pilot, as for M15–M46.
Examiner errors E112 to E140 are in data/exam/p5-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M47 | Speed and velocity are the same thing; the direction is an optional extra. | p5-forces-motion | IOPSpark, "Many students conflate velocity with speed": https://spark.iop.org/many-students-conflate-velocity-speed |
| M48 | Acceleration is always in the direction the object moves, so a car slowing down is not accelerating. | p5-forces-motion | IOPSpark, "Many students think that an object's acceleration is always in the direction in which the object is moving": https://spark.iop.org/many-students-think-objects-acceleration-always-direction-which-object-moving |
| M49 | Graphs read as pictures: a rising line on a distance-time graph means going uphill. | p5-forces-motion | IOPSpark, "Some pupils interpret distance-time and speed-time graphs as though they were 'pictures' of a situation": https://spark.iop.org/some-pupils-interpret-distance-time-and-speed-time-graphs-though-they-were-pictures-situation |
| M50 | A heavier object falls faster than a lighter one of the same shape. | p5-forces-motion, p5-gravity | IOPSpark, "Many students think a heavier object will fall faster than a lighter one of the same general shape or size": https://spark.iop.org/many-students-think-heavier-object-will-fall-faster-lighter-one-same-general-shape-or-size |
| M51 | A force is needed to keep something moving at a steady speed; a bigger force means a bigger speed. | p5-newtons-laws | IOPSpark, "Many students think that a force is needed to keep an object moving with a constant speed": https://spark.iop.org/many-students-think-force-needed-keep-object-moving-constant-speed |
| M52 | The two forces of a third-law pair can differ in size: the bigger object pushes harder. | p5-newtons-laws, p5-momentum | IOPSpark, "Many students who do recognise that forces arise in pairs think that the two forces in a pair may differ in size": https://spark.iop.org/many-students-who-do-recognise-forces-arise-pairs-think-two-forces-pair-may-differ-size |
| M53 | Friction and the normal reaction mixed up; the two forces of a pair thought to act on the same object (first and third laws confused). | p5-newtons-laws | IOPSpark, "Some students confuse friction and the normal reaction": https://spark.iop.org/some-students-confuse-friction-and-normal-reaction |
| M54 | Mass and weight are two words for the same thing. | p5-gravity | IOPSpark, "Many students think of mass and weight as alternative words for the same property": https://spark.iop.org/many-students-think-mass-and-weight-alternative-words-same-property |
| M55 | There is no gravity in space, beyond the atmosphere, so a satellite floats. | p5-gravity | IOPSpark, "Many students think that an object beyond the Earth's atmosphere (in space) does not experience a force of gravity": https://spark.iop.org/many-students-think-object-beyond-earths-atmosphere-space-does-not-experience-force-gravity |
| M56 | Something moving in a circle feels a force outwards (a centrifugal force). | p5-gravity | IOPSpark, "Many students think that an object moving in a circle experiences a force away from the centre of the circle": https://spark.iop.org/many-students-think-object-moving-circle-experiences-force-away-centre-circle-centrifugal-force |
| M57 | Momentum is conserved only when the objects visibly move after a collision (not when a snowball hits a wall). | p5-momentum | IOPSpark, "Many students think conservation of momentum in collisions applies only when objects visibly move post-collision": https://spark.iop.org/many-students-think-conservation-momentum-collisions-applies-only-when-objects-visibly-move-post |
| M58 | Momentum and kinetic energy not told apart, nor which one is conserved. | p5-momentum | IOPSpark, "Many students are unable to distinguish clearly between momentum and kinetic energy…": https://spark.iop.org/many-students-are-unable-distinguish-clearly-between-momentum-and-kinetic-energy-and-recognize |
| M59 | Pressure acts only downwards. | p5-fluid-pressure | IOPSpark, "Many students think that pressure only acts downwards": https://spark.iop.org/many-students-think-pressure-only-acts-downwards |
| M60 | Heavy things sink and light things float, whatever their shape and size. | p5-fluid-pressure | IOPSpark, "Some students think that heavy objects sink and light object float regardless of shape and size": https://spark.iop.org/some-students-think-heavy-objects-sink-and-light-object-float-regardless-shape-and-size |

## Not found (P5)

No IOPSpark misconception page was found on stopping distances, springs (Hooke's
law, elastic potential energy) or moments; the evidence there is the examiner
reports (E124 to E128, E133 to E136: length used for extension, "slower" reaction
times, braking factors listed not explained, "momentum" for "moment").

## Phase C, P6 Waves (wave properties, EM spectrum, light, sound, black body radiation)

Brief docs/briefs/2026-11-28-p6-continue.md, step B1. Sources opened on
2026-11-28 in the browser pane (IOPSpark refuses automated fetches); the wording
is ours. Outside the pilot, as for M15–M60. Examiner errors E141 to E165 are in
data/exam/p6-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M61 | A wave carries the water (or air) along with it; one particle in a water wave moves along a wavy path. | p6-wave-properties, p6-sound | IOPSpark, "Most students think of waves 'carrying' material from one place to another": https://spark.iop.org/most-students-think-waves-carrying-material-one-place-another |
| M62 | Amplitude goes up with frequency and speed; a bigger wave travels faster. | p6-wave-properties | IOPSpark, "Many students think that the amplitude (like wavelength) is in some way proportional to frequency and speed": https://spark.iop.org/many-students-think-amplitude-wavelength-some-way-proportional-frequency-and-speed |
| M63 | Sound is carried by single air molecules travelling from the source to the ear. | p6-sound | IOPSpark, "Some students who have heard sound is 'carried' through the air may think sound is carried by individual molecules": https://spark.iop.org/some-students-who-have-heard-sound-carried-through-air-may-think-sound-carried-individual-molecules |
| M64 | Sound is slower in a solid because there is more "stuff" in the way. | p6-sound | IOPSpark, "Some students think sound needs an unobstructed path to travel at all": https://spark.iop.org/some-students-think-sound-needs-unobstructed-path-travel-all |
| M65 | Amplitude and frequency swapped: a louder sound is a higher one. | p6-sound | IOPSpark, "Many students confuse the effects of changing the amplitude and frequency of a sound wave on the pitch and volume of the sound": https://spark.iop.org/many-students-confuse-effects-changing-amplitude-and-frequency-sound-wave-pitch-and-volume-sound |
| M66 | White light is one colour of its own, not a mixture of colours. | p6-light | IOPSpark, "Students generally do not intuitively recognise white light is a mixture of colours of light": https://spark.iop.org/students-generally-do-not-intuitively-recognise-white-light-mixture-colours-light |
| M67 | A coloured filter adds its colour to the light, rather than absorbing the other colours. | p6-light | IOPSpark, "White light and filters" (Wrong Track and Right Lines): https://spark.iop.org/white-light-and-filters |
| M68 | A lens that is cut or partly covered makes only part of the image, or none. | p6-light | IOPSpark, "Some students believe a lens will not form an image if it is not whole": https://spark.iop.org/some-students-believe-lens-will-not-form-image-if-it-not-whole |
| M69 | Refraction drawn wrongly when the boundary is vertical, after learning it on horizontal boundaries. | p6-light, p6-wave-properties | IOPSpark, "Some students struggle to draw ray diagrams showing refraction when the boundary is depicted as vertical…": https://spark.iop.org/some-students-struggle-draw-ray-diagrams-showing-refraction-when-boundary-depicted-vertical-if-they |
| M70 | Radiation risk judged from the news, not the science: every "radiation" is dangerous; radiotherapy is dangerous in itself. | p6-em-spectrum | IOPSpark, "Students' views about the risk of radiation and radioactive materials are based more strongly on everyday information than scientific ideas": https://spark.iop.org/students-views-about-risk-radiation-and-radioactive-materials-are-based-more-strongly-everyday |

## Not found (P6)

No IOPSpark misconception page was opened on black body radiation, the order of
the EM spectrum or seismic waves; the evidence there is the examiner reports
(E150, E151, E163, E164: same speed in a vacuum, infrared above visible, black
body confused with radioactivity, liquid and solid layers confused).

## Phase C, P7 Magnetism (magnets, motor effect, induction, transformers)

Brief docs/briefs/2026-12-13-p7-continue.md, step B1. Sources opened on
2026-12-13 in the browser pane (IOPSpark misconceptions listing, Electricity and
Magnetism nodes: Magnet, Magnetic Field, Magnetic Field from a Wire, Magnetic
Force, Electromagnetism); the wording is ours. Outside the pilot, as for M15–M70.
Examiner errors E166 to E183 are in data/exam/p7-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M71 | Every metal is attracted to a magnet, and a bigger magnet is always a stronger one. | p7-magnets | IOPSpark, "Many students expect all metals to be attracted by magnets and think that the size of the magnet dictates its strength": https://spark.iop.org/many-students-expect-all-metals-be-attracted-magnets-and-think-size-magnet-dictates-its-strength |
| M72 | Magnetic effects are not explained by poles: like poles repel and unlike poles attract is adopted only slowly. | p7-magnets | IOPSpark, "Many students are slow to adopt the idea of magnetic poles…": https://spark.iop.org/many-students-are-slow-adopt-idea-magnetic-poles-and-only-gradually-come-see-magnetic-effects-terms |
| M73 | A magnetic field is known as a region, but field lines cannot be drawn for a bar magnet, a wire or a coil. | p7-magnets | IOPSpark, "Many students are unable to accurately represent a magnetic field using field lines": https://spark.iop.org/many-students-are-unable-accurately-represent-magnetic-field-using-field-lines |
| M74 | Only electromagnets are magnetic; a single straight wire carrying a current has no magnetic field. | p7-magnets | IOPSpark, "Many students know of electromagnets, but fewer recognise that there is a magnetic effect around any current-carrying wire": https://spark.iop.org/many-students-know-electromagnets-fewer-recognise-there-magnetic-effect-around-any-current-carrying |
| M75 | A magnet "sticks" to certain objects; the attraction is not seen as a force acting at a distance or through other materials. | p7-magnets | IOPSpark, "Many students think magnets stick to specific objects instead of understanding the attractive force that acts at a distance…": https://spark.iop.org/many-students-think-magnets-stick-specific-objects-instead-understanding-attractive-force-acts |
| M76 | The direction of the force on a wire or coil in a magnetic field cannot be predicted (it is guessed as along the field or along the current). | p7-motor-effect | IOPSpark, "Many students have difficulty predicting the direction of the force in electromagnetism": https://spark.iop.org/many-students-have-difficulty-predicting-direction-force-electromagnetism |
| M77 | Whether a pd is induced in a wire moving in a field cannot be predicted (any wire near a magnet is expected to have one). | p7-induction, p7-transformers | IOPSpark, "Many students struggle to predict if a potential difference will be induced in a wire moving in a magnetic field": https://spark.iop.org/many-students-struggle-predict-if-potential-difference-will-be-induced-wire-moving-magnetic-field |

## Not found (P7)

No IOPSpark misconception page was found on transformers, the National Grid,
motors, loudspeakers or microphones; the evidence there is the examiner reports
(E175, E176, E180, E181, E183: commutator role, loudspeaker and microphone
swapped, iron "conducts", the field placed round the primary, pd and current
swapped in the grid).


## Phase C, P8 Space physics (solar system, life cycle of a star, red-shift)

Brief docs/briefs/2026-12-15-p8-continue.md, step B1. Sources opened on
2026-12-15 in the browser pane (IOPSpark misconceptions listing, Earth and
Space domain, all 39 entries read by title; the eight below opened); the
wording is ours. Outside the pilot, as for M15–M77. Examiner errors E184 to
E199 are in data/exam/p8-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M78 | The Earth is at the centre of the solar system and the Sun and Moon go round it. | p8-solar-system | IOPSpark, "Some students use a geocentric model of the solar system i.e. the Earth at the centre": https://spark.iop.org/some-students-use-geocentric-model-solar-system-ie-earth-centre |
| M79 | The Earth and the Moon both orbit the Sun separately; the Moon is not seen as orbiting the Earth. | p8-solar-system | IOPSpark, "Some students think the Earth and Moon are both orbiting the Sun without the Moon orbiting Earth": https://spark.iop.org/some-students-think-earth-and-moon-are-both-orbiting-sun-without-moon-orbiting-earth |
| M80 | The Earth, Sun and Moon are about the same size (or the Earth is bigger than the Sun); the distances between planets are far smaller than they are. | p8-solar-system | IOPSpark, "Some students assume the Earth, Sun and Moon are approximately the same size": https://spark.iop.org/some-students-assume-earth-sun-and-moon-are-approximately-same-size ; "…distances between planets in the solar system are much smaller than they are": https://spark.iop.org/solar-system-scale |
| M81 | There is no gravity in space (or gravity needs air), so nothing pulls on a satellite in orbit. | p8-solar-system | IOPSpark, "Some students get confused by scientific language and think that there is no gravity in space": https://spark.iop.org/some-students-get-confused-scientific-language-and-think-there-no-gravity-space ; "Some students think that gravity requires the presence of air…": https://spark.iop.org/some-students-think-gravity-requires-presence-air-so-there-no-gravity-moon-or-space |
| M82 | Planetary orbits are either perfect circles or very stretched ellipses (in fact they are only slightly elliptical; the GCSE treats them as circular). | p8-solar-system | IOPSpark, "Some students think that planetary orbits are circular or very elliptical": https://spark.iop.org/some-students-think-planetary-orbits-are-circular-or-very-elliptical |
| M83 | All stars are the same size; a star looks bright or dim only because of its distance. | p8-life-cycle-of-a-star | IOPSpark, "Some students think that all stars are the same size": https://spark.iop.org/some-students-think-all-stars-are-same-size |

## Not found (P8)

The IOPSpark Earth and Space listing (39 entries, read 2026-12-15) has no
page on star formation, fusion in stars, the life-cycle stages, red-shift,
the expanding universe or the Big Bang; its Star node holds only M83. The
evidence there is the examiner reports (E188 to E192, E194 to E198: fusion
not named, main sequence forces unknown, life-cycle order and detail, life
cycle confused with the Big Bang, red-shift as an increase in wavelength,
red-shift and distance, the early universe thought to be big, "expanding"
without "at an increasing rate").


## Phase C, G1 The challenge of natural hazards

Brief docs/briefs/2026-12-22-g1-groundwork.md, step 7. Sources opened on
2026-12-22; the wording is ours. Lesson ids are those planned in
docs/briefs/2026-12-22-g1-plan.md; five of the eight do not exist yet. The SERC
list was put together by geology teachers, not measured in a study, and most of
the evidence is from US students. Examiner errors E200 to E224 are in
data/exam/g1-outcomes.md (local).

| Id | Misconception (our words) | Lesson | Source (opened) |
|---|---|---|---|
| M84 | The mantle is a liquid, so the plates float on a sea of melted rock. | g1-tectonic-hazards | Clark and Libarkin (2008), Geological Society of America abstract, 495 US college students: https://gsa.confex.com/gsa/2008AM/webprogram/Paper148647.html ; also SERC (Carleton College), Teach the Earth, list of common misconceptions, "Earth's Structure": https://serc.carleton.edu/NAGTWorkshops/intro/misconception_list.html |
| M85 | Magma comes from a melted layer just under the crust, and rock melts only because it gets hotter. | g1-tectonic-hazards | SERC (Carleton College), Teach the Earth, list of common misconceptions, "Volcanoes": https://serc.carleton.edu/NAGTWorkshops/intro/misconception_list.html |
| M86 | Only the continents move, and the edge of a continent is always the edge of a plate. | g1-tectonic-hazards | SERC (Carleton College), Teach the Earth, list of common misconceptions, "Plate Tectonics": https://serc.carleton.edu/NAGTWorkshops/intro/misconception_list.html |
| M87 | In an earthquake the ground opens and swallows people, or the shaking itself kills. | g1-tectonic-effects | SERC (Carleton College), Teach the Earth, list of common misconceptions, "Earthquakes": https://serc.carleton.edu/NAGTWorkshops/intro/misconception_list.html |
| M88 | Volcanoes are only a danger, never a useful resource. | g1-living-with-hazards | SERC (Carleton College), Teach the Earth, list of common misconceptions, "Volcanoes": https://serc.carleton.edu/NAGTWorkshops/intro/misconception_list.html |
| M89 | A place that has just been hit is now safe for years; a "one in 100 years" event cannot come twice close together. | g1-natural-hazards | NOAA National Hurricane Center staff, "Common Misperceptions" (NOAA text, reprinted by WeatherNation, 2018): https://www.weathernationtv.com/news/hurricanes-common-misperceptions-heard-from-the-national-hurricane-center |
| M90 | The Equator is hotter because it is closer to the Sun. | g1-weather-hazards | SERC (Carleton College), Teach the Earth, list of common misconceptions, "Climate": https://serc.carleton.edu/NAGTWorkshops/intro/misconception_list.html |
| M91 | The Sun has nothing to do with wind (the moon or clouds make it, or wind blows at night so it cannot be the Sun). | g1-weather-hazards | Polito and others, American Meteorological Society conference paper: over 54% of 64 US 6th-grade students saw no link: https://ams.confex.com/ams/pdfpapers/141857.pdf |
| M92 | Outside the forecast cone you are safe from a tropical storm (the cone shows only where the centre may go). | g1-storm-effects | NOAA National Hurricane Center staff, as for M89: https://www.weathernationtv.com/news/hurricanes-common-misperceptions-heard-from-the-national-hurricane-center |
| M93 | The hole in the ozone layer causes global warming, or the ozone layer is what traps the heat. | g1-climate-change | Shepardson and others (2011), Climatic Change 104: 481–507, study of 51 US school students and review of earlier studies: https://sciencepolicy.colorado.edu/students/envs_4800/shepardson_2011.pdf |
| M94 | Sunlight coming in and heat going out from the Earth are the same thing, so what greenhouse gases trap is "the Sun's rays". | g1-climate-change | Shepardson and others (2011), Climatic Change 104: 481–507, study of 51 US school students and review of earlier studies: https://sciencepolicy.colorado.edu/students/envs_4800/shepardson_2011.pdf |
| M95 | The greenhouse effect is caused only by people (there is a natural one too). | g1-climate-change | SERC (Carleton College), Teach the Earth, list of common misconceptions, "Greenhouse Warming": https://serc.carleton.edu/NAGTWorkshops/intro/misconception_list.html |
| M96 | Ice ages are over for good, and there have always been ice caps on Earth. | g1-climate-change | SERC (Carleton College), Teach the Earth, list of common misconceptions, "Glacial Systems": https://serc.carleton.edu/NAGTWorkshops/intro/misconception_list.html |

## Not found (G1)

- The study closest to the topic, Lane and Coutts (2012), on school geography
  students' ideas about tropical cyclones, refused to open (403), so nothing is
  taken from it.
- No source was opened showing that students think low pressure sucks up the
  sea in a storm surge. The US National Weather Service page opened gives the
  correct physics only (tools/pilot/g1-figures.md).
- No source was opened on UK extreme weather, on effects against responses, or
  on the types of plate margin. The evidence there is the examiner reports
  (E200, E203, E209, E211, E216).
