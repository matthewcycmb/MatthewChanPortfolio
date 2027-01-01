import { isActivitySnapshot } from './token-activity';

export const activityURL = 'https://hl5skefudg7blvz4.public.blob.vercel-storage.com/token-activity.json';

export async function readTokenActivity(options: RequestInit) {
  try {
    const response = await fetch(activityURL, {
      ...options, credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error',
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return null;
    const snapshot: unknown = await response.json();
    return isActivitySnapshot(snapshot) ? snapshot : null;
  } catch {
    // Keep the last verified chart if the connection or the store is unavailable.
    return null;
  }
}
