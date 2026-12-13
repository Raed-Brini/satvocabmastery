export interface SafeSignOutParams {
  hasUnsavedChanges: boolean;
  isCloudLoaded: boolean;
  forceDiscard?: boolean;
  flushSave: () => Promise<boolean>;
  retryLoadMergeAndSave?: () => Promise<boolean>;
  signOutAuth: () => Promise<void>;
  clearLocalState: () => void;
}

export type SafeSignOutResult =
  | { signedOut: true }
  | { signedOut: false; reason: 'save-failed'; message: string };

/**
 * Cloud writes are only allowed once an initial cloud read has succeeded
 * ('found' or 'empty') for the exact signed-in user ID.
 */
export function canWriteToCloud(
  cloudLoadedUid: string | null,
  currentUid: string | null
): boolean {
  return Boolean(currentUid && cloudLoadedUid === currentUid);
}

/**
 * Ensures pending or local unsaved study work is safely synced to the cloud
 * BEFORE signing out and clearing browser storage. If saving fails (e.g. offline),
 * sign-out is aborted and local browser state is kept intact unless the user
 * explicitly confirms discarding unsaved work.
 */
export async function executeSafeSignOut(
  params: SafeSignOutParams
): Promise<SafeSignOutResult> {
  const {
    hasUnsavedChanges,
    isCloudLoaded,
    forceDiscard = false,
    flushSave,
    retryLoadMergeAndSave,
    signOutAuth,
    clearLocalState,
  } = params;

  if (!forceDiscard && hasUnsavedChanges) {
    let saved = false;
    try {
      if (isCloudLoaded) {
        saved = await flushSave();
      } else if (retryLoadMergeAndSave) {
        saved = await retryLoadMergeAndSave();
      }
    } catch {
      saved = false;
    }

    if (!saved) {
      return {
        signedOut: false,
        reason: 'save-failed',
        message: isCloudLoaded
          ? 'Could not save your latest study progress to the cloud (you may be offline). Your work is still kept safely in this browser.'
          : 'Could not verify and merge with your cloud backup before signing out. Your recent local progress is still safe in this browser.',
      };
    }
  }

  await signOutAuth();
  clearLocalState();
  return { signedOut: true };
}
