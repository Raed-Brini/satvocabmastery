import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  BookOpen,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { evaluatePasswordRules, validateSignUpPassword } from '../utils/passwordValidation.ts';
import { getAuthErrorMessage } from '../utils/authErrors.ts';
import { AccountPanel } from './AccountPanel.tsx';
import { AnimatedHeight } from './ui/AnimatedHeight.tsx';
import { GoogleIcon } from './ui/GoogleIcon.tsx';

type AuthMode = 'signin' | 'signup' | 'reset';

interface AuthModalProps {
  onClose: () => void;
  defaultMode?: 'signin' | 'signup';
  onOpenPrivacy?: () => void;
  onSignedOut?: () => void;
  onAccountDeleted?: () => void;
}

const MAX_ATTEMPTS_BEFORE_COOLDOWN = 5;
const COOLDOWN_SECONDS = 20;

export const AuthModal: React.FC<AuthModalProps> = ({
  onClose,
  defaultMode = 'signin',
  onOpenPrivacy,
  onSignedOut,
  onAccountDeleted,
}) => {
  const {
    user,
    isCloudConfigured,
    signInWithEmail,
    signUpWithEmail,
    sendPasswordReset,
    signInWithGoogle,
    pendingGoogleAgeCheck,
    confirmGoogleAge,
    cancelGoogleAgeCheck,
    authRedirectError,
    clearAuthRedirectError,
  } = useAuth();

  const [mode, setMode] = useState<AuthMode>(defaultMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [ageAndPrivacyAccepted, setAgeAndPrivacyAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [googleSignedIn, setGoogleSignedIn] = useState(false);
  const [googleAgeAccepted, setGoogleAgeAccepted] = useState(false);

  // Client-side rate limit against rapid repeated submissions
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  // Two-step self-service account deletion with password re-authentication
  const [confirmDeleteAccount, setConfirmDeleteAccount] = useState(false);

  // Pending "close after success" timer, cleared if the dialog unmounts first
  const closeTimerRef = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  const closeAfterSuccess = () => {
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(onClose, 900);
  };

  // Closing the dialog during the 13+ step means "no": the Google sign-in is undone
  const handleClose = () => {
    if (pendingGoogleAgeCheck) void cancelGoogleAgeCheck();
    onClose();
  };

  // Show a failed Google redirect sign-in once, then forget it
  useEffect(() => {
    if (authRedirectError) {
      setError(authRedirectError);
      clearAuthRedirectError();
    }
  }, [authRedirectError, clearAuthRedirectError]);

  // Google sign-in finished (directly or after the 13+ step): confirm and close
  useEffect(() => {
    if (googleSignedIn && user) {
      setSuccess('Signed in with Google! Your progress is synced.');
      closeAfterSuccess();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [googleSignedIn, user]);

  const handleGoogle = async () => {
    if (cooldownRemaining > 0) return;
    setError(null);
    setSuccess(null);
    setIsGoogleLoading(true);
    try {
      const outcome = await signInWithGoogle(mode === 'signup' && ageAndPrivacyAccepted);
      if (outcome === 'signed-in') {
        setFailedAttempts(0);
        setGoogleSignedIn(true);
      }
      // 'redirecting' leaves the page; 'cancelled' just returns to the form
      if (outcome !== 'redirecting') setIsGoogleLoading(false);
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setIsGoogleLoading(false);
    }
  };

  const handleConfirmGoogleAge = async () => {
    if (!googleAgeAccepted) return;
    setError(null);
    setIsSubmitting(true);
    try {
      setGoogleSignedIn(true);
      await confirmGoogleAge();
    } catch (err) {
      setGoogleSignedIn(false);
      setError(getAuthErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (cooldownRemaining <= 0) return;
    const timer = setInterval(() => {
      setCooldownRemaining((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownRemaining]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmDeleteAccount) {
          setConfirmDeleteAccount(false);
        } else {
          handleClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [confirmDeleteAccount, onClose, pendingGoogleAgeCheck]);

  const switchMode = (nextMode: AuthMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setError(null);
    setSuccess(null);
    setAgeAndPrivacyAccepted(false);
  };

  const passwordRules = evaluatePasswordRules(password);
  const passwordRulesMet = passwordRules.filter((rule) => rule.met).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cooldownRemaining > 0) {
      setError(`Too many attempts. Please wait ${cooldownRemaining}s before trying again.`);
      return;
    }

    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      if (mode === 'reset') {
        if (!email.trim()) {
          throw new Error('Please enter your email address.');
        }
        await sendPasswordReset(email.trim());
        setFailedAttempts(0);
        setSuccess('Check your inbox for the reset link!');
      } else if (mode === 'signup') {
        if (!email.trim() || !password) {
          throw new Error('Please fill in all required fields.');
        }
        const passwordValidation = validateSignUpPassword(password);
        if (!passwordValidation.valid) {
          throw new Error(
            passwordValidation.error || 'Password does not meet security requirements.',
          );
        }
        if (!ageAndPrivacyAccepted) {
          throw new Error(
            'Please confirm you meet the 13+ age requirement (or have parent/guardian permission) and accept the Privacy Policy.',
          );
        }
        await signUpWithEmail(email.trim(), password, name.trim());
        setFailedAttempts(0);
        setSuccess('Account created! Your progress is now synced.');
        closeAfterSuccess();
      } else {
        if (!email.trim() || !password.trim()) {
          throw new Error('Please enter both your email and password.');
        }
        await signInWithEmail(email.trim(), password);
        setFailedAttempts(0);
        setSuccess('Welcome back! Your progress is synced.');
        closeAfterSuccess();
      }
    } catch (err: any) {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      if (nextAttempts >= MAX_ATTEMPTS_BEFORE_COOLDOWN) {
        setCooldownRemaining(COOLDOWN_SECONDS);
        setFailedAttempts(0);
      }

      const msg = getAuthErrorMessage(err);
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-900/55 backdrop-blur-xs ui-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="flex min-h-full items-end sm:items-start justify-center p-0 sm:p-3 sm:pt-[max(0.75rem,6vh)]"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
      >
        <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md [@media(max-height:520px)]:max-w-lg w-full max-h-[92dvh] sm:max-h-[calc(100dvh-max(0.75rem,6vh)-0.75rem)] overflow-y-auto overscroll-contain shadow-2xl border border-slate-200/90 relative ui-dialog">
          <AnimatedHeight>
            {/* Mobile drag handle */}
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mt-3 mb-1 sm:hidden" />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer z-10"
              aria-label="Close account modal"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Signed-In Account View */}
            {user ? (
              <AccountPanel
                user={user}
                error={error}
                setError={setError}
                confirmDeleteAccount={confirmDeleteAccount}
                setConfirmDeleteAccount={setConfirmDeleteAccount}
                onClose={onClose}
                onOpenPrivacy={onOpenPrivacy}
                onSignedOut={onSignedOut}
                onAccountDeleted={onAccountDeleted}
              />
            ) : pendingGoogleAgeCheck ? (
              /* One-time 13+ confirmation for accounts that came from Google */
              <div className="p-6 sm:p-7 [@media(max-height:520px)]:p-4 [@media(max-height:520px)]:px-5 space-y-5 [@media(max-height:520px)]:space-y-3 ui-fade-in">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2.5 pr-8">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-2xs shrink-0">
                      <GoogleIcon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">WordHone</span>
                  </div>
                  <div className="space-y-0.5">
                    <h2
                      id="auth-modal-title"
                      className="text-xl sm:text-2xl [@media(max-height:520px)]:text-lg font-bold text-slate-900 tracking-tight"
                    >
                      One more step
                    </h2>
                    <p className="text-sm [@media(max-height:520px)]:text-xs text-slate-500 leading-relaxed">
                      Cloud sync is for ages 13+. Please confirm before we create your account.
                    </p>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-rose-50 border border-rose-200/90 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5 ui-fade-in"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="leading-snug">{error}</span>
                  </div>
                )}

                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={googleAgeAccepted}
                      onChange={(e) => setGoogleAgeAccepted(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-700 focus:ring-brand-700 cursor-pointer shrink-0"
                    />
                    <span className="text-xs text-slate-700 leading-relaxed">
                      I confirm I am at least <strong>13 years old</strong> (or have parent/guardian
                      permission where required) and agree to the <strong>Privacy Policy</strong>.
                    </span>
                  </label>
                  <p className="text-[11px] text-slate-500 pl-6.5">
                    Under 13? Choose Cancel to keep practicing all 386 SAT words privately on your
                    device with zero account or data collection.
                  </p>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    disabled={isSubmitting}
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold cursor-pointer disabled:opacity-60"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleConfirmGoogleAge()}
                    disabled={!googleAgeAccepted || isSubmitting}
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm transition-all shadow-xs shadow-brand-700/15 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>Continue</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              /* Clean Email & Password Sign In / Sign Up View */
              <div className="p-6 sm:p-7 [@media(max-height:520px)]:p-4 [@media(max-height:520px)]:px-5 space-y-5 [@media(max-height:520px)]:space-y-3">
                {/* Brand mark + Segmented Switch */}
                <div className="space-y-3.5 [@media(max-height:520px)]:space-y-2.5">
                  <div className="flex items-center gap-2.5 pr-8">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-brand-700 text-white flex items-center justify-center shadow-2xs shrink-0">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">WordHone</span>
                  </div>

                  <div className="space-y-0.5">
                    <h2
                      id="auth-modal-title"
                      className="text-xl sm:text-2xl [@media(max-height:520px)]:text-lg font-bold text-slate-900 tracking-tight"
                    >
                      {mode === 'signup'
                        ? 'Create your account'
                        : mode === 'reset'
                          ? 'Reset your password'
                          : 'Welcome back'}
                    </h2>
                    <p className="text-sm [@media(max-height:520px)]:text-xs text-slate-500 leading-relaxed">
                      {mode === 'signup'
                        ? 'Optional cloud sync for ages 13+. Your local study progress is preserved on sign-up.'
                        : mode === 'reset'
                          ? 'Enter the email tied to your account to receive a password reset link.'
                          : 'Sign in to sync your study streak, progress, and session history across devices.'}
                    </p>
                  </div>

                  {/* Segmented switch: one pill slides between the two options */}
                  {mode !== 'reset' && (
                    <div
                      role="tablist"
                      aria-label="Account mode"
                      className="relative grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200/70"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-lg bg-white shadow-2xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          mode === 'signup' ? 'translate-x-full' : 'translate-x-0'
                        }`}
                      />
                      {(['signin', 'signup'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          role="tab"
                          aria-selected={mode === option}
                          onClick={() => switchMode(option)}
                          className={`relative py-2 [@media(max-height:520px)]:py-1.5 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                            mode === option
                              ? 'text-slate-900'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          {option === 'signin' ? 'Sign In' : 'Sign Up'}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {!isCloudConfigured && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span className="leading-snug">
                      Cloud sync environment variables are not configured in this build. All 386
                      words and drills continue working privately on your device.
                    </span>
                  </div>
                )}

                {/* Inline Status Feedback */}
                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-rose-50 border border-rose-200/90 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5 ui-fade-in"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="leading-snug">{error}</span>
                  </div>
                )}
                {success && (
                  <div
                    role="status"
                    className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/90 text-emerald-800 text-xs sm:text-sm flex items-start gap-2.5 ui-fade-in"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-snug">{success}</span>
                  </div>
                )}

                {/* Continue with Google */}
                {mode !== 'reset' && (
                  <div className="space-y-4 [@media(max-height:520px)]:space-y-2.5">
                    <button
                      type="button"
                      onClick={() => void handleGoogle()}
                      disabled={
                        isGoogleLoading ||
                        isSubmitting ||
                        !isCloudConfigured ||
                        cooldownRemaining > 0
                      }
                      className="w-full min-h-[44px] [@media(max-height:520px)]:min-h-[40px] py-2.5 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
                    >
                      {isGoogleLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
                      ) : (
                        <GoogleIcon className="w-4.5 h-4.5" />
                      )}
                      <span>
                        {mode === 'signup' ? 'Sign up with Google' : 'Continue with Google'}
                      </span>
                    </button>
                    <div className="flex items-center gap-3" aria-hidden="true">
                      <span className="h-px flex-1 bg-slate-200" />
                      <span className="text-xs text-slate-400 font-medium">or use email</span>
                      <span className="h-px flex-1 bg-slate-200" />
                    </div>
                  </div>
                )}

                {/* Form */}
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 [@media(max-height:520px)]:space-y-2.5"
                >
                  {mode === 'signup' && (
                    <div className="space-y-1.5 ui-fade-in">
                      <label
                        htmlFor="auth-name"
                        className="text-xs font-medium text-slate-700 block"
                      >
                        Display Name <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                          id="auth-name"
                          type="text"
                          maxLength={80}
                          autoComplete="name"
                          placeholder="First name or nickname"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full min-h-[44px] [@media(max-height:520px)]:min-h-[38px] pl-10 pr-4 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-700/20 focus:border-brand-700 focus:bg-white text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 [@media(max-height:520px)]:grid-cols-2 gap-4 [@media(max-height:520px)]:gap-3">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="auth-email"
                        className="text-xs font-medium text-slate-700 block"
                      >
                        Email address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        <input
                          id="auth-email"
                          type="email"
                          required
                          maxLength={254}
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full min-h-[44px] [@media(max-height:520px)]:min-h-[38px] pl-10 pr-4 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-700/20 focus:border-brand-700 focus:bg-white text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    {mode !== 'reset' && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor="auth-password"
                            className="text-xs font-medium text-slate-700 block"
                          >
                            Password
                          </label>
                          {mode === 'signup' ? (
                            <span className="text-xs text-slate-500 font-medium">
                              {passwordRulesMet}/{passwordRules.length} rules
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => switchMode('reset')}
                              className="text-xs font-medium text-brand-700 hover:text-brand-800 hover:underline cursor-pointer"
                            >
                              Forgot password?
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                          <input
                            id="auth-password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={mode === 'signup' ? 8 : 6}
                            maxLength={128}
                            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                            placeholder={
                              mode === 'signup' ? 'Create a strong password' : 'Enter your password'
                            }
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            aria-describedby={
                              mode === 'signup' ? 'signup-password-rules' : undefined
                            }
                            className="w-full min-h-[44px] [@media(max-height:520px)]:min-h-[38px] pl-10 pr-11 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-700/20 focus:border-brand-700 focus:bg-white text-slate-900 placeholder:text-slate-400"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {mode === 'signup' && (
                    <ul
                      id="signup-password-rules"
                      aria-label="Password requirements"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 bg-slate-50 rounded-xl p-3 border border-slate-200/80 ui-fade-in"
                    >
                      {passwordRules.map((rule) => (
                        <li
                          key={rule.id}
                          className={`flex items-center gap-1.5 text-xs transition-colors ${
                            rule.met ? 'text-emerald-700 font-medium' : 'text-slate-500'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                              rule.met
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'bg-white border-slate-300 text-transparent'
                            }`}
                            aria-hidden="true"
                          >
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>{rule.label}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Mandatory 13+ Age Eligibility & Privacy Policy Consent on Sign Up */}
                  {mode === 'signup' && (
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2 ui-fade-in">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={ageAndPrivacyAccepted}
                          onChange={(e) => setAgeAndPrivacyAccepted(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-700 focus:ring-brand-700 cursor-pointer shrink-0"
                        />
                        <span className="text-xs text-slate-700 leading-relaxed">
                          I confirm I am at least <strong>13 years old</strong> (or have
                          parent/guardian permission where required) and agree to the{' '}
                          {onOpenPrivacy ? (
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenPrivacy();
                              }}
                              className="text-brand-700 font-semibold underline hover:text-brand-800 cursor-pointer"
                            >
                              Privacy Policy
                            </button>
                          ) : (
                            'Privacy Policy'
                          )}
                          .
                        </span>
                      </label>
                      <p className="text-[11px] text-slate-500 pl-6.5">
                        Under 13? Close this dialog to practice all 386 SAT words privately on your
                        device with zero account or data collection.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={
                      isSubmitting ||
                      isGoogleLoading ||
                      (mode !== 'reset' && !isCloudConfigured) ||
                      cooldownRemaining > 0
                    }
                    className="w-full min-h-[44px] [@media(max-height:520px)]:min-h-[40px] py-2.5 px-4 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm transition-all shadow-xs shadow-brand-700/15 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] mt-1"
                  >
                    {cooldownRemaining > 0 ? (
                      <span>Wait {cooldownRemaining}s before retrying</span>
                    ) : isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>
                          {mode === 'signup'
                            ? 'Creating account...'
                            : mode === 'reset'
                              ? 'Sending reset link...'
                              : 'Signing in...'}
                        </span>
                      </>
                    ) : (
                      <>
                        <span>
                          {mode === 'signup'
                            ? 'Create Account'
                            : mode === 'reset'
                              ? 'Send Reset Link'
                              : 'Sign In'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {mode === 'reset' && (
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Back to Sign In
                    </button>
                  )}
                </form>
              </div>
            )}
          </AnimatedHeight>
        </div>
      </div>
    </div>
  );
};
