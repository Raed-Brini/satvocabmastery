const CONSENT_STORAGE_KEY = 'sat_vocab_privacy_consent_v1';

export interface PrivacyConsentState {
  analytics: boolean;
  updatedAt: number;
}

export function loadPrivacyConsent(): PrivacyConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.analytics === 'boolean') {
      return {
        analytics: parsed.analytics,
        updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function savePrivacyConsent(analytics: boolean): PrivacyConsentState {
  const next: PrivacyConsentState = {
    analytics,
    updatedAt: Date.now(),
  };
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function hasAnalyticsConsent(): boolean {
  return loadPrivacyConsent()?.analytics === true;
}
