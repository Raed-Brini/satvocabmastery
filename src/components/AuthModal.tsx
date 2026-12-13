import React, { useEffect, useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  LogOut,
  Cloud,
  Eye,
  EyeOff,
  Loader2,
  BookOpen,
  ShieldCheck,
  Trash2,
  AlertTriangle,
  Check,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { evaluatePasswordRules, validateSignUpPassword } from '../utils/passwordValidation.ts';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'signin' | 'signup';
  onOpenPrivacy?: () => void;
  onSignedOut?: () => void;
  onAccountDeleted?: () => void;
}

const MAX_ATTEMPTS_BEFORE_COOLDOWN = 5;
const COOLDOWN_SECONDS = 20;

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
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
    signOutUser,
    deleteAccountAndData,
  } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>(defaultMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [ageAndPrivacyAccepted, setAgeAndPrivacyAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Client-side rate limit against rapid repeated submissions
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  // Two-step self-service account deletion with password re-authentication
  const [confirmDeleteAccount, setConfirmDeleteAccount] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  // Safe sign-out state if flushing recent study progress to cloud fails
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutWarning, setSignOutWarning] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(defaultMode);
      setError(null);
      setSuccess(null);
      setShowPassword(false);
      setAgeAndPrivacyAccepted(false);
      setConfirmDeleteAccount(false);
      setDeletePassword('');
      setSignOutWarning(null);
      setIsSigningOut(false);
    }
  }, [isOpen, defaultMode]);

  useEffect(() => {
    if (cooldownRemaining <= 0) return;
    const timer = setInterval(() => {
      setCooldownRemaining((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownRemaining]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmDeleteAccount) {
          setConfirmDeleteAccount(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, confirmDeleteAccount, onClose]);

  if (!isOpen) return null;

  const switchMode = (nextMode: 'signin' | 'signup' | 'reset') => {
    setMode(nextMode);
    setError(null);
    setSuccess(null);
    setAgeAndPrivacyAccepted(false);
  };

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
        try {
          await sendPasswordReset(email.trim());
        } catch (resetErr: any) {
          const resetMsg = resetErr?.message || '';
          // Avoid leaking whether an email address is registered
          if (!resetMsg.includes('auth/user-not-found')) {
            throw resetErr;
          }
        }
        setFailedAttempts(0);
        setSuccess(
          'If an account exists for that email, a password reset link has been sent. Check your inbox and spam folder.'
        );
      } else if (mode === 'signup') {
        if (!email.trim() || !password) {
          throw new Error('Please fill in all required fields.');
        }
        const passwordValidation = validateSignUpPassword(password);
        if (!passwordValidation.valid) {
          throw new Error(
            passwordValidation.error || 'Password does not meet security requirements.'
          );
        }
        if (!ageAndPrivacyAccepted) {
          throw new Error(
            'Please confirm you meet the 13+ age requirement (or have parent/guardian permission) and accept the Privacy Policy.'
          );
        }
        await signUpWithEmail(email.trim(), password, name.trim());
        setFailedAttempts(0);
        setSuccess('Account created! Your progress is now synced.');
        setTimeout(() => {
          onClose();
        }, 900);
      } else {
        if (!email.trim() || !password.trim()) {
          throw new Error('Please enter both your email and password.');
        }
        await signInWithEmail(email.trim(), password);
        setFailedAttempts(0);
        setSuccess('Welcome back! Your progress is synced.');
        setTimeout(() => {
          onClose();
        }, 900);
      }
    } catch (err: any) {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      if (nextAttempts >= MAX_ATTEMPTS_BEFORE_COOLDOWN) {
        setCooldownRemaining(COOLDOWN_SECONDS);
        setFailedAttempts(0);
      }

      let msg = err?.message || 'Unable to authenticate. Please try again.';
      if (
        msg.includes('auth/invalid-credential') ||
        msg.includes('auth/wrong-password') ||
        msg.includes('auth/user-not-found')
      ) {
        msg = 'Incorrect email or password. Please check your details.';
      } else if (msg.includes('auth/email-already-in-use')) {
        msg = 'An account with this email already exists. Try signing in instead.';
      } else if (msg.includes('auth/invalid-email')) {
        msg = 'Please enter a valid email address.';
      } else if (msg.includes('auth/weak-password')) {
        msg =
          'Password must be at least 8 characters and include uppercase, lowercase, a number, and a symbol.';
      } else if (msg.includes('auth/too-many-requests')) {
        msg = 'Too many attempts. Please wait a moment and try again.';
      }
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignOut = async (forceDiscard: boolean = false) => {
    setError(null);
    setSignOutWarning(null);
    setIsSigningOut(true);
    try {
      const result = await signOutUser({ forceDiscard });
      if (result.signedOut) {
        if (onSignedOut) {
          onSignedOut();
        }
        onClose();
      } else {
        setSignOutWarning(result.message);
      }
    } catch {
      setSignOutWarning(
        'Could not save your latest progress to the cloud. Your work is still stored safely in this browser.'
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleConfirmDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deletePassword) {
      setError('Please enter your current password to confirm account deletion.');
      return;
    }
    setError(null);
    setIsDeletingAccount(true);
    try {
      await deleteAccountAndData(deletePassword);
      if (onAccountDeleted) {
        onAccountDeleted();
      }
      setConfirmDeleteAccount(false);
      setDeletePassword('');
      onClose();
    } catch (err: any) {
      const codeOrMsg = err?.message || '';
      if (
        codeOrMsg.includes('auth/invalid-credential') ||
        codeOrMsg.includes('auth/wrong-password')
      ) {
        setError('Incorrect password. Your account and progress were not changed.');
      } else if (codeOrMsg.includes('auth/requires-recent-login')) {
        setError('For security, please sign out and sign back in before deleting your account.');
      } else if (codeOrMsg.includes('auth/too-many-requests')) {
        setError('Too many failed attempts. Please wait a moment and try again.');
      } else {
        setError('Unable to delete account right now. Your data remains intact.');
      }
    } finally {
      setIsDeletingAccount(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-900/55 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex min-h-full items-end sm:items-center justify-center p-0 sm:p-3"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md [@media(max-height:520px)]:max-w-lg w-full max-h-[92dvh] sm:max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain shadow-2xl border border-slate-200/90 relative">
          {/* Mobile drag handle */}
          <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mt-3 mb-1 sm:hidden" />

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer z-10"
            aria-label="Close account modal"
          >
            <X className="w-4.5 h-4.5" />
          </button>

          {/* Signed-In Account View */}
          {user ? (
            <div className="p-6 sm:p-7 [@media(max-height:520px)]:p-5 space-y-5 [@media(max-height:520px)]:space-y-3.5">
              <div className="flex flex-col items-center text-center space-y-2.5 pt-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-brand-50 border border-brand-200 text-brand-700 flex items-center justify-center font-bold text-xl shadow-2xs">
                  {(user.displayName || user.email || 'S').charAt(0).toUpperCase()}
                </div>
                <div className="space-y-0.5">
                  <h2 id="auth-modal-title" className="text-xl font-bold text-slate-900 tracking-tight">
                    {user.displayName || 'SAT Scholar'}
                  </h2>
                  <p className="text-sm text-slate-500 break-all">{user.email}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Private owner-only cloud sync</span>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200/90 text-rose-800 text-xs flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{error}</span>
                </div>
              )}

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 text-brand-700">
                  <Cloud className="w-4 h-4" />
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  <p className="font-semibold text-slate-900 mb-0.5">Protected personal backup</p>
                  <p>
                    Your daily streak, spaced-repetition queue, and saved incorrect words stay private to your account.
                  </p>
                </div>
              </div>

              {confirmDeleteAccount ? (
                <form onSubmit={handleConfirmDeleteAccount} className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-rose-900 space-y-1">
                      <p className="font-bold">Delete account and cloud progress?</p>
                      <p>
                        Enter your current password to confirm. This permanently removes your Firebase account, profile, and synced vocabulary records.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-rose-400 pointer-events-none" />
                    <input
                      type="password"
                      required
                      autoComplete="current-password"
                      placeholder="Confirm your current password"
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs bg-white border border-rose-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-rose-400/40 focus:border-rose-400 text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmDeleteAccount(false);
                        setDeletePassword('');
                        setError(null);
                      }}
                      disabled={isDeletingAccount}
                      className="w-full py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isDeletingAccount || !deletePassword}
                      className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                    >
                      {isDeletingAccount ? 'Deleting...' : 'Confirm Permanent Delete'}
                    </button>
                  </div>
                </form>
              ) : signOutWarning ? (
                <div
                  role="alert"
                  className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-950 space-y-1">
                      <p className="font-bold">Unsaved cloud progress</p>
                      <p className="leading-relaxed">{signOutWarning}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      disabled={isSigningOut}
                      onClick={() => void handleSignOut(false)}
                      className="w-full py-2 px-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-1.5"
                    >
                      {isSigningOut && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>Retry Save &amp; Sign Out</span>
                    </button>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="button"
                        disabled={isSigningOut}
                        onClick={() => setSignOutWarning(null)}
                        className="w-full py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        Keep Studying
                      </button>
                      <button
                        type="button"
                        disabled={isSigningOut}
                        onClick={() => void handleSignOut(true)}
                        className="w-full py-2 px-3 rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-rose-700 text-xs font-semibold cursor-pointer"
                      >
                        Discard &amp; Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row [@media(max-height:520px)]:flex-row gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm transition-all cursor-pointer shadow-xs active:scale-[0.99]"
                    >
                      Continue Studying
                    </button>
                    <button
                      type="button"
                      disabled={isSigningOut}
                      onClick={() => void handleSignOut(false)}
                      className="w-full min-h-[42px] py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isSigningOut ? (
                        <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                      ) : (
                        <LogOut className="w-4 h-4 text-slate-400" />
                      )}
                      <span>{isSigningOut ? 'Saving...' : 'Sign Out'}</span>
                    </button>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    {onOpenPrivacy && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenPrivacy();
                        }}
                        className="text-slate-500 hover:text-brand-700 font-medium cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteAccount(true)}
                      className="text-rose-600 hover:text-rose-700 font-medium inline-flex items-center gap-1 cursor-pointer ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Account</span>
                    </button>
                  </div>
                </>
              )}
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
                  <span className="text-sm font-semibold text-slate-700">
                    SAT Vocab Mastery
                  </span>
                </div>

                <div className="space-y-0.5">
                  <h2 id="auth-modal-title" className="text-xl sm:text-2xl [@media(max-height:520px)]:text-lg font-bold text-slate-900 tracking-tight">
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
                      ? 'Enter the email tied to your account to receive a Firebase password reset link.'
                      : 'Sign in to sync your study streak, progress, and session history across devices.'}
                  </p>
                </div>

                {/* Minimal Segmented Switch */}
                {mode !== 'reset' && (
                  <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200/70">
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className={`py-2 [@media(max-height:520px)]:py-1.5 rounded-lg text-sm transition-all cursor-pointer ${
                        mode === 'signin'
                          ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                          : 'text-slate-600 hover:text-slate-900 font-medium'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className={`py-2 [@media(max-height:520px)]:py-1.5 rounded-lg text-sm transition-all cursor-pointer ${
                        mode === 'signup'
                          ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                          : 'text-slate-600 hover:text-slate-900 font-medium'
                      }`}
                    >
                      Sign Up
                    </button>
                  </div>
                )}
              </div>

              {!isCloudConfigured && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span className="leading-snug">
                    Cloud sync environment variables are not configured in this build. All 386 words and drills continue working privately on your device.
                  </span>
                </div>
              )}

              {/* Inline Status Feedback */}
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200/90 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{error}</span>
                </div>
              )}
              {success && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/90 text-emerald-800 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{success}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 [@media(max-height:520px)]:space-y-2.5">
                {mode === 'signup' && (
                  <div className="space-y-1.5">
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
                            {evaluatePasswordRules(password).filter((r) => r.met).length}/5 rules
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
                          placeholder={mode === 'signup' ? 'Create a strong password' : 'Enter your password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          aria-describedby={mode === 'signup' ? 'signup-password-rules' : undefined}
                          className="w-full min-h-[44px] [@media(max-height:520px)]:min-h-[38px] pl-10 pr-11 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-700/20 focus:border-brand-700 focus:bg-white text-slate-900 placeholder:text-slate-400"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {mode === 'signup' && (
                  <ul
                    id="signup-password-rules"
                    aria-label="Password requirements"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 bg-slate-50 rounded-xl p-3 border border-slate-200/80"
                  >
                    {evaluatePasswordRules(password).map((rule) => (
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
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={ageAndPrivacyAccepted}
                        onChange={(e) => setAgeAndPrivacyAccepted(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-700 focus:ring-brand-700 cursor-pointer shrink-0"
                      />
                      <span className="text-xs text-slate-700 leading-relaxed">
                        I confirm I am at least <strong>13 years old</strong> (or have parent/guardian permission where required) and agree to the{' '}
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
                      Under 13? Close this dialog to practice all 386 SAT words privately on your device with zero account or data collection.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || !isCloudConfigured || cooldownRemaining > 0}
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
        </div>
      </div>
    </div>
  );
};
