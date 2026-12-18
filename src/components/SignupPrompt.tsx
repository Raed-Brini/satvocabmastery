import React, { useEffect, useRef } from 'react';
import { Cloud, Flame, Laptop, ListChecks } from 'lucide-react';
import {
  trackSignupPromptClicked,
  trackSignupPromptDismissed,
  trackSignupPromptShown,
  type SignupPromptPlacement,
} from '../lib/signupTracking.ts';

interface SignupPromptProps {
  missedCount: number;
  onCreateAccount: () => void;
  onDismiss: () => void;
  /** "compact": one-line version for mid-session and the dashboard */
  variant?: 'full' | 'compact';
  /** Which invitation this is, for the sign-up funnel analytics */
  placement: SignupPromptPlacement;
}

/** End-of-session invitation for guests to save their progress with a free account. */
export const SignupPrompt: React.FC<SignupPromptProps> = ({
  missedCount,
  onCreateAccount,
  onDismiss,
  variant = 'full',
  placement,
}) => {
  // Report each card once per appearance (consent-gated, anonymous)
  const reportedShown = useRef(false);
  useEffect(() => {
    if (reportedShown.current) return;
    reportedShown.current = true;
    trackSignupPromptShown(placement);
  }, [placement]);

  const handleCreateAccount = () => {
    trackSignupPromptClicked(placement);
    onCreateAccount();
  };
  const handleDismiss = () => {
    trackSignupPromptDismissed(placement);
    onDismiss();
  };

  if (variant === 'compact') {
    return (
      <section
        aria-label="Create a free account"
        data-testid="signup-prompt-compact"
        className="@container text-left rounded-xl border border-brand-200 bg-brand-50/60 p-3.5 sm:p-4"
      >
        {/* Side by side only when the card itself is wide (dashboard), stacked in the narrow answer column */}
        <div className="flex flex-col @xl:flex-row @xl:items-center gap-3">
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <Cloud className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900">Save your progress: create a free account</p>
            <p className="text-xs text-slate-600">
              Unlock your daily streak, keep your missed words, and practice on any device. Free · no ads.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleDismiss}
            className="px-3 py-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Not now
          </button>
          <button
            type="button"
            onClick={handleCreateAccount}
            className="px-4 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            Create free account
          </button>
        </div>
        </div>
      </section>
    );
  }

  const reasons = [
    { icon: Flame, text: 'Unlock your daily streak and keep your goal progress' },
    { icon: Laptop, text: 'Practice on your phone and laptop, with progress in sync' },
    {
      icon: ListChecks,
      text:
        missedCount > 0
          ? `Keep your list of missed words (${missedCount} from this session)`
          : 'Keep your list of missed words to review later',
    },
  ];

  return (
    <section
      aria-label="Create a free account"
      data-testid="signup-prompt"
      className="text-left rounded-2xl border border-brand-200 bg-brand-50/60 p-5 sm:p-6 space-y-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-white border border-brand-200 text-brand-700 flex items-center justify-center shrink-0">
          <Cloud className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Save your progress and unlock your streak: create a free account
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Right now your progress lives only in this browser. Everything you just did is kept when you sign up.
          </p>
        </div>
      </div>

      <ul className="space-y-1.5">
        {reasons.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2 text-sm text-slate-700">
            <Icon className="w-4 h-4 text-brand-700 shrink-0" aria-hidden="true" />
            <span>{text}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
        <button
          type="button"
          onClick={handleCreateAccount}
          className="px-5 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
        >
          Create free account
        </button>
        <button
          type="button"
          onClick={handleDismiss}
          className="px-4 py-3 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-white font-semibold text-sm transition-colors cursor-pointer"
        >
          Not now
        </button>
        <span className="text-2xs sm:text-xs text-slate-500 sm:ml-auto text-center">Free · no ads</span>
      </div>
    </section>
  );
};
