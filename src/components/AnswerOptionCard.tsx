import React from 'react';
import { CheckCircle2, EyeOff, XCircle } from 'lucide-react';
import type { QuestionOption } from '../utils/questionGenerator.ts';

function formatChoiceSentenceCase(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return text;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

interface AnswerOptionCardProps {
  option: QuestionOption;
  isSelected: boolean;
  isStriked: boolean;
  isAnswerSubmitted: boolean;
  eliminateToolActive: boolean;
  onSelect: () => void;
  onToggleStrike: () => void;
}

function getCardStyles({
  option,
  isSelected,
  isStriked,
  isAnswerSubmitted,
}: Pick<AnswerOptionCardProps, 'option' | 'isSelected' | 'isStriked' | 'isAnswerSubmitted'>): {
  card: string;
  letter: string;
} {
  if (isAnswerSubmitted) {
    if (option.isCorrect) {
      return {
        card: 'border-emerald-500 bg-emerald-50/90 text-emerald-950 font-semibold ring-2 ring-emerald-400',
        letter: 'bg-emerald-600 text-white border-emerald-600',
      };
    }
    if (isSelected) {
      return {
        card: 'border-rose-400 bg-rose-50/90 text-rose-950 font-semibold ring-2 ring-rose-300',
        letter: 'bg-rose-600 text-white border-rose-600',
      };
    }
    return {
      card: 'border-slate-200 bg-slate-50/50 text-slate-400 opacity-60',
      letter: 'bg-slate-100 text-slate-400 border-slate-200',
    };
  }
  if (isSelected) {
    return {
      card: 'border-brand-700 bg-brand-50/90 text-brand-950 font-bold ring-2 ring-brand-700 shadow-xs',
      letter: 'bg-brand-700 text-white border-brand-700',
    };
  }
  if (isStriked) {
    return {
      card: 'border-slate-200 bg-slate-50/80 text-slate-400 opacity-50',
      letter: 'bg-slate-100 text-slate-400 border-slate-200 line-through',
    };
  }
  return {
    card: 'border-slate-200 bg-white text-slate-900 hover:border-brand-300 hover:bg-slate-50/70',
    letter: 'bg-slate-100 text-slate-700 border-slate-200',
  };
}

/** One multiple-choice answer (A–D), with its selected / correct / wrong / crossed-out styling. */
export const AnswerOptionCard: React.FC<AnswerOptionCardProps> = ({
  option,
  isSelected,
  isStriked,
  isAnswerSubmitted,
  eliminateToolActive,
  onSelect,
  onToggleStrike,
}) => {
  const styles = getCardStyles({ option, isSelected, isStriked, isAnswerSubmitted });

  return (
    <div
      role="button"
      tabIndex={0}
      data-testid={`option-${option.id}`}
      aria-label={`Option ${option.id}: ${option.text}`}
      onKeyDown={(e) => {
        if (isAnswerSubmitted) return;
        // Space picks this answer; Enter picks it, or (if already picked) falls through to submit
        if (e.key === ' ' || (e.key === 'Enter' && !isSelected)) {
          e.preventDefault();
          onSelect();
        }
      }}
      onClick={() => {
        if (isAnswerSubmitted) return;
        if (eliminateToolActive) onToggleStrike();
        else onSelect();
      }}
      className={`relative flex items-center justify-between p-3.5 sm:p-4 rounded-xl border-2 transition-all cursor-pointer select-none min-h-[52px] ${styles.card}`}
    >
      <div className="flex items-center gap-3 pr-4 min-w-0">
        <span
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm border shrink-0 transition-colors ${styles.letter}`}
        >
          {option.id}
        </span>
        <span
          className={`text-sm sm:text-base break-words leading-snug ${
            isStriked && !isAnswerSubmitted ? 'line-through text-slate-400' : ''
          }`}
        >
          {formatChoiceSentenceCase(option.text)}
        </span>
      </div>

      {/* Right Indicator / Strikethrough affordance */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleStrike();
          }}
          disabled={isAnswerSubmitted}
          className={`p-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
            isStriked
              ? 'bg-rose-100 text-rose-700'
              : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
          }`}
          title="Cross out option"
        >
          <EyeOff className="w-3.5 h-3.5" />
        </button>

        {isAnswerSubmitted && option.isCorrect && (
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
        )}
        {isAnswerSubmitted && isSelected && !option.isCorrect && (
          <XCircle className="w-5 h-5 text-rose-600" />
        )}
      </div>
    </div>
  );
};
