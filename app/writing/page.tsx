import type { Metadata } from 'next';
import { PortfolioPage } from '@/components/portfolio-page';
import { WritingList } from '@/components/writing-list';

export const metadata: Metadata = { title: 'Writing | Matthew Chan' };

export default function Writing() {
  return <PortfolioPage currentPage="writing">
    <h1>Writing</h1>
    <WritingList />
  </PortfolioPage>;
}
