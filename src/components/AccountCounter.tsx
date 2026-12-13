import React, { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { isFirebaseConfigured, loadFirebaseSdk } from '../lib/firebase.ts';

interface AccountCounterProps {
  className?: string;
}

export const AccountCounter: React.FC<AccountCounterProps> = ({ className = '' }) => {
  const [totalAccounts, setTotalAccounts] = useState<number | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    let cancelled = false;
    let unsubscribe: (() => void) | null = null;

    void loadFirebaseSdk().then((sdk) => {
      if (cancelled || !sdk) return;

      const { db, firestoreMod } = sdk;
      const metricsRef = firestoreMod.doc(db, 'metrics', 'users');

      unsubscribe = firestoreMod.onSnapshot(
        metricsRef,
        (snapshot) => {
          if (cancelled) return;
          if (!snapshot.exists()) {
            setTotalAccounts(null);
            return;
          }
          const rawCount = snapshot.data()?.totalAccounts;
          if (typeof rawCount === 'number' && Number.isFinite(rawCount) && rawCount >= 0) {
            setTotalAccounts(Math.floor(rawCount));
          } else {
            setTotalAccounts(null);
          }
        },
        () => {
          if (!cancelled) {
            setTotalAccounts(null);
          }
        }
      );
    });

    return () => {
      cancelled = true;
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  if (totalAccounts === null) {
    return null;
  }

  const label = totalAccounts === 1 ? 'account' : 'accounts';

  return (
    <div
      className={`inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 tabular-nums ${className}`.trim()}
      aria-live="polite"
    >
      <Users className="w-3.5 h-3.5 text-brand-700 shrink-0" aria-hidden="true" />
      <span>
        <strong className="font-semibold text-slate-700">
          {totalAccounts.toLocaleString()}
        </strong>{' '}
        {label}
      </span>
    </div>
  );
};
