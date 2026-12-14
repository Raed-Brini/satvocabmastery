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
  return msg;
}

/** Friendly messages for a failed "delete my account" attempt. */
export function getDeleteAccountErrorMessage(err: unknown): string {
  const codeOrMsg = (err as { message?: string } | null)?.message || '';
  if (codeOrMsg.includes('auth/invalid-credential') || codeOrMsg.includes('auth/wrong-password')) {
    return 'Incorrect password. Your account and progress were not changed.';
  }
  if (codeOrMsg.includes('auth/requires-recent-login')) {
    return 'For security, please sign out and sign back in before deleting your account.';
  }
  if (codeOrMsg.includes('auth/too-many-requests')) {
    return 'Too many failed attempts. Please wait a moment and try again.';
  }
  return 'Unable to delete account right now. Your data remains intact.';
}
