import React, { useState, useEffect } from 'react';
import { Header, NavTab } from './components/Header';
import { RealmAdventure } from './components/RealmAdventure';
import { FactorForgeVisualizer } from './components/FactorForgeVisualizer';
import { SpeedDuel } from './components/SpeedDuel';
import { MemoryMatch } from './components/MemoryMatch';
import { StudyHall } from './components/StudyHall';
import { sound } from './utils/audio';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('campaign');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [forgeTarget, setForgeTarget] = useState<number>(72);

  const [completedQuestions, setCompletedQuestions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('surd_completed_questions');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [questionStars, setQuestionStars] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('surd_question_stars');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleToggleMute = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const handleQuestionCompleted = (qId: string, stars: number) => {
    setCompletedQuestions((prev) => {
      const updated = { ...prev, [qId]: true };
      try {
        localStorage.setItem('surd_completed_questions', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    setQuestionStars((prev) => {
      const current = prev[qId] || 0;
      const updated = { ...prev, [qId]: Math.max(current, stars) };
      try {
        localStorage.setItem('surd_question_stars', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const totalStars = Object.values(questionStars).reduce((acc, curr) => acc + curr, 0);

  const handleNavigateToForge = (targetNum?: number) => {
    if (targetNum) {
      setForgeTarget(targetNum);
    }
    setCurrentTab('forge');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Bar adhering to Top Bar Contract */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        totalStars={totalStars}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-16">
        {currentTab === 'campaign' && (
          <RealmAdventure
            completedQuestions={completedQuestions}
            questionStars={questionStars}
            onQuestionCompleted={handleQuestionCompleted}
            onNavigateToForge={handleNavigateToForge}
          />
        )}

        {currentTab === 'forge' && (
          <FactorForgeVisualizer initialRadicand={forgeTarget} />
        )}

        {currentTab === 'speed' && <SpeedDuel />}

        {currentTab === 'memory' && <MemoryMatch />}

        {currentTab === 'study' && (
          <StudyHall
            completedQuestions={completedQuestions}
            questionStars={questionStars}
            totalStars={totalStars}
          />
        )}
      </main>

      {/* Minimalistic Non-Pill Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-300">Surd Quest</span>
            <span>·</span>
            <span>Interactive Mathematics Learning System</span>
          </div>

          <div className="flex items-center gap-6 text-slate-400">
            <button
              onClick={() => {
                sound.playClick();
                setCurrentTab('study');
              }}
              className="hover:text-slate-200 transition-colors"
            >
              Formula Codex
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setCurrentTab('forge');
              }}
              className="hover:text-slate-200 transition-colors"
            >
              Factor Tree
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setCurrentTab('speed');
              }}
              className="hover:text-slate-200 transition-colors"
            >
              Speed Duel
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
