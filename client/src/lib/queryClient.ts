import { QueryClient } from '@tanstack/react-query';

const CACHE_KEY = 'afya_trace_query_cache_v1';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 60 * 24, // 24 hours for offline resilience
      retry: (failureCount) => (navigator.onLine ? failureCount < 2 : false),
      refetchOnWindowFocus: false,
    },
  },
});

/**
 * Lightweight localStorage cache hydration for offline-first rural clinics.
 */
export function hydrateOfflineCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return;
    const entries: Array<{ queryKey: unknown[]; data: unknown }> = JSON.parse(raw);
    for (const entry of entries) {
      queryClient.setQueryData(entry.queryKey, entry.data);
    }
  } catch {
    // Ignore corrupt local cache
  }
}

export function persistOfflineCache() {
  try {
    const queries = queryClient
      .getQueryCache()
      .getAll()
      .filter((q) => q.state.status === 'success' && q.state.data !== undefined)
      .slice(0, 40)
      .map((q) => ({ queryKey: q.queryKey, data: q.state.data }));
    localStorage.setItem(CACHE_KEY, JSON.stringify(queries));
  } catch {
    // Ignore storage quota errors
  }
}

hydrateOfflineCache();
queryClient.getQueryCache().subscribe(() => {
  persistOfflineCache();
});
