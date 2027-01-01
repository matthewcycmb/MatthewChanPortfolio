'use client';

import { useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { ActivitySnapshot } from '@/lib/token-activity';
import { useTokenActivity } from './use-token-activity';
import styles from './token-activity.module.css';

const views = { daily: 'Daily', weekly: 'Weekly', cumulative: 'Cumulative' };
type View = keyof typeof views;
const day = 86_400_000;
const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const time = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'UTC' });

export function TokenActivity({ initial }: { initial: ActivitySnapshot }) {
  const { snapshot, stale } = useTokenActivity(initial);
  const [view, setView] = useState<View>('daily');
  const [cursor, setCursor] = useState<number | null>(null);
  const daily = view === 'daily';
  const values = snapshot[view];
  const last = values.length - 1;
  const selected = Math.min(cursor ?? last, last);
  const level = Number(values[selected]);
  const cells = daily ? values : Array.from(values, height => '3'.repeat(Number(height)).padStart(7, '0')).join('');
  const marker = daily ? selected : selected * 7 + 7 - Math.max(1, level);

  // The final week can be partial. Keep date-only values in UTC even when the viewer is overseas.
  const end = Date.parse(snapshot.asOf);
  const start = end - (snapshot.daily.length - 1) * day;
  const period = daily ? date.format(start + selected * day)
    : view === 'weekly' ? `Week of ${date.format(start + selected * 7 * day)}`
    : `Through ${date.format(Math.min(end, start + (selected * 7 + 6) * day))}`;
  const detail = `${period} · Level ${level} of ${daily ? 4 : 7}`;
  const synced = Date.parse(snapshot.syncedAt);

  function point(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const column = Math.floor((event.clientX - box.left) * 52 / box.width);
    const row = Math.floor((event.clientY - box.top) * 7 / box.height);
    const index = daily ? column * 7 + row : column;
    setCursor(index >= 0 && index <= last ? index : null);
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const step = daily ? 7 : 1;
    const keys: Record<string, number> = {
      ArrowLeft: selected - step, ArrowRight: selected + step,
      ArrowUp: selected - 1, ArrowDown: selected + 1, Home: 0, End: last,
    };
    if (event.key === 'Escape') setCursor(null);
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    setCursor(Math.min(last, Math.max(0, keys[event.key])));
  }

  return <section id="token-activity" aria-labelledby="token-activity-title" className={styles.activity}>
    <div className={styles.header}>
      <h2 id="token-activity-title">Token activity</h2>
      <div className={styles.views} role="group" aria-label="Activity view">
        {(Object.keys(views) as View[]).map(key => <button key={key} type="button"
          aria-pressed={view === key} onClick={() => { setView(key); setCursor(null); }}
        >{views[key]}</button>)}
      </div>
    </div>
    <div className={styles.chart} data-view={view} role="slider" tabIndex={0}
      aria-label={`${views[view]} token activity`} aria-valuemin={1} aria-valuemax={last + 1}
      aria-valuenow={selected + 1} aria-valuetext={detail}
      onPointerDown={point} onPointerMove={point}
      onPointerLeave={event => { if (event.pointerType !== 'touch') setCursor(null); }}
      onKeyDown={navigate} onBlur={() => setCursor(null)}
      onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setCursor(last); }}
    >
      {Array.from(cells, (value, index) => <span key={index} data-level={value}
        className={cursor !== null && index === marker ? styles.selected : undefined}
      />)}
    </div>
    <div className={styles.months} aria-hidden="true">
      {snapshot.months.map(month => <span key={month}>{month}</span>)}
    </div>
    <div className={styles.caption}>
      <a href="https://chatgpt.com/u/jchanh" target="_blank" rel="noreferrer" aria-label="Token activity on ChatGPT">ChatGPT</a>
      {cursor === null ? <span>{stale ? 'Last sync' : 'Synced'}{' '}
        <time dateTime={snapshot.syncedAt}>{date.format(synced)} · {time.format(synced)} UTC</time>
      </span> : <span>{detail}</span>}
    </div>
  </section>;
}
