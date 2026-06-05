import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SeedQuestion = {
  subject: "MATHEMATICS" | "PHYSICS" | "CHEMISTRY" | "BIOLOGY";
  topic: string;
  subtopic: string;
  roundType: "ROUND_ONE" | "SPEED_RACE" | "PROBLEM_OF_THE_DAY" | "TRUE_FALSE" | "RIDDLE";
  difficulty: "EASY" | "MEDIUM" | "HARD" | "NSMQ_FINAL_LEVEL";
  timeLimitSeconds: number;
  questionText: string;
  answer: string;
  acceptedAnswers: string[];
  shortcutSolution: string;
  fullSolution: string;
  commonTrap: string;
  encouragement: string;
  repeatedPattern: string;
  patternFamily: string;
  tags: string[];
  riddleClues?: { clueNumber: number; clueText: string; points: number }[];
};

const subjects = ["MATHEMATICS", "PHYSICS", "CHEMISTRY", "BIOLOGY"] as const;
const topicMap = {
  MATHEMATICS: ["Algebra", "Geometry", "Number Theory", "Calculus", "Probability"],
  PHYSICS: ["Mechanics", "Electricity", "Waves", "Heat", "Optics"],
  CHEMISTRY: ["Stoichiometry", "Acids and Bases", "Organic Chemistry", "Bonding", "Electrochemistry"],
  BIOLOGY: ["Cell Biology", "Genetics", "Ecology", "Human Biology", "Plant Biology"]
};

