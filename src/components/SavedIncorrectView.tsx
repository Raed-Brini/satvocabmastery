import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  RotateCcw,
  Volume2,
  Search,
  Play,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { VocabWord } from '../data/vocabList.ts';
import { WordProgress } from '../utils/srsEngine.ts';
import { speakWord } from '../utils/speech.ts';

interface SavedIncorrectViewProps {
  progressMap: Record<string, WordProgress>;
  allWords: VocabWord[];
  onStartIncorrectDrill: (filteredWords?: VocabWord[]) => void;
  onPracticeSingleWord: (word: VocabWord) => void;
  onSelectWordDetail: (word: VocabWord) => void;
}

export const SavedIncorrectView: React.FC<SavedIncorrectViewProps> = ({
  progressMap,
  allWords,
  onStartIncorrectDrill,
  onPracticeSingleWord,
  onSelectWordDetail,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState<'all' | 'high' | 'medium' | 'hard'>('all');

  const incorrectWordsWithProgress = useMemo(() => {
    return allWords
      .map((w) => ({
        word: w,
        progress: progressMap[w.id],
      }))
      .filter((item) => {
        const p = item.progress;
        return p && (p.status === 'learning' || p.timesIncorrect > 0) && p.status !== 'mastered';
      })
      .sort((a, b) => {
        const errDiff = (b.progress?.timesIncorrect || 0) - (a.progress?.timesIncorrect || 0);
        if (errDiff !== 0) return errDiff;
        return (b.progress?.lastTestedAt || 0) - (a.progress?.lastTestedAt || 0);
      });
  }, [allWords, progressMap]);

  const filteredItems = useMemo(() => {
    return incorrectWordsWithProgress.filter(({ word }) => {
      const matchesSearch =
        word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
        word.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTier = tierFilter === 'all' || word.tier === tierFilter;
      return matchesSearch && matchesTier;
    });
  }, [incorrectWordsWithProgress, searchTerm, tierFilter]);

  const tierBadgeStyles = {
    high: 'bg-slate-100 text-slate-700 border-slate-200',
    medium: 'bg-slate-100 text-slate-700 border-slate-200',
    hard: 'bg-slate-200/80 text-slate-800 border-slate-300',
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-5 sm:p-7 shadow-xs border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 border border-slate-200 flex items-center justify-center font-bold shrink-0">
              <AlertCircle className="w-5 h-5 text-brand-700" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Saved Incorrect Items
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {incorrectWordsWithProgress.length} words currently in your targeted review queue
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Per the SAT retention rule, whenever you miss a question, that word is never retired. It
            stays in this recovery deck and will be re-tested across different sentence contexts
            until you score 3 consecutive correct answers.
          </p>
        </div>

        {incorrectWordsWithProgress.length > 0 && (
          <button
            onClick={() => onStartIncorrectDrill(filteredItems.map((i) => i.word))}
            className="flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold shadow-xs shadow-brand-700/20 transition-all shrink-0 cursor-pointer active:scale-[0.99]"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Drill All Missed Words ({filteredItems.length})</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search incorrect words or definitions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {(['all', 'high', 'medium', 'hard'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTierFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                tierFilter === t
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t === 'all' ? 'All Tiers' : t}
            </button>
          ))}
        </div>
      </div>

      {/* List of Incorrect Words */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-xs space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto">
            <h3 className="text-lg font-bold text-slate-900">No Missed Words in this Filter!</h3>
            <p className="text-sm text-slate-700 mt-1">
              {incorrectWordsWithProgress.length === 0
                ? 'You have a clean sheet! As you practice, any questions you miss will automatically be saved here for spaced reinforcement.'
                : 'No words match your search or tier filter.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map(({ word, progress }) => {
            const consecutive = progress?.consecutiveCorrect || 0;
            const lastError = progress?.lastErrorContext;

            return (
              <div
                key={word.id}
                className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  {/* Top line: word, pos, tier, audio */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <h3
                        onClick={() => onSelectWordDetail(word)}
                        className="text-lg font-bold text-slate-900 hover:text-brand-700 cursor-pointer transition-colors"
                      >
                        {word.word}
                      </h3>
                      <button
                        onClick={() => speakWord(word.word)}
                        className="p-1 text-slate-400 hover:text-brand-700 rounded-md transition-colors cursor-pointer"
                        title="Pronounce"
                        aria-label={`Pronounce ${word.word}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <span className="text-[11px] italic text-slate-500 font-serif">
                        {word.pos}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 rounded-md border ${tierBadgeStyles[word.tier]}`}
                    >
                      {word.tier}
                    </span>
                  </div>

                  {/* Primary definition */}
                  <p className="text-sm font-medium text-slate-800 mt-1.5">{word.definition}</p>

                  {word.secondaryDefinition && (
                    <p className="text-xs text-slate-600 mt-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                      <strong className="text-slate-800">2nd meaning:</strong>{' '}
                      {word.secondaryDefinition}
                    </p>
                  )}

                  {/* Recovery Tracker */}
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                      <span className="flex items-center gap-1 font-semibold text-slate-700">
                        <RotateCcw className="w-3.5 h-3.5 text-brand-700" />
                        Missed {progress?.timesIncorrect || 1}{' '}
                        {progress?.timesIncorrect === 1 ? 'time' : 'times'}
                      </span>
                      <span>
                        Recovery streak:{' '}
                        <strong className="text-slate-800">{consecutive}/3 correct</strong>
                      </span>
                    </div>

                    {/* 3 Step bar */}
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden flex">
                      <div
                        className={`h-full transition-all ${
                          consecutive === 1
                            ? 'w-1/3 bg-slate-400'
                            : consecutive === 2
                              ? 'w-2/3 bg-brand-700'
                              : 'w-0'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Last Error Context Snapshot */}
                  {lastError && (
                    <div className="mt-3 bg-slate-50 rounded-lg p-2.5 border border-slate-200 text-xs text-slate-600 space-y-1">
                      <div className="font-semibold text-slate-800 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 text-slate-500" />
                        <span>Last Attempt Error:</span>
                      </div>
                      <div className="text-slate-500 truncate italic">
                        "{lastError.questionText}"
                      </div>
                      <div className="flex items-center gap-2 pt-0.5">
                        <span className="text-rose-600 line-through">
                          Picked: {lastError.userAnswer}
                        </span>
                        <span className="text-slate-900 font-semibold">
                          Correct: {lastError.correctAnswer}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => onSelectWordDetail(word)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Sentences</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onPracticeSingleWord(word)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Test With Fresh Sentence</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
