import React, { useState } from 'react';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CheckCircle,
  HelpCircle,
  Zap,
  Split,
  Layers,
  ArrowDown
} from 'lucide-react';
import {
  simplifySurd,
  getSimplificationTrace,
  rationalizeSimple,
  isPerfectSquare,
  SQUARE_NUMBERS
} from '../utils/surdEngine';
import { MathNotation } from './MathNotation';
import { sound } from '../utils/audio';

const PRESET_NUMBERS = [8, 12, 18, 20, 27, 32, 48, 50, 72, 75, 98, 108, 128, 180, 200];

interface FactorForgeProps {
  initialRadicand?: number;
}

export const FactorForgeVisualizer: React.FC<FactorForgeProps> = ({
  initialRadicand = 72
}) => {
  const [radicand, setRadicand] = useState<number>(initialRadicand);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [mode, setMode] = useState<'simplify' | 'rationalize'>('simplify');

  // Rationalizing tool states
  const [ratNum, setRatNum] = useState<number>(6);
  const [ratDenomRad, setRatDenomRad] = useState<number>(3);

  const simplified = simplifySurd(radicand);
  const trace = getSimplificationTrace(radicand);

  const maxSteps = simplified.isRational
    ? 2
    : trace.bestFactor
    ? 5
    : 3;

  const handleRadicandChange = (val: number) => {
    const clamped = Math.max(2, Math.min(400, val));
    sound.playFactorPop();
    setRadicand(clamped);
    setStepIndex(0);
  };

  const handleNextStep = () => {
    if (stepIndex < maxSteps - 1) {
      sound.playFactorPop();
      setStepIndex((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (stepIndex > 0) {
      sound.playClick();
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleResetStep = () => {
    sound.playClick();
    setStepIndex(0);
  };

  const rationalResult = rationalizeSimple(ratNum, ratDenomRad);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
            <Sparkles className="w-4 h-4" />
            <span className="uppercase tracking-wider">Tactile Surd Sandbox</span>
            <span>·</span>
            <span>Step-by-Step Proof Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-1">
            The Factor Forge
          </h1>
          <p className="text-sm text-slate-300 mt-0.5">
            Break apart radical numbers, extract square factors, and watch geometric proofs in real time.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl shrink-0 self-start sm:self-auto">
          <button
            onClick={() => {
              sound.playClick();
              setMode('simplify');
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              mode === 'simplify'
                ? 'bg-teal-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Simplifying Radicals
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setMode('rationalize');
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              mode === 'rationalize'
                ? 'bg-teal-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Rationalising Denominator
          </button>
        </div>
      </div>

      {mode === 'simplify' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Visual Stage (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Expression Showcase Box */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Target Expression
                </span>
                <span className="text-xs font-mono font-bold text-teal-400 tabular-nums">
                  Step {stepIndex + 1} of {maxSteps}
                </span>
              </div>

              {/* Big Interactive Math Display */}
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-8 flex flex-col items-center justify-center min-h-[160px] text-center shadow-inner relative overflow-hidden">
                {stepIndex === 0 && (
                  <div className="space-y-3">
                    <MathNotation expression={`\\sqrt{${radicand}}`} size="xl" className="text-white" />
                    <span className="block text-xs text-slate-400">
                      Initial Radical Expression
                    </span>
                  </div>
                )}

                {stepIndex === 1 && (
                  <div className="space-y-3 text-center">
                    <div className="flex items-center justify-center gap-2 flex-wrap text-sm text-slate-300">
                      <span className="text-slate-400">Testing square numbers:</span>
                      {SQUARE_NUMBERS.filter((sq) => sq <= radicand).map((sq) => {
                        const divides = radicand % sq === 0;
                        const isBest = trace.bestFactor?.squareNumber === sq;
                        return (
                          <span
                            key={sq}
                            className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                              isBest
                                ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300'
                                : divides
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                                : 'bg-slate-900 text-slate-500'
                            }`}
                          >
                            {sq}
                          </span>
                        );
                      })}
                    </div>
                    {trace.bestFactor ? (
                      <p className="text-xs text-amber-300 font-medium">
                        Highest square factor found: {trace.bestFactor.squareNumber} ({trace.bestFactor.squareNumber} × {trace.bestFactor.remainingFactor} = {radicand})
                      </p>
                    ) : (
                      <p className="text-xs text-slate-400">
                        No square factors greater than 1 divide evenly into {radicand}.
                      </p>
                    )}
                  </div>
                )}

                {stepIndex === 2 && (
                  <div className="space-y-3">
                    {trace.bestFactor ? (
                      <>
                        <MathNotation
                          expression={`\\sqrt{${trace.bestFactor.squareNumber} \\times ${trace.bestFactor.remainingFactor}}`}
                          size="xl"
                          className="text-amber-300"
                        />
                        <span className="block text-xs text-slate-400">
                          Rewritten using square factor {trace.bestFactor.squareNumber}
                        </span>
                      </>
                    ) : (
                      <div className="space-y-2">
                        <MathNotation expression={`\\sqrt{${radicand}}`} size="xl" className="text-emerald-400" />
                        <span className="block text-xs text-emerald-300">
                          Already in simplest surd form!
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {stepIndex === 3 && trace.bestFactor && (
                  <div className="space-y-3">
                    <MathNotation
                      expression={`\\sqrt{${trace.bestFactor.squareNumber}} \\times \\sqrt{${trace.bestFactor.remainingFactor}}`}
                      size="xl"
                      className="text-cyan-300"
                    />
                    <span className="block text-xs text-slate-400">
                      Applied product rule: √(a × b) = √a × √b
                    </span>
                  </div>
                )}

                {stepIndex === 4 && trace.bestFactor && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-3">
                      <MathNotation
                        expression={`\\sqrt{${radicand}} = ${trace.bestFactor.squareRoot}\\sqrt{${trace.bestFactor.remainingFactor}}`}
                        size="xl"
                        className="text-emerald-400 font-bold"
                      />
                    </div>
                    <span className="block text-xs text-emerald-300">
                      Fully simplified! Since √{trace.bestFactor.squareNumber} = {trace.bestFactor.squareRoot}.
                    </span>
                  </div>
                )}
              </div>

              {/* Stepper Controls */}
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  onClick={handleResetStep}
                  className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Steps
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevStep}
                    disabled={stepIndex === 0}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1 ${
                      stepIndex > 0
                        ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                        : 'bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-800'
                    }`}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>

                  <button
                    onClick={handleNextStep}
                    disabled={stepIndex >= maxSteps - 1}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1 ${
                      stepIndex < maxSteps - 1
                        ? 'bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold'
                        : 'bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-800'
                    }`}
                  >
                    <span>Next Step</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Factor Tree Decomposition Card */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <Split className="w-4 h-4 text-teal-400" />
                  Interactive Factor Breakdown Tree
                </h3>
                {simplified.isRational ? (
                  <span className="text-xs text-amber-300 font-semibold">Perfect Square (Rational)</span>
                ) : (
                  <span className="text-xs text-teal-400 font-semibold">Surd Form</span>
                )}
              </div>

              {/* Visual Factor Tree */}
              <div className="p-6 bg-slate-950 rounded-xl border border-slate-800 flex flex-col items-center space-y-4">
                {/* Root Node */}
                <div className="px-5 py-2.5 rounded-xl bg-slate-800 border-2 border-teal-500 text-white font-mono font-bold text-lg shadow-lg flex items-center gap-2">
                  <MathNotation expression={`\\sqrt{${radicand}}`} size="md" />
                </div>

                <div className="w-0.5 h-6 bg-slate-700" />

                {trace.bestFactor ? (
                  <>
                    {/* Split Branches */}
                    <div className="w-48 border-t-2 border-slate-700 relative">
                      <div className="absolute -top-3 left-0 w-0.5 h-3 bg-slate-700" />
                      <div className="absolute -top-3 right-0 w-0.5 h-3 bg-slate-700" />
                    </div>

                    <div className="flex items-center justify-between w-64 pt-1">
                      {/* Left: Square Factor */}
                      <div className="flex flex-col items-center space-y-2">
                        <div className="px-4 py-2 rounded-xl bg-amber-950/80 border border-amber-500/50 text-amber-300 font-mono font-bold text-sm shadow">
                          <MathNotation expression={`\\sqrt{${trace.bestFactor.squareNumber}}`} size="sm" />
                        </div>
                        <ArrowDown className="w-3.5 h-3.5 text-amber-400" />
                        <div className="px-3.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-sm font-mono shadow">
                          {trace.bestFactor.squareRoot}
                        </div>
                        <span className="text-[10px] text-amber-300/80 uppercase font-bold tracking-wider">
                          Integer Root
                        </span>
                      </div>

                      {/* Right: Remaining Prime/Surd Factor */}
                      <div className="flex flex-col items-center space-y-2">
                        <div className="px-4 py-2 rounded-xl bg-teal-950/80 border border-teal-500/50 text-teal-300 font-mono font-bold text-sm shadow">
                          <MathNotation expression={`\\sqrt{${trace.bestFactor.remainingFactor}}`} size="sm" />
                        </div>
                        <ArrowDown className="w-3.5 h-3.5 text-teal-400" />
                        <div className="px-3.5 py-1.5 rounded-lg bg-teal-950 text-teal-300 border border-teal-500 font-bold text-sm font-mono shadow">
                          √{trace.bestFactor.remainingFactor}
                        </div>
                        <span className="text-[10px] text-teal-300/80 uppercase font-bold tracking-wider">
                          Stays Inside
                        </span>
                      </div>
                    </div>

                    {/* Result Callout */}
                    <div className="pt-3 border-t border-slate-800 w-full text-center">
                      <span className="text-xs text-slate-400">Final Combined Result:</span>
                      <div className="mt-1">
                        <MathNotation
                          expression={`\\sqrt{${radicand}} = ${trace.bestFactor.squareRoot}\\sqrt{${trace.bestFactor.remainingFactor}}`}
                          size="lg"
                          className="text-emerald-400 font-bold"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-4 text-xs text-slate-400">
                    <p className="text-slate-300 font-medium">No square factors to split.</p>
                    <p className="mt-1">
                      {isPerfectSquare(radicand)
                        ? `${radicand} is a perfect square: √${radicand} = ${Math.round(Math.sqrt(radicand))}`
                        : `√${radicand} is already prime / simplest surd.`}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Controls & Quick Presets (Right 5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Number Picker Box */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-5 shadow-xl">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                Choose or Enter Any Radicand
              </h3>

              {/* Numeric Input & Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="rad-input" className="text-xs text-slate-400">
                    Inside the square root: √n
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="font-serif italic text-teal-400 text-lg">√</span>
                    <input
                      id="rad-input"
                      type="number"
                      min="2"
                      max="400"
                      value={radicand}
                      onChange={(e) => handleRadicandChange(parseInt(e.target.value) || 2)}
                      className="w-20 px-2 py-1 text-base font-mono font-bold text-center bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-teal-400"
                    />
                  </div>
                </div>

                <input
                  type="range"
                  min="2"
                  max="200"
                  value={radicand}
                  onChange={(e) => handleRadicandChange(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
              </div>

              {/* Quick Presets */}
              <div className="space-y-2">
                <span className="text-xs text-slate-400 block font-medium">
                  Classroom Common Surds:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_NUMBERS.map((num) => (
                    <button
                      key={num}
                      onClick={() => handleRadicandChange(num)}
                      className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-lg transition-colors ${
                        radicand === num
                          ? 'bg-teal-500 text-slate-950 font-bold'
                          : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700/80'
                      }`}
                    >
                      √{num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Geometric Area Proof */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Geometric Area Insight</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                A square root represents the side length of a square with area {radicand}.
                When we find a square factor (e.g.{' '}
                {trace.bestFactor ? trace.bestFactor.squareNumber : 4}), we are decomposing that area
                into whole square tiles of side {trace.bestFactor ? trace.bestFactor.squareRoot : 2}!
              </p>

              {trace.bestFactor && (
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Total Area</span>
                    <span className="font-mono text-white font-bold">{radicand} sq units</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Square Tile Area</span>
                    <span className="font-mono text-amber-400 font-bold">
                      {trace.bestFactor.squareNumber} ({trace.bestFactor.squareRoot} × {trace.bestFactor.squareRoot})
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Number of Tiles</span>
                    <span className="font-mono text-teal-400 font-bold">{trace.bestFactor.remainingFactor}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Rationalise Denominator Interactive Mini-Tool */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Rationalising Step-by-Step
              </span>
              <span className="text-xs font-semibold text-rose-400">
                No Roots in Denominators
              </span>
            </div>

            {/* Expression Box */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-8 flex flex-col items-center justify-center space-y-6 text-center shadow-inner">
              <div className="space-y-1">
                <span className="text-xs text-slate-400">Original Fraction</span>
                <div>
                  <MathNotation
                    expression={`\\frac{${ratNum}}{\\sqrt{${ratDenomRad}}}`}
                    size="xl"
                    className="text-white"
                  />
                </div>
              </div>

              <div className="w-full flex items-center justify-center gap-2 text-slate-500">
                <div className="h-px bg-slate-800 flex-1" />
                <span className="text-xs font-medium">Multiply top & bottom by √{ratDenomRad}</span>
                <div className="h-px bg-slate-800 flex-1" />
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-400">Multiply by (√{ratDenomRad} / √{ratDenomRad} = 1)</span>
                <div>
                  <MathNotation expression={rationalResult.step1} size="lg" className="text-cyan-300" />
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-400">Denom becomes √{ratDenomRad} × √{ratDenomRad} = {ratDenomRad}</span>
                <div>
                  <MathNotation expression={rationalResult.step2} size="lg" className="text-amber-300" />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 w-full text-center">
                <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block mb-1">
                  Simplified Final Result
                </span>
                <MathNotation
                  expression={rationalResult.step3}
                  size="xl"
                  className="text-emerald-400 font-bold"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-5 shadow-xl">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Customize Fraction
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">
                  Numerator (top number): {ratNum}
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={ratNum}
                  onChange={(e) => {
                    sound.playClick();
                    setRatNum(parseInt(e.target.value));
                  }}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">
                  Denominator Surd: √{ratDenomRad}
                </label>
                <div className="flex flex-wrap gap-2">
                  {[2, 3, 5, 6, 7, 10, 11].map((rad) => (
                    <button
                      key={rad}
                      onClick={() => {
                        sound.playFactorPop();
                        setRatDenomRad(rad);
                      }}
                      className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg transition-colors ${
                        ratDenomRad === rad
                          ? 'bg-rose-500 text-white shadow'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      √{rad}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
              <span className="font-bold text-amber-400 block">Why do we rationalise?</span>
              <p>
                In historically calculating decimals by hand, dividing by an irrational number like 1.4142...
                is extremely tedious (long division with infinite non-repeating decimals!).
                Dividing by a whole integer like 2 is much simpler!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
