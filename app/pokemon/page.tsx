import type { Metadata } from 'next';
import { PortfolioPage } from '@/components/portfolio-page';
import { cards, collection } from '@/content/pokemon';
import { cardImage } from '@/lib/pokemon';
import { Collection } from './collection';

export const metadata: Metadata = {
  title: `${collection.title} | Matthew Chan`,
  description: 'Browse my Pokémon cards by color, with the artwork, language and collector number for each one.',
};

export default function Pokemon() {
  return <PortfolioPage currentPage="pokemon">
    <header className="intro"><h1>{collection.title}</h1></header>
    <Collection cards={cards.map(card => ({ ...card, src: cardImage(card.id) }))} />
  </PortfolioPage>;
}
