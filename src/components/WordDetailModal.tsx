import React, { useEffect } from 'react';
import { X, Volume2, Play, BookOpen } from 'lucide-react';
import { VocabWord } from '../data/vocabList.ts';
import { WordProgress } from '../utils/srsEngine.ts';
import { speakWord } from '../utils/speech.ts';

interface WordDetailModalProps {
  word: VocabWord | null;
  progress?: WordProgress;
  onClose: () => void;
  onPracticeWord: (word: VocabWord) => void;
}

export const WordDetailModal: React.FC<WordDetailModalProps> = ({
  word,
  progress,
  onClose,
  onPracticeWord,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!word) return null;

  const tierBadgeStyles = {
    high: 'bg-slate-100 text-slate-700 border-slate-200',
    medium: 'bg-slate-100 text-slate-700 border-slate-200',
    hard: 'bg-slate-200/80 text-slate-800 border-slate-300',
  };

  const tierLabels = {
    high: 'High Frequency (Top 143)',
    medium: 'Medium Frequency (181 Words)',
    hard: 'Hard / Rare (62 Words)',
  };

  const status = progress?.status || 'unseen';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${word.word} details`}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/55 backdrop-blur-xs ui-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[85vh] ui-dialog">
        {/* Mobile Drag Handle Bar */}
        <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto my-2.5 sm:hidden" />

        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {word.word}
              </h2>
              <button
                onClick={() => speakWord(word.word)}
                className="p-1.5 text-brand-700 hover:text-brand-900 hover:bg-brand-50 rounded-lg transition-colors cursor-pointer"
                title="Pronounce word"
                aria-label={`Pronounce ${word.word}`}
              >
                <Volume2 className="w-5 h-5" />
              </button>
              <span className="text-xs italic text-slate-700 font-serif bg-slate-100 px-2 py-0.5 rounded">
                {word.pos}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-md border ${tierBadgeStyles[word.tier]}`}
              >
                {tierLabels[word.tier]}
              </span>
              <span className="text-xs text-slate-500">
                Status:{''}
                <strong className="capitalize text-slate-800">
                  {status === 'mastered' ? 'Mastered (Retired)' : status}
                </strong>
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Primary & Secondary Definitions */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Primary SAT Definition
            </h3>
            <p className="text-slate-900 font-medium text-base">{word.definition}</p>

            {word.secondaryDefinition && (
              <div className="mt-3 pt-3 border-t border-slate-200">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded mr-2">
                  2nd Meaning
                </span>
                <span className="text-slate-700 text-sm">{word.secondaryDefinition}</span>
              </div>
            )}
          </div>

          {/* Retention & Spaced Repetition Level */}
          <div className="border border-slate-200 rounded-xl p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Leitner Retention Track
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div
                className={`p-2 rounded-lg border ${
                  status === 'unseen'
                    ? 'bg-slate-100 border-slate-300 font-bold text-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                1. Unseen
              </div>
              <div
                className={`p-2 rounded-lg border ${
                  status === 'learning'
                    ? 'bg-rose-50 border-rose-300 font-bold text-rose-700'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                2. Learning (Error)
              </div>
              <div
                className={`p-2 rounded-lg border ${
                  status === 'reviewing'
                    ? 'bg-brand-50 border-brand-300 font-bold text-brand-700'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                3. Reviewing ({progress?.consecutiveCorrect || 0}/3)
              </div>
              <div
                className={`p-2 rounded-lg border ${
                  status === 'mastered'
                    ? 'bg-emerald-50 border-emerald-300 font-bold text-emerald-700'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                4. Mastered (Retired)
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-700 mt-3 pt-3 border-t border-slate-100 tabular-nums">
              <span>Times tested: {progress?.timesTested || 0}</span>
              <span className="text-emerald-600">Correct: {progress?.timesCorrect || 0}</span>
              <span className="text-rose-600">Missed: {progress?.timesIncorrect || 0}</span>
            </div>
          </div>

          {/* Varied Contextual SAT Sentences */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-brand-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Varied SAT Passage Sentences ({word.sentences.length})
              </h3>
            </div>
            <p className="text-xs text-slate-700 mb-3">
              Questions rotate between these varied authentic contexts to test retention across
              academic topics.
            </p>
            <div className="space-y-2">
              {word.sentences.map((sent, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 hover:bg-brand-50/50 rounded-lg border border-slate-200 text-sm text-slate-700 transition-colors"
                >
                  <span className="text-xs font-bold text-slate-600 mr-2">#{idx + 1}</span>
                  {sent}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 font-medium cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onPracticeWord(word);
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold shadow-sm shadow-brand-700/20 transition-all cursor-pointer active:scale-[0.99]"
          >
            <Play className="w-4 h-4" />
            <span>Practice This Word Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
