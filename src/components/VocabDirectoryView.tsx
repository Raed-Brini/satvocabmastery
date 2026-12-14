import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Volume2,
  CheckCircle2,
  AlertCircle,
  Play,
  ChevronRight,
  BookOpen,
  X,
} from 'lucide-react';
import { VocabWord } from '../data/vocabList.ts';
import { WordProgress } from '../utils/srsEngine.ts';
import { speakWord } from '../utils/speech.ts';

interface VocabDirectoryViewProps {
  allWords: VocabWord[];
  progressMap: Record<string, WordProgress>;
  initialSearchQuery?: string;
  onSelectWord: (word: VocabWord) => void;
  onPracticeWord: (word: VocabWord) => void;
}

export const VocabDirectoryView: React.FC<VocabDirectoryViewProps> = ({
  allWords,
  progressMap,
  initialSearchQuery = '',
  onSelectWord,
  onPracticeWord,
}) => {
  const [searchTerm, setSearchTerm] = useState(initialSearchQuery);
  const [tierFilter, setTierFilter] = useState<'all' | 'high' | 'medium' | 'hard'>('all');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'mastered' | 'reviewing' | 'learning' | 'unseen'
  >('all');
  const [sortBy, setSortBy] = useState<'az' | 'tier' | 'errors'>('az');

  useEffect(() => {
    if (initialSearchQuery) {
      setSearchTerm(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredWords = useMemo(() => {
    return allWords
      .filter((w) => {
        const matchesSearch =
          !normalizedQuery ||
          w.word.toLowerCase().includes(normalizedQuery) ||
          w.definition.toLowerCase().includes(normalizedQuery) ||
          (w.secondaryDefinition &&
            w.secondaryDefinition.toLowerCase().includes(normalizedQuery)) ||
          w.sentences.some((sentence) => sentence.toLowerCase().includes(normalizedQuery));

        const matchesTier = tierFilter === 'all' || w.tier === tierFilter;

        const p = progressMap[w.id];
        const status = p?.status || 'unseen';
        const matchesStatus = statusFilter === 'all' || status === statusFilter;

        return matchesSearch && matchesTier && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'az') {
          return a.word.localeCompare(b.word);
        } else if (sortBy === 'tier') {
          const tierWeight = { high: 1, medium: 2, hard: 3 };
          return tierWeight[a.tier] - tierWeight[b.tier] || a.word.localeCompare(b.word);
        } else if (sortBy === 'errors') {
          const pA = progressMap[a.id]?.timesIncorrect || 0;
          const pB = progressMap[b.id]?.timesIncorrect || 0;
          return pB - pA || a.word.localeCompare(b.word);
        }
        return 0;
      });
  }, [allWords, progressMap, normalizedQuery, tierFilter, statusFilter, sortBy]);

  const tierBadgeStyles = {
    high: 'bg-slate-100 text-slate-700 border-slate-200',
    medium: 'bg-slate-100 text-slate-700 border-slate-200',
    hard: 'bg-slate-200/80 text-slate-800 border-slate-300',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-5 sm:p-7 shadow-xs border border-slate-200 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
              SAT Vocabulary Directory
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Curated study list of 386 words across High (143), Medium (181), and Hard (62)
              frequency tiers. Not affiliated with or endorsed by College Board.
            </p>
          </div>
          <div className="text-xs text-slate-500 sm:text-right shrink-0 tabular-nums">
            Showing <strong className="text-slate-900">{filteredWords.length}</strong> of 386 words
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full md:flex-1 md:max-w-lg">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by word, definition, or example sentence..."
              aria-label="Search vocabulary by word, definition, or example sentence"
              className="w-full min-h-[42px] pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-700/20 focus:border-brand-700 focus:bg-white"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs text-slate-700 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-brand-700"
            >
              <option value="az">A to Z (Alphabetical)</option>
              <option value="tier">Frequency Tier (High first)</option>
              <option value="errors">Most Missed / Errors First</option>
            </select>
          </div>
        </div>

        {/* Tier and Status Badges */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 items-center justify-between">
          {/* Frequency Tiers */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-slate-700 font-medium mr-1">Tier:</span>
            {(['all', 'high', 'medium', 'hard'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTierFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  tierFilter === t
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t === 'all'
                  ? 'All (386)'
                  : t === 'high'
                    ? 'High (143)'
                    : t === 'medium'
                      ? 'Medium (181)'
                      : 'Hard (62)'}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-slate-700 font-medium mr-1">Status:</span>
            {(['all', 'mastered', 'reviewing', 'learning', 'unseen'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  statusFilter === s
                    ? 'bg-brand-700 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {s === 'learning' ? 'Needs Review' : s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Word Cards Grid */}
      {filteredWords.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-xs space-y-3">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <div>
            <h3 className="text-lg font-bold text-slate-900">No words match your filter</h3>
            <p className="text-sm text-slate-600 mt-1">
              Try clearing your search term or adjusting filters.
            </p>
          </div>
          {(searchTerm || tierFilter !== 'all' || statusFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setTierFilter('all');
                setStatusFilter('all');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              Clear search &amp; filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWords.map((word) => {
            const p = progressMap[word.id];
            const status = p?.status || 'unseen';
            const consecutive = p?.consecutiveCorrect || 0;

            return (
              <div
                key={word.id}
                className="cv-auto bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3
                        onClick={() => onSelectWord(word)}
                        className="text-lg font-bold text-slate-900 hover:text-brand-700 cursor-pointer transition-colors"
                      >
                        {word.word}
                      </h3>
                      <button
                        onClick={() => speakWord(word.word)}
                        className="p-1 text-slate-400 hover:text-brand-700 rounded-md transition-colors cursor-pointer"
                        title="Pronounce word"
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

                  {/* Primary Definition */}
                  <p className="text-sm font-medium text-slate-800 mt-2 leading-relaxed">
                    {word.definition}
                  </p>

                  {/* Secondary meaning note */}
                  {word.secondaryDefinition && (
                    <p className="text-xs text-slate-600 mt-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                      <strong className="text-slate-800">2nd meaning:</strong>{' '}
                      {word.secondaryDefinition}
                    </p>
                  )}

                  {/* Matching example sentence snippet when filtering by sentence */}
                  {normalizedQuery &&
                    (() => {
                      const matchedSentence = word.sentences.find((s) =>
                        s.toLowerCase().includes(normalizedQuery),
                      );
                      if (!matchedSentence) return null;
                      return (
                        <p className="text-xs text-slate-600 mt-2.5 pt-2 border-t border-slate-100 italic leading-relaxed line-clamp-2 font-sat-passage">
                          “{matchedSentence}”
                        </p>
                      );
                    })()}
                </div>

                {/* Bottom Meta & Actions */}
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      Status:{''}
                      <strong className="capitalize text-slate-800">
                        {status === 'mastered'
                          ? 'Mastered'
                          : status === 'learning'
                            ? 'Needs Review'
                            : status}
                      </strong>
                    </span>

                    {status === 'mastered' ? (
                      <span className="text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md text-2xs font-semibold flex items-center gap-1 border border-slate-200">
                        <CheckCircle2 className="w-3 h-3 text-brand-700" />
                        Retired
                      </span>
                    ) : status === 'reviewing' ? (
                      <span className="text-brand-800 bg-brand-50 px-2 py-0.5 rounded-md text-2xs font-semibold border border-brand-200">
                        {consecutive}/3 correct
                      </span>
                    ) : status === 'learning' ? (
                      <span className="text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md text-2xs font-semibold flex items-center gap-1 border border-slate-200">
                        <AlertCircle className="w-3 h-3 text-slate-500" />
                        In Rotation
                      </span>
                    ) : (
                      <span className="text-slate-400 text-2xs">Unseen</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectWord(word)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>{word.sentences.length} Sentences</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onPracticeWord(word)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Practice</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
