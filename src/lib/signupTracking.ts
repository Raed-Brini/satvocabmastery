/**
 * Sign-up funnel events (consent-gated like all analytics):
 *   signup_prompt_shown → signup_prompt_clicked / signup_prompt_dismissed → sign_up_completed
 * Each carries `placement` (which invitation) so drop-off can be compared per card,
 * and sign_up_completed carries `source`: the card the student clicked this visit, or "direct".
 */
import { loadFirebaseSdk } from './firebase.ts';
import { trackStudyEvent, type AnalyticsEventParams } from './analytics.ts';

export type SignupPromptPlacement = 'in_session' | 'results' | 'dashboard' | 'streak';
export type SignupSource = SignupPromptPlacement | 'direct';

const SOURCE_KEY = 'sat_vocab_signup_source_v1';

async function track(
  event: 'signup_prompt_shown' | 'signup_prompt_clicked' | 'signup_prompt_dismissed' | 'sign_up_completed',
  params: AnalyticsEventParams
): Promise<void> {
  const sdk = await loadFirebaseSdk();
  if (sdk?.app) await trackStudyEvent(sdk.app, event, params);
}

export function trackSignupPromptShown(placement: SignupPromptPlacement): void {
  void track('signup_prompt_shown', { placement });
}

export function trackSignupPromptClicked(placement: SignupPromptPlacement): void {
  rememberSignupSource(placement);
  void track('signup_prompt_clicked', { placement });
}

export function trackSignupPromptDismissed(placement: SignupPromptPlacement): void {
  void track('signup_prompt_dismissed', { placement });
}

/** Remember which card led to the sign-up form (survives a Google redirect within this tab). */
export function rememberSignupSource(placement: SignupPromptPlacement): void {
  try {
    sessionStorage.setItem(SOURCE_KEY, placement);
  } catch {
    // Storage unavailable: the sign-up is reported as "direct"
  }
}

/** Read and clear the remembered card, so a later sign-up in this tab is not misattributed. */
export function consumeSignupSource(): SignupSource {
  try {
    const value = sessionStorage.getItem(SOURCE_KEY);
    sessionStorage.removeItem(SOURCE_KEY);
    return value === 'in_session' || value === 'results' || value === 'dashboard' || value === 'streak'
      ? value
      : 'direct';
  } catch {
    return 'direct';
  }
}

export function signUpCompletedParams(method: 'email' | 'google'): AnalyticsEventParams {
  return { method, source: consumeSignupSource() };
}
