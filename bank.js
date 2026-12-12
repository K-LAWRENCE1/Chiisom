/* Learnence — question bank
   Written in exam style. These are original practice questions, not reproductions
   of WAEC / NECO / JAMB past papers (those are copyrighted).
   To add questions, copy the shape of any item: {q, o:[4 options], a:<index of correct>, e:<explanation>}
*/
window.PM_BANK = {
  maths: {
    name: "Mathematics",
    questions: [
      { q: "Simplify: 2/3 ÷ 4/9", o: ["3/2", "2/3", "8/27", "27/8"], a: 0,
        e: "Dividing by a fraction means multiplying by its reciprocal: 2/3 × 9/4 = 18/12, which simplifies to 3/2." },
      { q: "If 3x − 7 = 11, find x.", o: ["4", "5", "6", "7"], a: 2,
        e: "Add 7 to both sides: 3x = 18, so x = 6." },
      { q: "The area of a circle of radius 7 cm is (take π = 22/7)", o: ["44 cm²", "154 cm²", "49 cm²", "308 cm²"], a: 1,
        e: "Area = πr² = 22/7 × 7 × 7 = 154 cm². 44 cm is the circumference, not the area." },
      { q: "The sum of the interior angles of a pentagon is", o: ["360°", "450°", "540°", "720°"], a: 2,
        e: "Sum = (n − 2) × 180°. For a pentagon n = 5, so 3 × 180° = 540°." },
      { q: "Solve x² − 5x + 6 = 0.", o: ["x = 1 or 6", "x = 2 or 3", "x = −2 or −3", "x = 1 or 5"], a: 1,
        e: "Factorise: (x − 2)(x − 3) = 0, so x = 2 or x = 3." },
      { q: "Convert 1101 (base two) to base ten.", o: ["11", "12", "13", "14"], a: 2,
        e: "1×8 + 1×4 + 0×2 + 1×1 = 8 + 4 + 0 + 1 = 13." },
      { q: "Find the simple interest on ₦50,000 at 8% per annum for 3 years.", o: ["₦4,000", "₦12,000", "₦24,000", "₦40,000"], a: 1,
        e: "I = PRT/100 = (50,000 × 8 × 3)/100 = ₦12,000." },
      { q: "Evaluate log₁₀ 1000.", o: ["2", "3", "4", "10"], a: 1,
        e: "log₁₀ 1000 asks: 10 raised to what power gives 1000? 10³ = 1000, so the answer is 3." }
    ]
  },

  english: {
    name: "English Language",
    questions: [
      { q: "Choose the option that best completes the sentence: He has been living here ___ 2019.", o: ["for", "since", "from", "during"], a: 1,
        e: "\"Since\" is used with a point in time (2019); \"for\" is used with a length of time (for six years)." },
      { q: "Choose the word nearest in meaning: Her reply was candid.", o: ["rude", "frank", "careless", "shy"], a: 1,
        e: "Candid means honest and direct — frank. It does not mean rude." },
      { q: "Choose the option opposite in meaning: Water is scarce in that village.", o: ["rare", "abundant", "expensive", "limited"], a: 1,
        e: "Scarce means in short supply; its opposite is abundant." },
      { q: "The chairman's remarks were terse. This means the remarks were", o: ["lengthy", "brief", "confusing", "angry"], a: 1,
        e: "Terse means using few words — brief, sometimes to the point of seeming abrupt." },
      { q: "Choose the correctly spelt word.", o: ["occurence", "occurrence", "ocurrance", "occurance"], a: 1,
        e: "Occurrence has a double c and a double r: o-c-c-u-r-r-e-n-c-e." },
      { q: "Neither the teacher nor the students ___ present.", o: ["was", "were", "is", "be"], a: 1,
        e: "With \"neither…nor\", the verb agrees with the nearer subject — \"students\", which is plural, so \"were\"." },
      { q: "To bury the hatchet means to", o: ["hide a weapon", "make peace", "keep a secret", "abandon a plan"], a: 1,
        e: "It is an idiom meaning to end a quarrel and make peace." },
      { q: "She is senior ___ me.", o: ["than", "to", "from", "with"], a: 1,
        e: "Senior, junior, superior and inferior take \"to\", not \"than\"." }
    ]
  },

  biology: {
    name: "Biology",
    questions: [
      { q: "Which organelle is described as the powerhouse of the cell?", o: ["nucleus", "mitochondrion", "ribosome", "vacuole"], a: 1,
        e: "The mitochondrion releases energy from food through respiration, so it is called the powerhouse." },
      { q: "Photosynthesis in a green plant takes place in the", o: ["chloroplast", "mitochondrion", "cytoplasm", "nucleus"], a: 0,
        e: "Chloroplasts contain chlorophyll, which traps light energy for photosynthesis." },
      { q: "Which blood cells transport oxygen?", o: ["white blood cells", "platelets", "red blood cells", "plasma"], a: 2,
        e: "Red blood cells contain haemoglobin, which combines with oxygen for transport." },
      { q: "Which of the following is an amphibian?", o: ["lizard", "toad", "snake", "crocodile"], a: 1,
        e: "A toad lives partly in water and partly on land — the defining habit of amphibians." },
      { q: "The unit of heredity is the", o: ["gene", "nucleus", "gamete", "enzyme"], a: 0,
        e: "A gene is the section of DNA that carries the instructions for a trait." },
      { q: "Deficiency of vitamin C causes", o: ["rickets", "scurvy", "beri-beri", "night blindness"], a: 1,
        e: "Scurvy — bleeding gums and poor wound healing — results from lack of vitamin C." },
      { q: "The loss of water vapour from the leaves of a plant is called", o: ["translocation", "transpiration", "respiration", "guttation"], a: 1,
        e: "Transpiration is water loss as vapour, mainly through the stomata." },
      { q: "In humans, fertilisation normally takes place in the", o: ["ovary", "uterus", "fallopian tube", "cervix"], a: 2,
        e: "The sperm meets the egg in the fallopian tube (oviduct); the uterus is where the embryo develops." }
    ]
  },

  physics: {
    name: "Physics",
    questions: [
      { q: "The SI unit of force is the", o: ["joule", "newton", "watt", "pascal"], a: 1,
        e: "Force is measured in newtons. Joule is energy, watt is power, pascal is pressure." },
      { q: "A car covers 100 m in 20 s. Its average speed is", o: ["2 m/s", "5 m/s", "20 m/s", "0.2 m/s"], a: 1,
        e: "Speed = distance ÷ time = 100 ÷ 20 = 5 m/s." },
      { q: "Which device converts mechanical energy to electrical energy?", o: ["motor", "generator", "transformer", "battery"], a: 1,
        e: "A generator converts mechanical energy to electrical energy; a motor does the reverse." },
      { q: "The unit of electrical resistance is the", o: ["volt", "ampere", "ohm", "watt"], a: 2,
        e: "Resistance is measured in ohms (Ω)." },
      { q: "Light travels fastest in", o: ["water", "glass", "vacuum", "air"], a: 2,
        e: "Light is fastest in a vacuum, about 3 × 10⁸ m/s, and slows in denser media." },
      { q: "The weight of a body of mass 10 kg is (take g = 10 m/s²)", o: ["10 N", "100 N", "1 N", "1000 N"], a: 1,
        e: "Weight = mass × g = 10 × 10 = 100 N." },
      { q: "Which of the following is a vector quantity?", o: ["speed", "mass", "velocity", "temperature"], a: 2,
        e: "Velocity has both magnitude and direction. Speed and mass have magnitude only." },
      { q: "The bending of light as it passes from one medium into another is called", o: ["reflection", "refraction", "diffraction", "dispersion"], a: 1,
        e: "Refraction is the change in direction caused by a change in speed between media." }
    ]
  },

  chemistry: {
    name: "Chemistry",
    questions: [
      { q: "The atomic number of an element is the number of", o: ["neutrons", "protons", "electrons in the outer shell", "nucleons"], a: 1,
        e: "Atomic number = number of protons in the nucleus, which also equals the number of electrons in a neutral atom." },
      { q: "A solution with a pH of 4 is", o: ["acidic", "neutral", "alkaline", "amphoteric"], a: 0,
        e: "pH below 7 is acidic, 7 is neutral, above 7 is alkaline." },
      { q: "The chemical symbol for sodium is", o: ["So", "Na", "Sd", "N"], a: 1,
        e: "Sodium is Na, from the Latin natrium." },
      { q: "Which gas is produced when zinc reacts with dilute hydrochloric acid?", o: ["oxygen", "hydrogen", "chlorine", "carbon dioxide"], a: 1,
        e: "A metal plus a dilute acid gives a salt and hydrogen gas." },
      { q: "The change of a solid directly to a gas is called", o: ["evaporation", "sublimation", "condensation", "fusion"], a: 1,
        e: "Sublimation skips the liquid stage — as with iodine and dry ice." },
      { q: "A neutral oxygen atom has atomic number 8. How many electrons does it contain?", o: ["6", "8", "16", "2"], a: 1,
        e: "In a neutral atom the number of electrons equals the number of protons, so 8." },
      { q: "Which of the following is a noble gas?", o: ["oxygen", "nitrogen", "argon", "chlorine"], a: 2,
        e: "Argon is in Group 18 with a full outer shell — a noble gas." },
      { q: "Avogadro's constant is approximately", o: ["6.02 × 10²³", "3.01 × 10²³", "6.02 × 10⁻²³", "1.60 × 10⁻¹⁹"], a: 0,
        e: "One mole contains about 6.02 × 10²³ particles." }
    ]
  },

  government: {
    name: "Government",
    questions: [
      { q: "Nigeria gained independence in", o: ["1957", "1960", "1963", "1966"], a: 1,
        e: "Independence from British rule was on 1 October 1960." },
      { q: "Nigeria became a republic in", o: ["1960", "1963", "1966", "1979"], a: 1,
        e: "The 1963 Republican Constitution removed the Queen as head of state, with a Nigerian president instead." },
      { q: "The three arms of government are", o: ["legislature, executive and judiciary", "senate, house and cabinet", "federal, state and local", "army, police and customs"], a: 0,
        e: "Each arm checks the others: law-making, implementation and interpretation." },
      { q: "A system in which power is shared between a central government and state governments is called", o: ["unitarism", "federalism", "confederalism", "monarchism"], a: 1,
        e: "Federalism divides power between central and regional governments, as Nigeria's constitution does." },
      { q: "The upper chamber of Nigeria's National Assembly is the", o: ["House of Representatives", "Senate", "Council of State", "Federal Executive Council"], a: 1,
        e: "The Senate is the upper chamber; the House of Representatives is the lower chamber." },
      { q: "The head of the judiciary in Nigeria is the", o: ["Attorney-General", "Chief Justice of Nigeria", "Speaker", "Chief Judge of the High Court"], a: 1,
        e: "The Chief Justice of Nigeria heads the judicial arm of government and presides over the Supreme Court." },
      { q: "The 1963 Republican Constitution established Nigeria as", o: ["a federation", "a republic", "a dominion", "a unitary state"], a: 1,
        e: "It made Nigeria a republic with a Nigerian as ceremonial head of state." },
      { q: "Which party won the 1999 presidential election?", o: ["APP", "AD", "PDP", "ANPP"], a: 2,
        e: "The Peoples Democratic Party (PDP) won in 1999, beginning the current democratic era." }
    ]
  },

  economics: {
    name: "Economics",
    questions: [
      { q: "The fundamental problem of economics is", o: ["inflation", "scarcity", "unemployment", "poverty"], a: 1,
        e: "Resources are limited against unlimited wants — scarcity is the root problem." },
      { q: "According to the law of demand, other things being equal, as price rises quantity demanded", o: ["rises", "falls", "remains constant", "becomes zero"], a: 1,
        e: "Price and quantity demanded move in opposite directions — that is the law of demand." },
      { q: "Opportunity cost is best described as", o: ["the money paid for a good", "the value of the next best alternative forgone", "the total cost of production", "the price of a complementary good"], a: 1,
        e: "It is the value of the best alternative you gave up in order to choose." },
      { q: "A market structure with only one seller is called", o: ["oligopoly", "monopoly", "duopoly", "perfect competition"], a: 1,
        e: "Monopoly is a single seller; oligopoly is a few sellers; duopoly is two." },
      { q: "Gross domestic product measures", o: ["total money in circulation", "the value of final goods and services produced within a country in a period", "total government revenue", "the value of a country's exports"], a: 1,
        e: "GDP counts final output produced inside the country, whoever owns the firms." },
      { q: "Which of the following is an instrument of monetary policy?", o: ["taxation", "open market operations", "price control", "subsidy"], a: 1,
        e: "The central bank uses open market operations, reserve requirements and the policy rate. Taxation is fiscal policy." },
      { q: "Equilibrium price is the price at which", o: ["demand exceeds supply", "supply exceeds demand", "quantity demanded equals quantity supplied", "the market price is highest"], a: 2,
        e: "Equilibrium is where the demand and supply curves intersect — no surplus, no shortage." },
      { q: "Inflation is best defined as", o: ["a fall in the general price level", "a sustained rise in the general price level", "a rise in the price of one commodity", "a rise in bank lending"], a: 1,
        e: "Inflation is a sustained rise in the general price level, which reduces purchasing power." }
    ]
  }
};