const base: SeedQuestion[] = [
  q("MATHEMATICS", "Algebra", "Quadratics", "ROUND_ONE", "EASY", 30, "Find the sum of the roots of x^2 - 7x + 10 = 0.", "7", ["seven"], "For x^2 + bx + c, sum of roots is -b.", "Here b = -7, so the sum is -(-7) = 7.", "Factoring first can waste time when only the sum is required.", "You spotted the coefficient pattern. Keep training that reflex.", "sum of quadratic roots", "vieta", ["algebra", "quadratic"]),
  q("MATHEMATICS", "Geometry", "Angles", "SPEED_RACE", "EASY", 10, "The angles of a triangle are 40 degrees, 60 degrees and x. Find x.", "80", ["80 degrees"], "Triangle angles add to 180 degrees.", "x = 180 - 40 - 60 = 80 degrees.", "Do not subtract from 360; that is a quadrilateral reflex.", "Fast and clean. This is the pace champions need.", "triangle angle sum", "geometry sums", ["geometry"]),
  q("MATHEMATICS", "Number Theory", "Divisibility", "TRUE_FALSE", "MEDIUM", 20, "True or False: Every number divisible by 6 is divisible by both 2 and 3.", "True", ["T"], "6 = 2 x 3, so divisibility by 6 forces both tests.", "A number divisible by 6 has factors 2 and 3 because 2 and 3 are coprime.", "The word 'every' is safe here because the factor condition is exact.", "Good logic. Trust definitions when the wording is precise.", "divisibility by composite numbers", "number properties", ["true-false"]),
  q("MATHEMATICS", "Calculus", "Rates", "PROBLEM_OF_THE_DAY", "HARD", 120, "A square metal plate expands so that its side length increases from 10 cm at 0.2 cm/s. Find the rate of increase of area when the side is 10 cm.", "4", ["4 cm^2/s", "4 square centimetres per second"], "For A = s^2, dA/dt = 2s ds/dt.", "At s = 10 and ds/dt = 0.2, dA/dt = 2 x 10 x 0.2 = 4 cm^2/s. Examiners are testing related rates and units.", "Multiplying 10 by 0.2 gives only edge growth effect, not area rate.", "You missed the pattern, not the whole topic. Try 3 more from related rates.", "related rates area derivative", "calculus rates", ["potd", "calculus"]),
  r("MATHEMATICS", "Number Theory", "Prime Numbers", "I am a whole number greater than one.", "My only positive factors are one and myself.", "I divide products in Euclid's famous lemma.", "I am the building block of composite numbers.", "prime number", ["prime"]),
  q("MATHEMATICS", "Probability", "Independent Events", "ROUND_ONE", "MEDIUM", 45, "A fair coin is tossed twice. What is the probability of getting two heads?", "1/4", ["0.25", "25%"], "Two independent halves multiply.", "P(HH) = 1/2 x 1/2 = 1/4.", "Adding probabilities gives 1, which counts either toss instead of both.", "Nice. Multiplication is your friend for 'and' events.", "independent probability multiplication", "probability", ["probability"]),
  q("MATHEMATICS", "Sequences", "Arithmetic Progression", "SPEED_RACE", "MEDIUM", 15, "Find the 10th term of 3, 7, 11, ...", "39", ["thirty nine"], "Use a_n = a + (n - 1)d.", "a = 3, d = 4, n = 10, so a_10 = 3 + 9 x 4 = 39.", "Using 10 x 4 + 3 overcounts one difference.", "Good. Count gaps, not terms.", "arithmetic nth term", "sequences", ["sequence"]),
  q("MATHEMATICS", "Logarithms", "Laws", "TRUE_FALSE", "MEDIUM", 25, "True or False: log(ab) = log(a) + log(b) for positive a and b.", "True", ["T"], "Product inside a log becomes addition outside.", "The logarithm product law holds when a and b are positive.", "Forgetting the positivity condition can make the statement invalid.", "Excellent. Conditions matter in final-level questions.", "log product law", "logarithms", ["true-false"]),
  q("MATHEMATICS", "Geometry", "Circles", "ROUND_ONE", "MEDIUM", 30, "Find the circumference of a circle with radius 7 cm, using pi = 22/7.", "44", ["44 cm"], "Circumference is 2 pi r.", "2 x 22/7 x 7 = 44 cm.", "Using pi r squared gives area, not circumference.", "That formula switch is a classic trap. You handled it.", "circle formula selection", "geometry formulas", ["circle"]),
  q("MATHEMATICS", "Algebra", "Simultaneous Equations", "ROUND_ONE", "MEDIUM", 45, "If x + y = 10 and x - y = 2, find x.", "6", ["six"], "Add the equations to eliminate y.", "2x = 12, so x = 6.", "Substitution is fine but slower for this symmetric pair.", "Sharp elimination. That is contest thinking.", "symmetric simultaneous equations", "linear systems", ["algebra"]),

  q("PHYSICS", "Mechanics", "Newton's Laws", "ROUND_ONE", "EASY", 30, "What force gives a 2 kg mass an acceleration of 3 m/s^2?", "6", ["6 N", "six newtons"], "F = ma.", "F = 2 x 3 = 6 N.", "Do not divide mass by acceleration.", "Good. Formula recognition plus units wins rounds.", "newton second law", "mechanics", ["force"]),
  q("PHYSICS", "Electricity", "Ohm's Law", "SPEED_RACE", "EASY", 10, "A 12 V battery drives 3 A through a resistor. Find the resistance.", "4", ["4 ohms"], "R = V/I.", "R = 12/3 = 4 ohms.", "Multiplying voltage and current gives power, not resistance.", "Quick and controlled. Keep that formula map fresh.", "ohm law rearrangement", "electricity", ["ohm"]),
  q("PHYSICS", "Waves", "Wave Speed", "TRUE_FALSE", "MEDIUM", 20, "True or False: Wave speed equals frequency multiplied by wavelength.", "True", ["T"], "v = f lambda.", "The fundamental wave equation is v = frequency x wavelength.", "Confusing period with frequency flips the relationship.", "Correct. Symbols are small, but they carry the marks.", "wave equation", "waves", ["true-false"]),
  q("PHYSICS", "Mechanics", "Energy", "PROBLEM_OF_THE_DAY", "HARD", 120, "A 2 kg object is lifted vertically through 5 m. Taking g = 10 m/s^2, find the gain in gravitational potential energy and state what is being tested.", "100", ["100 J", "100 joules"], "Use mgh directly.", "GPE = mgh = 2 x 10 x 5 = 100 J. Examiners are testing energy transfer and unit discipline.", "Using 1/2mv^2 is kinetic energy, not lifted height energy.", "The energy family is linked. Choose the member that matches the story.", "gravitational potential energy", "mechanics energy", ["potd"]),
  r("PHYSICS", "Optics", "Lenses", "I bend light when it crosses my surfaces.", "I may be convex or concave.", "I can form real or virtual images.", "Spectacles and microscopes use me.", "lens", ["lenses"]),
  q("PHYSICS", "Heat", "Specific Heat", "ROUND_ONE", "MEDIUM", 45, "How much heat raises 1 kg of water by 2 degrees Celsius if c = 4200 J/kgC?", "8400", ["8400 J"], "Q = mc delta T.", "Q = 1 x 4200 x 2 = 8400 J.", "Forgetting delta T doubles or halves answers carelessly.", "Strong. Keep units attached as you calculate.", "specific heat calculation", "thermal physics", ["heat"]),
  q("PHYSICS", "Electricity", "Power", "SPEED_RACE", "MEDIUM", 15, "Find the power of a device using 5 A from a 10 V supply.", "50", ["50 W", "50 watts"], "P = VI.", "P = 10 x 5 = 50 W.", "Using V/I would find resistance.", "Nice formula selection under pressure.", "electrical power", "electricity", ["power"]),
  q("PHYSICS", "Mechanics", "Momentum", "TRUE_FALSE", "MEDIUM", 25, "True or False: Momentum is a scalar quantity.", "False", ["F"], "Momentum has direction because velocity has direction.", "p = mv, and velocity is a vector, so momentum is a vector.", "Mass is scalar, but multiplying by velocity does not remove direction.", "Good catch. One word can turn the whole statement.", "scalar vector classification", "mechanics quantities", ["true-false"]),
  q("PHYSICS", "Optics", "Reflection", "ROUND_ONE", "EASY", 30, "State the law connecting angle of incidence and angle of reflection.", "They are equal", ["angle of incidence equals angle of reflection"], "Reflection preserves the angle about the normal.", "The angle of incidence equals the angle of reflection, both measured from the normal.", "Measuring from the mirror surface changes the angle incorrectly.", "Precise language gives easy marks.", "reflection law", "optics", ["reflection"]),
  q("PHYSICS", "Waves", "Period", "ROUND_ONE", "MEDIUM", 30, "A wave has frequency 5 Hz. Find its period.", "0.2", ["0.2 s", "1/5 s"], "T = 1/f.", "T = 1/5 = 0.2 s.", "Multiplying by frequency has no physical meaning here.", "Good reciprocal reflex.", "frequency period reciprocal", "waves", ["waves"]),

  q("CHEMISTRY", "Stoichiometry", "Moles", "ROUND_ONE", "EASY", 30, "How many moles are in 44 g of CO2? Take molar mass as 44 g/mol.", "1", ["1 mol", "one mole"], "Moles = mass/molar mass.", "n = 44/44 = 1 mol.", "Multiplying mass by molar mass gives an oversized answer.", "Clean. This is the foundation of stoichiometry.", "mass molar mass mole", "stoichiometry", ["mole"]),
  q("CHEMISTRY", "Acids and Bases", "pH", "SPEED_RACE", "EASY", 10, "A solution has pH 3. Is it acidic, neutral, or alkaline?", "acidic", ["acid"], "pH below 7 is acidic.", "Since 3 < 7, the solution is acidic.", "Calling it alkaline because 3 is positive ignores the pH scale.", "Fast classification. Good contest reflex.", "pH scale classification", "acids bases", ["ph"]),
  q("CHEMISTRY", "Bonding", "Ionic Bonding", "TRUE_FALSE", "MEDIUM", 20, "True or False: Ionic bonding involves transfer of electrons.", "True", ["T"], "Ionic means transfer, covalent means sharing.", "Metals tend to lose electrons and non-metals gain them, forming ions.", "The trap is mixing it with covalent sharing.", "Correct. Pair the bond type with the electron action.", "bond type electron behavior", "bonding", ["true-false"]),
  q("CHEMISTRY", "Stoichiometry", "Limiting Reagent", "PROBLEM_OF_THE_DAY", "HARD", 150, "Hydrogen reacts with oxygen as 2H2 + O2 -> 2H2O. If 4 mol H2 reacts with 1 mol O2, identify the limiting reagent and maximum moles of water.", "oxygen, 2 mol water", ["O2, 2 mol H2O", "oxygen and 2 mol"], "1 mol O2 needs 2 mol H2, so oxygen limits the reaction.", "The 1 mol O2 consumes 2 mol H2 to form 2 mol H2O, leaving 2 mol H2 unused. Examiners are testing mole ratio, limiting reagent, and product yield.", "Using all 4 mol H2 would require 2 mol O2, which is not available.", "This is ratio discipline. Set up the mole story before calculating.", "limiting reagent from balanced equation", "stoichiometry", ["potd"]),
  r("CHEMISTRY", "Periodic Table", "Halogens", "I am a family in group 17.", "My members form salts with metals.", "I often gain one electron to form a negative ion.", "Chlorine and iodine belong to me.", "halogens", ["halogen"]),
  q("CHEMISTRY", "Organic Chemistry", "Alkanes", "ROUND_ONE", "MEDIUM", 30, "Give the molecular formula of methane.", "CH4", ["ch4"], "Meth- means one carbon; alkane formula is CnH2n+2.", "For n = 1, H = 4, so methane is CH4.", "Writing CH3 describes a methyl group, not methane.", "Good nomenclature reflex.", "alkane general formula", "organic", ["alkane"]),
  q("CHEMISTRY", "Electrochemistry", "Oxidation", "SPEED_RACE", "MEDIUM", 15, "Oxidation is loss or gain of electrons?", "loss", ["loss of electrons"], "OIL RIG: oxidation is loss.", "Oxidation involves loss of electrons; reduction is gain.", "The word oxygen is historical and can distract from electron transfer.", "Good. Mnemonics are tools when used cleanly.", "OIL RIG electron transfer", "redox", ["redox"]),
  q("CHEMISTRY", "Acids and Bases", "Neutralisation", "TRUE_FALSE", "MEDIUM", 25, "True or False: Neutralisation between an acid and base always forms only water.", "False", ["F"], "Neutralisation forms salt and water.", "Acid plus base produces salt and water; water alone is incomplete.", "The word 'only' makes the statement false.", "Excellent word-discipline. That is how T/F is won.", "absolute wording in chemistry statements", "acids bases", ["true-false"]),
  q("CHEMISTRY", "Bonding", "Covalent", "ROUND_ONE", "MEDIUM", 30, "What type of bond is formed by sharing electron pairs?", "covalent bond", ["covalent"], "Sharing points to covalent.", "A covalent bond is formed when atoms share pairs of electrons.", "Transfer would indicate ionic bonding.", "Correct. The verb tells you the bond.", "bond action classification", "bonding", ["bonding"]),
  q("CHEMISTRY", "Periodic Table", "Groups", "ROUND_ONE", "EASY", 30, "Elements in the same group usually have similar chemical properties because they have the same number of what?", "valence electrons", ["outer electrons", "electrons in outer shell"], "Group behavior follows outer-shell electrons.", "Elements in a group have the same number of valence electrons, controlling bonding.", "Same mass number is unrelated to group chemistry.", "Good. Chemistry often lives in the outer shell.", "group valence electron pattern", "periodic table", ["periodic"]),

  q("BIOLOGY", "Cell Biology", "Organelles", "ROUND_ONE", "EASY", 30, "Which organelle is the site of aerobic respiration?", "mitochondrion", ["mitochondria"], "Respiration releases energy; mitochondria handle it.", "The mitochondrion is where most ATP is produced during aerobic respiration.", "Chloroplasts perform photosynthesis, not respiration.", "Good cell map. Organelles are pattern questions.", "organelle function", "cell biology", ["cells"]),
  q("BIOLOGY", "Genetics", "DNA", "SPEED_RACE", "EASY", 10, "What does DNA stand for?", "deoxyribonucleic acid", ["deoxyribose nucleic acid"], "Spell the full name from D-N-A.", "DNA stands for deoxyribonucleic acid.", "Do not replace 'nucleic' with 'nuclear'.", "Good recall. Precision matters.", "scientific abbreviation expansion", "genetics", ["dna"]),
  q("BIOLOGY", "Ecology", "Food Chains", "TRUE_FALSE", "MEDIUM", 20, "True or False: Energy generally decreases at higher trophic levels.", "True", ["T"], "Energy is lost between transfers.", "Respiration, heat loss, and waste reduce energy available at each level.", "Biomass pyramids may vary, but energy flow usually decreases.", "Correct. Follow energy, not just organism size.", "energy transfer trophic levels", "ecology", ["true-false"]),
  q("BIOLOGY", "Human Biology", "Circulation", "PROBLEM_OF_THE_DAY", "HARD", 120, "Explain why the left ventricle has a thicker muscular wall than the right ventricle.", "It pumps blood at higher pressure to the whole body", ["higher pressure to body", "systemic circulation needs high pressure"], "Left side serves the whole body; right side serves nearby lungs.", "The left ventricle must generate high pressure for systemic circulation, while the right ventricle pumps a shorter distance to the lungs. Examiners are testing structure-function relationship.", "Saying it contains more blood misses the pressure and distance reason.", "Strong biology answers link structure to function.", "structure function in heart", "human biology", ["potd"]),
  r("BIOLOGY", "Plant Biology", "Photosynthesis", "I am a green pigment.", "I absorb light energy.", "I am found in chloroplasts.", "Without me, photosynthesis is greatly reduced.", "chlorophyll", ["chlorophyll a", "chlorophyll"]),
  q("BIOLOGY", "Plant Biology", "Transport", "ROUND_ONE", "MEDIUM", 30, "Name the tissue that transports water in plants.", "xylem", ["xylem tissue"], "Water rises through xylem.", "Xylem transports water and mineral salts from roots upward.", "Phloem transports sugars, not mainly water.", "Good plant transport split.", "xylem phloem function", "plant biology", ["plants"]),
  q("BIOLOGY", "Genetics", "Inheritance", "SPEED_RACE", "MEDIUM", 15, "An organism with two identical alleles for a trait is called what?", "homozygous", ["homozygote"], "Same alleles means homozygous.", "Homozygous describes having two identical alleles at a gene locus.", "Heterozygous means different alleles.", "Sharp vocabulary. Genetics rewards exact terms.", "allele pair vocabulary", "genetics", ["genetics"]),
  q("BIOLOGY", "Human Biology", "Enzymes", "TRUE_FALSE", "MEDIUM", 25, "True or False: Enzymes are consumed during the reactions they catalyse.", "False", ["F"], "Catalysts are not used up.", "Enzymes speed reactions and emerge unchanged overall.", "They may denature, but normal catalysis does not consume them.", "Excellent. The word 'consumed' is the trap.", "enzyme catalyst property", "enzymes", ["true-false"]),
  q("BIOLOGY", "Cell Biology", "Osmosis", "ROUND_ONE", "MEDIUM", 45, "Define osmosis in one sentence.", "movement of water through a partially permeable membrane from dilute to concentrated solution", ["diffusion of water across a partially permeable membrane"], "Mention water, membrane, and concentration gradient.", "Osmosis is the movement of water molecules through a partially permeable membrane from higher water potential to lower water potential.", "Defining diffusion generally without water and membrane loses marks.", "Good definitions are compact and complete.", "definition keyword checklist", "cell transport", ["osmosis"]),
  q("BIOLOGY", "Ecology", "Nitrogen Cycle", "ROUND_ONE", "HARD", 45, "Name the process by which atmospheric nitrogen is converted into ammonia or ammonium compounds.", "nitrogen fixation", ["fixation"], "Atmospheric nitrogen becomes usable by fixation.", "Nitrogen fixation converts N2 into ammonia or ammonium compounds, often by bacteria or lightning.", "Nitrification changes ammonia to nitrates; it is later in the cycle.", "Nice cycle positioning. Keep the sequence clear.", "nitrogen cycle process names", "ecology", ["nitrogen"])
];

