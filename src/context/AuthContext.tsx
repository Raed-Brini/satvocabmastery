import React, { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import type { FirebaseApp } from 'firebase/app';
import { isFirebaseConfigured, loadFirebaseSdk, FirebaseSdkBundle, User } from '../lib/firebase.ts';
import { linkAnalyticsUser, trackStudyEvent } from '../lib/analytics.ts';
import { signUpCompletedParams } from '../lib/signupTracking.ts';
import { WordProgress, UserStats } from '../utils/srsEngine.ts';
import { TestSessionResult, resetAllData } from '../utils/storage.ts';
import { validateSignUpPassword } from '../utils/passwordValidation.ts';
import { canWriteToCloud, executeSafeSignOut, SafeSignOutResult } from '../utils/cloudSyncGuard.ts';
import { getAuthErrorMessage } from '../utils/authErrors.ts';
import {
  GOOGLE_AGE_CONSENT_KEY,
  hasGoogleProvider,
  hasPasswordProvider,
  isGoogleSignInCancelled,
  profileHasAgeConfirmation,
  shouldFallBackToRedirect,
} from '../utils/googleAuth.ts';
import {
  MAX_DISPLAY_NAME_LENGTH,
  MAX_EMAIL_LENGTH,
  sanitizeDisplayName,
  sanitizeSafePhotoUrl,
  sanitizeStatsForCloud,
  sanitizeHistoryForCloud,
  sanitizeProgressForCloud,
} from '../utils/cloudSanitize.ts';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  ageConfirmedAt?: string;
  createdAt?: any;
  lastLoginAt?: any;
}

export type CloudSyncStatus = 'idle' | 'loading' | 'ready' | 'error';

export type CloudLoadResult =
  | {
      status: 'found';
      progress?: Record<string, WordProgress>;
      stats?: UserStats;
      history?: TestSessionResult[];
    }
  | { status: 'empty' }
  | { status: 'error'; error: unknown };

interface PendingPayload {
  uid: string;
  progress: Record<string, WordProgress>;
  stats: UserStats;
  history: TestSessionResult[];
  serialized: string;
}

