'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef } from 'react';
import styles from './chrome.module.css';

const sections = [
  ['about', 'About'],
  ['work', 'Work'],
  ['timeline', 'Timeline'],
  ['pokemon', 'Pokémon'],
] as const;

export type SitePage = 'home' | 'writing' | typeof sections[number][0];

export function SiteNav({ currentPage }: { currentPage: SitePage }) {
  const nav = useRef<HTMLElement>(null);
  const hovered = useRef<HTMLAnchorElement | null>(null);

  function highlight(animate: boolean) {
    const bar = nav.current;
    if (!bar) return;
    const link = bar.querySelector('a:focus-visible') ?? hovered.current ?? bar.querySelector('[aria-current]');
    bar.toggleAttribute('data-slide', animate && bar.hasAttribute('data-visible'));
    bar.toggleAttribute('data-visible', !!link);
    if (!link) return;

    const bounds = bar.getBoundingClientRect();
    const { top, right, bottom, left } = link.getBoundingClientRect();
    bar.style.setProperty('--pill-inset',
      `${top - bounds.top}px ${bounds.right - right}px ${bounds.bottom - bottom}px ${left - bounds.left}px`);
  }

  useLayoutEffect(() => {
    const bar = nav.current!;
    const observer = new ResizeObserver(() => highlight(false));
    // A font change can move a link without changing the width of the whole bar.
    observer.observe(bar);
    bar.querySelectorAll('a').forEach(link => observer.observe(link));
    highlight(false);
    bar.setAttribute('data-ready', '');
    return () => observer.disconnect();
  }, [currentPage]);

  return <nav
    className={styles.nav}
    aria-label="Main navigation"
    ref={nav}
    onPointerLeave={() => { hovered.current = null; highlight(true); }}
    onFocus={() => highlight(false)}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) highlight(false); }}
  >
    {sections.map(([page, label]) => <Link
      key={page}
      href={`/${page}`}
      aria-current={currentPage === page ? 'page' : undefined}
      onPointerEnter={event => {
        if (event.pointerType === 'touch') return;
        hovered.current = event.currentTarget;
        highlight(true);
      }}
    >{label}</Link>)}
  </nav>;
}
