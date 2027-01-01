import { links, profile } from '@/content/portfolio';
import { ThemeToggle } from './theme-toggle';
import styles from './chrome.module.css';

const profiles = [
  ['github', 'GitHub'],
  ['linkedin', 'LinkedIn'],
  ['instagram', 'Instagram'],
  ['x', 'X (@matthewcychan)'],
] as const;

export function Footer() {
  const updated = new Date(profile.updatedISO).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  return <footer className={styles.footer} id="contact">
    <div className={styles.controls}>
      <nav aria-label="Contact and profiles">
        {profiles.map(([key, name]) => <a
          key={key} href={links[key]} aria-label={name} title={name} target="_blank" rel="noreferrer"
        >
          <svg width="16" height="16" fill="currentColor" aria-hidden="true">
            <use href={`/icons/social.svg#${key}`} />
          </svg>
        </a>)}
      </nav>
      <ThemeToggle />
    </div>
    <span className={styles.updated}>Updated <time dateTime={profile.updatedISO}>{updated}</time></span>
  </footer>;
}
