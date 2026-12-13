import type { FirebaseApp } from 'firebase/app';
import type { Analytics } from 'firebase/analytics';
import type { Auth, User } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { hasAnalyticsConsent } from '../utils/consent.ts';

// Load Firebase client configuration strictly from Vite environment variables (no hardcoded keys)
const env = import.meta.env;

export const firebaseConfig = {
  apiKey: (env.VITE_FIREBASE_API_KEY || '').trim(),
  authDomain: (env.VITE_FIREBASE_AUTH_DOMAIN || '').trim(),
  projectId: (env.VITE_FIREBASE_PROJECT_ID || '').trim(),
  storageBucket: (env.VITE_FIREBASE_STORAGE_BUCKET || '').trim(),
  messagingSenderId: (env.VITE_FIREBASE_MESSAGING_SENDER_ID || '').trim(),
  appId: (env.VITE_FIREBASE_APP_ID || '').trim(),
  measurementId: (env.VITE_FIREBASE_MEASUREMENT_ID || '').trim(),
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

export interface FirebaseSdkBundle {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  authMod: typeof import('firebase/auth');
  firestoreMod: typeof import('firebase/firestore');
}

let sdkPromise: Promise<FirebaseSdkBundle | null> | null = null;
let analyticsInstance: Analytics | null = null;

/**
 * Lazily loads Firebase App, Auth, and Firestore only when configured,
 * keeping Firebase SDK code out of the initial critical-path JS bundle.
 */
export function loadFirebaseSdk(): Promise<FirebaseSdkBundle | null> {
  if (!isFirebaseConfigured) {
    return Promise.resolve(null);
  }
  if (!sdkPromise) {
    sdkPromise = Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore'),
    ])
      .then(([appMod, authMod, firestoreMod]) => {
        const app =
          appMod.getApps().length > 0
            ? appMod.getApp()
            : appMod.initializeApp(firebaseConfig);
        const auth = authMod.getAuth(app);
        const db = firestoreMod.getFirestore(app);
        return { app, auth, db, authMod, firestoreMod };
      })
      .catch(() => {
        sdkPromise = null;
        return null;
      });
  }
  return sdkPromise;
}

/**
 * Syncs optional Firebase Analytics strictly with explicit user opt-in consent.
 * Disabled by default and dynamically imported only if opted in.
 */
export async function syncAnalyticsConsent(
  consented: boolean = hasAnalyticsConsent()
): Promise<void> {
  if (typeof window === 'undefined' || !isFirebaseConfigured || !firebaseConfig.measurementId) {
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

    const sdk = await loadFirebaseSdk();
    if (!sdk) return;

    const analyticsMod = await import('firebase/analytics');
    const supported = await analyticsMod.isSupported();
    if (!supported) return;

    if (!analyticsInstance) {
      analyticsInstance = analyticsMod.getAnalytics(sdk.app);
    }
    analyticsMod.setAnalyticsCollectionEnabled(analyticsInstance, true);
  } catch {
    // Ignore analytics errors (e.g., blocked by privacy extensions)
  }
}

export type { User };
