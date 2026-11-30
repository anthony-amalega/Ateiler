/**
 * Surd & Radical Engine for Mathematics Education
 * Handles:
 * - Square factor decomposition
 * - Simplification: sqrt(n) -> a * sqrt(b)
 * - Rationalizing denominators: k / sqrt(b) -> (k*sqrt(b))/b
 * - Operations: Addition, subtraction, multiplication
 * - Step-by-step explanations
 */

export interface SimplifiedSurd {
  coefficient: number; // e.g. 3 in 3√2
  radicand: number;    // e.g. 2 in 3√2 (1 if it's a rational whole number)
  isRational: boolean; // true if radicand == 1
  squareFactor: number;// e.g. 9 if 18 = 9 * 2
  originalRadicand: number; // e.g. 18
}

export interface FactorStep {
  squareNumber: number;
  squareRoot: number;
  remainingFactor: number;
  isLargestSquareFactor: boolean;
}

export interface SimplificationStepTrace {
  original: number;
  isPerfectSquare: boolean;
  squareRootVal?: number;
  candidateSquares: FactorStep[];
  bestFactor?: FactorStep;
  latexSteps: string[];
  explanation: string;
}

// Common square numbers up to 400
export const SQUARE_NUMBERS = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400];

/**
 * Returns greatest common divisor of two integers
 */
export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

/**
 * Checks if a number is a perfect square
 */
export function isPerfectSquare(n: number): boolean {
  if (n < 0) return false;
  const root = Math.round(Math.sqrt(n));
  return root * root === n;
}

/**
 * Finds the largest square factor of n
 */
export function findLargestSquareFactor(n: number): { squareFactor: number; root: number; remainder: number } {
  if (n <= 0) return { squareFactor: 1, root: 1, remainder: n };
  if (isPerfectSquare(n)) {
    const root = Math.round(Math.sqrt(n));
    return { squareFactor: n, root, remainder: 1 };
  }

  let bestSquare = 1;
  let bestRoot = 1;

  for (let r = Math.floor(Math.sqrt(n)); r >= 2; r--) {
    const sq = r * r;
    if (n % sq === 0) {
      bestSquare = sq;
      bestRoot = r;
      break;
    }
  }

  return {
    squareFactor: bestSquare,
    root: bestRoot,
    remainder: Math.floor(n / bestSquare)
  };
}

/**
 * Simplifies a single surd sqrt(n)
 */
export function simplifySurd(n: number): SimplifiedSurd {
  if (n === 0) return { coefficient: 0, radicand: 1, isRational: true, squareFactor: 0, originalRadicand: 0 };
  if (isPerfectSquare(n)) {
    const root = Math.round(Math.sqrt(n));
    return {
      coefficient: root,
      radicand: 1,
      isRational: true,
      squareFactor: n,
      originalRadicand: n
    };
  }

  const { squareFactor, root, remainder } = findLargestSquareFactor(n);
  return {
    coefficient: root,
    radicand: remainder,
    isRational: remainder === 1,
    squareFactor,
    originalRadicand: n
  };
}

/**
 * Generates an educational step-by-step trace for simplifying sqrt(n)
 */
