import React from 'react';
import { Shield } from 'lucide-react';

interface ConsentBannerProps {
  onAcceptAnalytics: () => void;
  onEssentialOnly: () => void;
  onOpenPrivacy: () => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({
  onAcceptAnalytics,
  onEssentialOnly,
  onOpenPrivacy,
}) => {
  return (
    <aside
      aria-label="Privacy and analytics preferences"
      className="fixed bottom-16 xl:bottom-4 left-3 right-3 sm:left-auto sm:right-4 sm:max-w-md z-40 bg-white border border-slate-200 shadow-lg rounded-2xl p-4 space-y-3 ui-dialog"
    >
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-brand-50 border border-brand-200/70 text-brand-700 flex items-center justify-center shrink-0">
          <Shield className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="text-xs text-slate-600 leading-relaxed space-y-1">
          <p className="font-semibold text-slate-900">Your Privacy &amp; Study Data</p>
          <p>
            Study progress stays locally in your browser by default. Optional analytics remain off
            unless you opt in.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-brand-700 font-semibold underline hover:text-brand-800 cursor-pointer"
            >
              Privacy Policy
            </button>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onEssentialOnly}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={onAcceptAnalytics}
          className="px-3.5 py-2 rounded-xl bg-[#0B192C] hover:bg-[#132946] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          Accept Analytics
        </button>
      </div>
    </aside>
  );
};
