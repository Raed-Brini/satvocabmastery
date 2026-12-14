/** Small pure helpers for "Continue with Google", kept out of AuthContext so they can be tested. */

/** sessionStorage key that carries a 13+ confirmation across a full-page Google redirect. */
export const GOOGLE_AGE_CONSENT_KEY = 'wordhone.googleAgeConfirmedAt';

function errorCode(err: unknown): string {
  const e = err as { code?: unknown; message?: unknown } | null;
  if (e && typeof e.code === 'string') return e.code;
  if (e && typeof e.message === 'string') return e.message;
  return '';
}

/** True when the signed-in account came from Google (alone or alongside a password). */
export function hasGoogleProvider(providerIds: readonly string[]): boolean {
  return providerIds.includes('google.com');
}

/** True when the account has a password, so password re-authentication is possible. */
export function hasPasswordProvider(providerIds: readonly string[]): boolean {
  return providerIds.includes('password');
}

/** Whether a stored profile already holds the one-time 13+ confirmation. */
export function profileHasAgeConfirmation(data: unknown): boolean {
  const value = (data as { ageConfirmedAt?: unknown } | null)?.ageConfirmedAt;
  return typeof value === 'string' && value.length > 0;
}

/** Popup could not open here (blocked, or the browser/webview has no popups): use a redirect. */
export function shouldFallBackToRedirect(err: unknown): boolean {
  const code = errorCode(err);
  return (
    code.includes('auth/popup-blocked') ||
    code.includes('auth/operation-not-supported-in-environment')
  );
}

/** The student closed the Google window or clicked twice: not an error worth showing. */
export function isGoogleSignInCancelled(err: unknown): boolean {
  const code = errorCode(err);
  return (
    code.includes('auth/popup-closed-by-user') || code.includes('auth/cancelled-popup-request')
  );
}
