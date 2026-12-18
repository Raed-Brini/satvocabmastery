import React from 'react';
import {
  Home,
  BarChart3,
  AlertCircle,
  Library,
  Flame,
  BookOpenCheck,
  Sliders,
  User as UserIcon,
  Lock,
} from 'lucide-react';
import { trackSignupPromptClicked } from '../lib/signupTracking.ts';
import { UserStats } from '../utils/srsEngine.ts';
import { useAuth } from '../context/AuthContext.tsx';

export type ActiveTab = 'home' | 'practice' | 'dashboard' | 'incorrect' | 'directory' | 'privacy';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  incorrectCount: number;
  stats: UserStats;
  onOpenSettings: () => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  /** Guests see a locked streak that invites them to create an account */
  isStreakLocked?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  incorrectCount,
  stats,
  onOpenSettings,
  onOpenAuth,
  isStreakLocked = false,
}) => {
  const { user } = useAuth();

  const navLinkClass = (isActive: boolean) =>
    isActive
      ? 'bg-[#0B192C] text-white font-semibold'
      : 'text-slate-600 hover:text-[#0B192C] hover:bg-slate-100/80 font-semibold';

  return (
    <>
      {/* Top Header: Clean 3-zone Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-6">
            {/* Brand Wordmark (Zone 1) */}
            <button
              type="button"
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2 sm:gap-2.5 cursor-pointer shrink-0 text-left"
            >
              <img
                src={`${import.meta.env.BASE_URL}favicon.svg`}
                alt="WordHone logo"
                width={32}
                height={32}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg shrink-0"
              />
              <span className="font-bold text-[#0B192C] tracking-tight text-sm sm:text-base whitespace-nowrap">
                WordHone
              </span>
            </button>

            {/* Desktop Navigation (Zone 2 - shown on xl+) */}
            <nav
              className="hidden xl:flex items-center gap-1.5 shrink-0"
              aria-label="Main Navigation"
            >
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${navLinkClass(
                  activeTab === 'home',
                )}`}
                title="Home Overview"
              >
                <Home className="w-4 h-4" />
                <span className="text-sm">Home</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${navLinkClass(
                  activeTab === 'dashboard',
                )}`}
                title="Progress Dashboard"
              >
                <BarChart3 className="w-4 h-4" />
                <span className="text-sm">Dashboard</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('practice')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${navLinkClass(
                  activeTab === 'practice',
                )}`}
                title="Practice SAT Questions"
              >
                <BookOpenCheck className="w-4 h-4" />
                <span className="text-sm">Practice</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('incorrect')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 relative cursor-pointer ${navLinkClass(
                  activeTab === 'incorrect',
                )}`}
                title="Saved Incorrect Items Deck"
              >
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm">Saved Errors</span>
                {incorrectCount > 0 && (
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      activeTab === 'incorrect' ? 'text-amber-300' : 'text-rose-600'
                    }`}
                  >
                    ({incorrectCount})
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('directory')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${navLinkClass(
                  activeTab === 'directory',
                )}`}
                title="Vocabulary Glossary"
              >
                <Library className="w-4 h-4" />
                <span className="text-sm">Glossary (386)</span>
              </button>
            </nav>

            {/* Right Controls & Primary Action (Zone 3) */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {isStreakLocked ? (
                <button
                  type="button"
                  onClick={() => {
                    trackSignupPromptClicked('streak');
                    onOpenAuth('signup');
                  }}
                  className="flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-slate-50 text-slate-500 border border-dashed border-slate-300 text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
                  title="Create a free account to unlock your daily study streak"
                  aria-label="Streak locked: create a free account to unlock it"
                  data-testid="streak-locked"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline font-normal">streak</span>
                </button>
              ) : (
                <div
                  className="flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0"
                  title={`${stats.currentStreak} day study streak! Best: ${stats.bestStreak}`}
                >
                  <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{stats.currentStreak}d</span>
                  <span className="hidden sm:inline text-slate-400 font-normal">streak</span>
                </div>
              )}

              {/* Sign In / User Profile Button */}
              {user ? (
                <button
                  type="button"
                  onClick={() => onOpenAuth('signin')}
                  className="min-h-[32px] sm:min-h-[34px] flex items-center gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-[#0B192C] text-xs font-semibold hover:bg-slate-200/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  title={`Signed in as ${user.displayName || user.email}`}
                >
                  <div className="w-5 h-5 rounded-full bg-[#0B192C] text-white flex items-center justify-center text-[11px] font-semibold shrink-0">
                    {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline max-w-[96px] truncate">
                    {user.displayName ? user.displayName.split(' ')[0] : 'Account'}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenAuth('signin')}
                  className="min-h-[32px] sm:min-h-[34px] flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg text-xs font-semibold shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0 bg-[#0B192C] hover:bg-[#132946] text-white"
                  title="Sign in or create an account"
                >
                  <UserIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Sign In</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenSettings}
                className="min-h-[32px] min-w-[32px] sm:min-h-[34px] sm:min-w-[34px] flex items-center justify-center p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0"
                title="Settings & Preferences"
                aria-label="Settings and Preferences"
              >
                <Sliders className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Bottom Navigation Dock (Phones, Tablets & constrained screens: < xl) */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 xl:hidden shadow-lg pb-[env(safe-area-inset-bottom)]"
        aria-label="Mobile and Tablet Bottom Navigation"
      >
        <div className="grid grid-cols-5 items-center h-14 max-w-lg mx-auto px-1">
          {/* Tab 1: Home */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] pb-1 transition-colors relative cursor-pointer ${
              activeTab === 'home'
                ? 'text-[#0B192C] font-semibold'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <Home className="w-4.5 h-4.5 mb-0.5" />
            <span className="text-[10px] tracking-tight whitespace-nowrap">Home</span>
            {activeTab === 'home' && (
              <span className="absolute bottom-0.5 w-4 h-0.5 rounded-full bg-[#0B192C]" />
            )}
          </button>

          {/* Tab 2: Dashboard */}
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] pb-1 transition-colors relative cursor-pointer ${
              activeTab === 'dashboard'
                ? 'text-[#0B192C] font-semibold'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <BarChart3 className="w-4.5 h-4.5 mb-0.5" />
            <span className="text-[10px] tracking-tight whitespace-nowrap">Dashboard</span>
            {activeTab === 'dashboard' && (
              <span className="absolute bottom-0.5 w-4 h-0.5 rounded-full bg-[#0B192C]" />
            )}
          </button>

          {/* Tab 3: Practice */}
          <button
            type="button"
            onClick={() => setActiveTab('practice')}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] pb-1 transition-colors relative cursor-pointer ${
              activeTab === 'practice'
                ? 'text-[#0B192C] font-semibold'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <BookOpenCheck className="w-4.5 h-4.5 mb-0.5" />
            <span className="text-[10px] tracking-tight whitespace-nowrap">Practice</span>
            {activeTab === 'practice' && (
              <span className="absolute bottom-0.5 w-4 h-0.5 rounded-full bg-[#0B192C]" />
            )}
          </button>

          {/* Tab 4: Saved Errors */}
          <button
            type="button"
            onClick={() => setActiveTab('incorrect')}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] pb-1 transition-colors relative cursor-pointer ${
              activeTab === 'incorrect'
                ? 'text-[#0B192C] font-semibold'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <AlertCircle className="w-4.5 h-4.5 mb-0.5" />
            <span className="text-[10px] tracking-tight whitespace-nowrap">Errors</span>
            {activeTab === 'incorrect' && (
              <span className="absolute bottom-0.5 w-4 h-0.5 rounded-full bg-[#0B192C]" />
            )}
          </button>

          {/* Tab 5: Glossary */}
          <button
            type="button"
            onClick={() => setActiveTab('directory')}
            className={`flex flex-col items-center justify-center h-full min-h-[44px] pb-1 transition-colors relative cursor-pointer ${
              activeTab === 'directory'
                ? 'text-[#0B192C] font-semibold'
                : 'text-slate-500 font-semibold hover:text-slate-800'
            }`}
          >
            <Library className="w-4.5 h-4.5 mb-0.5" />
            <span className="text-[10px] tracking-tight whitespace-nowrap">Glossary</span>
            {activeTab === 'directory' && (
              <span className="absolute bottom-0.5 w-4 h-0.5 rounded-full bg-[#0B192C]" />
            )}
          </button>
        </div>
      </nav>
    </>
  );
};
