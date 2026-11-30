export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation?: string;
}

export interface Question {
  id: string;
  title: string;
  prompt: string;
  expression: string;
  options: QuestionOption[];
  hint: string;
  misconceptionAlert?: string;
  fullSolution: string[];
  type?: 'multiple_choice' | 'factor_picker' | 'true_false';
  interactiveData?: {
    originalNumber?: number;
    squareFactors?: number[];
    correctFactor?: number;
    simplifiedCoeff?: number;
    simplifiedRadicand?: number;
  };
}

export interface Realm {
  id: string;
  number: number;
  name: string;
  subtitle: string;
  conceptSummary: string;
  accentColor: string;
  borderAccent: string;
  bgGrad: string;
  iconName: string;
  questions: Question[];
}

export const CURRICULUM_REALMS: Realm[] = [
  {
    id: 'realm-1',
    number: 1,
    name: 'Forest of Roots',
    subtitle: 'What is a Surd? (Rational vs Irrational Roots)',
    conceptSummary: 'A surd is a square root (or higher root) that cannot be simplified to a whole number or simple fraction. If √n is an integer, it is NOT a surd!',
    accentColor: 'text-emerald-400',
    borderAccent: 'border-emerald-500/30',
    bgGrad: 'from-emerald-950/40 to-slate-900',
    iconName: 'Trees',
    questions: [
      {
        id: 'r1-q1',
        title: 'Identifying Surds',
        prompt: 'Which of the following numbers is a TRUE surd?',
        expression: '\\text{Check: } \\sqrt{4}, \\; \\sqrt{9}, \\; \\sqrt{10}, \\; \\sqrt{16}',
        options: [
          { id: 'a', text: '√4', isCorrect: false, explanation: '√4 = 2 (an integer, rational, not a surd).' },
          { id: 'b', text: '√9', isCorrect: false, explanation: '√9 = 3 (an integer, rational, not a surd).' },
          { id: 'c', text: '√10', isCorrect: true, explanation: '√10 ≈ 3.162277... cannot be written as a fraction or whole number. It is an irrational root, so it is a surd!' },
          { id: 'd', text: '√16', isCorrect: false, explanation: '√16 = 4 (an integer, rational, not a surd).' }
        ],
        hint: 'Calculate each square root. If the answer is a whole number, it is rational and NOT a surd.',
        misconceptionAlert: 'Students often think any number with a square root symbol is a surd. But if it evaluates to an integer like √25 = 5, it is rational!',
        fullSolution: [
          '√4 = 2 (integer → Rational, NOT a surd)',
          '√9 = 3 (integer → Rational, NOT a surd)',
          '√16 = 4 (integer → Rational, NOT a surd)',
          '10 is not a perfect square, so √10 cannot be expressed as an exact whole number or fraction.',
          'Therefore, √10 is a surd.'
        ]
      },
      {
        id: 'r1-q2',
        title: 'Square Number Test',
        prompt: 'Is √49 a surd?',
        expression: '\\sqrt{49}',
        options: [
          { id: 'a', text: 'Yes, because it is inside a radical sign', isCorrect: false },
          { id: 'b', text: 'No, because 49 is 7² so √49 = 7 (a rational whole number)', isCorrect: true },
          { id: 'c', text: 'Yes, because 49 is an odd number', isCorrect: false },
          { id: 'd', text: 'No, because 49 is a prime number', isCorrect: false }
        ],
        hint: 'Can you multiply an integer by itself to get 49? What is 7 × 7?',
        misconceptionAlert: 'Square root of a square number always collapses into a clean rational integer!',
        fullSolution: [
          '7 × 7 = 49',
          'So √49 = 7 exactly.',
          'Since 7 is a rational integer, √49 is NOT a surd.'
        ]
      },
      {
        id: 'r1-q3',
        title: 'Classifying Multiple Roots',
        prompt: 'How many of these four expressions are surds?',
        expression: '\\sqrt{1}, \\; \\sqrt{8}, \\; \\sqrt{64}, \\; \\sqrt{80}',
        options: [
          { id: 'a', text: '1', isCorrect: false },
          { id: 'b', text: '2 (specifically √8 and √80)', isCorrect: true },
          { id: 'c', text: '3', isCorrect: false },
          { id: 'd', text: 'All 4 are surds', isCorrect: false }
        ],
        hint: 'Test each: 1² = 1, 8² = 64. What about 8 and 80?',
        misconceptionAlert: '√1 = 1 and √64 = 8, so both are rational. 8 and 80 are not square numbers!',
        fullSolution: [
          '√1 = 1 (Rational)',
          '√8 = 2√2 ≈ 2.828... (Surd)',
          '√64 = 8 (Rational)',
          '√80 = 4√5 ≈ 8.944... (Surd)',
          'Exactly 2 of them (√8 and √80) are surds.'
        ]
      },
      {
        id: 'r1-q4',
        title: 'The Golden Rule of Roots',
        prompt: 'Is the statement √(a + b) = √a + √b true or false?',
        expression: '\\sqrt{9 + 16} \\stackrel{?}{=} \\sqrt{9} + \\sqrt{16}',
        options: [
          { id: 'a', text: 'True, roots distribute over addition', isCorrect: false, explanation: 'Never distribute a root over addition! Test: √(9+16) = √25 = 5, but √9 + √16 = 3 + 4 = 7!' },
          { id: 'b', text: 'False! √(9 + 16) = √25 = 5, whereas √9 + √16 = 7', isCorrect: true, explanation: 'Roots NEVER split over addition or subtraction. √(a+b) ≠ √a + √b.' }
        ],
        hint: 'Calculate left side: 9 + 16 = 25, then √25. Calculate right side: √9 + √16 = 3 + 4. Are they equal?',
        misconceptionAlert: 'This is the #1 mistake in algebra! You can split multiplication √(a×b) = √a × √b, but NEVER addition √(a+b)!',
        fullSolution: [
          'Left side: √(9 + 16) = √25 = 5',
          'Right side: √9 + √16 = 3 + 4 = 7',
          '5 ≠ 7, therefore √(a + b) does NOT equal √a + √b!'
        ]
      }
    ]
  },
  {
    id: 'realm-2',
    number: 2,
    name: 'The Factor Forge',
    subtitle: 'Simplifying Surds (Extracting Square Factors)',
    conceptSummary: 'Use √(a × b) = √a × √b. Find the LARGEST square factor (4, 9, 16, 25, 36, 49, 64, 100...) inside the radicand, pull out its square root, and leave the remainder inside!',
    accentColor: 'text-amber-400',
    borderAccent: 'border-amber-500/30',
    bgGrad: 'from-amber-950/40 to-slate-900',
    iconName: 'Flame',
    questions: [
      {
        id: 'r2-q1',
        title: 'Simplifying √50',
        prompt: 'What is the fully simplified form of √50?',
        expression: '\\sqrt{50}',
        options: [
          { id: 'a', text: '5√2', isCorrect: true, explanation: '√50 = √(25 × 2) = √25 × √2 = 5√2.' },
          { id: 'b', text: '2√25', isCorrect: false, explanation: 'The root of 25 is 5 outside the radical, not inside!' },
          { id: 'c', text: '25√2', isCorrect: false, explanation: 'You must take the square root of 25, which is 5!' },
          { id: 'd', text: '10√5', isCorrect: false, explanation: '10² × 5 = 500, not 50!' }
        ],
        hint: 'Find a square number that divides into 50. Hint: 25 × 2 = 50.',
        misconceptionAlert: 'Remember to take the square root of the factor you pull out: √25 becomes 5 outside!',
        fullSolution: [
          'Find the largest square factor of 50: 25 divides 50 (25 × 2 = 50).',
          'Write as: √50 = √(25 × 2)',
          'Apply the rule √(a × b) = √a × √b: √25 × √2',
          'Evaluate √25 = 5: 5√2'
        ]
      },
      {
        id: 'r2-q2',
        title: 'The Largest Square Factor Trap',
        prompt: 'Simplify √72 into its simplest surd form.',
        expression: '\\sqrt{72}',
        options: [
          { id: 'a', text: '2√18', isCorrect: false, explanation: '72 = 4 × 18 gives 2√18, but 18 still has a square factor (9)! So 2√18 is not in simplest form.' },
          { id: 'b', text: '3√8', isCorrect: false, explanation: '72 = 9 × 8 gives 3√8, but 8 still has factor 4 (3 × 2√2 = 6√2). Not simplest form.' },
          { id: 'c', text: '6√2', isCorrect: true, explanation: 'The largest square factor is 36! √(36 × 2) = 6√2. 2 has no square factors left.' },
          { id: 'd', text: '12√2', isCorrect: false, explanation: '12² × 2 = 288, not 72!' }
        ],
        hint: 'Test the largest square number that divides 72: 4? 9? 16? 25? 36? (72 ÷ 36 = 2)',
        misconceptionAlert: 'Common trap: Picking 4 or 9 instead of the HIGHEST square factor 36! Always look for the largest square factor.',
        fullSolution: [
          'Square numbers less than 72: 4, 9, 16, 25, 36, 49, 64.',
          'Test 36: 72 ÷ 36 = 2 (whole number!)',
          'Write √72 = √(36 × 2)',
          '√36 × √2 = 6√2',
          'Since 2 has no square factors > 1, 6√2 is in simplest form.'
        ]
      },
      {
        id: 'r2-q3',
        title: 'Simplifying √48',
        prompt: 'Which expression is equivalent to √48 in simplest surd form?',
        expression: '\\sqrt{48}',
        options: [
          { id: 'a', text: '4√3', isCorrect: true, explanation: '16 × 3 = 48. √(16 × 3) = √16 × √3 = 4√3.' },
          { id: 'b', text: '2√12', isCorrect: false, explanation: '4 × 12 = 48 gives 2√12, but √12 can be simplified further into 2√3!' },
          { id: 'c', text: '6√8', isCorrect: false },
          { id: 'd', text: '3√16', isCorrect: false }
        ],
        hint: '16 divides into 48 three times. What is √16?',
        misconceptionAlert: '16 is the largest square factor: 16 × 3 = 48.',
        fullSolution: [
          'Find factors of 48: 16 × 3 = 48',
          '√48 = √(16 × 3)',
          '√16 × √3 = 4√3'
        ]
      },
      {
        id: 'r2-q4',
        title: 'Simplifying with Coefficients',
        prompt: 'Simplify 3√20 into the form a√b.',
        expression: '3\\sqrt{20}',
        options: [
          { id: 'a', text: '6√5', isCorrect: true, explanation: '√20 = 2√5, so 3 × (2√5) = (3 × 2)√5 = 6√5.' },
          { id: 'b', text: '5√6', isCorrect: false },
          { id: 'c', text: '3√5', isCorrect: false },
          { id: 'd', text: '12√5', isCorrect: false }
        ],
        hint: 'First simplify √20 into 2√5. Then multiply by the 3 in front: 3 × 2√5.',
        misconceptionAlert: 'When a coefficient is outside, multiply it by the number that comes out: 3 × 2 = 6.',
        fullSolution: [
          'Simplify √20: √20 = √(4 × 5) = 2√5',
          'Substitute back into 3√20: 3 × (2√5)',
          'Multiply outer numbers: (3 × 2)√5 = 6√5'
        ]
      }
    ]
  },
  {
    id: 'realm-3',
    number: 3,
    name: 'Valley of Like Terms',
    subtitle: 'Adding and Subtracting Surds',
    conceptSummary: 'You can only add or subtract "like surds" (surds with the exact same radicand), just like 3x + 2x = 5x. If they look different, simplify them first!',
    accentColor: 'text-cyan-400',
    borderAccent: 'border-cyan-500/30',
    bgGrad: 'from-cyan-950/40 to-slate-900',
    iconName: 'PlusCircle',
    questions: [
      {
        id: 'r3-q1',
        title: 'Combining Like Surds',
        prompt: 'Simplify 5√7 + 3√7 - 2√7',
        expression: '5\\sqrt{7} + 3\\sqrt{7} - 2\\sqrt{7}',
        options: [
          { id: 'a', text: '6√7', isCorrect: true, explanation: '(5 + 3 - 2)√7 = 6√7. Treat √7 like a variable x: 5x + 3x - 2x = 6x.' },
          { id: 'b', text: '6√21', isCorrect: false, explanation: 'Do not add the numbers inside the radicals!' },
          { id: 'c', text: '6', isCorrect: false },
          { id: 'd', text: '10√7', isCorrect: false }
        ],
        hint: 'Treat √7 like an algebraic letter x: 5x + 3x - 2x = ?',
        misconceptionAlert: 'Never add the numbers inside the square root: 5√7 + 3√7 is NOT 8√14!',
        fullSolution: [
          'Factor out the common surd √7:',
          '(5 + 3 - 2)√7',
          '= 6√7'
        ]
      },
      {
        id: 'r3-q2',
        title: 'Simplify Before Adding',
        prompt: 'Simplify √12 + √27 into a single surd.',
        expression: '\\sqrt{12} + \\sqrt{27}',
        options: [
          { id: 'a', text: '√39', isCorrect: false, explanation: '√(12+27) = √39 is illegal! Roots do not add inside.' },
          { id: 'b', text: '5√3', isCorrect: true, explanation: '√12 = 2√3 and √27 = 3√3. 2√3 + 3√3 = 5√3!' },
          { id: 'c', text: '6√3', isCorrect: false },
          { id: 'd', text: '5√6', isCorrect: false }
        ],
        hint: 'Simplify each surd first: √12 = √(4 × 3) = 2√3, and √27 = √(9 × 3) = 3√3. Now add them!',
        misconceptionAlert: 'They look like unlike surds at first, but once simplified, both have √3 inside!',
        fullSolution: [
          'Step 1: Simplify √12 = √(4 × 3) = 2√3',
          'Step 2: Simplify √27 = √(9 × 3) = 3√3',
          'Step 3: Add like surds: 2√3 + 3√3 = (2 + 3)√3 = 5√3'
        ]
      },
      {
        id: 'r3-q3',
        title: 'Subtracting Surds',
        prompt: 'Simplify √75 - √12',
        expression: '\\sqrt{75} - \\sqrt{12}',
        options: [
          { id: 'a', text: '√63', isCorrect: false },
          { id: 'b', text: '3√3', isCorrect: true, explanation: '√75 = 5√3, √12 = 2√3. 5√3 - 2√3 = 3√3.' },
          { id: 'c', text: '4√3', isCorrect: false },
          { id: 'd', text: '2√3', isCorrect: false }
        ],
        hint: '75 = 25 × 3, so √75 = 5√3. What is √12?',
        misconceptionAlert: '75 - 12 = 63, but √75 - √12 is NEVER √63!',
        fullSolution: [
          '√75 = √(25 × 3) = 5√3',
          '√12 = √(4 × 3) = 2√3',
          '5√3 - 2√3 = 3√3'
        ]
      },
      {
        id: 'r3-q4',
        title: 'Mixed Terms Challenge',
        prompt: 'Simplify: 2√18 + 3√2 - √50',
        expression: '2\\sqrt{18} + 3\\sqrt{2} - \\sqrt{50}',
        options: [
          { id: 'a', text: '4√2', isCorrect: true, explanation: '2(3√2) + 3√2 - 5√2 = 6√2 + 3√2 - 5√2 = 4√2.' },
          { id: 'b', text: '5√2', isCorrect: false },
          { id: 'c', text: '3√2', isCorrect: false },
          { id: 'd', text: '2√2', isCorrect: false }
        ],
        hint: '2√18 = 2(3√2) = 6√2. √50 = 5√2. Now combine all √2 terms.',
        misconceptionAlert: 'Keep track of the coefficients carefully: 6 + 3 - 5 = 4.',
        fullSolution: [
          '2√18 = 2 × √(9 × 2) = 2 × 3√2 = 6√2',
          '3√2 is already simplified',
          '√50 = √(25 × 2) = 5√2',
          'Combine: 6√2 + 3√2 - 5√2 = (6 + 3 - 5)√2 = 4√2'
        ]
      }
    ]
  },
  {
    id: 'realm-4',
    number: 4,
    name: 'The Multiplication Maze',
    subtitle: 'Multiplying Surds and Expanding Brackets',
    conceptSummary: 'Multiply outside numbers together, and multiply inside numbers together: (a√x) × (b√y) = (ab)√(xy). Remember: √k × √k = k!',
    accentColor: 'text-purple-400',
    borderAccent: 'border-purple-500/30',
    bgGrad: 'from-purple-950/40 to-slate-900',
    iconName: 'Maximize2',
    questions: [
      {
        id: 'r4-q1',
        title: 'Squaring a Surd',
        prompt: 'What is the value of (√13)²',
        expression: '(\\sqrt{13})^2 = \\sqrt{13} \\times \\sqrt{13}',
        options: [
          { id: 'a', text: '13', isCorrect: true, explanation: '√13 × √13 = √(169) = 13. Squaring cancels the square root!' },
          { id: 'b', text: '√169', isCorrect: false, explanation: '√169 equals 13, which is not in simplified numerical form!' },
          { id: 'c', text: '26', isCorrect: false },
          { id: 'd', text: '169', isCorrect: false }
        ],
        hint: 'A square root undoes a square: (√x)² = x.',
        misconceptionAlert: 'Students often multiply 13 × 2 instead of knowing (√x)² = x.',
        fullSolution: [
          '(√13)² = √13 × √13',
          '= √(13 × 13) = √169',
          '= 13'
        ]
      },
      {
        id: 'r4-q2',
        title: 'Multiplying Different Surds',
        prompt: 'Multiply and simplify: √6 × √15',
        expression: '\\sqrt{6} \\times \\sqrt{15}',
        options: [
          { id: 'a', text: '3√10', isCorrect: true, explanation: '√6 × √15 = √90 = √(9 × 10) = 3√10.' },
          { id: 'b', text: '√90', isCorrect: false, explanation: '√90 can be simplified further because 9 is a square factor!' },
          { id: 'c', text: '9√10', isCorrect: false },
          { id: 'd', text: '15√6', isCorrect: false }
        ],
        hint: 'Multiply inside: 6 × 15 = 90. Then simplify √90 by pulling out the square factor 9.',
        misconceptionAlert: 'Do not stop at √90! Always check if the product has a square factor.',
        fullSolution: [
          '√6 × √15 = √(6 × 15) = √90',
          'Find largest square factor of 90: 9 divides 90 (9 × 10 = 90)',
          '√90 = √(9 × 10) = 3√10'
        ]
      },
      {
        id: 'r4-q3',
        title: 'Expanding a Single Bracket',
        prompt: 'Expand and simplify: √3(4 + √3)',
        expression: '\\sqrt{3}(4 + \\sqrt{3})',
        options: [
          { id: 'a', text: '4√3 + 3', isCorrect: true, explanation: '√3 × 4 = 4√3, and √3 × √3 = 3. So 4√3 + 3.' },
          { id: 'b', text: '4√3 + √9', isCorrect: false, explanation: '√9 simplifies to 3!' },
          { id: 'c', text: '12 + 3', isCorrect: false },
          { id: 'd', text: '7√3', isCorrect: false }
        ],
        hint: 'Distribute √3 to both terms: (√3 × 4) + (√3 × √3).',
        misconceptionAlert: '√3 × 4 is 4√3 (not √12). And √3 × √3 is 3.',
        fullSolution: [
          'Distribute √3 across the bracket:',
          '√3 × 4 = 4√3',
          '√3 × √3 = 3',
          'Result: 4√3 + 3 (or 3 + 4√3)'
        ]
      },
      {
        id: 'r4-q4',
        title: 'Expanding Double Brackets (Difference of Two Squares)',
        prompt: 'Expand and simplify: (√7 + 3)(√7 - 3)',
        expression: '(\\sqrt{7} + 3)(\\sqrt{7} - 3)',
        options: [
          { id: 'a', text: '-2', isCorrect: true, explanation: '(√7)² - (3)² = 7 - 9 = -2. The middle terms cancel out!' },
          { id: 'b', text: '16', isCorrect: false },
          { id: 'c', text: '7 - 3√7', isCorrect: false },
          { id: 'd', text: '4', isCorrect: false }
        ],
        hint: 'Use FOIL: (a + b)(a - b) = a² - b². Here a = √7, b = 3.',
        misconceptionAlert: 'Notice this is (a+b)(a-b) = a² - b²! The surd disappears completely!',
        fullSolution: [
          'First: √7 × √7 = 7',
          'Outside: √7 × (-3) = -3√7',
          'Inside: 3 × √7 = +3√7',
          'Last: 3 × (-3) = -9',
          'Add all: 7 - 3√7 + 3√7 - 9 = 7 - 9 = -2'
        ]
      }
    ]
  },
  {
    id: 'realm-5',
    number: 5,
    name: 'The Rational Sanctum',
    subtitle: 'Rationalising the Denominator',
    conceptSummary: 'In mathematics, having an irrational root in the denominator is considered unsimplified. To remove it, multiply top and bottom by the surd (or its conjugate)!',
    accentColor: 'text-rose-400',
    borderAccent: 'border-rose-500/30',
    bgGrad: 'from-rose-950/40 to-slate-900',
    iconName: 'ShieldAlert',
    questions: [
      {
        id: 'r5-q1',
        title: 'Rationalising a Monomial',
        prompt: 'Rationalise the denominator of 6 / √3',
        expression: '\\frac{6}{\\sqrt{3}}',
        options: [
          { id: 'a', text: '2√3', isCorrect: true, explanation: '(6 × √3) / (√3 × √3) = 6√3 / 3 = 2√3.' },
          { id: 'b', text: '6√3 / 3', isCorrect: false, explanation: '6/3 simplifies to 2! Always cancel the fraction.' },
          { id: 'c', text: '3√3', isCorrect: false },
          { id: 'd', text: '2', isCorrect: false }
        ],
        hint: 'Multiply top and bottom by √3. The bottom becomes 3. Then divide 6 by 3.',
        misconceptionAlert: 'Remember to cancel numerical coefficients: 6 / 3 becomes 2.',
        fullSolution: [
          'Multiply top and bottom by √3:',
          '(6 × √3) / (√3 × √3)',
          '= 6√3 / 3',
          'Simplify fraction 6 ÷ 3 = 2:',
          '= 2√3'
        ]
      },
      {
        id: 'r5-q2',
        title: 'Rationalising 10 / √5',
        prompt: 'Express 10 / √5 in its simplest rationalised form.',
        expression: '\\frac{10}{\\sqrt{5}}',
        options: [
          { id: 'a', text: '2√5', isCorrect: true, explanation: '10√5 / 5 = 2√5.' },
          { id: 'b', text: '5√2', isCorrect: false },
          { id: 'c', text: '5√5', isCorrect: false },
          { id: 'd', text: '10√5', isCorrect: false }
        ],
        hint: 'Multiply numerator and denominator by √5.',
        misconceptionAlert: '10 ÷ 5 = 2, so the answer is 2√5, not 5√2.',
        fullSolution: [
          '10 / √5 × (√5 / √5)',
          '= 10√5 / 5',
          '= 2√5'
        ]
      },
      {
        id: 'r5-q3',
        title: 'Fraction with Non-Integer Coefficient',
        prompt: 'Rationalise the denominator of 5 / (2√3)',
        expression: '\\frac{5}{2\\sqrt{3}}',
        options: [
          { id: 'a', text: '5√3 / 6', isCorrect: true, explanation: 'Multiply top and bottom by √3: 5√3 / (2 × 3) = 5√3 / 6.' },
          { id: 'b', text: '5√3 / 3', isCorrect: false },
          { id: 'c', text: '10√3 / 6', isCorrect: false },
          { id: 'd', text: '5√6 / 2', isCorrect: false }
        ],
        hint: 'You only need to multiply by √3 (not 2√3). Bottom becomes 2 × 3 = 6.',
        misconceptionAlert: 'You do not need to multiply by 2√3, just √3! (Though multiplying by 2√3 also works if you simplify).',
        fullSolution: [
          'Multiply top and bottom by √3:',
          '(5 × √3) / (2√3 × √3)',
          '= 5√3 / (2 × 3)',
          '= 5√3 / 6'
        ]
      },
      {
        id: 'r5-q4',
        title: 'Conjugate Mastery (GCSE Higher)',
        prompt: 'To rationalise the denominator of 4 / (3 + √2), what should you multiply top and bottom by?',
        expression: '\\frac{4}{3 + \\sqrt{2}}',
        options: [
          { id: 'a', text: '3 - √2 (the conjugate)', isCorrect: true, explanation: '(3 + √2)(3 - √2) = 3² - (√2)² = 9 - 2 = 7, which eliminates the root entirely!' },
          { id: 'b', text: '√2', isCorrect: false, explanation: '(3 + √2) × √2 = 3√2 + 2, which leaves √2 in the denominator!' },
          { id: 'c', text: '3 + √2', isCorrect: false, explanation: 'Squaring (3+√2)² produces 9 + 6√2 + 2 = 11 + 6√2, still having a root!' },
          { id: 'd', text: '4', isCorrect: false }
        ],
        hint: 'Recall difference of two squares: (a + b)(a - b) = a² - b². Flipping the sign is called the conjugate.',
        misconceptionAlert: 'Multiplying by √2 alone fails because 3 × √2 = 3√2 keeps the surd alive! You need the conjugate (3 - √2).',
        fullSolution: [
          'For a binomial denominator (a + √b), multiply by its conjugate (a - √b).',
          '(3 + √2)(3 - √2) = 3² - (√2)² = 9 - 2 = 7.',
          'The square root is completely eliminated from the bottom!'
        ]
      }
    ]
  }
];

