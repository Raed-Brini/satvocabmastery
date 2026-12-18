import React from 'react';
import {
  Shield,
  Lock,
  Eye,
  Database,
  Cookie,
  ArrowLeft,
  CheckCircle2,
  Cloud,
  MessageSquareOff,
} from 'lucide-react';

interface PrivacyPolicyViewProps {
  onBack: () => void;
  analyticsConsented?: boolean;
  onUpdateAnalyticsConsent?: (consented: boolean) => void;
}

export const PrivacyPolicyView: React.FC<PrivacyPolicyViewProps> = ({
  onBack,
  analyticsConsented = false,
  onUpdateAnalyticsConsent,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Back button */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-brand-700 bg-white hover:bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Home</span>
        </button>
      </div>

      {/* Hero Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200 space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200 text-brand-700 flex items-center justify-center">
          <Shield className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Last updated: December 13, 2026 · Effective immediately
        </p>
        <p className="text-sm text-slate-700 leading-relaxed pt-2 border-t border-slate-100">
          Your privacy is fundamental to our mission. <strong>WordHone</strong> is designed as a
          local-first, privacy-respecting Digital SAT preparation platform. You can study all 386
          words anonymously on your device without creating an account, and optional cloud sync is
          protected by strict owner-only access controls.
        </p>
      </div>

      {/* Main Privacy Sections */}
      <div className="space-y-6">
        {/* Section 1: Local-First Storage */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              1. Local-First Study Storage (No Account Required)
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            By default, your vocabulary mastery scores, Leitner spaced-repetition intervals, study
            streak dates, session history, and saved error deck are stored locally in your browser (
            <code className="px-1.5 py-0.5 bg-slate-100 text-slate-800 rounded text-xs font-mono">
              localStorage
            </code>
            ). When studying as a guest, none of your study data leaves your device.
          </p>
          <div className="bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-200 text-xs text-emerald-950 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              You retain full control of local data and can reset it anytime in Study Preferences.
            </span>
          </div>
        </div>

        {/* Section 2: Optional Cloud Accounts & Row-Level Security */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
              <Cloud className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              2. Optional Accounts &amp; Row-Level Security
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            If you choose to create an optional account to sync progress across devices, we use
            Google Firebase Authentication and Cloud Firestore to store only your account email,
            optional display name, bounded vocabulary mastery progress, and up to 50 recent session
            summaries.
          </p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-slate-600 space-y-1.5 pl-1">
            <li>
              <strong>Strict owner-only isolation:</strong> Database security rules prevent any user
              from listing, reading, or modifying another student&apos;s profile or study records.
            </li>
            <li>
              <strong>Shared-device protection:</strong> Signing out clears locally cached study
              progress from the browser so the next person on a shared computer cannot inherit your
              session.
            </li>
            <li>
              <strong>Self-service deletion:</strong> You can permanently delete your Firebase
              account and all synced Firestore records at any time inside the Account menu.
            </li>
            <li>
              <strong>Minimal data:</strong> We never sell, rent, or share student data with
              third-party advertisers or data brokers.
            </li>
          </ul>
        </div>

        {/* Section 3: Opt-In Analytics & Self-Hosted Fonts */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              3. Opt-In Analytics &amp; Self-Hosted Fonts
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Optional Firebase Analytics is <strong>disabled by default</strong> and never loads
            unless you explicitly opt in. If you do, it records anonymous usage events such as page
            views, completed practice sessions, and whether account invitations were shown, clicked,
            or dismissed, to help us improve the site. Furthermore, all application typography (Plus Jakarta Sans
            and Newsreader) is self-hosted directly within the app bundle—so loading pages never
            transmits your IP address to external Google Fonts servers.
          </p>
          {onUpdateAnalyticsConsent && (
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-700">
                <span className="font-semibold text-slate-900 block">
                  Optional Aggregate Analytics:{' '}
                  {analyticsConsented ? 'Enabled' : 'Disabled (Essential Only)'}
                </span>
                <span>You can change or withdraw your analytics preference at any time.</span>
              </div>
              <button
                type="button"
                onClick={() => onUpdateAnalyticsConsent(!analyticsConsented)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                  analyticsConsented
                    ? 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    : 'bg-[#0B192C] text-white hover:bg-[#132946]'
                }`}
              >
                {analyticsConsented ? 'Disable Analytics' : 'Enable Analytics'}
              </button>
            </div>
          )}
        </div>

        {/* Section 4: Zero SMS / Messaging Consent */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
              <MessageSquareOff className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              4. Zero Phone Numbers &amp; No Unsolicited Texts
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            WordHone does not collect phone numbers, use SMS authentication, or send SMS/text
            messages. No automated or marketing texts are ever sent without explicit, verifiable
            prior opt-in consent.
          </p>
        </div>

        {/* Section 5: Children's & Student Privacy (COPPA / Minors) */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              5. Student &amp; Children&apos;s Privacy (COPPA &amp; 13+ Policy)
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            This platform is built for high school students preparing for the SAT. We do not
            knowingly collect personal information from children under 13 (or under 16 where
            applicable without parent/guardian consent). Learners under 13 should not create an
            account and can freely use every study mode, glossary card, and local progress tracker
            without providing any personal data.
          </p>
        </div>

        {/* Section 6: Browser Storage */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
              <Cookie className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              6. Functional Browser Storage
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Essential browser storage is used strictly for your study state (daily question target,
            Leitner review levels, and consent choice). We never use advertising cookies or
            cross-site remarketing trackers.
          </p>
        </div>

        {/* Section 7: Contact Information */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-2 text-xs sm:text-sm text-slate-600">
          <h3 className="font-bold text-slate-900 text-sm">
            Questions, Data Access, or Deletion Requests?
          </h3>
          <p>
            If you have any questions about our privacy practices or want assistance with data
            deletion, please contact us at{' '}
            <code className="text-brand-800 font-mono">support@wordhone.com</code>.
          </p>
        </div>
      </div>
    </div>
  );
};
