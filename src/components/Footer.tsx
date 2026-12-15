import React from 'react';
import { Mail, Shield } from 'lucide-react';
import { ActiveTab } from './Navbar.tsx';
import type { PracticeTier } from './DashboardView.tsx';

interface FooterProps {
  onNavigate: (tab: ActiveTab) => void;
  onStartMode?: (
    mode: 'adaptive' | 'completion' | 'context' | 'mixed' | 'incorrect' | 'quick-quiz',
    tier?: PracticeTier,
  ) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onStartMode }) => {
  return (
    <footer className="bg-white border-t border-slate-200/90 pt-10 pb-24 xl:pb-10 text-slate-600 text-xs relative z-10 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src={`${import.meta.env.BASE_URL}favicon.svg`}
                alt="WordHone logo"
                width={28}
                height={28}
                className="w-7 h-7 rounded-md shrink-0"
              />
              <span className="font-bold text-[#0B192C] text-sm tracking-tight">WordHone</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              An open Digital SAT verbal training platform built around Leitner spaced repetition
              and authentic academic prose contexts.
            </p>
            <a
              href="mailto:support@wordhone.com"
              className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#0B192C] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              support@wordhone.com
            </a>
          </div>

          {/* Navigation Column 1: Practice */}
          <div className="space-y-2.5">
            <h4 className="font-semibold text-[#0B192C] text-xs">Practice Modes</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => (onStartMode ? onStartMode('adaptive') : onNavigate('practice'))}
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Adaptive Queue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onStartMode ? onStartMode('quick-quiz') : onNavigate('practice'))}
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  2-Minute Daily Sprint
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onStartMode ? onStartMode('completion') : onNavigate('practice'))}
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Sentence Completion
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onStartMode ? onStartMode('context') : onNavigate('practice'))}
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Words in Context
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation Column 2: Syllabus Tiers */}
          <div className="space-y-2.5">
            <h4 className="font-semibold text-[#0B192C] text-xs">Syllabus Tiers</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onStartMode ? onStartMode('adaptive', 'high') : onNavigate('directory')
                  }
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  High Frequency (143)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onStartMode ? onStartMode('adaptive', 'medium') : onNavigate('directory')
                  }
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Medium Frequency (181)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onStartMode ? onStartMode('adaptive', 'hard') : onNavigate('directory')
                  }
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Hard &amp; Rare (62)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('directory')}
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Complete 386-Word Glossary
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation Column 3: Resources */}
          <div className="space-y-2.5">
            <h4 className="font-semibold text-[#0B192C] text-xs">Study Tools</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Progress Dashboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('incorrect')}
                  className="hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Saved Errors Deck
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="inline-flex items-center gap-1.5 hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  <Shield className="w-3.5 h-3.5 text-[#0B192C]" aria-hidden="true" />
                  <span>Privacy Policy</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>© {new Date().getFullYear()} WordHone · Vocabulary practice for the SAT®</span>
          <span>
            Not affiliated with or endorsed by College Board · SAT® is a trademark of College Board
          </span>
        </div>
      </div>
    </footer>
  );
};
