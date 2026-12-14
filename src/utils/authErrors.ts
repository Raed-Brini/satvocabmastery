/** Turn Firebase auth errors into friendly messages for the sign-in / sign-up / reset form. */
export function getAuthErrorMessage(err: unknown): string {
  const raw = (err as { message?: string } | null)?.message;
  const msg = raw || 'Unable to authenticate. Please try again.';
  if (
    msg.includes('auth/invalid-credential') ||
    msg.includes('auth/wrong-password') ||
    msg.includes('auth/user-not-found')
  ) {
    return 'Incorrect email or password. Please check your details.';
  }
  if (msg.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (msg.includes('auth/invalid-email')) {
    return 'Please enter a valid email address.';
  }
  if (msg.includes('auth/weak-password')) {
    return 'Password must be at least 8 characters and include uppercase, lowercase, a number, and a symbol.';
  }
  if (msg.includes('auth/too-many-requests')) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  if (msg.includes('auth/account-exists-with-different-credential')) {
    return 'This email already has a WordHone account. Sign in with your email and password instead.';
  }
  if (msg.includes('auth/unauthorized-domain')) {
    return "Google sign-in isn't set up for this web address yet. Please use email and password for now.";
  }
  if (msg.includes('auth/operation-not-allowed')) {
    return "Google sign-in isn't turned on yet. Please use email and password for now.";
  }
  if (msg.includes('auth/popup-blocked')) {
    return 'Your browser blocked the Google sign-in window. Allow pop-ups for this site and try again.';
  }
  if (msg.includes('auth/network-request-failed')) {
    return 'Could not reach the sign-in service. Check your connection and try again.';
  }
  if (msg.includes('auth/user-disabled')) {
    return 'This account has been disabled.';
  }
  return msg;
}

/** Friendly messages for a failed "delete my account" attempt. */
export function getDeleteAccountErrorMessage(err: unknown): string {
  const codeOrMsg = (err as { message?: string } | null)?.message || '';
  if (codeOrMsg.includes('auth/invalid-credential') || codeOrMsg.includes('auth/wrong-password')) {
    return 'Incorrect password. Your account and progress were not changed.';
  }
  if (
    codeOrMsg.includes('auth/popup-closed-by-user') ||
    codeOrMsg.includes('auth/cancelled-popup-request')
  ) {
    return 'The Google confirmation window was closed. Your account was not changed.';
  }
  if (codeOrMsg.includes('auth/user-mismatch')) {
    return 'Please confirm with the same Google account you signed in with. Your account was not changed.';
  }
  if (codeOrMsg.includes('auth/popup-blocked')) {
    return 'Your browser blocked the Google confirmation window. Allow pop-ups for this site and try again.';
  }
  if (codeOrMsg.includes('auth/requires-recent-login')) {
    return 'For security, please sign out and sign back in before deleting your account.';
  }
  if (codeOrMsg.includes('auth/too-many-requests')) {
    return 'Too many failed attempts. Please wait a moment and try again.';
  }
  return 'Unable to delete account right now. Your data remains intact.';
}
