/* Learnence — study library
   Original revision notes written for this site, organised like textbooks so
   students can read a topic before drilling questions on it.
   Add a chapter by copying the shape: { t: "Title", body: ["paragraph", ...] } */
window.PM_BOOKS = [
  {
    id: "maths",
    title: "Mathematics",
    colour: "#1B4DE4",
    level: "JAMB · WAEC · NECO",
    chapters: [
      {
        t: "Indices and logarithms",
        body: [
          "An index tells you how many times a number multiplies itself. In aⁿ, a is the base and n is the index. Everything in this topic comes from five rules.",
          "Multiplying powers of the same base adds the indices: aᵐ × aⁿ = aᵐ⁺ⁿ. Dividing subtracts them: aᵐ ÷ aⁿ = aᵐ⁻ⁿ. A power raised to a power multiplies: (aᵐ)ⁿ = aᵐⁿ.",
          "Anything to the power zero is 1, and a negative index means reciprocal: a⁻ⁿ = 1/aⁿ. A fractional index is a root: a^(1/2) = √a, a^(2/3) = ∛(a²).",
          "Logarithms are the reverse question. If aⁿ = x then logₐx = n. So log₂8 = 3 because 2³ = 8. The three laws mirror indices: log(MN) = logM + logN, log(M/N) = logM − logN, log(Mⁿ) = n logM.",
          "Exam habit: when an equation has the unknown in the index, take logs of both sides. When every term is a power of the same base, write them all with that base first — 4ˣ = 2²ˣ, and the equation collapses."
        ]
      },
      {
        t: "Simultaneous equations",
        body: [
          "Two unknowns need two equations. There are two reliable methods: substitution and elimination.",
          "Elimination is usually faster. Multiply one or both equations so the coefficients of one unknown match, then add or subtract the equations to remove it. Solve for the remaining unknown, then substitute back into the simpler original equation.",
          "Substitution is better when one equation already has a letter alone, for example y = 2x + 1. Replace y in the second equation, solve the resulting single-variable equation, then find the other value.",
          "Worked shape: 2x + y = 11 and x − y = 1. Adding removes y and gives 3x = 12, so x = 4. Substituting gives 8 + y = 11, so y = 3.",
          "Check both values in the equation you did not use. Most lost marks in this topic are arithmetic slips, not method errors."
        ]
      }
    ]
  },
  {
    id: "english",
    title: "English Language",
    colour: "#153AA8",
    level: "JAMB · WAEC · NECO",
    chapters: [
      {
        t: "Comprehension that scores",
        body: [
          "Read the passage once quickly for the subject, then read the questions before the second reading. You are now reading for answers, not for pleasure.",
          "Answers sit in the passage, in order. If you have answered question 3 but not 2, stop: you have misread something and the next answers will be wrong too.",
          "Answer in your own words where the question says so. Copying a whole sentence loses marks because it shows you did not understand it.",
          "Watch the question word. 'Why' needs a reason, 'how' needs a method, 'which' needs a choice. A true statement that does not answer the question earns nothing.",
          "For inference questions, the answer is never written plainly — it must follow from what is written. Choose the option that is only one small step from the text, not the one that needs outside knowledge."
        ]
      },
      {
        t: "Concord: making subjects and verbs agree",
        body: [
          "A singular subject takes a singular verb, a plural subject takes a plural verb. The trap is that the subject is rarely next to the verb.",
          "Ignore anything between the subject and the verb. In 'The box of pencils is on the table', the subject is box, so it is 'is', not 'are'.",
          "'And' joins subjects and makes them plural: Tunde and Ada are here. But 'with', 'along with' and 'as well as' do not: Tunde, as well as Ada, is here.",
          "Collective nouns (team, family, committee) take a singular verb when the group acts as one unit: The committee has decided.",
          "Each, every, either, neither, everybody, nobody and somebody are singular: Everybody has finished. Neither of them was there."
        ]
      }
    ]
  },
  {
    id: "biology",
    title: "Biology",
    colour: "#1B4DE4",
    level: "JAMB · WAEC · NECO",
    chapters: [
      {
        t: "Cell structure and transport",
        body: [
          "Plant and animal cells share a cell membrane, cytoplasm and nucleus. Plant cells also have a cellulose cell wall, a large permanent vacuole and chloroplasts. Bacteria have no nucleus at all.",
          "The membrane is selectively permeable: water, oxygen and small molecules cross, large ones do not. Diffusion moves particles from high to low concentration and needs no energy. Osmosis is water only, through a membrane, from dilute to concentrated solution.",
          "Active transport goes against the concentration gradient and needs energy from respiration. Root hairs use it to pull mineral ions from soil that is weaker than the cell sap.",
          "A plant cell in pure water swells and becomes turgid; in strong sugar solution it loses water and plasmolyses. An animal cell in pure water bursts; in strong solution it shrinks, crenates.",
          "Exam habit: every transport question is really asking which direction water or particles move, and whether energy is used."
        ]
      },
      {
        t: "Photosynthesis and respiration",
        body: [
          "Photosynthesis: carbon dioxide + water + light energy → glucose + oxygen, in the chloroplasts, using chlorophyll. It stores energy.",
          "Limiting factors are light intensity, carbon dioxide concentration and temperature. Increase one while others are low and nothing improves — that is what 'limiting' means, and it is the usual graph question.",
          "Respiration releases the energy in glucose. Aerobic respiration uses oxygen and gives carbon dioxide and water. Anaerobic in muscle gives lactic acid; in yeast it gives ethanol and carbon dioxide.",
          "Both processes run in plants. In daylight photosynthesis is faster than respiration, so the plant takes in carbon dioxide and gives out oxygen. At night the reverse happens.",
          "Exam habit: if the question asks where the energy for a process comes from, the answer is respiration, never photosynthesis."
        ]
      }
    ]
  },
  {
    id: "chemistry",
    title: "Chemistry",
    colour: "#153AA8",
    level: "JAMB · WAEC · NECO",
    chapters: [
      {
        t: "Mole concept",
        body: [
          "One mole of any substance contains 6.02 × 10²³ particles. That number is the Avogadro constant, and it is the bridge between the mass you can weigh and the particles that react.",
          "Moles = mass ÷ molar mass. Molar mass is the formula mass in grams per mole, so CO₂ is 12 + 16 + 16 = 44 g/mol. 22 g of CO₂ is 0.5 mol.",
          "For gases at s.t.p., one mole occupies 22.4 dm³. At r.t.p. it is 24 dm³. Use the figure the question gives you.",
          "For solutions, moles = concentration (mol/dm³) × volume (dm³). 250 cm³ of 0.2 mol/dm³ solution contains 0.05 mol.",
          "Balanced equations give the ratio. Read the coefficients as moles, not as masses, or the answer will be nonsense."
        ]
      },
      {
        t: "Acids, bases and salts",
        body: [
          "An acid releases hydrogen ions in water. A base neutralises an acid; an alkali is a base that dissolves in water, releasing hydroxide ions.",
          "Strong versus weak is about complete or partial ionisation, not about concentration. Both strong and weak acids can be concentrated.",
          "Neutralisation: acid + base → salt + water. Acid + metal → salt + hydrogen. Acid + carbonate → salt + water + carbon dioxide.",
          "A salt is named from its two parents: hydrochloric acid gives chlorides, sulphuric acid gives sulphates, nitric acid gives nitrates, ethanoic acid gives ethanoates.",
          "Solubility rules worth knowing: all sodium, potassium and ammonium salts are soluble; all nitrates are soluble; most chlorides are soluble except silver and lead chloride; most sulphates are soluble except barium and lead sulphate."
        ]
      }
    ]
  },
  {
    id: "physics",
    title: "Physics",
    colour: "#1B4DE4",
    level: "JAMB · WAEC · NECO",
    chapters: [
      {
        t: "Motion and Newton's laws",
        body: [
          "Speed is distance ÷ time. Velocity is speed in a stated direction, so it is a vector and it can be negative. Acceleration is change in velocity ÷ time.",
          "The three equations of motion for uniform acceleration: v = u + at, s = ut + ½at², and v² = u² + 2as. Choose whichever one has only the quantity you want unknown.",
          "On a velocity–time graph, the slope is acceleration and the area under the line is distance covered. That single fact answers most graph questions.",
          "Newton's first law: a body stays at rest or in steady motion unless a resultant force acts. Second: F = ma. Third: every action has an equal and opposite reaction, acting on different bodies.",
          "Exam habit: draw the forces first. Most 'why did this fail' questions are really 'which force became unbalanced'."
        ]
      },
      {
        t: "Electric circuits",
        body: [
          "Ohm's law: V = IR, but only for a conductor at constant temperature. A filament lamp does not obey it because heating changes its resistance.",
          "In series, current is the same everywhere, voltages add, and resistances add. In parallel, voltage is the same across each branch, currents add, and 1/R = 1/R₁ + 1/R₂.",
          "Power is P = IV, P = I²R, or P = V²/R. Use the form that matches the two quantities you already know.",
          "Energy is power × time, and the domestic bill is in kilowatt-hours: a 100 W bulb on for 10 hours uses 1 kWh.",
          "Fuses and earth wires are safety, not convenience. The fuse protects the wiring by melting; the earth wire gives a fault current a safe path, which is why it never carries current in normal use."
        ]
      }
    ]
  },
  {
    id: "government",
    title: "Government",
    colour: "#153AA8",
    level: "JAMB · WAEC · NECO",
    chapters: [
      {
        t: "Constitutions",
        body: [
          "A constitution sets out how a state is organised: the powers of each arm, the rights of citizens, and the rules that bind government itself.",
          "A written constitution is a single documented body of rules, usually rigid and requiring a special procedure to amend. Nigeria's is written. The British one is largely unwritten, being conventions, statutes and common law accumulated over centuries.",
          "A rigid constitution is harder to change than ordinary law — deliberately, so that governments cannot rewrite the rules mid-term to suit themselves.",
          "Federal constitutions divide power between a central government and component units, and each level is supreme inside its own list. Unitary constitutions concentrate power at the centre.",
          "Exam habit: any question about 'advantages of a written constitution' is really about certainty, protection of rights and limited government. Disadvantages are rigidity and slow amendment."
        ]
      },
      {
        t: "Separation of powers",
        body: [
          "The legislature makes law, the executive implements it, and the judiciary interprets it. The point of separating them is to stop one body making, applying and judging the same law.",
          "Checks keep each arm honest: the legislature confirms appointments and can impeach; the executive can veto; the judiciary can strike down unconstitutional acts.",
          "In a presidential system the three arms are separate and each has a fixed term. In a parliamentary system the executive comes out of the legislature and depends on its confidence.",
          "Nigeria's 1999 Constitution runs a presidential system with a bicameral National Assembly: Senate and House of Representatives.",
          "Exam habit: distinguish separation of powers (between arms of one government) from separation of powers between federal and state, which is decentralisation, not the same thing."
        ]
      }
    ]
  },
  {
    id: "economics",
    title: "Economics",
    colour: "#1B4DE4",
    level: "JAMB · WAEC · NECO",
    chapters: [
      {
        t: "Demand and supply",
        body: [
          "Demand is willingness and ability to buy at a given price. Supply is willingness and ability to sell. Both are about a price, or they are not demand and supply at all.",
          "The law of demand: as price rises, quantity demanded falls, other things equal. The law of supply: as price rises, quantity supplied rises.",
          "A change in price moves you along the curve. Anything else — income, taste, population, price of a substitute — shifts the curve. Confusing the two loses more marks in this topic than anything else.",
          "Equilibrium is where the curves cross. Above it there is a surplus and price falls; below it there is a shortage and price rises.",
          "Elasticity measures how much quantity responds to price. Necessities like salt are inelastic; luxuries with close substitutes are elastic, and taxing them changes behaviour more."
        ]
      },
      {
        t: "Money and inflation",
        body: [
          "Money is anything generally accepted for payment and settlement of debt. Its functions are medium of exchange, unit of account, store of value and standard for deferred payment.",
          "Inflation is a sustained rise in the general price level. It is not one item getting dearer — it is the average, measured over time.",
          "Demand-pull inflation comes from too much money chasing too few goods. Cost-push comes from rising production costs, such as fuel or wages. Imported inflation arrives through the exchange rate.",
          "Effects: fixed-income earners and pensioners lose, debtors gain, savers lose, and exporters become uncompetitive if the currency does not adjust.",
          "Control: monetary policy (raise interest rates, reduce money supply), fiscal policy (cut spending, raise tax), and supply-side measures to increase output."
        ]
      }
    ]
  }
];
