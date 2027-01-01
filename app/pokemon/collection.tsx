'use client';

import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import Image from '@/components/portfolio-image';
import { collection, colors, type Card } from '@/content/pokemon';
import styles from './collection.module.css';

type Printing = Card & { src: string };
type Filter = 'All' | Card['color'];
const hues = Object.keys(colors) as Card['color'][];
const swatches: Filter[] = ['All', ...hues];
const sizes = '(max-width: 650px) calc(25vw - 18px), 137px';

function label(card: Card) {
  return [card.name, card.language, card.number, card.copies > 1 && `${card.copies} copies`].filter(Boolean).join(', ');
}

function Icon({ name }: { name: 'close' | 'previous' | 'next' | 'external' }) {
  const paths = {
    close: 'M6 6L18 18M6 18L18 6',
    previous: 'M15 5L8 12L15 19',
    next: 'M9 5L16 12L9 19',
    external: 'M5 19L18 6M6 6H18V18',
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>;
}

function Viewer({ cards, initial, origin, onClose }: {
  cards: Printing[];
  initial: number;
  origin: DOMRect;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initial);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const card = cards[index];
  const step = (direction: number) => setIndex(i => (i + direction + cards.length) % cards.length);

  useLayoutEffect(() => {
    dialog.current?.showModal();
    const target = stage.current;
    if (!target || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = target.getBoundingClientRect();
    const x = origin.left + origin.width / 2 - rect.left - rect.width / 2;
    const y = origin.top + origin.height / 2 - rect.top - rect.height / 2;
    target.animate([
      { transform: `translate(${x}px, ${y}px) scale(${origin.width / rect.width})` },
      { transform: 'none' },
    ], { duration: 440, easing: 'cubic-bezier(.2,.85,.2,1)' });
  }, [origin]);

  return <dialog className={styles.viewer} ref={dialog} aria-label="Card details" onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
    onKeyDown={event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        step(event.key === 'ArrowRight' ? 1 : -1);
      }
    }}>
    <button className={styles.close} aria-label="Close card" onClick={() => dialog.current?.close()}>
      <Icon name="close" />
    </button>
    <div className={styles.spread}>
      <div className={styles.detail}>
        <figure>
          <div className={styles.stage} ref={stage}
            onTouchStart={event => { startX.current = event.touches.length === 1 ? event.touches[0].clientX : null; }}
            onTouchEnd={event => {
              if (startX.current === null) return;
              const dx = event.changedTouches[0].clientX - startX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              startX.current = null;
            }}>
            <a key={card.id} className={styles.enlarged} data-landscape={card.id === 'luxray'}
              href={card.src} target="_blank" rel="noreferrer" aria-label={`Open full-size ${card.name}`}
              style={{ boxShadow: `0 2px 5px #0002, 0 18px 48px -12px ${colors[card.color]}55, 0 22px 34px -18px #0003` }}>
              <Image src={card.src} width={1080} height={1508} alt={label(card)} unoptimized loading="eager" />
            </a>
          </div>
          <figcaption aria-live="polite" aria-atomic="true">
            <div key={card.id} className={styles.caption}>
              <div>
                <h2>{card.name}</h2>
                <p>{card.set} · {card.number}</p>
                <p>{card.language} · {card.code}{card.copies > 1 && ` · ${card.copies} copies`}</p>
              </div>
              <div className={styles.value}>
                <a href={card.source} target="_blank" rel="noreferrer" title={`View price source · ${collection.priced}`}
                  aria-label={`$${card.usd.toFixed(2)} per card, view price source`}>
                  ${card.usd.toFixed(2)}<Icon name="external" />
                </a>
                <p>Est. USD{card.copies > 1 && ' each'}</p>
                <p>Ungraded</p>
              </div>
            </div>
          </figcaption>
        </figure>
        <div className={styles.controls}>
          <button aria-label="Previous card" onClick={() => step(-1)}><Icon name="previous" /></button>
          <span>{index + 1} / {cards.length}</span>
          <button aria-label="Next card" onClick={() => step(1)}><Icon name="next" /></button>
        </div>
      </div>
      <div className={styles.thumbnails} role="group" aria-label="Choose a card">
        {cards.map((item, i) => <button key={item.id} onClick={() => setIndex(i)}
          aria-label={item.name} aria-pressed={index === i}>
          <Image src={item.src} alt="" width={180} height={251} sizes="72px" />
        </button>)}
      </div>
    </div>
  </dialog>;
}

export function Collection({ cards }: { cards: Printing[] }) {
  const [filter, setFilter] = useState<Filter>('All');
  const [opened, setOpened] = useState<{ index: number; origin: DOMRect } | null>(null);
  const visible = filter === 'All' ? cards : cards.filter(card => card.color === filter);
  const count = visible.reduce((n, card) => n + card.copies, 0);

  function open(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    setOpened({ index, origin: event.currentTarget.getBoundingClientRect() });
  }

  return <div className={styles.collection} data-all={filter === 'All'}>
    <div className={styles.toolbar}>
      <p aria-live="polite">
        {filter !== 'All' && `${filter} · `}{count} cards
        {count !== visible.length && ` · ${visible.length} designs`}
      </p>
      <div role="group" aria-label="Filter by color" className={styles.palette}>
        {swatches.map(color => <button key={color} type="button" title={color === 'All' ? 'All colors' : color}
          aria-label={color === 'All' ? 'All colors' : color} aria-pressed={filter === color}
          onClick={() => setFilter(color === filter ? 'All' : color)}>
          {color === 'All' ? 'All' : <span className={color === 'Terastal / Rainbow' ? styles.rainbow : undefined}
            style={{ backgroundColor: colors[color] }} />}
        </button>)}
      </div>
    </div>
    <ul className={styles.grid} key={filter} aria-label="Pokémon cards">
      {visible.map((card, index) => <li key={card.id}>
        <a href={card.src} className={styles.tile} aria-label={label(card)} aria-haspopup="dialog"
          onClick={event => open(event, index)}>
          <Image src={card.src} alt={card.name} width={360} height={503} sizes={sizes}
            loading={index < 4 ? 'eager' : 'lazy'} />
          {card.copies > 1 && <span>×{card.copies}</span>}
        </a>
        <p className={styles.printLabel}>{label(card)} · <a href={card.source}>${card.usd.toFixed(2)}</a></p>
      </li>)}
    </ul>
    <p className={styles.note}>Estimated ungraded values in USD per card · {collection.priced}</p>
    {opened && <Viewer cards={visible} initial={opened.index} origin={opened.origin} onClose={() => setOpened(null)} />}
  </div>;
}
