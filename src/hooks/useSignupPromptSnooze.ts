import { useCallback, useState } from 'react';
import {
  loadSignupPromptDismissedAt,
  saveSignupPromptDismissedAt,
  shouldShowSignupPrompt,
} from '../utils/signupPrompt.ts';

/**
 * Shared "Not now" state for every guest sign-up invitation (in-session card,
 * results screen, dashboard banner): dismissing one hides them all for a few days.
 */
export function useSignupPromptSnooze(): { isSnoozed: boolean; dismiss: () => void } {
  const [isSnoozed, setIsSnoozed] = useState<boolean>(
    () =>
      !shouldShowSignupPrompt({
        isSignedIn: false,
        isCloudConfigured: true,
        dismissedAt: loadSignupPromptDismissedAt(),
      })
  );
  const dismiss = useCallback(() => {
    saveSignupPromptDismissedAt();
    setIsSnoozed(true);
  }, []);
  return { isSnoozed, dismiss };
}