function q(
  subject: SeedQuestion["subject"],
  topic: string,
  subtopic: string,
  roundType: SeedQuestion["roundType"],
  difficulty: SeedQuestion["difficulty"],
  timeLimitSeconds: number,
  questionText: string,
  answer: string,
  acceptedAnswers: string[],
  shortcutSolution: string,
  fullSolution: string,
  commonTrap: string,
  encouragement: string,
  repeatedPattern: string,
  patternFamily: string,
  tags: string[]
): SeedQuestion {
  return { subject, topic, subtopic, roundType, difficulty, timeLimitSeconds, questionText, answer, acceptedAnswers, shortcutSolution, fullSolution, commonTrap, encouragement, repeatedPattern, patternFamily, tags };
}

function r(subject: SeedQuestion["subject"], topic: string, subtopic: string, c1: string, c2: string, c3: string, c4: string, answer: string, acceptedAnswers: string[]): SeedQuestion {
  return {
    subject,
    topic,
    subtopic,
    roundType: "RIDDLE",
    difficulty: "MEDIUM",
    timeLimitSeconds: 60,
    questionText: "Identify the concept from the clues.",
    answer,
    acceptedAnswers,
    shortcutSolution: "Use each clue to narrow the subject family before guessing.",
    fullSolution: `${answer} matches all four clues, from broad category to near-direct identification.`,
    commonTrap: "Guessing after one clue can confuse related terms in the same family.",
    encouragement: "Good riddle training builds calm recall under pressure.",
    repeatedPattern: "four-clue narrowing",
    patternFamily: "riddles",
    tags: ["riddle", topic.toLowerCase()],
    riddleClues: [
      { clueNumber: 1, clueText: c1, points: 5 },
      { clueNumber: 2, clueText: c2, points: 4 },
      { clueNumber: 3, clueText: c3, points: 3 },
      { clueNumber: 4, clueText: c4, points: 2 }
    ]
  };
}

async function main() {
  await prisma.attempt.deleteMany();
  await prisma.riddleClue.deleteMany();
  await prisma.question.deleteMany();
  await prisma.topic.deleteMany();
  await prisma.user.upsert({
    where: { email: "guest@nsmq.local" },
    update: {},
    create: { name: "Guest Student", email: "guest@nsmq.local", role: "GUEST" }
  });

  for (const subject of subjects) {
    for (const topic of topicMap[subject]) {
      await prisma.topic.create({ data: { subject, name: topic, description: `Core ${topic.toLowerCase()} patterns for NSMQ-style training.` } });
    }
  }

  for (const item of base) {
    const { riddleClues, ...data } = item;
    await prisma.question.create({
      data: {
        ...data,
        sourceType: "ORIGINAL",
        sourceName: "NSMQ Training Hub original seed",
        sourceUrl: null,
        sourceYear: 2026,
        contestStage: "MVP original practice",
        videoTimestamp: null,
        permissionStatus: "ORIGINAL",
        riddleClues: riddleClues ? { create: riddleClues } : undefined
      }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
