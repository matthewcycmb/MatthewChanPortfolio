export type ActivitySnapshot = {
  asOf: string;
  daily: string;
  weekly: string;
  cumulative: string;
  months: string[];
  syncedAt: string;
};

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Use the same narrow format at both ends. Nothing else from the browser may be published.
export function isActivitySnapshot(value: unknown): value is ActivitySnapshot {
  if (!value || typeof value !== 'object' || Object.keys(value).length !== 6) return false;
  const s = value as ActivitySnapshot;
  if (typeof s.asOf !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s.asOf)
    || typeof s.syncedAt !== 'string' || !Number.isFinite(Date.parse(s.syncedAt))
    || new Date(s.syncedAt).toISOString() !== s.syncedAt) return false;

  const date = new Date(s.asOf);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== s.asOf
    || Math.abs(Date.parse(s.syncedAt) - date.getTime()) > 2 * 86_400_000) return false;

  // 51 full Sunday-first columns plus this week, through the day of capture.
  return typeof s.daily === 'string' && /^[0-4]+$/.test(s.daily) && s.daily.length === 358 + date.getUTCDay()
    && typeof s.weekly === 'string' && /^[0-7]{52}$/.test(s.weekly)
    && typeof s.cumulative === 'string' && /^[0-7]{52}$/.test(s.cumulative)
    && Array.isArray(s.months) && s.months.length === 12
    && s.months.every((month, index) => month === months[(months.indexOf(s.months[0]) + index) % 12]);
}
