import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  AlertTriangle,
  ChevronRight,
  RotateCcw,
  Star,
  Award,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { CURRICULUM_REALMS, Realm, Question } from '../data/curriculumData';
import { MathNotation } from './MathNotation';
import { sound } from '../utils/audio';

const HERO_BANNER_SRC = '/src/assets/images/surds_realm_banner_1793357666291.jpg';

interface RealmAdventureProps {
  completedQuestions: Record<string, boolean>;
  questionStars: Record<string, number>;
  onQuestionCompleted: (qId: string, stars: number) => void;
  onNavigateToForge: (targetNum?: number) => void;
}

export const RealmAdventure: React.FC<RealmAdventureProps> = ({
  completedQuestions,
  questionStars,
  onQuestionCompleted,
  onNavigateToForge
}) => {
  const [selectedRealmId, setSelectedRealmId] = useState<string>('realm-1');
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showFullSolution, setShowFullSolution] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(0);
  const [realmCompletedModal, setRealmCompletedModal] = useState<boolean>(false);

  const currentRealm = CURRICULUM_REALMS.find((r) => r.id === selectedRealmId) || CURRICULUM_REALMS[0];
  const currentQuestion: Question = currentRealm.questions[activeQuestionIndex] || currentRealm.questions[0];

  const handleSelectRealm = (realm: Realm) => {
    sound.playClick();
    setSelectedRealmId(realm.id);
    setActiveQuestionIndex(0);
    resetQuestionState();
  };

  const resetQuestionState = () => {
    setSelectedOptionId(null);
    setHasSubmitted(false);
    setShowHint(false);
    setShowFullSolution(false);
    setAttempts(0);
  };

  const handleOptionClick = (optionId: string) => {
    if (hasSubmitted && isAnswerCorrect) return;
    sound.playClick();
    setSelectedOptionId(optionId);
  };

  const selectedOption = currentQuestion.options.find((o) => o.id === selectedOptionId);
  const isAnswerCorrect = selectedOption?.isCorrect ?? false;

  const handleSubmit = () => {
    if (!selectedOptionId) return;

    setHasSubmitted(true);
    setAttempts((prev) => prev + 1);

    if (isAnswerCorrect) {
      sound.playCorrect();
      // Calculate stars: 3 stars if 1 attempt and no hint, 2 stars if 1 attempt with hint, 1 star if multiple attempts
      let stars = 3;
      if (attempts > 0) stars = 1;
      else if (showHint) stars = 2;

      onQuestionCompleted(currentQuestion.id, stars);

      if (activeQuestionIndex === currentRealm.questions.length - 1) {
        // Finished the realm!
        setTimeout(() => {
          sound.playLevelUp();
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
          setRealmCompletedModal(true);
        }, 400);
      }
    } else {
      sound.playIncorrect();
    }
  };

  const handleNextQuestion = () => {
    sound.playClick();
    if (activeQuestionIndex < currentRealm.questions.length - 1) {
      setActiveQuestionIndex((prev) => prev + 1);
      resetQuestionState();
    } else {
      // Find next realm if available
      const nextRealmIndex = CURRICULUM_REALMS.findIndex((r) => r.id === currentRealm.id) + 1;
      if (nextRealmIndex < CURRICULUM_REALMS.length) {
        setSelectedRealmId(CURRICULUM_REALMS[nextRealmIndex].id);
        setActiveQuestionIndex(0);
        resetQuestionState();
        setRealmCompletedModal(false);
      }
    }
  };

  const handleRetry = () => {
    sound.playClick();
    setSelectedOptionId(null);
    setHasSubmitted(false);
  };

  // Calculate realm progress
  const realmCompletedCount = currentRealm.questions.filter((q) => completedQuestions[q.id]).length;
  const realmTotal = currentRealm.questions.length;
  const realmPercent = Math.round((realmCompletedCount / realmTotal) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Hero Banner with Realm Landscape Visual */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[220px]">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3 z-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
              <span className="uppercase tracking-wider">Interactive Math Adventure</span>
              <span>·</span>
              <span>GCSE & High School Standard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
              Master Surds & Radicals
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              Journey through five progressive mathematical realms. Learn to identify, simplify,
              combine, multiply, and rationalise surds with instant tactile visual proofs.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  sound.playClick();
                  onNavigateToForge();
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-lg transition-colors inline-flex items-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5 text-teal-400" />
                Open Factor Forge Sandbox
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[160px] lg:min-h-full">
            <img
              src={HERO_BANNER_SRC}
              alt="Surds and Radicals fantasy mathematical landscape"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center brightness-90 contrast-105"
              onError={(e) => {
                // Fallback container styling handled if image fails
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-900 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Realm Selection Tabs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Select Learning Realm
          </h2>
          <span className="text-xs text-slate-400">
            {realmCompletedCount}/{realmTotal} Challenges Completed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CURRICULUM_REALMS.map((realm) => {
            const isSelected = realm.id === selectedRealmId;
            const completedInRealm = realm.questions.filter((q) => completedQuestions[q.id]).length;
            const isFinished = completedInRealm === realm.questions.length;

            return (
              <button
                key={realm.id}
                onClick={() => handleSelectRealm(realm)}
                className={`relative text-left p-3.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-slate-800 border-teal-500 shadow-lg ring-1 ring-teal-500/30'
                    : 'bg-slate-900/80 hover:bg-slate-850 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between mb-1.5">
                  <span className={`text-xs font-bold ${realm.accentColor}`}>
                    Realm 0{realm.number}
                  </span>
                  {isFinished ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <span className="text-[11px] text-slate-400 tabular-nums font-mono">
                      {completedInRealm}/{realm.questions.length}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-white truncate">{realm.name}</h3>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{realm.subtitle}</p>

                {/* Progress bar */}
                <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden mt-2.5">
                  <div
                    className="h-full bg-teal-400 transition-all duration-300"
                    style={{
                      width: `${(completedInRealm / realm.questions.length) * 100}%`
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Challenge Stage */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
            {/* Stage Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider">
                  {currentRealm.name} · Challenge {activeQuestionIndex + 1} of {currentRealm.questions.length}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{currentQuestion.title}</h3>
              </div>

              {/* Question Navigation Dots */}
              <div className="flex items-center gap-1.5">
                {currentRealm.questions.map((q, idx) => {
                  const isDone = completedQuestions[q.id];
                  const isCurr = idx === activeQuestionIndex;
                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        sound.playClick();
                        setActiveQuestionIndex(idx);
                        resetQuestionState();
                      }}
                      className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all flex items-center justify-center ${
                        isCurr
                          ? 'bg-teal-500 text-slate-950 ring-2 ring-teal-400/50'
                          : isDone
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                      }`}
                      title={q.title}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prompt & Expression Stage */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-slate-200 font-medium">
                {currentQuestion.prompt}
              </p>

              {/* Big Math Display Box */}
              <div className="bg-slate-950/80 rounded-xl border border-slate-800 p-6 flex flex-col items-center justify-center min-h-[110px] text-center shadow-inner">
                <MathNotation
                  expression={currentQuestion.expression}
                  size="xl"
                  className="text-white"
                />
              </div>
            </div>

            {/* Options Selection */}
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Choose the correct mathematical statement:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  let buttonStyle = 'bg-slate-800/80 hover:bg-slate-750 border-slate-700/80 text-slate-200';

                  if (hasSubmitted) {
                    if (opt.isCorrect) {
                      buttonStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500';
                    } else if (isSelected && !opt.isCorrect) {
                      buttonStyle = 'bg-rose-950/80 border-rose-500 text-rose-200 ring-1 ring-rose-500';
                    }
                  } else if (isSelected) {
                    buttonStyle = 'bg-teal-950/60 border-teal-400 text-teal-100 ring-1 ring-teal-400';
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleOptionClick(opt.id)}
                      className={`text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${buttonStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-md bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-mono font-bold text-slate-300">
                          {opt.id.toUpperCase()}
                        </span>
                        <span className="text-sm sm:text-base font-medium">
                          {opt.text}
                        </span>
                      </div>

                      {hasSubmitted && opt.isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                      {hasSubmitted && isSelected && !opt.isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback & Action Controls */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                  <span>{showHint ? 'Hide Hint' : 'Get a Hint'}</span>
                </button>

                <button
                  onClick={() => setShowFullSolution(!showFullSolution)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{showFullSolution ? 'Hide Solution' : 'Show Step-by-Step'}</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                {hasSubmitted && !isAnswerCorrect ? (
                  <button
                    onClick={handleRetry}
                    className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg transition-colors inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Try Again
                  </button>
                ) : null}

                {!hasSubmitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={!selectedOptionId}
                    className={`px-5 py-2 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 ${
                      selectedOptionId
                        ? 'bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                    }`}
                  >
                    Check Answer
                  </button>
                ) : isAnswerCorrect ? (
                  <button
                    onClick={handleNextQuestion}
                    className="px-5 py-2 text-xs font-semibold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Next Challenge</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : null}
              </div>
            </div>

            {/* Hint Box */}
            {showHint && (
              <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 space-y-1.5 text-amber-200">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Teacher's Guiding Hint</span>
                </div>
                <p className="text-sm leading-relaxed">{currentQuestion.hint}</p>
              </div>
            )}

            {/* Misconception Alert if student made a mistake */}
            {hasSubmitted && !isAnswerCorrect && currentQuestion.misconceptionAlert && (
              <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-1.5 text-rose-200">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Common Misconception Trap!</span>
                </div>
                <p className="text-sm leading-relaxed">{currentQuestion.misconceptionAlert}</p>
                {selectedOption?.explanation && (
                  <p className="text-xs text-rose-300 mt-1 italic">
                    Why your choice was incorrect: {selectedOption.explanation}
                  </p>
                )}
              </div>
            )}

            {/* Correct Explanation Box */}
            {hasSubmitted && isAnswerCorrect && (
              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1.5 text-emerald-200">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Spot On! Perfect Logic</span>
                </div>
                <p className="text-sm leading-relaxed">
                  {selectedOption?.explanation || 'Great job simplifying this radical expression!'}
                </p>
              </div>
            )}

            {/* Step-by-Step Solution Breakdown */}
            {showFullSolution && (
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 text-slate-200">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Full Mathematical Proof & Steps</span>
                </div>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  {currentQuestion.fullSolution.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <MathNotation expression={step} size="sm" className="inline ml-1" />
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>

        {/* Right: Realm Codex & Concept Deck */}
        <div className="lg:col-span-4 space-y-6">
          {/* Concept Guide Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Realm Codex
              </span>
              <span className={`text-xs font-semibold ${currentRealm.accentColor}`}>
                Realm 0{currentRealm.number}
              </span>
            </div>

            <div>
              <h4 className="text-base font-bold text-white">{currentRealm.name}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{currentRealm.subtitle}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentRealm.conceptSummary}
            </div>

            {/* Key Golden Formula for this realm */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                Core Identity
              </span>
              <div className="p-3 bg-teal-950/20 border border-teal-500/30 rounded-lg text-center">
                {currentRealm.number === 1 && (
                  <MathNotation expression="\\sqrt{a} \\in \\mathbb{Q} \\iff a = k^2" size="sm" />
                )}
                {currentRealm.number === 2 && (
                  <MathNotation expression="\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}" size="sm" />
                )}
                {currentRealm.number === 3 && (
                  <MathNotation expression="a\\sqrt{k} \\pm b\\sqrt{k} = (a \\pm b)\\sqrt{k}" size="sm" />
                )}
                {currentRealm.number === 4 && (
                  <MathNotation expression="\\sqrt{a} \\times \\sqrt{a} = a \\quad \\text{and} \\quad \\sqrt{a}\\sqrt{b} = \\sqrt{ab}" size="sm" />
                )}
                {currentRealm.number === 5 && (
                  <MathNotation expression="\\frac{k}{\\sqrt{b}} = \\frac{k\\sqrt{b}}{b}" size="sm" />
                )}
              </div>
            </div>

            {/* Quick interactive sandbox launcher */}
            <div className="pt-2">
              <button
                onClick={() => {
                  sound.playClick();
                  onNavigateToForge(50);
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors flex items-center justify-center gap-2"
              >
                <span>Launch Interactive Factor Tree</span>
                <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
              </button>
            </div>
          </div>

          {/* Student Mastery Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Realm Mastery Progress
            </h4>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300">Completion</span>
                <span className="font-mono font-bold text-teal-400 tabular-nums">
                  {realmPercent}%
                </span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${realmPercent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block">Stars in Realm</span>
                <div className="flex items-center justify-center gap-1 mt-1 text-amber-300 font-bold font-mono text-base tabular-nums">
                  <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                  <span>
                    {currentRealm.questions.reduce((acc, q) => acc + (questionStars[q.id] || 0), 0)} / {currentRealm.questions.length * 3}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 block">Next Unlock</span>
                <span className="text-xs font-semibold text-slate-200 mt-1 block">
                  {activeQuestionIndex < currentRealm.questions.length - 1
                    ? `Level ${activeQuestionIndex + 2}`
                    : 'Realm Master'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Realm Completion Modal */}
      {realmCompletedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-5 text-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-bold font-display text-white">
                {currentRealm.name} Conquered!
              </h3>
              <p className="text-sm text-slate-300 mt-1.5">
                Outstanding work! You have mastered all challenges in Realm 0{currentRealm.number}.
              </p>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-around">
              <div>
                <span className="text-xs text-slate-400 block">Challenges</span>
                <span className="text-lg font-bold font-mono text-emerald-400 tabular-nums">
                  {currentRealm.questions.length}/{currentRealm.questions.length}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Stars Earned</span>
                <span className="text-lg font-bold font-mono text-amber-300 tabular-nums">
                  {currentRealm.questions.reduce((acc, q) => acc + (questionStars[q.id] || 0), 0)} ★
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setRealmCompletedModal(false)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
              >
                Review Challenges
              </button>
              <button
                onClick={() => {
                  setRealmCompletedModal(false);
                  const nextIdx = CURRICULUM_REALMS.findIndex((r) => r.id === currentRealm.id) + 1;
                  if (nextIdx < CURRICULUM_REALMS.length) {
                    handleSelectRealm(CURRICULUM_REALMS[nextIdx]);
                  }
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-colors"
              >
                Next Realm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
