import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  Suspense,
  lazy,
} from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Navbar, ActiveTab } from './components/Navbar.tsx';
import { HomeView } from './components/HomeView.tsx';
import type { PracticeTier } from './components/DashboardView.tsx';
import { Footer } from './components/Footer.tsx';
import type { PracticeMode } from './components/PracticeView.tsx';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import { VOCAB_LIST, VocabWord } from './data/vocabList.ts';
import {
  WordProgress,
  UserStats,
  calculateDashboardMetrics,
  createFreshUserStats,
  applySessionToStats,
} from './utils/srsEngine.ts';
import {
  loadProgressMap,
  saveProgressMap,
  loadUserStats,
  saveUserStats,
  loadSessionHistory,
  saveSessionResult,
  saveSessionHistoryList,
  getStoredDataOwnerUid,
  setStoredDataOwnerUid,
  resetAllData,
  TestSessionResult,
} from './utils/storage.ts';
import {
  hasStudyActivity,
  mergeProgressMaps,
  mergeSessionHistory,
  mergeUserStats,
} from './utils/syncMerge.ts';
import { loadPrivacyConsent, savePrivacyConsent, PrivacyConsentState } from './utils/consent.ts';
import { syncAnalyticsConsent, loadFirebaseSdk, isFirebaseConfigured } from './lib/firebase.ts';
import { linkAnalyticsUser, trackStudyEvent } from './lib/analytics.ts';
import { ConsentBanner } from './components/ConsentBanner.tsx';

// Lazy-load secondary views & modals to keep the first paint fast.
const loadDashboardView = () => import('./components/DashboardView.tsx');
const loadPracticeView = () => import('./components/PracticeView.tsx');
const loadSavedIncorrectView = () => import('./components/SavedIncorrectView.tsx');
const loadVocabDirectoryView = () => import('./components/VocabDirectoryView.tsx');
const loadPrivacyPolicyView = () => import('./components/PrivacyPolicyView.tsx');
const loadWordDetailModal = () => import('./components/WordDetailModal.tsx');
const loadSettingsModal = () => import('./components/SettingsModal.tsx');
const loadAuthModal = () => import('./components/AuthModal.tsx');

const DashboardView = lazy(() => loadDashboardView().then((m) => ({ default: m.DashboardView })));
const PracticeView = lazy(() => loadPracticeView().then((m) => ({ default: m.PracticeView })));
const SavedIncorrectView = lazy(() =>
  loadSavedIncorrectView().then((m) => ({ default: m.SavedIncorrectView })),
);
const VocabDirectoryView = lazy(() =>
  loadVocabDirectoryView().then((m) => ({ default: m.VocabDirectoryView })),
);
const PrivacyPolicyView = lazy(() =>
  loadPrivacyPolicyView().then((m) => ({ default: m.PrivacyPolicyView })),
);
const WordDetailModal = lazy(() =>
  loadWordDetailModal().then((m) => ({ default: m.WordDetailModal })),
);
const SettingsModal = lazy(() => loadSettingsModal().then((m) => ({ default: m.SettingsModal })));
const AuthModal = lazy(() => loadAuthModal().then((m) => ({ default: m.AuthModal })));

/**
 * Once the first screen is idle, fetch the other screens and dialogs in the
 * background so opening them later is instant instead of flashing a placeholder.
 */
function prefetchSecondaryChunks() {
  const loaders = [
    loadDashboardView,
    loadPracticeView,
    loadSettingsModal,
    loadAuthModal,
    loadSavedIncorrectView,
    loadVocabDirectoryView,
    loadWordDetailModal,
    loadPrivacyPolicyView,
  ];
  for (const load of loaders) {
    load().catch(() => {
      // A failed prefetch is harmless: the chunk is fetched again on demand.
    });
  }
}

const VALID_TABS: ActiveTab[] = [
  'home',
  'dashboard',
  'practice',
  'incorrect',
  'directory',
  'privacy',
];

/** Reads ?tab=, ?autostart=1 and ?q= once, so the first paint already shows the right screen. */
function readInitialUrlState(): { tab: ActiveTab; directoryQuery: string } {
  const params = new URLSearchParams(window.location.search);
  const tabParam = params.get('tab') as ActiveTab | null;
  const tab: ActiveTab =
    params.get('autostart') === '1'
      ? 'practice'
      : tabParam && VALID_TABS.includes(tabParam)
        ? tabParam
        : 'home';
  return { tab, directoryQuery: params.get('q') ?? '' };
}