export interface CheatSheetRule {
  title: string;
  formula: string;
  example: string;
  explanation: string;
}

export const SURD_RULES: CheatSheetRule[] = [
  {
    title: 'Product Rule',
    formula: '√(a × b) = √a × √b',
    example: '√50 = √(25 × 2) = √25 × √2 = 5√2',
    explanation: 'You can split a root into the product of two separate roots, or combine two roots into one.'
  },
  {
    title: 'Quotient Rule',
    formula: '√(a / b) = √a / √b',
    example: '√(25 / 9) = √25 / √9 = 5/3',
    explanation: 'A square root over a fraction applies to both numerator and denominator.'
  },
  {
    title: 'Self-Multiplication',
    formula: '√a × √a = a',
    example: '√7 × √7 = 7',
    explanation: 'Multiplying a square root by itself squares the root, which yields the original number.'
  },
  {
    title: 'Combining Like Surds',
    formula: 'a√k ± b√k = (a ± b)√k',
    example: '3√5 + 4√5 = 7√5',
    explanation: 'Like surds share the exact same radicand (k). Treat √k like an algebraic variable x.'
  },
  {
    title: 'Rationalising Monomial',
    formula: 'k / √b = (k√b) / b',
    example: '6 / √3 = 6√3 / 3 = 2√3',
    explanation: 'Multiply numerator and denominator by √b to remove the root from the bottom.'
  },
  {
    title: 'Rationalising Binomial',
    formula: 'k / (a + √b) × (a - √b)/(a - √b)',
    example: '2 / (3 + √5) = 2(3 - √5) / (9 - 5) = (3 - √5) / 2',
    explanation: 'Use the conjugate (change + to -) to exploit the difference of two squares: (a+b)(a-b) = a² - b².'
  }
];

