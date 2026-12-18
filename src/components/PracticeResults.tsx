import React from 'react';
import { AlertCircle, Award, CheckCircle2, RotateCcw } from 'lucide-react';
import { VocabWord } from '../data/vocabList.ts';
import { SignupPrompt } from './SignupPrompt.tsx';

interface PracticeResultsProps {
  correctCount: number;
  totalQuestions: number;
  incorrectWords: VocabWord[];
  masteredWords: VocabWord[];
  onRetryIncorrect: () => void;
  onStartAnother: () => void;
  onViewDashboard: () => void;
  /** Set for guests who haven't dismissed the invitation recently */
  signupPrompt?: { onCreateAccount: () => void; onDismiss: () => void };
}

/** Score report shown when a practice session ends. */
export const PracticeResults: React.FC<PracticeResultsProps> = ({
  correctCount,
  totalQuestions,
  incorrectWords,
  masteredWords,
  onRetryIncorrect,
  onStartAnother,
  onViewDashboard,
  signupPrompt,
}) => {
  const accuracy = Math.round((correctCount / totalQuestions) * 100);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-brand-50 border-2 border-brand-200 text-brand-600 flex items-center justify-center mx-auto">
          <Award className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
            Practice Session Completed
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">SAT Practice Score Report</h1>
          <p className="text-slate-700 text-sm mt-1">
            {accuracy >= 80
              ? 'Outstanding accuracy! Your vocabulary recall is sharp and test-ready.'
              : accuracy >= 60
                ? 'Solid progress! Review the items below to turn mistakes into long-term retention.'
                : 'Good effort! Missed words are now safely queued in your Saved Incorrect deck for targeted drills.'}
          </p>
        </div>

        {/* Big Score Matrix */}
        <div className="grid grid-cols-3 gap-4 py-4 max-w-lg mx-auto">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-700 block font-medium">Accuracy</span>
            <span
              className={`text-3xl font-extrabold tabular-nums ${
                accuracy >= 80
                  ? 'text-emerald-600'
                  : accuracy >= 60
                    ? 'text-amber-600'
                    : 'text-rose-600'
              }`}
            >
              {accuracy}%
            </span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-700 block font-medium">Score</span>
            <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {correctCount} / {totalQuestions}
            </span>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-700 block font-medium">Mastered &amp; Retired</span>
            <span className="text-3xl font-extrabold text-emerald-600 tabular-nums">
              +{masteredWords.length}
            </span>
          </div>
        </div>

        {signupPrompt && (
          <SignupPrompt
            placement="results"
            missedCount={incorrectWords.length}
            onCreateAccount={signupPrompt.onCreateAccount}
            onDismiss={signupPrompt.onDismiss}
          />
        )}

        {/* Retention Impact Breakdown */}
        <div className="text-left bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Retention &amp; Queue Status Updates
          </h3>

          {/* Mastered words */}
          {masteredWords.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Newly Mastered &amp; Retired from Active Rotation:
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {masteredWords.map((w) => (
                  <span
                    key={w.id}
                    className="text-xs px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-lg font-medium border border-emerald-200/70"
                  >
                    {w.word}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Incorrect words */}
          {incorrectWords.length > 0 ? (
            <div className="space-y-1.5 pt-2 border-t border-slate-200">
              <span className="text-xs font-semibold text-rose-700 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                Kept in Active Rotation &amp; Saved to Incorrect Deck:
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {incorrectWords.map((w) => (
                  <span
                    key={w.id}
                    className="text-xs px-2.5 py-1 bg-rose-100 text-rose-800 rounded-lg font-medium border border-rose-200/70"
                  >
                    {w.word}
                  </span>
                ))}
              </div>
              <p className="text-2xs text-slate-700 mt-2">
                *These words will be presented in subsequent practice rounds using alternative
                sentence contexts.
              </p>
            </div>
          ) : (
            <div className="text-xs text-emerald-700 font-medium flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Zero errors in this session! No words added to the incorrect queue.
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {incorrectWords.length > 0 ? (
            <button
              onClick={onRetryIncorrect}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Drill Missed Words Immediately ({incorrectWords.length})</span>
            </button>
          ) : null}

          <button
            onClick={onStartAnother}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
          >
            Start Another Session
          </button>

          <button
            onClick={onViewDashboard}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-all cursor-pointer"
          >
            View Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
