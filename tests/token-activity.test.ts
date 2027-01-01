import assert from 'node:assert/strict';
import { test } from 'node:test';
import snapshot from '../content/token-activity.json' with { type: 'json' };
import { isActivitySnapshot } from '../lib/token-activity.ts';

test('the offline chart is a valid Sunday-first capture with three independent views', () => {
  assert.ok(isActivitySnapshot(snapshot));
  assert.notEqual(snapshot.weekly, snapshot.cumulative);
  assert.ok(snapshot.daily.includes('4'));
  const nextDay = { ...snapshot, daily: snapshot.daily + '0', asOf: '2027-01-02', syncedAt: '2027-01-02T12:00:00.000Z' };
  assert.ok(isActivitySnapshot(nextDay));
  assert.ok(isActivitySnapshot({ ...nextDay, daily: nextDay.daily.slice(7) + '1',
    asOf: '2027-01-03', syncedAt: '2027-01-03T12:00:00.000Z' }));
});

test('incomplete, malformed, or extra browser data cannot be published', () => {
  for (const change of [
    { daily: snapshot.daily.slice(1) }, { daily: snapshot.daily.replace('4', '5') },
    { weekly: '0'.repeat(51) }, { cumulative: '8'.repeat(52) },
    { asOf: '2026-12-31' }, { asOf: '2026-02-31' }, { syncedAt: 'invalid' },
    { months: Array(12).fill('Apr') }, { months: snapshot.months.slice(1) }, { unrelated: true },
  ]) assert.equal(isActivitySnapshot({ ...snapshot, ...change }), false);
  assert.equal(isActivitySnapshot(null), false);
});