// Rapid Fire Speed Pool for Speed Duel mode
export interface SpeedQuestion {
  id: string;
  expression: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export const SPEED_POOL: SpeedQuestion[] = [
  {
    id: 's1',
    expression: '√12',
    question: 'Simplify in simplest surd form:',
    options: ['2√3', '3√2', '4√3', '2√6'],
    correctAnswer: '2√3'
  },
  {
    id: 's2',
    expression: '√18',
    question: 'Simplify in simplest surd form:',
    options: ['3√2', '2√3', '9√2', '2√9'],
    correctAnswer: '3√2'
  },
  {
    id: 's3',
    expression: '√27',
    question: 'Simplify in simplest surd form:',
    options: ['3√3', '9√3', '3√9', '2√7'],
    correctAnswer: '3√3'
  },
  {
    id: 's4',
    expression: '√32',
    question: 'Simplify in simplest surd form:',
    options: ['4√2', '2√8', '8√2', '16√2'],
    correctAnswer: '4√2'
  },
  {
    id: 's5',
    expression: '√75',
    question: 'Simplify in simplest surd form:',
    options: ['5√3', '3√5', '25√3', '15√3'],
    correctAnswer: '5√3'
  },
  {
    id: 's6',
    expression: '√200',
    question: 'Simplify in simplest surd form:',
    options: ['10√2', '2√10', '20√2', '100√2'],
    correctAnswer: '10√2'
  },
  {
    id: 's7',
    expression: '3√2 + 5√2',
    question: 'Combine like terms:',
    options: ['8√2', '8√4', '15√2', '8'],
    correctAnswer: '8√2'
  },
  {
    id: 's8',
    expression: '√5 × √5',
    question: 'Evaluate:',
    options: ['5', '√10', '25', '√25'],
    correctAnswer: '5'
  },
  {
    id: 's9',
    expression: '√2 × √8',
    question: 'Multiply and simplify:',
    options: ['4', '2√8', '√16', '2√4'],
    correctAnswer: '4'
  },
  {
    id: 's10',
    expression: '8 / √2',
    question: 'Rationalise denominator:',
    options: ['4√2', '8√2', '2√2', '4'],
    correctAnswer: '4√2'
  },
  {
    id: 's11',
    expression: '15 / √3',
    question: 'Rationalise denominator:',
    options: ['5√3', '3√5', '15√3', '5'],
    correctAnswer: '5√3'
  },
  {
    id: 's12',
    expression: '√98',
    question: 'Simplify in simplest surd form:',
    options: ['7√2', '2√7', '14√2', '49√2'],
    correctAnswer: '7√2'
  }
];

// Memory Match pairs for Puzzle Mode
export interface MemoryPair {
  id: string;
  unsimplified: string;
  simplified: string;
}

export const MEMORY_PAIRS: MemoryPair[] = [
  { id: 'm1', unsimplified: '√8', simplified: '2√2' },
  { id: 'm2', unsimplified: '√12', simplified: '2√3' },
  { id: 'm3', unsimplified: '√18', simplified: '3√2' },
  { id: 'm4', unsimplified: '√20', simplified: '2√5' },
  { id: 'm5', unsimplified: '√27', simplified: '3√3' },
  { id: 'm6', unsimplified: '√32', simplified: '4√2' },
  { id: 'm7', unsimplified: '√45', simplified: '3√5' },
  { id: 'm8', unsimplified: '√50', simplified: '5√2' }
];
