import type { ReactNode } from 'react';
import Link from 'next/link';
import { profile } from '@/content/portfolio';
import { Footer } from '@/components/footer';
import { SiteNav, type SitePage } from '@/components/site-nav';

export function PortfolioPage({ children, currentPage }: { children: ReactNode; currentPage: SitePage }) {
  return <div className="home-shell" data-page={currentPage}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="home-header">
      {currentPage === 'home'
        ? <h1 className="site-name">{profile.name}</h1>
        : <Link className="site-name" href="/">{profile.name}</Link>}
      <SiteNav currentPage={currentPage} />
    </header>
    <main id="main" className="home-page">{children}</main>
    <Footer />
  </div>;
}
