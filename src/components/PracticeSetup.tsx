import React from 'react';
import { Clock, Play } from 'lucide-react';
import type { PracticeMode, TierFilter } from '../utils/practiceSession.ts';

interface PracticeSetupProps {
  mode: PracticeMode;
  setMode: (mode: PracticeMode) => void;
  tierFilter: TierFilter;
  setTierFilter: (tier: TierFilter) => void;
  questionCount: number;
  setQuestionCount: (count: number) => void;
  timedMode: boolean;
  setTimedMode: (timed: boolean) => void;
  onStart: () => void;
}

/** Launcher screen: choose mode, tier, length and timing, then start a session. */
export const PracticeSetup: React.FC<PracticeSetupProps> = ({
  mode,
  setMode,
  tierFilter,
  setTierFilter,
  questionCount,
  setQuestionCount,
  timedMode,
  setTimedMode,
  onStart,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200 space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Interactive SAT Simulator
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Configure Your Practice Session
          </h1>
          <p className="text-slate-700 text-sm mt-1">
            Choose your question format and syllabus tier. Practice questions dynamically cycle
            through authentic academic passages across sciences, history, literature, and social
            sciences.
          </p>
        </div>

        {/* 1. Mode Selection */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            Select Testing Mode
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Quick 2-Minute Daily Quiz */}
            <div
              onClick={() => {
                setMode('quick-quiz');
                setTimedMode(true);
              }}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode === 'quick-quiz'
                  ? 'border-brand-700 bg-brand-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">2-Minute Daily Quiz</span>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                  Daily Habit · 5 Qs
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1">
                Fast 5-question sprint with 24s/Q countdown. Keeps your daily study streak alive.
              </p>
            </div>

            {/* Adaptive Smart Queue */}
            <div
              onClick={() => setMode('adaptive')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode === 'adaptive'
                  ? 'border-brand-700 bg-brand-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Adaptive Smart Queue</span>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-800 border border-brand-200">
                  Recommended
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1">
                Leitner spaced repetition prioritizing due reviews and saved incorrect words.
              </p>
            </div>

            {/* Mixed SAT Exam Format */}
            <div
              onClick={() => setMode('mixed')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode === 'mixed'
                  ? 'border-brand-700 bg-brand-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Mixed SAT Format</span>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                  50 / 50 Split
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1">
                Alternates between fill-in-the-blank and words-in-context, matching the Digital SAT
                Reading &amp; Writing format.
              </p>
            </div>

            {/* Sentence Completion */}
            <div
              onClick={() => setMode('completion')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode === 'completion'
                  ? 'border-brand-700 bg-brand-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <span className="font-bold text-slate-900 text-sm">
                Sentence Completion (Fill-in)
              </span>
              <p className="text-xs text-slate-700 mt-1">
                Passage with a blank. Choose the most precise and logical word from 4 choices.
              </p>
            </div>

            {/* Words in Context */}
            <div
              onClick={() => setMode('context')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode === 'context'
                  ? 'border-brand-700 bg-brand-50/80 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <span className="font-bold text-slate-900 text-sm">Words in Context</span>
              <p className="text-xs text-slate-700 mt-1">
                Underlined word in passage. Verify comprehension by choosing what it most nearly
                means.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Frequency Tier Filter */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            Target Frequency Tier
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'all', title: 'All Tiers', desc: '386 Words' },
              { id: 'high', title: 'High Frequency', desc: '143 Words' },
              { id: 'medium', title: 'Medium Frequency', desc: '181 Words' },
              { id: 'hard', title: 'Hard / Rare', desc: '62 Words' },
            ].map((tier) => (
              <button
                key={tier.id}
                onClick={() => setTierFilter(tier.id as TierFilter)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  tierFilter === tier.id
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                }`}
              >
                <span className="text-xs font-bold block">{tier.title}</span>
                <span
                  className={`text-2xs block ${
                    tierFilter === tier.id ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {tier.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Session Length & Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
              Question Count
            </label>
            <div className="flex gap-2">
              {[5, 10, 20, 30].map((num) => (
                <button
                  key={num}
                  onClick={() => setQuestionCount(num)}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    questionCount === num
                      ? 'border-brand-700 bg-brand-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {num} Qs
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
              Timer Setting
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setTimedMode(false)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  !timedMode
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Untimed
              </button>
              <button
                onClick={() => setTimedMode(true)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                  timedMode
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>60s / Q</span>
              </button>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-slate-500 text-center sm:text-left">
            Passages dynamically rotate from 1,150+ academic contexts.
          </span>

          <button
            onClick={onStart}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm shadow-md shadow-brand-700/20 transition-all cursor-pointer active:scale-[0.99]"
          >
            <Play className="w-4 h-4" />
            <span>Begin SAT Practice</span>
          </button>
        </div>
      </div>
    </div>
  );
};
