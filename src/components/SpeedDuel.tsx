import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Flame,
  Timer,
  RotateCcw,
  Trophy,
  CheckCircle,
  XCircle,
  Play,
  Zap
} from 'lucide-react';
import { SPEED_POOL, SpeedQuestion } from '../data/curriculumData';
import { MathNotation } from './MathNotation';
import { sound } from '../utils/audio';

export const SpeedDuel: React.FC = () => {
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'SUMMARY'>('IDLE');
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [correctAnswers, setCorrectAnswers] = useState<number>(0);
  const [totalAttempts, setTotalAttempts] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem('surd_speed_highscore') || '0', 10);
    } catch {
      return 0;
    }
  });

  const [lastFeedback, setLastFeedback] = useState<'correct' | 'wrong' | null>(null);

  // Shuffle questions array
  const [shuffledQuestions, setShuffledQuestions] = useState<SpeedQuestion[]>([]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startNewGame = () => {
    sound.playClick();
    const shuffled = [...SPEED_POOL].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setCurrentIdx(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrectAnswers(0);
    setTotalAttempts(0);
    setTimeLeft(60);
    setLastFeedback(null);
    setGameState('PLAYING');
  };

  useEffect(() => {
    if (gameState === 'PLAYING') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleGameOver();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, score]);

  const handleGameOver = () => {
    setGameState('SUMMARY');
    sound.playLevelUp();

    setHighScore((prev) => {
      if (score > prev) {
        try {
          localStorage.setItem('surd_speed_highscore', score.toString());
        } catch {}
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 }
        });
        return score;
      }
      return prev;
    });
  };

  const handleAnswer = (optionText: string) => {
    if (gameState !== 'PLAYING') return;

    const currentQ = shuffledQuestions[currentIdx % shuffledQuestions.length];
    const isCorrect = optionText === currentQ.correctAnswer;
    setTotalAttempts((prev) => prev + 1);

    if (isCorrect) {
      sound.playCorrect();
      setLastFeedback('correct');
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);

      const multiplier = newStreak >= 5 ? 3 : newStreak >= 3 ? 2 : 1;
      const points = 100 * multiplier;
      setScore((prev) => prev + points);
      setCorrectAnswers((prev) => prev + 1);
    } else {
      sound.playIncorrect();
      setLastFeedback('wrong');
      setStreak(0);
    }

    setTimeout(() => {
      setLastFeedback(null);
      setCurrentIdx((prev) => prev + 1);
    }, 250);
  };

  const activeQuestion = shuffledQuestions[currentIdx % (shuffledQuestions.length || 1)] || SPEED_POOL[0];
  const accuracy = totalAttempts > 0 ? Math.round((correctAnswers / totalAttempts) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
            <Zap className="w-4 h-4" />
            <span className="uppercase tracking-wider">Arcade Mode</span>
            <span>·</span>
            <span>Speed & Accuracy Challenge</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-1">
            Surd Speed Duel
          </h1>
          <p className="text-sm text-slate-300 mt-0.5">
            Test your mental math speed! Solve as many surds as you can in 60 seconds.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2 text-amber-300 font-mono text-xs font-bold tabular-nums">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>High Score: {highScore}</span>
          </div>
        </div>
      </div>

      {gameState === 'IDLE' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 sm:p-12 text-center space-y-6 shadow-xl max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
            <Flame className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold font-display text-white">Ready for the 60s Blitz?</h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
              Answer fast to chain combos. 3 correct in a row triggers a 2× multiplier, and 5 in a row triggers 3× score frenzy!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto text-left text-xs text-slate-300">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <span className="text-slate-400 block">Duration</span>
              <span className="text-sm font-bold font-mono text-teal-400">60 Seconds</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <span className="text-slate-400 block">Combo Bonus</span>
              <span className="text-sm font-bold font-mono text-amber-400">Up to 3×</span>
            </div>
          </div>

          <button
            onClick={startNewGame}
            className="w-full max-w-xs py-3 px-6 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-sm font-bold shadow-lg transition-transform active:scale-95 inline-flex items-center justify-center gap-2 mx-auto"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>Start Speed Duel</span>
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && (
        <div className="space-y-6 max-w-2xl mx-auto">
          {/* Top HUD: Timer, Score, Streak */}
          <div className="grid grid-cols-3 gap-3">
            {/* Timer */}
            <div className={`p-3.5 rounded-xl border text-center transition-colors ${
              timeLeft <= 10
                ? 'bg-rose-950/40 border-rose-500/50 text-rose-300'
                : 'bg-slate-900 border-slate-800 text-slate-200'
            }`}>
              <span className="text-[11px] text-slate-400 uppercase font-semibold flex items-center justify-center gap-1">
                <Timer className="w-3.5 h-3.5 text-teal-400" />
                Time
              </span>
              <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums">
                {timeLeft}s
              </span>
            </div>

            {/* Score */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center text-slate-200">
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Score</span>
              <span className="text-xl sm:text-2xl font-bold font-mono text-amber-300 tabular-nums">
                {score}
              </span>
            </div>

            {/* Streak */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center text-slate-200">
              <span className="text-[11px] text-slate-400 uppercase font-semibold flex items-center justify-center gap-1">
                <Flame className={`w-3.5 h-3.5 ${streak >= 3 ? 'text-amber-400' : 'text-slate-500'}`} />
                Streak
              </span>
              <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-teal-400">
                {streak}x
              </span>
            </div>
          </div>

          {/* Question Card */}
          <div className={`bg-slate-900 rounded-2xl border p-6 sm:p-8 space-y-6 shadow-2xl transition-all ${
            lastFeedback === 'correct'
              ? 'border-emerald-500 ring-2 ring-emerald-500/20'
              : lastFeedback === 'wrong'
              ? 'border-rose-500 ring-2 ring-rose-500/20'
              : 'border-slate-800'
          }`}>
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                {activeQuestion.question}
              </span>
              <div className="py-4">
                <MathNotation expression={activeQuestion.expression} size="xl" className="text-white" />
              </div>
            </div>

            {/* 4 Rapid Options */}
            <div className="grid grid-cols-2 gap-3">
              {activeQuestion.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(opt)}
                  className="p-4 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-teal-500 text-slate-100 font-mono font-bold text-base sm:text-lg transition-transform active:scale-98 flex items-center justify-center text-center shadow"
                >
                  <MathNotation expression={opt} size="md" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {gameState === 'SUMMARY' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 sm:p-10 text-center space-y-6 shadow-2xl max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center mx-auto text-teal-400">
            <Trophy className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-bold font-display text-white">Duel Complete!</h2>
            <p className="text-sm text-slate-300 mt-1">Here is your speed performance:</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">Final Score</span>
              <span className="text-lg font-bold font-mono text-amber-300 tabular-nums">
                {score}
              </span>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">Accuracy</span>
              <span className="text-lg font-bold font-mono text-emerald-400 tabular-nums">
                {accuracy}%
              </span>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400 block">Best Streak</span>
              <span className="text-lg font-bold font-mono text-teal-400 tabular-nums">
                {maxStreak}
              </span>
            </div>
          </div>

          <div className="flex gap-3 max-w-xs mx-auto">
            <button
              onClick={startNewGame}
              className="w-full py-3 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
