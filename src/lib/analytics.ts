import type { FirebaseApp } from 'firebase/app';
import type { Analytics } from 'firebase/analytics';
import { hasAnalyticsConsent } from '../utils/consent.ts';

export type StudyAnalyticsEvent =
  | 'vocab_session_completed'
  | 'sign_up_completed'
  | 'signup_prompt_shown'
  | 'signup_prompt_clicked'
  | 'signup_prompt_dismissed';

export type AnalyticsEventParams = Record<string, string | number | boolean>;

let analyticsInstance: Analytics | null = null;
let analyticsInitPromise: Promise<Analytics | null> | null = null;

/**
 * Returns a cached Firebase Analytics client when running in a supported browser
 * environment with measurementId configured and user analytics consent enabled.
 */
export async function getAnalyticsClient(
  app: FirebaseApp | null | undefined,
  options?: { bypassConsentCheck?: boolean },
): Promise<Analytics | null> {
  if (typeof window === 'undefined' || !app || !app.options?.measurementId) {
    return null;
  }

  if (!options?.bypassConsentCheck && !hasAnalyticsConsent()) {
    return null;
  }

  if (analyticsInstance) {
    return analyticsInstance;
  }

  if (!analyticsInitPromise) {
    analyticsInitPromise = import('firebase/analytics')
      .then(async (analyticsMod) => {
        const supported = await analyticsMod.isSupported();
        if (!supported) {
          return null;
        }
        analyticsInstance = analyticsMod.getAnalytics(app);
        analyticsMod.setAnalyticsCollectionEnabled(analyticsInstance, hasAnalyticsConsent());
        return analyticsInstance;
      })
      .catch(() => {
        analyticsInitPromise = null;
        return null;
      });
  }

  return analyticsInitPromise;
}

/**
 * Toggles Firebase Analytics collection based on explicit user opt-in consent.
 */
export async function setAnalyticsCollectionState(
  app: FirebaseApp | null | undefined,
  consented: boolean,
): Promise<void> {
  if (typeof window === 'undefined' || !app || !app.options?.measurementId) {
    return;
  }

  try {
    if (!consented) {
      if (analyticsInstance) {
        const analyticsMod = await import('firebase/analytics');
        analyticsMod.setAnalyticsCollectionEnabled(analyticsInstance, false);
      }
      return;
    }

    const client = await getAnalyticsClient(app, { bypassConsentCheck: true });
    if (!client) return;

    const analyticsMod = await import('firebase/analytics');
    analyticsMod.setAnalyticsCollectionEnabled(client, true);
  } catch {
    // Ignore errors from privacy extensions or ad blockers
  }
}

/**
 * Links or clears the signed-in Firebase Auth UID on the Analytics client for
 * retention and cohort reporting.
 */
export async function linkAnalyticsUser(
  app: FirebaseApp | null | undefined,
  uid: string | null,
): Promise<void> {
  try {
    const client = await getAnalyticsClient(app);
    if (!client) return;

    const analyticsMod = await import('firebase/analytics');
    analyticsMod.setUserId(client, uid);
  } catch {
    // Ignore errors from privacy extensions or ad blockers
  }
}

/**
 * Logs a structured study or account lifecycle event to Firebase Analytics.
 */
export async function trackStudyEvent(
  app: FirebaseApp | null | undefined,
  eventName: StudyAnalyticsEvent,
  params?: AnalyticsEventParams,
): Promise<void> {
  try {
    const client = await getAnalyticsClient(app);
    if (!client) return;

    const analyticsMod = await import('firebase/analytics');
    analyticsMod.logEvent(client, eventName, params);
  } catch {
    // Ignore errors from privacy extensions or ad blockers
  }
}