const TAB_SEO_META: Record<ActiveTab, { title: string; description: string }> = {
  home: {
    title: 'WordHone – SAT® Vocabulary Practice with Spaced Repetition',
    description:
      'Master 386 Digital SAT vocabulary words with adaptive spaced repetition, sentence completions, words-in-context drills, and daily study streaks.',
  },
  dashboard: {
    title: 'Study Dashboard – Streaks, Mastery Pipeline & Recent Sessions',
    description:
      'Track your daily study streak, active Leitner mastery pipeline, weekly accuracy trends, and recent SAT vocabulary sessions.',
  },
  practice: {
    title: 'SAT Practice Drills – Sentence Completion & Words in Context',
    description:
      'Practice Digital SAT vocabulary with adaptive queues, timed 2-minute daily sprints, sentence completion questions, and context clue analysis.',
  },
  incorrect: {
    title: 'Saved Errors Review Deck – WordHone',
    description:
      'Review and drill your missed SAT vocabulary words across fresh academic sentences until you achieve three consecutive correct answers.',
  },
  directory: {
    title: '386 SAT Vocabulary Glossary – High, Medium & Hard Tiers',
    description:
      'Search and filter all 386 curated Digital SAT vocabulary words by word, definition, or example sentence across frequency tiers.',
  },
  privacy: {
    title: 'Privacy Policy – WordHone',
    description:
      'Learn how WordHone protects your study progress, account data, and privacy across local storage and cloud sync.',
  },
};

function ViewFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl p-8 border border-slate-200 animate-pulse space-y-4">
        <div className="h-6 bg-slate-200 rounded w-1/3" />
        <div className="h-4 bg-slate-100 rounded w-2/3" />
        <div className="h-32 bg-slate-50 rounded-xl" />
      </div>
    </div>
  );
}

