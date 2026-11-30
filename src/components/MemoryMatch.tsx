import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, RotateCcw, Trophy, Check, HelpCircle } from 'lucide-react';
import { MEMORY_PAIRS } from '../data/curriculumData';
import { MathNotation } from './MathNotation';
import { sound } from '../utils/audio';

interface Card {
  instanceId: string;
  pairId: string;
  text: string;
  isMatched: boolean;
}

export const MemoryMatch: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [matchesCount, setMatchesCount] = useState<number>(0);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [isGameWon, setIsGameWon] = useState<boolean>(false);

  const initializeDeck = () => {
    sound.playClick();
    const deck: Card[] = [];
    MEMORY_PAIRS.forEach((pair) => {
      deck.push({
        instanceId: `${pair.id}-unsimplified`,
        pairId: pair.id,
        text: pair.unsimplified,
        isMatched: false
      });
      deck.push({
        instanceId: `${pair.id}-simplified`,
        pairId: pair.id,
        text: pair.simplified,
        isMatched: false
      });
    });

    // Shuffle deck
    deck.sort(() => Math.random() - 0.5);
    setCards(deck);
    setFlippedIndices([]);
    setMoves(0);
    setMatchesCount(0);
    setIsLocked(false);
    setIsGameWon(false);
  };

  useEffect(() => {
    initializeDeck();
  }, []);

  const handleCardClick = (index: number) => {
    if (isLocked) return;
    if (flippedIndices.includes(index)) return;
    if (cards[index].isMatched) return;

    sound.playClick();

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setIsLocked(true);
      setMoves((prev) => prev + 1);

      const [firstIdx, secondIdx] = newFlipped;
      const cardA = cards[firstIdx];
      const cardB = cards[secondIdx];

      if (cardA.pairId === cardB.pairId) {
        // Matched!
        setTimeout(() => {
          sound.playCorrect();
          setCards((prev) =>
            prev.map((c, i) =>
              i === firstIdx || i === secondIdx ? { ...c, isMatched: true } : c
            )
          );
          setFlippedIndices([]);
          setIsLocked(false);
          const nextCount = matchesCount + 1;
          setMatchesCount(nextCount);

          if (nextCount === MEMORY_PAIRS.length) {
            setIsGameWon(true);
            sound.playLevelUp();
            confetti({
              particleCount: 90,
              spread: 70,
              origin: { y: 0.6 }
            });
          }
        }, 400);
      } else {
        // Mismatch
        setTimeout(() => {
          sound.playIncorrect();
          setFlippedIndices([]);
          setIsLocked(false);
        }, 850);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
            <Sparkles className="w-4 h-4" />
            <span className="uppercase tracking-wider">Memory Puzzle</span>
            <span>·</span>
            <span>Equivalence Match</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-1">
            Surd Memory Match
          </h1>
          <p className="text-sm text-slate-300 mt-0.5">
            Flip tiles to match each unsimplified radical with its equivalent simplified form!
          </p>
        </div>

        {/* Moves & Pairs HUD */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono font-bold text-slate-300 tabular-nums">
            Pairs: <span className="text-teal-400">{matchesCount} / {MEMORY_PAIRS.length}</span>
          </div>
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono font-bold text-slate-300 tabular-nums">
            Moves: <span className="text-amber-300">{moves}</span>
          </div>
          <button
            onClick={initializeDeck}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-slate-300 hover:text-white transition-colors"
            title="Reset Game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {cards.map((card, idx) => {
          const isFlipped = flippedIndices.includes(idx) || card.isMatched;

          return (
            <button
              key={card.instanceId}
              onClick={() => handleCardClick(idx)}
              disabled={card.isMatched || isLocked}
              className={`h-28 sm:h-32 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center p-3 relative ${
                card.isMatched
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 ring-1 ring-emerald-500/20'
                  : isFlipped
                  ? 'bg-slate-850 border-teal-500 text-white shadow-lg ring-1 ring-teal-500/30'
                  : 'bg-slate-900 hover:bg-slate-850 border-slate-800 hover:border-slate-700 text-slate-400'
              }`}
            >
              {isFlipped ? (
                <div className="space-y-1 text-center">
                  <MathNotation expression={card.text} size="lg" className="font-bold" />
                  {card.isMatched && (
                    <div className="flex items-center justify-center gap-1 text-[11px] text-emerald-400 font-semibold">
                      <Check className="w-3.5 h-3.5" />
                      <span>Matched</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center space-y-1">
                  <span className="w-8 h-8 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center font-serif italic text-teal-400 text-sm font-bold">
                    √
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
                    Flip
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Game Won Celebration Modal */}
      {isGameWon && (
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-center space-y-5 shadow-2xl max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
            <Trophy className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-xl font-bold font-display text-white">All Pairs Matched!</h3>
            <p className="text-sm text-slate-300 mt-1">
              You matched all 8 radical pairs in {moves} moves!
            </p>
          </div>

          <button
            onClick={initializeDeck}
            className="w-full py-3 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-colors inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>
        </div>
      )}
    </div>
  );
};
