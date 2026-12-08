import { useCallback, useEffect, useState } from 'react';
import { flushOfflineQueue, getOfflineQueue, type QueuedMutation } from '../lib/offlineQueue';
import { queryClient } from '../lib/queryClient';

export function useOfflineQueue() {
  const [isOnline, setIsOnline] = useState<boolean>(() => navigator.onLine);
  const [queue, setQueue] = useState<QueuedMutation[]>(() => getOfflineQueue());
  const [isSyncing, setIsSyncing] = useState(false);

  const syncNow = useCallback(async () => {
    if (!navigator.onLine || getOfflineQueue().length === 0) return;
    setIsSyncing(true);
    try {
      const result = await flushOfflineQueue();
      setQueue(getOfflineQueue());
      if (result.synced > 0) {
        await queryClient.invalidateQueries();
      }
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      void syncNow();
    };
    const handleOffline = () => setIsOnline(false);
    const handleQueueChange = () => setQueue(getOfflineQueue());

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('afya-queue-updated', handleQueueChange);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('afya-queue-updated', handleQueueChange);
    };
  }, [syncNow]);

  return { isOnline, queue, pendingCount: queue.length, isSyncing, syncNow };
}
