'use client';

import styles from './chrome.module.css';

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = theme;
  try {
    localStorage.setItem('matthew-theme', theme);
  } catch {
    // Storage can be disabled. Keep the selection for the current visit.
  }
}

export function ThemeToggle() {
  return <button type="button" className={styles.toggle} onClick={toggleTheme} title="Switch theme">
    <span className={styles.sun}>
      <span className={styles.label}>Switch to light mode</span>
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="10" cy="10" r="4" />
        <path d="M10 1v2m0 14v2M1 10h2m14 0h2M3.6 3.6 5 5m10 10 1.4 1.4M3.6 16.4 5 15M15 5l1.4-1.4" />
      </svg>
    </span>
    <span className={styles.moon}>
      <span className={styles.label}>Switch to dark mode</span>
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.8 12.1A8.1 8.1 0 0 1 7.9 2.2a8 8 0 1 0 9.9 9.9Z" />
      </svg>
    </span>
  </button>;
}
