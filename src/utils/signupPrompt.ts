/**
 * When to invite a guest to create an account after a practice session.
 * Shown to guests only; "Not now" hides it for a few days so it never nags.
 */
const DISMISSED_KEY = 'sat_vocab_signup_prompt_dismissed_at_v1';
export const SIGNUP_PROMPT_SNOOZE_MS = 3 * 24 * 60 * 60 * 1000;

export function shouldShowSignupPrompt(params: {
  isSignedIn: boolean;
  isCloudConfigured: boolean;
  dismissedAt: number | null;
  now?: number;
}): boolean {
  const { isSignedIn, isCloudConfigured, dismissedAt, now = Date.now() } = params;
  if (isSignedIn || !isCloudConfigured) return false;
  if (dismissedAt === null) return true;
  return now - dismissedAt >= SIGNUP_PROMPT_SNOOZE_MS;
}

export function loadSignupPromptDismissedAt(): number | null {
  try {
    const raw = localStorage.getItem(DISMISSED_KEY);
    const value = raw ? Number(raw) : NaN;
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

export function saveSignupPromptDismissedAt(now: number = Date.now()): void {
  try {
    localStorage.setItem(DISMISSED_KEY, String(now));
  } catch {
    // Storage unavailable (private mode): the prompt simply shows again next time.
  }
}

/** Ask guests partway through a session, so people who leave early still see the invitation. */
export const EARLY_SIGNUP_PROMPT_AFTER = 5;

/**
 * Show the in-session card right after the 5th answer of a session, but not when
 * that is the last question (the results screen already invites them).
 */
export function shouldShowInSessionSignupPrompt(params: {
  answeredInSession: number;
  sessionLength: number;
  isAnswerSubmitted: boolean;
}): boolean {
  const { answeredInSession, sessionLength, isAnswerSubmitted } = params;
  return (
    isAnswerSubmitted &&
    answeredInSession === EARLY_SIGNUP_PROMPT_AFTER &&
    sessionLength > EARLY_SIGNUP_PROMPT_AFTER
  );
}