export function getSimplificationTrace(n: number): SimplificationStepTrace {
  const isPerf = isPerfectSquare(n);
  if (isPerf) {
    const root = Math.round(Math.sqrt(n));
    return {
      original: n,
      isPerfectSquare: true,
      squareRootVal: root,
      candidateSquares: [],
      latexSteps: [
        `\\sqrt{${n}} = ${root}`,
        `${n} is a perfect square (${root}² = ${n}).`,
        `Because it has an exact integer value of ${root}, it is rational and NOT a surd!`
      ],
      explanation: `√${n} simplifies directly to ${root}. Since ${n} is a perfect square, √${n} is rational and not a surd.`
    };
  }

  const candidates: FactorStep[] = [];
  const maxPossible = Math.floor(Math.sqrt(n));

  for (let r = 2; r <= maxPossible; r++) {
    const sq = r * r;
    if (n % sq === 0) {
      candidates.push({
        squareNumber: sq,
        squareRoot: r,
        remainingFactor: n / sq,
        isLargestSquareFactor: false
      });
    }
  }

  let best: FactorStep | undefined;
  if (candidates.length > 0) {
    candidates[candidates.length - 1].isLargestSquareFactor = true;
    best = candidates[candidates.length - 1];
  }

  const latexSteps: string[] = [];
  let explanation = '';

  if (best) {
    latexSteps.push(`\\text{Look for square factors of } ${n}: \\quad 4, 9, 16, 25, 36, \\dots`);
    latexSteps.push(`\\text{The highest square factor of } ${n} \\text{ is } ${best.squareNumber} \\quad (${best.squareNumber} \\times ${best.remainingFactor} = ${n})`);
    latexSteps.push(`\\sqrt{${n}} = \\sqrt{${best.squareNumber} \\times ${best.remainingFactor}}`);
    latexSteps.push(`\\sqrt{${n}} = \\sqrt{${best.squareNumber}} \\times \\sqrt{${best.remainingFactor}}`);
    latexSteps.push(`\\sqrt{${n}} = ${best.squareRoot}\\sqrt{${best.remainingFactor}}`);
    explanation = `The largest square factor of ${n} is ${best.squareNumber}. Split into √(${best.squareNumber} × ${best.remainingFactor}) = √${best.squareNumber} × √${best.remainingFactor} = ${best.squareRoot}√${best.remainingFactor}.`;
  } else {
    latexSteps.push(`\\text{Test square factors of } ${n}: 4, 9, 16, \\dots`);
    latexSteps.push(`\\text{None of these divide evenly into } ${n}.`);
    latexSteps.push(`\\sqrt{${n}} \\text{ is already in its simplest surd form.}`);
    explanation = `${n} has no square factors greater than 1 (e.g. 4, 9, 16...), so √${n} cannot be simplified further.`;
  }

  return {
    original: n,
    isPerfectSquare: false,
    candidateSquares: candidates,
    bestFactor: best,
    latexSteps,
    explanation
  };
}

/**
 * Format surd into clean readable string: e.g. 5√2 or 3 or √7
 */
export function formatSurd(coefficient: number, radicand: number): string {
  if (radicand === 0) return '0';
  if (radicand === 1) return `${coefficient}`;
  if (coefficient === 1) return `√${radicand}`;
  if (coefficient === -1) return `-√${radicand}`;
  return `${coefficient}√${radicand}`;
}

/**
 * Rationalizes a simple fraction: numerator / sqrt(radicand)
 * e.g. 6 / √2 -> 6√2 / 2 -> 3√2
 */
export function rationalizeSimple(numerator: number, radicand: number) {
  // numerator / sqrt(radicand)
  // = (numerator * sqrt(radicand)) / radicand
  // reduce fraction numerator / radicand
  const common = gcd(numerator, radicand);
  const reducedNum = numerator / common;
  const reducedDen = radicand / common;

  // Let's also check if sqrt(radicand) simplifies!
  const simplifiedSurd = simplifySurd(radicand);

  let finalCoeff = reducedNum;
  let finalRadicand = radicand;
  let finalDenom = reducedDen;

  // e.g. 10 / sqrt(5) -> 10*sqrt(5)/5 = 2*sqrt(5)/1 = 2√5
  return {
    original: `${numerator}/√${radicand}`,
    step1: `\\frac{${numerator}}{\\sqrt{${radicand}}} \\times \\frac{\\sqrt{${radicand}}}{\\sqrt{${radicand}}}`,
    step2: `\\frac{${numerator}\\sqrt{${radicand}}}{${radicand}}`,
    step3: reducedDen === 1 ? formatSurd(reducedNum, radicand) : `\\frac{${reducedNum}\\sqrt{${radicand}}}{${reducedDen}}`,
    reducedNum,
    reducedDenom: reducedDen,
    radicand,
    displayResult: reducedDen === 1 ? formatSurd(reducedNum, radicand) : `${reducedNum}√${radicand}/${reducedDen}`
  };
}
