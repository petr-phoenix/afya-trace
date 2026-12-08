import { api } from './api';

export interface QueuedMutation {
  id: string;
  label: string;
  method: 'POST' | 'PATCH' | 'DELETE';
  url: string;
  payload?: unknown;
  createdAt: string;
}

const QUEUE_STORAGE_KEY = 'afya_trace_offline_queue_v1';

export function getOfflineQueue(): QueuedMutation[] {
  try {
    const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as QueuedMutation[]) : [];
  } catch {
    return [];
  }
}

function saveQueue(items: QueuedMutation[]) {
  localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event('afya-queue-updated'));
}

export function enqueueOfflineMutation(
  item: Omit<QueuedMutation, 'id' | 'createdAt'>,
): QueuedMutation {
  const entry: QueuedMutation = {
    ...item,
    id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
  };
  const current = getOfflineQueue();
  saveQueue([...current, entry]);
  return entry;
}

export function removeQueuedMutation(id: string) {
  saveQueue(getOfflineQueue().filter((item) => item.id !== id));
}

export async function flushOfflineQueue(): Promise<{ synced: number; failed: number }> {
  if (!navigator.onLine) {
    return { synced: 0, failed: getOfflineQueue().length };
  }

  const queue = getOfflineQueue();
  let synced = 0;
  const remaining: QueuedMutation[] = [];

  for (const item of queue) {
    try {
      await api.request({
        method: item.method,
        url: item.url,
        data: item.payload,
      });
      synced++;
    } catch {
      remaining.push(item);
    }
  }

  saveQueue(remaining);
  return { synced, failed: remaining.length };
}

/**
 * Helper that attempts an API call when online, or seamlessly queues it in localStorage
 * when offline or experiencing a network drop.
 */
export async function submitWithOfflineFallback<T>(params: {
  label: string;
  method: 'POST' | 'PATCH' | 'DELETE';
  url: string;
  payload?: unknown;
}): Promise<{ queued: boolean; data?: T }> {
  if (!navigator.onLine) {
    enqueueOfflineMutation(params);
    return { queued: true };
  }

  try {
    const res = await api.request<T>({
      method: params.method,
      url: params.url,
      data: params.payload,
    });
    return { queued: false, data: res.data };
  } catch (err: unknown) {
    const isNetworkError =
      typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code?: string }).code === 'ERR_NETWORK';

    if (!navigator.onLine || isNetworkError) {
      enqueueOfflineMutation(params);
      return { queued: true };
    }
    throw err;
  }
}
