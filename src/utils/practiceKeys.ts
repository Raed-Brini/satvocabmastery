/**
 * Keyboard shortcuts for a practice question (kept free of React so it can be unit-tested).
 *   A–D or 1–4 → pick that answer (before submitting)
 *   Enter      → submit the picked answer, or go to the next question after submitting
 */

export type PracticeKeyAction =
  { type: 'select'; optionId: 'A' | 'B' | 'C' | 'D' } | { type: 'submit' } | { type: 'next' };

export interface PracticeKeyEventLike {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  repeat?: boolean;
  defaultPrevented?: boolean;
  target?: EventTarget | null;
}

const OPTION_BY_KEY: Record<string, 'A' | 'B' | 'C' | 'D'> = {
  a: 'A',
  b: 'B',
  c: 'C',
  d: 'D',
  '1': 'A',
  '2': 'B',
  '3': 'C',
  '4': 'D',
};

/** Marks the practice screen; buttons inside it may be overridden by shortcuts. */
export const PRACTICE_ROOT_ATTR = 'data-practice-root';

function isTypingTarget(target: EventTarget | null | undefined): boolean {
  if (!target || typeof (target as Element).closest !== 'function') return false;
  const el = target as HTMLElement;
  return Boolean(
    el.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'),
  );
}

/** A focused link or button outside the practice screen (e.g. in the nav bar) keeps its own Enter behaviour. */
function isControlOutsidePractice(target: EventTarget | null | undefined): boolean {
  if (!target || typeof (target as Element).closest !== 'function') return false;
  const el = target as HTMLElement;
  return (
    Boolean(el.closest('a, button, [role="button"]')) && !el.closest(`[${PRACTICE_ROOT_ATTR}]`)
  );
}

export function getPracticeKeyAction(
  event: PracticeKeyEventLike,
  state: { isAnswerSubmitted: boolean; hasSelection: boolean },
): PracticeKeyAction | null {
  // Leave browser/OS shortcuts (Ctrl+C, Cmd+D bookmark, …) and held-down repeats alone.
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.repeat)
    return null;
  if (isTypingTarget(event.target)) return null;

  if (event.key === 'Enter') {
    if (isControlOutsidePractice(event.target)) return null;
    if (state.isAnswerSubmitted) return { type: 'next' };
    return state.hasSelection ? { type: 'submit' } : null;
  }

  if (state.isAnswerSubmitted) return null;
  const optionId = OPTION_BY_KEY[event.key.toLowerCase()];
  return optionId ? { type: 'select', optionId } : null;
}
