import React, { useState } from 'react';
import {
  BookOpen,
  Printer,
  Award,
  CheckCircle2,
  HelpCircle,
  Hash,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { SURD_RULES, CURRICULUM_REALMS } from '../data/curriculumData';
import { MathNotation } from './MathNotation';
import { sound } from '../utils/audio';

interface StudyHallProps {
  completedQuestions: Record<string, boolean>;
  questionStars: Record<string, number>;
  totalStars: number;
}

export const StudyHall: React.FC<StudyHallProps> = ({
  completedQuestions,
  questionStars,
  totalStars
}) => {
  const [studentName, setStudentName] = useState<string>('Math Scholar');
  const [activeSquareIndex, setActiveSquareIndex] = useState<number | null>(null);

  const totalQuestions = CURRICULUM_REALMS.reduce((acc, r) => acc + r.questions.length, 0);
  const totalCompleted = Object.values(completedQuestions).filter(Boolean).length;
  const overallPercent = Math.round((totalCompleted / (totalQuestions || 1)) * 100);

  const handlePrint = () => {
    sound.playClick();
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
            <BookOpen className="w-4 h-4" />
            <span className="uppercase tracking-wider">Reference & Revision</span>
            <span>·</span>
            <span>Study Codex</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-1">
            Surd Study Hall & Mastery Report
          </h1>
          <p className="text-sm text-slate-300 mt-0.5">
            Key rules, square number benchmarks, and your official student mastery progress card.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors inline-flex items-center gap-2 self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          <span>Print Mastery Report</span>
        </button>
      </div>

      {/* Printable Student Mastery Certificate */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden print:bg-white print:text-black print:border-black">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 print:border-slate-300 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 font-serif italic text-xl font-bold print:border-black print:text-black">
              √
            </div>
            <div>
              <h2 className="text-lg font-bold font-display text-white print:text-black">
                Surd Mastery Certificate & Progress
              </h2>
              <span className="text-xs text-slate-400 print:text-slate-600">
                Mathematics Curriculum Proficiency
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="student-name-input" className="text-xs text-slate-400 print:text-slate-600">
              Student Name:
            </label>
            <input
              id="student-name-input"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="px-3 py-1 text-xs font-semibold bg-slate-950 border border-slate-700 rounded-lg text-teal-300 focus:outline-none print:bg-transparent print:text-black print:border-black"
            />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-950 print:bg-slate-100 rounded-xl border border-slate-800 print:border-slate-300 text-center">
            <span className="text-xs text-slate-400 print:text-slate-600 block">Overall Mastery</span>
            <span className="text-2xl font-bold font-mono text-teal-400 print:text-black tabular-nums">
              {overallPercent}%
            </span>
          </div>
          <div className="p-4 bg-slate-950 print:bg-slate-100 rounded-xl border border-slate-800 print:border-slate-300 text-center">
            <span className="text-xs text-slate-400 print:text-slate-600 block">Challenges Mastered</span>
            <span className="text-2xl font-bold font-mono text-emerald-400 print:text-black tabular-nums">
              {totalCompleted} / {totalQuestions}
            </span>
          </div>
          <div className="p-4 bg-slate-950 print:bg-slate-100 rounded-xl border border-slate-800 print:border-slate-300 text-center">
            <span className="text-xs text-slate-400 print:text-slate-600 block">Total Stars</span>
            <span className="text-2xl font-bold font-mono text-amber-300 print:text-black tabular-nums">
              {totalStars} ★
            </span>
          </div>
        </div>

        {/* Realm Breakdown Table */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-700">
            Realms Breakdown
          </h3>
          <div className="divide-y divide-slate-800 print:divide-slate-300 border border-slate-800 print:border-slate-300 rounded-xl overflow-hidden">
            {CURRICULUM_REALMS.map((realm) => {
              const doneCount = realm.questions.filter((q) => completedQuestions[q.id]).length;
              const percent = Math.round((doneCount / realm.questions.length) * 100);

              return (
                <div
                  key={realm.id}
                  className="p-3.5 bg-slate-950/50 print:bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-white print:text-black text-sm">
                      Realm 0{realm.number}: {realm.name}
                    </span>
                    <p className="text-slate-400 print:text-slate-600">{realm.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono text-slate-300 print:text-slate-700">
                      {doneCount}/{realm.questions.length} completed
                    </span>
                    <span
                      className={`font-mono font-bold ${
                        percent === 100 ? 'text-emerald-400' : 'text-teal-400'
                      } print:text-black`}
                    >
                      {percent}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 print:border-slate-300 flex items-center justify-between text-xs text-slate-400 print:text-slate-600">
          <span>Surd Quest Mathematics Program</span>
          <span className="italic">Teacher Signature: _________________________</span>
        </div>
      </div>

      {/* Surd Golden Rules */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold font-display text-white">
          The 6 Golden Rules of Surds
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SURD_RULES.map((rule, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                  Rule 0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-white">{rule.title}</h3>
                <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 text-center font-math text-sm text-cyan-300">
                  <MathNotation expression={rule.formula} size="sm" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  {rule.explanation}
                </p>
              </div>

              <div className="p-2.5 bg-slate-950/80 rounded-lg border border-slate-800/80 text-xs text-amber-200">
                <span className="font-semibold text-amber-400 block mb-0.5">Example:</span>
                <MathNotation expression={rule.example} size="sm" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Square Numbers Benchmark Reference (1 to 15) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold font-display text-white">
            Square Numbers Benchmark (1² to 15²)
          </h2>
          <span className="text-xs text-slate-400">
            Memorizing these makes simplifying instant!
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => {
            const sq = n * n;
            const isFlipped = activeSquareIndex === n;

            return (
              <button
                key={n}
                onClick={() => {
                  sound.playClick();
                  setActiveSquareIndex(isFlipped ? null : n);
                }}
                className={`p-3 rounded-xl border text-center transition-all ${
                  isFlipped
                    ? 'bg-amber-950/60 border-amber-500 text-amber-200'
                    : 'bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-200'
                }`}
              >
                <span className="text-xs text-slate-400 block font-mono font-medium">
                  {n}² =
                </span>
                <span className="text-lg font-bold font-mono text-teal-300 block mt-0.5">
                  {sq}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  √{sq} = {n}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