function AppContent() {
  // Everything below is read synchronously on first render, so there is no
  // flash of the home screen or of empty progress before saved data appears.
  const [initialUrlState] = useState(readInitialUrlState);
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialUrlState.tab);
  const [progressMap, setProgressMap] = useState<Record<string, WordProgress>>(() =>
    loadProgressMap(),
  );
  const [stats, setStats] = useState<UserStats>(() => loadUserStats());
  const [history, setHistory] = useState<TestSessionResult[]>(() => loadSessionHistory());

  // Practice state triggers
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('adaptive');
  const [practiceTier, setPracticeTier] = useState<PracticeTier>('all');
  const [preselectedPracticeWords, setPreselectedPracticeWords] = useState<VocabWord[] | undefined>(
    undefined,
  );
  const initialDirectoryQuery = initialUrlState.directoryQuery;

  // Modals & Consent
  const [selectedWordForModal, setSelectedWordForModal] = useState<VocabWord | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [privacyConsent, setPrivacyConsent] = useState<PrivacyConsentState | null>(() =>
    loadPrivacyConsent(),
  );

  const {
    app,
    user,
    cloudSyncStatus,
    saveCloudProgress,
    loadCloudProgress,
    registerResyncBeforeSignOut,
    pendingGoogleAgeCheck,
    authRedirectError,
  } = useAuth();

  const latestProgressRef = useRef<Record<string, WordProgress>>(progressMap);
  const latestStatsRef = useRef<UserStats>(stats);
  const latestHistoryRef = useRef<TestSessionResult[]>(history);
  const cloudReadyUidRef = useRef<string | null>(null);

  latestProgressRef.current = progressMap;
  latestStatsRef.current = stats;
  latestHistoryRef.current = history;

  useEffect(() => {
    void syncAnalyticsConsent(privacyConsent?.analytics === true);
  }, [privacyConsent]);

  // A Google sign-in that came back from a redirect may still need the 13+ step or show an error
  useEffect(() => {
    if (pendingGoogleAgeCheck || authRedirectError) {
      setIsAuthOpen(true);
    }
  }, [pendingGoogleAgeCheck, authRedirectError]);

  const handleUpdateAnalyticsConsent = (consented: boolean) => {
    const next = savePrivacyConsent(consented);
    setPrivacyConsent(next);
    void syncAnalyticsConsent(consented).then(async () => {
      if (consented) {
        const activeApp = app || (await loadFirebaseSdk())?.app;
        if (activeApp) {
          void linkAnalyticsUser(activeApp, user?.uid ?? null);
        }
      }
    });
  };

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(prefetchSecondaryChunks);
    return () => cancel(handle);
  }, []);

  // Dynamically keep SEO title, meta description, canonical link, and og:url in sync
  useEffect(() => {
    const meta = TAB_SEO_META[activeTab];
    document.title = meta.title;

    const updateMetaContent = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    updateMetaContent('meta[name="description"]', meta.description);
    updateMetaContent('meta[property="og:title"]', meta.title);
    updateMetaContent('meta[property="og:description"]', meta.description);
    updateMetaContent('meta[name="twitter:title"]', meta.title);
    updateMetaContent('meta[name="twitter:description"]', meta.description);

    const baseUrl = window.location.origin + window.location.pathname;
    const canonicalUrl = activeTab === 'home' ? baseUrl : `${baseUrl}?tab=${activeTab}`;

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', canonicalUrl);
    updateMetaContent('meta[property="og:url"]', canonicalUrl);
  }, [activeTab]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  // Jump to the top before the new screen paints, so it never flashes mid-page.
  useLayoutEffect(() => {
    scrollToTop();
  }, [activeTab]);

  const navigateToTab = (tab: ActiveTab) => {
    if (tab === activeTab) {
      scrollToTop();
      return;
    }
    setActiveTab(tab);
  };

  const syncCloudData = useCallback(async (): Promise<boolean> => {
    if (!user) return false;

    const storedOwnerUid = getStoredDataOwnerUid();
    const belongsToDifferentUser = Boolean(storedOwnerUid && storedOwnerUid !== user.uid);
    if (belongsToDifferentUser) {
      resetAllData();
      latestProgressRef.current = {};
      latestHistoryRef.current = [];
      latestStatsRef.current = createFreshUserStats();
      setProgressMap({});
      setHistory([]);
      setStats(latestStatsRef.current);
    }

    const localProgress = belongsToDifferentUser ? {} : loadProgressMap();
    const localStats = belongsToDifferentUser ? createFreshUserStats() : loadUserStats();
    const localHistory = belongsToDifferentUser ? [] : loadSessionHistory();
    const isGuestMerge = !storedOwnerUid;

    const cloudResult = await loadCloudProgress();
    if (cloudResult.status === 'error') {
      cloudReadyUidRef.current = null;
      if (hasStudyActivity(localProgress, localStats, localHistory)) {
        // Records unsaved work in AuthContext memory without writing to Firestore
        void saveCloudProgress(localProgress, localStats, localHistory);
      }
      return false;
    }

    cloudReadyUidRef.current = user.uid;

    if (cloudResult.status === 'found') {
      const mergedProgress = mergeProgressMaps(localProgress, cloudResult.progress || {});
      const mergedHistory = mergeSessionHistory(localHistory, cloudResult.history || []);
      const mergedStats = mergeUserStats({
        localStats,
        cloudStats: cloudResult.stats,
        isGuestMerge,
      });

      latestProgressRef.current = mergedProgress;
      latestHistoryRef.current = mergedHistory;
      latestStatsRef.current = mergedStats;

      setProgressMap(mergedProgress);
      saveProgressMap(mergedProgress);
      setHistory(mergedHistory);
      saveSessionHistoryList(mergedHistory);
      setStats(mergedStats);
      saveUserStats(mergedStats);
      setStoredDataOwnerUid(user.uid);

      const hasNewGuestWork =
        isGuestMerge && hasStudyActivity(localProgress, localStats, localHistory);
      const shouldBackfillHistory = !cloudResult.history && mergedHistory.length > 0;
      const hasOfflineUpdates =
        Boolean(cloudResult.stats && mergedStats.totalAnswered > cloudResult.stats.totalAnswered) ||
        mergedHistory.length > (cloudResult.history?.length ?? 0) ||
        Object.keys(mergedProgress).length > Object.keys(cloudResult.progress || {}).length;

      if (hasNewGuestWork || shouldBackfillHistory || hasOfflineUpdates) {
        return saveCloudProgress(mergedProgress, mergedStats, mergedHistory, true);
      }
      return true;
    } else {
      setStoredDataOwnerUid(user.uid);
      if (hasStudyActivity(localProgress, localStats, localHistory)) {
        return saveCloudProgress(localProgress, localStats, localHistory, true);
      }
      return true;
    }
  }, [user, loadCloudProgress, saveCloudProgress]);

  // Load & merge cloud data whenever the authenticated user changes
  useEffect(() => {
    if (!user) {
      cloudReadyUidRef.current = null;
      registerResyncBeforeSignOut(null);
      return;
    }

    cloudReadyUidRef.current = null;
    registerResyncBeforeSignOut(syncCloudData);
    void syncCloudData();

    return () => {
      registerResyncBeforeSignOut(null);
    };
  }, [user, syncCloudData, registerResyncBeforeSignOut]);

  // Automatically retry cloud sync when connectivity returns after an initial load failure
  useEffect(() => {
    if (!user || cloudSyncStatus !== 'error') return;
    const handleOnline = () => {
      void syncCloudData();
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [user, cloudSyncStatus, syncCloudData]);

  const handleUpdateProgress = (newMap: Record<string, WordProgress>) => {
    latestProgressRef.current = newMap;
    setProgressMap(newMap);
    saveProgressMap(newMap);
    if (user) {
      void saveCloudProgress(newMap, latestStatsRef.current, latestHistoryRef.current);
    }
  };

  // Guests on a site with accounts get sign-up invitations; signed-in users never do
  const requestGuestSignUp =
    isFirebaseConfigured && !user
      ? () => {
          setAuthMode('signup');
          setIsAuthOpen(true);
        }
      : undefined;

  const handleUpdateStats = (newStats: UserStats) => {
    latestStatsRef.current = newStats;
    setStats(newStats);
    saveUserStats(newStats);
    if (user) {
      void saveCloudProgress(latestProgressRef.current, newStats, latestHistoryRef.current);
    }
  };

  const handleResetAllProgress = async (dailyGoal: number = 20) => {
    resetAllData();
    const freshStats = createFreshUserStats(dailyGoal);
    latestProgressRef.current = {};
    latestStatsRef.current = freshStats;
    latestHistoryRef.current = [];
    setProgressMap({});
    setStats(freshStats);
    setHistory([]);
    saveUserStats(freshStats);
    if (user && cloudReadyUidRef.current === user.uid) {
      setStoredDataOwnerUid(user.uid);
      await saveCloudProgress({}, freshStats, [], true);
    }
  };

  const clearLocalStudyState = () => {
    resetAllData();
    cloudReadyUidRef.current = null;
    latestProgressRef.current = {};
    latestHistoryRef.current = [];
    latestStatsRef.current = createFreshUserStats();
    setProgressMap({});
    setHistory([]);
    setStats(latestStatsRef.current);
  };

  const handleRecordSession = (session: TestSessionResult) => {
    saveSessionResult(session);
    const nextHistory = [session, ...latestHistoryRef.current].slice(0, 50);
    latestHistoryRef.current = nextHistory;
    setHistory(nextHistory);

    const updatedStats = applySessionToStats(
      latestStatsRef.current,
      session.total,
      session.correct,
    );
    latestStatsRef.current = updatedStats;
    setStats(updatedStats);
    saveUserStats(updatedStats);
    if (user) {
      void saveCloudProgress(latestProgressRef.current, updatedStats, nextHistory);
    }

    const accuracyPct = session.total > 0 ? Math.round((session.correct / session.total) * 100) : 0;
    const eventParams = {
      mode: session.mode,
      question_count: session.total,
      correct_count: session.correct,
      accuracy_pct: accuracyPct,
      mastered_count: session.masteredWords.length,
      incorrect_count: session.incorrectWords.length,
    };

    if (app) {
      void trackStudyEvent(app, 'vocab_session_completed', eventParams);
    } else {
      void loadFirebaseSdk().then((sdk) => {
        if (sdk?.app) {
          void trackStudyEvent(sdk.app, 'vocab_session_completed', eventParams);
        }
      });
    }
  };

  // Launchers from Dashboard or other views
  const handleStartModeFromDashboard = (
    mode: 'adaptive' | 'completion' | 'context' | 'mixed' | 'incorrect' | 'quick-quiz',
    tier: PracticeTier = 'all',
  ) => {
    setPracticeMode(mode);
    setPracticeTier(tier);
    setPreselectedPracticeWords(undefined);
    navigateToTab('practice');
  };

  const handleStartIncorrectDrill = (filteredWords?: VocabWord[]) => {
    setPracticeMode('incorrect');
    setPracticeTier('all');
    setPreselectedPracticeWords(
      filteredWords && filteredWords.length > 0 ? filteredWords : undefined,
    );
    navigateToTab('practice');
  };

  const handlePracticeSingleWord = (word: VocabWord) => {
    setPracticeMode('adaptive');
    setPracticeTier('all');
    setPreselectedPracticeWords([word]);
    navigateToTab('practice');
  };

  const metrics = calculateDashboardMetrics(VOCAB_LIST, progressMap);

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-slate-900 font-sans antialiased flex flex-col selection:bg-brand-600 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={navigateToTab}
        incorrectCount={metrics.incorrectSavedCount}
        stats={stats}
        isStreakLocked={Boolean(requestGuestSignUp)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenAuth={(mode) => {
          setAuthMode(mode || 'signin');
          setIsAuthOpen(true);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-24 xl:pb-12">
        {user && cloudSyncStatus === 'error' && (
          <div
            role="status"
            className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-amber-950"
          >
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-start sm:items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  Cloud sync paused — couldn&apos;t load your saved cloud data. Your progress stays
                  safely saved in this browser and won&apos;t overwrite your cloud backup.
                </span>
              </div>
              <button
                type="button"
                onClick={() => void syncCloudData()}
                className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg bg-amber-900 text-white hover:bg-amber-950 font-semibold transition-colors cursor-pointer shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Sync</span>
              </button>
            </div>
          </div>
        )}

        <div key={activeTab} className="ui-fade-in">
          {activeTab === 'home' && (
            <HomeView
              allWords={VOCAB_LIST}
              progressMap={progressMap}
              onStartMode={handleStartModeFromDashboard}
              onNavigateToTab={navigateToTab}
            />
          )}

          <Suspense fallback={<ViewFallback />}>
            {activeTab === 'dashboard' && (
              <DashboardView
                allWords={VOCAB_LIST}
                progressMap={progressMap}
                stats={stats}
                history={history}
                onStartMode={handleStartModeFromDashboard}
                onNavigateToTab={navigateToTab}
                onOpenSettings={() => setIsSettingsOpen(true)}
                onRequestSignUp={requestGuestSignUp}
                isStreakLocked={Boolean(requestGuestSignUp)}
              />
            )}

            {activeTab === 'practice' && (
              <PracticeView
                allWords={VOCAB_LIST}
                progressMap={progressMap}
                onUpdateProgress={handleUpdateProgress}
                onRecordSession={handleRecordSession}
                initialMode={practiceMode}
                initialTier={practiceTier}
                preselectedWords={preselectedPracticeWords}
                onNavigateToTab={navigateToTab}
                onRequestSignUp={requestGuestSignUp}
              />
            )}

            {activeTab === 'incorrect' && (
              <SavedIncorrectView
                progressMap={progressMap}
                allWords={VOCAB_LIST}
                onStartIncorrectDrill={handleStartIncorrectDrill}
                onPracticeSingleWord={handlePracticeSingleWord}
                onSelectWordDetail={(word) => setSelectedWordForModal(word)}
              />
            )}

            {activeTab === 'directory' && (
              <VocabDirectoryView
                allWords={VOCAB_LIST}
                progressMap={progressMap}
                initialSearchQuery={initialDirectoryQuery}
                onSelectWord={(word) => setSelectedWordForModal(word)}
                onPracticeWord={handlePracticeSingleWord}
              />
            )}

            {activeTab === 'privacy' && (
              <PrivacyPolicyView
                onBack={() => navigateToTab('home')}
                analyticsConsented={privacyConsent?.analytics === true}
                onUpdateAnalyticsConsent={handleUpdateAnalyticsConsent}
              />
            )}
          </Suspense>
        </div>
      </main>

      {/* Opt-In Privacy Consent Banner (Analytics off until accepted) */}
      {privacyConsent === null && (
        <ConsentBanner
          onAcceptAnalytics={() => handleUpdateAnalyticsConsent(true)}
          onEssentialOnly={() => handleUpdateAnalyticsConsent(false)}
          onOpenPrivacy={() => navigateToTab('privacy')}
        />
      )}

      {/* Global Footer with Privacy Policy */}
      <Footer onNavigate={navigateToTab} onStartMode={handleStartModeFromDashboard} />

      {/* Lazy-mounted Modals */}
      <Suspense fallback={null}>
        {selectedWordForModal && (
          <WordDetailModal
            word={selectedWordForModal}
            progress={progressMap[selectedWordForModal.id]}
            onClose={() => setSelectedWordForModal(null)}
            onPracticeWord={handlePracticeSingleWord}
          />
        )}

        {isSettingsOpen && (
          <SettingsModal
            onClose={() => setIsSettingsOpen(false)}
            stats={stats}
            onUpdateStats={handleUpdateStats}
            progressMap={progressMap}
            onUpdateProgress={handleUpdateProgress}
            onResetAll={handleResetAllProgress}
            analyticsConsented={privacyConsent?.analytics === true}
            onUpdateAnalyticsConsent={handleUpdateAnalyticsConsent}
          />
        )}

        {isAuthOpen && (
          <AuthModal
            onClose={() => setIsAuthOpen(false)}
            defaultMode={authMode}
            onOpenPrivacy={() => navigateToTab('privacy')}
            onSignedOut={clearLocalStudyState}
            onAccountDeleted={clearLocalStudyState}
          />
        )}
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
