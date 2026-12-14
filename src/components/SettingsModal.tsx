import React, { useEffect, useRef, useState } from 'react';
import { X, RotateCcw, Target, Check, Sliders, AlertTriangle, ArrowLeft } from 'lucide-react';
import { UserStats, WordProgress, createFreshUserStats } from '../utils/srsEngine.ts';
import { resetAllData } from '../utils/storage.ts';

const GOAL_OPTIONS = [10, 20, 30, 50] as const;
const FEEDBACK_MS = 2200;

interface SettingsModalProps {
  onClose: () => void;
  stats: UserStats;
  onUpdateStats: (stats: UserStats) => void;
  progressMap?: Record<string, WordProgress>;
  onUpdateProgress: (map: Record<string, WordProgress>) => void;
  onResetAll?: (dailyGoal: number) => Promise<void> | void;
  analyticsConsented?: boolean;
  onUpdateAnalyticsConsent?: (consented: boolean) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  onClose,
  stats,
  onUpdateStats,
  onUpdateProgress,
  onResetAll,
  analyticsConsented = false,
  onUpdateAnalyticsConsent,
}) => {
  // The modal is only mounted while open, so initial state is the "just opened" state.
  const [goal, setGoal] = useState<number>(stats.dailyGoal);
  const [justSaved, setJustSaved] = useState(false);
  const [justReset, setJustReset] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState<boolean>(false);
  const [isResetting, setIsResetting] = useState<boolean>(false);

  const feedbackTimerRef = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(feedbackTimerRef.current), []);

  /** Shows short-lived inline feedback without moving anything on screen. */
  const flash = (setFlag: (value: boolean) => void) => {
    window.clearTimeout(feedbackTimerRef.current);
    setJustSaved(false);
    setJustReset(false);
    setFlag(true);
    feedbackTimerRef.current = window.setTimeout(() => setFlag(false), FEEDBACK_MS);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmingReset) {
          setConfirmingReset(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmingReset, onClose]);

  const goalUnchanged = goal === stats.dailyGoal;

  const handleSaveGoal = () => {
    if (goalUnchanged) return;
    onUpdateStats({ ...stats, dailyGoal: goal });
    flash(setJustSaved);
  };

  const handleConfirmReset = async () => {
    setIsResetting(true);
    try {
      if (onResetAll) {
        await onResetAll(goal);
      } else {
        resetAllData();
        onUpdateProgress({});
        onUpdateStats(createFreshUserStats(goal));
      }
      setConfirmingReset(false);
      flash(setJustReset);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-900/55 backdrop-blur-xs ui-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex min-h-full items-end sm:items-center justify-center p-0 sm:p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 max-h-[92dvh] sm:max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain space-y-5 p-5 sm:p-6 ui-dialog">
          {/* Mobile Grab Handle */}
          <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto sm:hidden" />

          {confirmingReset ? (
            /* Confirmation Screen */
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4.5 h-4.5 text-rose-600" />
                  <h2
                    id="settings-modal-title"
                    className="text-base sm:text-lg font-bold text-slate-900"
                  >
                    Reset All Progress?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors"
                  aria-label="Close settings"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-rose-50/80 border border-rose-200/90 rounded-xl p-4 space-y-2.5">
                <p className="text-sm font-semibold text-rose-950">
                  This will permanently clear all of your study data:
                </p>
                <ul className="text-xs text-rose-900/90 space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li>Word mastery progress and Leitner review intervals across all 386 words</li>
                  <li>Your Saved Errors deck and incorrect-word history</li>
                  <li>Daily study streak, accuracy statistics, and weekly session chart</li>
                </ul>
                <p className="text-xs font-medium text-rose-800 pt-0.5">
                  This action cannot be undone.
                </p>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  disabled={isResetting}
                  className="w-full min-h-[42px] py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4 text-slate-400" />
                  <span>Keep Progress (Cancel)</span>
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  disabled={isResetting}
                  className="w-full min-h-[42px] py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 active:scale-[0.99]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isResetting ? 'Resetting...' : 'Yes, Reset Everything'}</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#0B192C]" />
                  <h2
                    id="settings-modal-title"
                    className="text-base sm:text-lg font-bold text-slate-900"
                  >
                    Study Preferences
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors"
                  aria-label="Close settings"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Daily Goal Setting */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-slate-500" />
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                    Daily Question Target
                  </label>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {GOAL_OPTIONS.map((val) => (
                    <button
                      type="button"
                      key={val}
                      aria-pressed={goal === val}
                      onClick={() => {
                        setGoal(val);
                        setJustSaved(false);
                      }}
                      className={`py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        goal === val
                          ? 'border-[#0B192C] bg-[#0B192C] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {val} Qs
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleSaveGoal}
                  disabled={goalUnchanged && !justSaved}
                  className={`w-full py-2.5 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors duration-200 flex items-center justify-center gap-1.5 ${
                    justSaved
                      ? 'bg-emerald-600 cursor-default'
                      : 'bg-[#0B192C] hover:bg-[#132946] cursor-pointer disabled:bg-slate-300 disabled:shadow-none disabled:cursor-default'
                  }`}
                >
                  {justSaved ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Saved: {stats.dailyGoal} questions a day</span>
                    </>
                  ) : goalUnchanged ? (
                    <span>Current target: {stats.dailyGoal} questions a day</span>
                  ) : (
                    <span>Save Daily Target</span>
                  )}
                </button>
                <span role="status" className="sr-only">
                  {justSaved ? 'Daily question target saved.' : ''}
                </span>
              </div>

              {/* Privacy & Optional Analytics Preference */}
              {onUpdateAnalyticsConsent && (
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-800">Optional Analytics</p>
                    <p className="text-[11px] text-slate-500">
                      {analyticsConsented
                        ? 'Aggregate traffic analytics enabled.'
                        : 'Essential local storage only (off by default).'}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-pressed={analyticsConsented}
                    onClick={() => onUpdateAnalyticsConsent(!analyticsConsented)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
                      analyticsConsented
                        ? 'border-[#0B192C] bg-[#0B192C] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {analyticsConsented ? 'On' : 'Off'}
                  </button>
                </div>
              )}

              {/* Reset Progress Section */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <p
                  role="status"
                  className={`text-xs transition-colors ${
                    justReset ? 'text-emerald-700 font-semibold' : 'text-slate-500'
                  }`}
                >
                  {justReset
                    ? 'All practice progress has been reset.'
                    : 'Need a fresh start? Resetting clears your test attempts and Leitner review intervals.'}
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Progress</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
