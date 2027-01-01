'use client';

import { useEffect, useState } from 'react';
import type { ActivitySnapshot } from '@/lib/token-activity';
import { readTokenActivity } from '@/lib/read-token-activity';

export function useTokenActivity(initial: ActivitySnapshot) {
  const [snapshot, setSnapshot] = useState(initial);
  const [stale, setStale] = useState(true);

  useEffect(() => {
    let disposed = false;
    let pending = false;
    let current = initial;

    async function refresh() {
      if (document.hidden || pending) return;
      pending = true;
      const next = await readTokenActivity({ cache: 'no-store' });
      pending = false;
      if (disposed) return;
      if (next && next.syncedAt > current.syncedAt) {
        current = next;
        setSnapshot(next);
      }
      setStale(Date.now() - Date.parse(current.syncedAt) > 75 * 60_000);
    }

    void refresh();
    const interval = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      disposed = true;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [initial]);

  return { snapshot, stale };
}
