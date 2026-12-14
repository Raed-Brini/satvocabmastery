import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, Cloud, Loader2, Lock, LogOut, Trash2 } from 'lucide-react';
import { useAuth, UserProfile } from '../context/AuthContext.tsx';
import { getDeleteAccountErrorMessage } from '../utils/authErrors.ts';
import { hasPasswordProvider } from '../utils/googleAuth.ts';

interface AccountPanelProps {
  user: UserProfile;
  error: string | null;
  setError: (message: string | null) => void;
  confirmDeleteAccount: boolean;
  setConfirmDeleteAccount: (value: boolean) => void;
  onClose: () => void;
  onOpenPrivacy?: () => void;
  onSignedOut?: () => void;
  onAccountDeleted?: () => void;
}

/** Signed-in view of the account modal: sync status, safe sign-out, and account deletion. */
export const AccountPanel: React.FC<AccountPanelProps> = ({
  user,
  error,
  setError,
  confirmDeleteAccount,
  setConfirmDeleteAccount,
  onClose,
  onOpenPrivacy,
  onSignedOut,
  onAccountDeleted,
}) => {
  const { signOutUser, deleteAccountAndData, user: authUser } = useAuth();
  // Accounts made with Google have no password: they confirm deletion with Google instead
  const usesPassword = authUser
    ? hasPasswordProvider(authUser.providerData.map((p) => p.providerId))
    : true;

  // Two-step self-service account deletion with password re-authentication
  const [deletePassword, setDeletePassword] = useState('');
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  // Safe sign-out state if flushing recent study progress to cloud fails
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutWarning, setSignOutWarning] = useState<string | null>(null);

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
        'Could not save your latest progress to the cloud. Your work is still stored safely in this browser.',
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleConfirmDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (usesPassword && !deletePassword) {
      setError('Please enter your current password to confirm account deletion.');
      return;
    }
    setError(null);
    setIsDeletingAccount(true);
    try {
      await deleteAccountAndData(usesPassword ? deletePassword : undefined);
      if (onAccountDeleted) {
        onAccountDeleted();
      }
      setConfirmDeleteAccount(false);
      setDeletePassword('');
      onClose();
    } catch (err: any) {
      setError(getDeleteAccountErrorMessage(err));
    } finally {
      setIsDeletingAccount(false);
    }
  };

  return (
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
            Your daily streak, spaced-repetition queue, and saved incorrect words stay private to
            your account.
          </p>
        </div>
      </div>

      {confirmDeleteAccount ? (
        <form
          onSubmit={handleConfirmDeleteAccount}
          className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-3"
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="text-xs text-rose-900 space-y-1">
              <p className="font-bold">Delete account and cloud progress?</p>
              <p>
                {usesPassword
                  ? 'Enter your current password to confirm.'
                  : 'Google will ask you to confirm your account.'}{' '}
                This permanently removes your Firebase account, profile, and synced vocabulary
                records.
              </p>
            </div>
          </div>
          {usesPassword && (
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
          )}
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
              disabled={isDeletingAccount || (usesPassword && !deletePassword)}
              className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {isDeletingAccount ? 'Deleting...' : 'Confirm Permanent Delete'}
            </button>
          </div>
        </form>
      ) : signOutWarning ? (
        <div role="alert" className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-3">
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
  );
};