interface AuthContextType {
  app: FirebaseApp | null;
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  isCloudConfigured: boolean;
  cloudSyncStatus: CloudSyncStatus;
  hasUnsavedCloudChanges: boolean;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, name?: string) => Promise<void>;
  /**
   * Opens Google's account picker (popup, or a full-page redirect where popups can't open).
   * Pass ageConfirmed when the student already ticked the 13+ box; otherwise new Google
   * accounts are asked once before anything is saved.
   */
  signInWithGoogle: (ageConfirmed: boolean) => Promise<'signed-in' | 'cancelled' | 'redirecting'>;
  /** A Google account is signed in but still has to confirm 13+ before it is used. */
  pendingGoogleAgeCheck: boolean;
  confirmGoogleAge: () => Promise<void>;
  cancelGoogleAgeCheck: () => Promise<void>;
  /** Friendly error from a Google redirect sign-in that failed after the page reloaded. */
  authRedirectError: string | null;
  clearAuthRedirectError: () => void;
  sendPasswordReset: (email: string) => Promise<void>;
  signOutUser: (options?: { forceDiscard?: boolean }) => Promise<SafeSignOutResult>;
  deleteAccountAndData: (currentPassword?: string) => Promise<void>;
  saveCloudProgress: (
    progress: Record<string, WordProgress>,
    stats: UserStats,
    history?: TestSessionResult[],
    immediate?: boolean,
  ) => Promise<boolean>;
  loadCloudProgress: () => Promise<CloudLoadResult>;
  registerResyncBeforeSignOut: (hook: (() => Promise<boolean>) | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const CLOUD_WRITE_DEBOUNCE_MS = 1500;

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [firebaseApp, setFirebaseApp] = useState<FirebaseApp | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>('idle');
  const [hasUnsavedCloudChanges, setHasUnsavedCloudChanges] = useState<boolean>(false);

  const pendingWriteTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSerializedPayloadRef = useRef<string>('');
  const pendingPayloadRef = useRef<PendingPayload | null>(null);
  const cloudLoadedUidRef = useRef<string | null>(null);
  const prevAuthUidRef = useRef<string | null>(null);
  const sdkRef = useRef<FirebaseSdkBundle | null>(null);
  const resyncHookRef = useRef<(() => Promise<boolean>) | null>(null);
  const syncUserQueueRef = useRef<Promise<void>>(Promise.resolve());
  const metricsIncrementedUidsRef = useRef<Set<string>>(new Set());
  // 13+ confirmation given before a Google sign-in (sign-up checkbox ticked), used once
  const googleAgeConsentRef = useRef<string | null>(null);
  const [pendingGoogleUser, setPendingGoogleUser] = useState<{
    user: User;
    isNewAccount: boolean;
  } | null>(null);
  const [authRedirectError, setAuthRedirectError] = useState<string | null>(null);

  const takeGoogleAgeConsent = (): string | undefined => {
    let consent = googleAgeConsentRef.current;
    googleAgeConsentRef.current = null;
    try {
      const stored = sessionStorage.getItem(GOOGLE_AGE_CONSENT_KEY);
      sessionStorage.removeItem(GOOGLE_AGE_CONSENT_KEY);
      consent = consent || stored;
    } catch {
      // sessionStorage unavailable (private mode); the popup path still works via the ref
    }
    return consent || undefined;
  };

  /**
   * Google accounts skip the sign-up form, so the 13+ confirmation has to be asked separately.
   * Returns null when no check is needed, or whether the profile is brand new.
   */
  const checkGoogleAgeGate = async (
    sdk: FirebaseSdkBundle,
    firebaseUser: User,
  ): Promise<{ isNewAccount: boolean } | null> => {
    const providers = firebaseUser.providerData.map((p) => p.providerId);
    if (!hasGoogleProvider(providers)) return null;
    try {
      const { doc, getDoc } = sdk.firestoreMod;
      const snapshot = await getDoc(doc(sdk.db, 'users', firebaseUser.uid));
      if (snapshot.exists() && profileHasAgeConfirmation(snapshot.data())) return null;
      return { isNewAccount: !snapshot.exists() };
    } catch {
      // Could not read the profile: ask anyway, but never treat the account as new (no delete)
      return { isNewAccount: false };
    }
  };

  const ensureSdk = async (): Promise<FirebaseSdkBundle | null> => {
    if (sdkRef.current) return sdkRef.current;
    const sdk = await loadFirebaseSdk();
    if (sdk) {
      sdkRef.current = sdk;
      setFirebaseApp(sdk.app);
    }
    return sdk;
  };

  const runSyncUserDoc = async (
    sdk: FirebaseSdkBundle,
    firebaseUser: User,
    extraName?: string,
    ageConfirmedAt?: string,
  ) => {
    const { db, firestoreMod } = sdk;
    const { doc, getDoc, setDoc, serverTimestamp, increment } = firestoreMod;

    try {
      const userRef = doc(db, 'users', firebaseUser.uid);
      const snapshot = await getDoc(userRef);
      const displayName = sanitizeDisplayName(
        extraName || firebaseUser.displayName,
        firebaseUser.email,
      );
      const email = firebaseUser.email ? firebaseUser.email.slice(0, MAX_EMAIL_LENGTH) : null;
      const photoURL = sanitizeSafePhotoUrl(firebaseUser.photoURL);

      if (!snapshot.exists()) {
        const newProfile: UserProfile = {
          uid: firebaseUser.uid,
          email,
          displayName,
          photoURL,
          ...(ageConfirmedAt ? { ageConfirmedAt: ageConfirmedAt.slice(0, 64) } : {}),
          createdAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
        };

        // Atomically create the user profile and increment net totalAccounts (+1) in one batch (zero PII in metrics)
        if (!metricsIncrementedUidsRef.current.has(firebaseUser.uid)) {
          metricsIncrementedUidsRef.current.add(firebaseUser.uid);
          const metricsRef = doc(db, 'metrics', 'users');
          const createBatch = firestoreMod.writeBatch(db);
          createBatch.set(userRef, newProfile);
          createBatch.set(
            metricsRef,
            {
              totalAccounts: increment(1),
              updatedAt: serverTimestamp(),
            },
            { merge: true },
          );
          try {
            await createBatch.commit();
          } catch {
            // Fall back to profile write alone so account creation never fails if metrics rules reject it
            metricsIncrementedUidsRef.current.delete(firebaseUser.uid);
            await setDoc(userRef, newProfile);
          }
        } else {
          await setDoc(userRef, newProfile);
        }

        setProfile(newProfile);
      } else {
        const existingData = snapshot.data() as UserProfile;
        const mergedDisplayName = sanitizeDisplayName(
          extraName || firebaseUser.displayName || existingData.displayName,
          email,
        );
        await setDoc(
          userRef,
          {
            uid: firebaseUser.uid,
            lastLoginAt: serverTimestamp(),
            email,
            displayName: mergedDisplayName,
            photoURL: photoURL || sanitizeSafePhotoUrl(existingData.photoURL),
            ...(ageConfirmedAt && !existingData.ageConfirmedAt
              ? { ageConfirmedAt: ageConfirmedAt.slice(0, 64) }
              : {}),
          },
          { merge: true },
        );
        setProfile({ ...existingData, displayName: mergedDisplayName, email });
      }
    } catch {
      setProfile({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: sanitizeDisplayName(extraName || firebaseUser.displayName, firebaseUser.email),
        photoURL: sanitizeSafePhotoUrl(firebaseUser.photoURL),
      });
    }
  };

  // Serialize profile syncs per session so concurrent onAuthStateChanged + signUpWithEmail never double-increment totalAccounts
  const syncUserDoc = (
    sdk: FirebaseSdkBundle,
    firebaseUser: User,
    extraName?: string,
    ageConfirmedAt?: string,
  ): Promise<void> => {
    const next = syncUserQueueRef.current.then(() =>
      runSyncUserDoc(sdk, firebaseUser, extraName, ageConfirmedAt),
    );
    syncUserQueueRef.current = next.catch(() => {});
    return next;
  };

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    let unsubscribe: (() => void) | null = null;

    void ensureSdk().then((sdk) => {
      if (cancelled) return;
      if (!sdk) {
        setLoading(false);
        return;
      }

      // Finish a Google redirect sign-in (the auth state listener picks up the user itself)
      sdk.authMod
        .getRedirectResult(sdk.auth)
        .then((result) => {
          // New accounts made through the Google redirect flow (common on phones) count as sign-ups too
          if (!cancelled && result && sdk.authMod.getAdditionalUserInfo(result)?.isNewUser) {
            void trackStudyEvent(sdk.app, 'sign_up_completed', signUpCompletedParams('google'));
          }
        })
        .catch((err: unknown) => {
          if (cancelled || isGoogleSignInCancelled(err)) return;
          try {
            sessionStorage.removeItem(GOOGLE_AGE_CONSENT_KEY);
          } catch {
            // ignore
          }
          setAuthRedirectError(getAuthErrorMessage(err));
        });

      unsubscribe = sdk.authMod.onAuthStateChanged(sdk.auth, async (currentUser) => {
        if (cancelled) return;
        const nextUid = currentUser?.uid ?? null;
        if (nextUid !== prevAuthUidRef.current) {
          prevAuthUidRef.current = nextUid;
          cloudLoadedUidRef.current = null;
          pendingPayloadRef.current = null;
          lastSerializedPayloadRef.current = '';
          setHasUnsavedCloudChanges(false);
          setCloudSyncStatus(nextUid ? 'loading' : 'idle');
        }

        if (currentUser) {
          const consentAt = hasGoogleProvider(currentUser.providerData.map((p) => p.providerId))
            ? takeGoogleAgeConsent()
            : undefined;
          const gate = consentAt ? null : await checkGoogleAgeGate(sdk, currentUser);
          if (cancelled) return;
          if (gate) {
            // Hold the account back (no profile, no progress upload) until 13+ is confirmed
            prevAuthUidRef.current = null;
            setCloudSyncStatus('idle');
            setUser(null);
            setProfile(null);
            setPendingGoogleUser({ user: currentUser, isNewAccount: gate.isNewAccount });
            setLoading(false);
            return;
          }
          setPendingGoogleUser(null);
          void linkAnalyticsUser(sdk.app, nextUid);
          setUser(currentUser);
          await syncUserDoc(sdk, currentUser, undefined, consentAt);
        } else {
          void linkAnalyticsUser(sdk.app, null);
          setUser(null);
          setPendingGoogleUser(null);
          setProfile(null);
        }
        if (!cancelled) {
          setLoading(false);
        }
      });
    });

    return () => {
      cancelled = true;
      if (unsubscribe) unsubscribe();
      if (pendingWriteTimerRef.current) {
        clearTimeout(pendingWriteTimerRef.current);
      }
    };
  }, []);

  const signInWithEmail = async (email: string, pass: string) => {
    const sdk = await ensureSdk();
    if (!sdk || !isFirebaseConfigured) {
      throw new Error('Cloud sync is currently unavailable in this environment.');
    }
    const result = await sdk.authMod.signInWithEmailAndPassword(sdk.auth, email, pass);
    if (result.user) {
      await syncUserDoc(sdk, result.user);
    }
  };

  const signUpWithEmail = async (email: string, pass: string, name?: string) => {
    const sdk = await ensureSdk();
    if (!sdk || !isFirebaseConfigured) {
      throw new Error('Cloud sync is currently unavailable in this environment.');
    }
    const passwordCheck = validateSignUpPassword(pass);
    if (!passwordCheck.valid) {
      throw new Error(passwordCheck.error || 'Password does not meet security requirements.');
    }
    const trimmedName = name ? name.trim().slice(0, MAX_DISPLAY_NAME_LENGTH) : undefined;
    const result = await sdk.authMod.createUserWithEmailAndPassword(sdk.auth, email, pass);
    if (result.user) {
      if (trimmedName) {
        try {
          await sdk.authMod.updateProfile(result.user, { displayName: trimmedName });
        } catch {
          // Non-fatal if profile display name update fails
        }
      }
      await syncUserDoc(sdk, result.user, trimmedName, new Date().toISOString());
      void trackStudyEvent(sdk.app, 'sign_up_completed', signUpCompletedParams('email'));
    }
  };

  const signInWithGoogle = async (
    ageConfirmed: boolean,
  ): Promise<'signed-in' | 'cancelled' | 'redirecting'> => {
    const sdk = await ensureSdk();
    if (!sdk || !isFirebaseConfigured) {
      throw new Error('Cloud sync is currently unavailable in this environment.');
    }
    const { authMod, auth } = sdk;
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    const consentAt = ageConfirmed ? new Date().toISOString() : null;
    googleAgeConsentRef.current = consentAt;
    setAuthRedirectError(null);

    try {
      const result = await authMod.signInWithPopup(auth, provider);
      if (authMod.getAdditionalUserInfo(result)?.isNewUser) {
        void trackStudyEvent(sdk.app, 'sign_up_completed', signUpCompletedParams('google'));
      }
      return 'signed-in';
    } catch (err) {
      if (isGoogleSignInCancelled(err)) {
        googleAgeConsentRef.current = null;
        return 'cancelled';
      }
      if (shouldFallBackToRedirect(err)) {
        try {
          if (consentAt) sessionStorage.setItem(GOOGLE_AGE_CONSENT_KEY, consentAt);
        } catch {
          // Without sessionStorage the student is simply asked 13+ again after the redirect
        }
        await authMod.signInWithRedirect(auth, provider);
        return 'redirecting';
      }
      googleAgeConsentRef.current = null;
      throw err;
    }
  };

  const confirmGoogleAge = async () => {
    const sdk = await ensureSdk();
    const pending = pendingGoogleUser;
    if (!sdk || !pending) return;
    if (sdk.auth.currentUser?.uid !== pending.user.uid) {
      setPendingGoogleUser(null);
      throw new Error('Your Google sign-in expired. Please try again.');
    }
    const currentUser = sdk.auth.currentUser;
    setPendingGoogleUser(null);
    prevAuthUidRef.current = currentUser.uid;
    cloudLoadedUidRef.current = null;
    pendingPayloadRef.current = null;
    lastSerializedPayloadRef.current = '';
    setHasUnsavedCloudChanges(false);
    setCloudSyncStatus('loading');
    void linkAnalyticsUser(sdk.app, currentUser.uid);
    setUser(currentUser);
    await syncUserDoc(sdk, currentUser, undefined, new Date().toISOString());
  };

  /** Student declined (or closed) the 13+ step: sign out, and remove a brand-new empty account. */
  const cancelGoogleAgeCheck = async () => {
    const sdk = await ensureSdk();
    const pending = pendingGoogleUser;
    setPendingGoogleUser(null);
    if (!sdk) return;
    const currentUser = sdk.auth.currentUser;
    if (pending?.isNewAccount && currentUser && currentUser.uid === pending.user.uid) {
      try {
        // Nothing was saved to Firestore for this account, so only the sign-in itself is removed
        await sdk.authMod.deleteUser(currentUser);
        return;
      } catch {
        // Fall through to a plain sign-out
      }
    }
    try {
      await sdk.authMod.signOut(sdk.auth);
    } catch {
      // ignore
    }
  };

  const sendPasswordReset = async (email: string) => {
    const trimmed = email.trim();
    if (!trimmed) {
      throw new Error('Please enter your email address first.');
    }

    const resetEndpoint =
      (import.meta.env.VITE_RESET_API_URL || '').trim() ||
      'https://vocab-reset-api.vercel.app/api/reset';

    const response = await fetch(resetEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: trimmed }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message =
        (typeof data?.error === 'string' && data.error.trim()) ||
        (response.status === 429
          ? "You've tried too many times to reset your password. Please try again later."
          : 'Could not send reset link. Please try again.');
      console.error(message);
      throw new Error(message);
    }
  };

  const writeProgressToFirestore = async (
    uid: string,
    progress: Record<string, WordProgress>,
    stats: UserStats,
    history: TestSessionResult[] = [],
  ): Promise<boolean> => {
    // Hard guard: never overwrite cloud progress unless cloud load succeeded for this exact UID
    if (!canWriteToCloud(cloudLoadedUidRef.current, uid)) {
      return false;
    }

    const sdk = await ensureSdk();
    if (!sdk) return false;

    const { db, firestoreMod } = sdk;
    const cleanProgress = sanitizeProgressForCloud(progress);
    const cleanStats = sanitizeStatsForCloud(stats);
    const cleanHistory = sanitizeHistoryForCloud(history);
    const serialized = JSON.stringify({ cleanProgress, cleanStats, cleanHistory });

    if (serialized === lastSerializedPayloadRef.current) {
      if (pendingPayloadRef.current?.serialized === serialized) {
        pendingPayloadRef.current = null;
        setHasUnsavedCloudChanges(false);
      }
      return true;
    }

    try {
      const docRef = firestoreMod.doc(db, 'users', uid, 'data', 'progress');
      await firestoreMod.setDoc(
        docRef,
        {
          progressMap: cleanProgress,
          stats: cleanStats,
          sessionHistory: cleanHistory,
          updatedAt: firestoreMod.serverTimestamp(),
        },
        { merge: true },
      );
      lastSerializedPayloadRef.current = serialized;
      if (!pendingPayloadRef.current || pendingPayloadRef.current.serialized === serialized) {
        pendingPayloadRef.current = null;
        setHasUnsavedCloudChanges(false);
      }
      return true;
    } catch {
      // Keep pendingPayloadRef & hasUnsavedCloudChanges intact so sign-out can flush or warn
      return false;
    }
  };

  const saveCloudProgress = async (
    progress: Record<string, WordProgress>,
    stats: UserStats,
    history: TestSessionResult[] = [],
    immediate: boolean = false,
  ): Promise<boolean> => {
    const sdk = await ensureSdk();
    const activeUid = sdk?.auth.currentUser?.uid || user?.uid || null;
    if (!activeUid || !isFirebaseConfigured) return false;

    const cleanProgress = sanitizeProgressForCloud(progress);
    const cleanStats = sanitizeStatsForCloud(stats);
    const cleanHistory = sanitizeHistoryForCloud(history);
    const serialized = JSON.stringify({ cleanProgress, cleanStats, cleanHistory });

    // Always record pending changes in memory so sign-out knows whether work is unsaved
    if (serialized !== lastSerializedPayloadRef.current) {
      pendingPayloadRef.current = {
        uid: activeUid,
        progress,
        stats,
        history,
        serialized,
      };
      setHasUnsavedCloudChanges(true);
    }

    // Block every Firestore write until initial cloud load has succeeded for this user
    if (!canWriteToCloud(cloudLoadedUidRef.current, activeUid)) {
      if (pendingWriteTimerRef.current) {
        clearTimeout(pendingWriteTimerRef.current);
        pendingWriteTimerRef.current = null;
      }
      return false;
    }

    if (pendingWriteTimerRef.current) {
      clearTimeout(pendingWriteTimerRef.current);
      pendingWriteTimerRef.current = null;
    }

    if (immediate) {
      return writeProgressToFirestore(activeUid, progress, stats, history);
    }

    pendingWriteTimerRef.current = setTimeout(() => {
      pendingWriteTimerRef.current = null;
      void writeProgressToFirestore(activeUid, progress, stats, history);
    }, CLOUD_WRITE_DEBOUNCE_MS);
    return true;
  };

  const loadCloudProgress = async (): Promise<CloudLoadResult> => {
    const sdk = await ensureSdk();
    const activeUid = sdk?.auth.currentUser?.uid || user?.uid || null;
    if (!activeUid || !sdk || !isFirebaseConfigured) {
      cloudLoadedUidRef.current = null;
      setCloudSyncStatus('error');
      return { status: 'error', error: new Error('Cloud sync unavailable') };
    }

    setCloudSyncStatus('loading');
    try {
      const { db, firestoreMod } = sdk;
      const docRef = firestoreMod.doc(db, 'users', activeUid, 'data', 'progress');
      const snap = await firestoreMod.getDoc(docRef);
      cloudLoadedUidRef.current = activeUid;
      setCloudSyncStatus('ready');

      if (snap.exists()) {
        const data = snap.data();
        const baselineSerialized = JSON.stringify({
          cleanProgress: sanitizeProgressForCloud(data.progressMap || {}),
          cleanStats: sanitizeStatsForCloud(data.stats || {}),
          cleanHistory: sanitizeHistoryForCloud(
            Array.isArray(data.sessionHistory) ? data.sessionHistory : [],
          ),
        });
        lastSerializedPayloadRef.current = baselineSerialized;
        if (pendingPayloadRef.current?.serialized === baselineSerialized) {
          pendingPayloadRef.current = null;
          setHasUnsavedCloudChanges(false);
        }
        // Clean what comes back too: the rules cannot check every nested entry, so never
        // trust the stored shape when merging it into this device's progress.
        const isObject = (value: unknown) =>
          Boolean(value) && typeof value === 'object' && !Array.isArray(value);
        return {
          status: 'found',
          progress: isObject(data.progressMap)
            ? sanitizeProgressForCloud(data.progressMap)
            : undefined,
          stats: isObject(data.stats) ? sanitizeStatsForCloud(data.stats) : undefined,
          history: Array.isArray(data.sessionHistory)
            ? sanitizeHistoryForCloud(data.sessionHistory)
            : undefined,
        };
      }
      return { status: 'empty' };
    } catch (error) {
      cloudLoadedUidRef.current = null;
      setCloudSyncStatus('error');
      return { status: 'error', error };
    }
  };

  const signOutUser = async (options?: { forceDiscard?: boolean }): Promise<SafeSignOutResult> => {
    const sdk = await ensureSdk();
    const activeUid = sdk?.auth.currentUser?.uid || user?.uid || null;
    const pending = pendingPayloadRef.current;
    const hasUnsaved = Boolean(
      activeUid &&
      (pendingWriteTimerRef.current ||
        (pending &&
          pending.uid === activeUid &&
          pending.serialized !== lastSerializedPayloadRef.current)),
    );

    if (pendingWriteTimerRef.current) {
      clearTimeout(pendingWriteTimerRef.current);
      pendingWriteTimerRef.current = null;
    }

    return executeSafeSignOut({
      hasUnsavedChanges: hasUnsaved,
      isCloudLoaded: canWriteToCloud(cloudLoadedUidRef.current, activeUid),
      forceDiscard: options?.forceDiscard,
      flushSave: async () => {
        if (!activeUid || !pending || pending.uid !== activeUid) return true;
        return writeProgressToFirestore(
          activeUid,
          pending.progress,
          pending.stats,
          pending.history,
        );
      },
      retryLoadMergeAndSave: async () => {
        if (!resyncHookRef.current) return false;
        return resyncHookRef.current();
      },
      signOutAuth: async () => {
        if (sdk) {
          await sdk.authMod.signOut(sdk.auth);
        }
      },
      clearLocalState: () => {
        resetAllData();
        cloudLoadedUidRef.current = null;
        prevAuthUidRef.current = null;
        pendingPayloadRef.current = null;
        lastSerializedPayloadRef.current = '';
        setHasUnsavedCloudChanges(false);
        setCloudSyncStatus('idle');
        setUser(null);
        setProfile(null);
      },
    });
  };

  const deleteAccountAndData = async (currentPassword?: string) => {
    const sdk = await ensureSdk();
    if (!sdk || !sdk.auth.currentUser) {
      throw new Error('No active signed-in account found.');
    }

    const { authMod, firestoreMod, db } = sdk;
    const currentUser = sdk.auth.currentUser;
    const uid = currentUser.uid;

    if (pendingWriteTimerRef.current) {
      clearTimeout(pendingWriteTimerRef.current);
      pendingWriteTimerRef.current = null;
    }

    // Re-authenticate BEFORE deleting any Firestore records: password if supplied,
    // otherwise Google for accounts that have no password
    const providerIds = currentUser.providerData.map((p) => p.providerId);
    if (currentPassword && currentUser.email) {
      const credential = authMod.EmailAuthProvider.credential(currentUser.email, currentPassword);
      await authMod.reauthenticateWithCredential(currentUser, credential);
    } else if (hasGoogleProvider(providerIds) && !hasPasswordProvider(providerIds)) {
      const provider = new authMod.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await authMod.reauthenticateWithPopup(currentUser, provider);
    }

    const progressRef = firestoreMod.doc(db, 'users', uid, 'data', 'progress');
    const userRef = firestoreMod.doc(db, 'users', uid);
    const metricsRef = firestoreMod.doc(db, 'metrics', 'users');

    // Snapshot Firestore docs in memory so we can restore them if deleteUser() fails
    let progressSnapshotData: Record<string, any> | null = null;
    let userSnapshotData: Record<string, any> | null = null;
    let metricsTotalAccounts: number | null = null;

    try {
      const progressSnap = await firestoreMod.getDoc(progressRef);
      if (progressSnap.exists()) progressSnapshotData = progressSnap.data();
    } catch {
      // Ignore if unreadable or missing
    }
    try {
      const userSnap = await firestoreMod.getDoc(userRef);
      if (userSnap.exists()) userSnapshotData = userSnap.data();
    } catch {
      // Ignore if unreadable or missing
    }
    try {
      const metricsSnap = await firestoreMod.getDoc(metricsRef);
      const rawTotal = metricsSnap.exists() ? metricsSnap.data()?.totalAccounts : null;
      if (typeof rawTotal === 'number' && Number.isFinite(rawTotal)) {
        metricsTotalAccounts = rawTotal;
      }
    } catch {
      // Ignore if unreadable or missing
    }

    const shouldDecrementMetrics = Boolean(
      userSnapshotData && metricsTotalAccounts !== null && metricsTotalAccounts > 0,
    );

    // Remove Firestore docs and atomically decrement net totalAccounts (-1) while auth session is still active
    let didDecrementMetrics = false;
    try {
      const deleteBatch = firestoreMod.writeBatch(db);
      deleteBatch.delete(progressRef);
      deleteBatch.delete(userRef);
      if (shouldDecrementMetrics) {
        deleteBatch.update(metricsRef, {
          totalAccounts: firestoreMod.increment(-1),
          updatedAt: firestoreMod.serverTimestamp(),
        });
      }
      await deleteBatch.commit();
      didDecrementMetrics = shouldDecrementMetrics;
    } catch {
      // Fall back to removing user-owned documents individually if metrics decrement is blocked
      didDecrementMetrics = false;
      try {
        await firestoreMod.deleteDoc(progressRef);
      } catch {
        // Ignore if doc does not exist
      }
      try {
        await firestoreMod.deleteDoc(userRef);
      } catch {
        // Ignore if doc does not exist
      }
    }

    try {
      await authMod.deleteUser(currentUser);
    } catch (deleteErr) {
      // Roll back deleted Firestore docs and net account count so the account is never left orphaned
      try {
        const rollbackBatch = firestoreMod.writeBatch(db);
        let hasRollbackWrites = false;
        if (userSnapshotData) {
          rollbackBatch.set(userRef, userSnapshotData);
          hasRollbackWrites = true;
        }
        if (progressSnapshotData) {
          rollbackBatch.set(progressRef, progressSnapshotData);
          hasRollbackWrites = true;
        }
        if (didDecrementMetrics && userSnapshotData) {
          rollbackBatch.update(metricsRef, {
            totalAccounts: firestoreMod.increment(1),
            updatedAt: firestoreMod.serverTimestamp(),
          });
          hasRollbackWrites = true;
        }
        if (hasRollbackWrites) {
          await rollbackBatch.commit();
        }
      } catch {
        if (userSnapshotData) {
          try {
            await firestoreMod.setDoc(userRef, userSnapshotData);
          } catch {
            // Best-effort rollback
          }
        }
        if (progressSnapshotData) {
          try {
            await firestoreMod.setDoc(progressRef, progressSnapshotData);
          } catch {
            // Best-effort rollback
          }
        }
      }
      throw deleteErr;
    }

    metricsIncrementedUidsRef.current.delete(uid);
    resetAllData();
    cloudLoadedUidRef.current = null;
    prevAuthUidRef.current = null;
    pendingPayloadRef.current = null;
    lastSerializedPayloadRef.current = '';
    setHasUnsavedCloudChanges(false);
    setCloudSyncStatus('idle');
    setUser(null);
    setProfile(null);
  };

  const registerResyncBeforeSignOut = (hook: (() => Promise<boolean>) | null) => {
    resyncHookRef.current = hook;
  };

  return (
    <AuthContext.Provider
      value={{
        app: firebaseApp,
        user,
        profile,
        loading,
        isCloudConfigured: isFirebaseConfigured,
        cloudSyncStatus,
        hasUnsavedCloudChanges,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        pendingGoogleAgeCheck: pendingGoogleUser !== null,
        confirmGoogleAge,
        cancelGoogleAgeCheck,
        authRedirectError,
        clearAuthRedirectError: () => setAuthRedirectError(null),
        sendPasswordReset,
        signOutUser,
        deleteAccountAndData,
        saveCloudProgress,
        loadCloudProgress,
        registerResyncBeforeSignOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
