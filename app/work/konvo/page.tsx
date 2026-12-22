import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { links, projectVideos } from '@/content/portfolio';
import { photos } from '@/content/photos';
import { Story } from '@/components/story';
import { Footer } from '@/components/footer';
import { Video } from '@/components/video';
import { Photo } from '@/components/photo';
import { KonvoUpdates } from '@/components/konvo-updates';

export const metadata: Metadata = { title: 'Konvo | Matthew Chan', description: 'Instagram messages without the scrolling. Photos, decisions, and a few things I learned building Konvo.' };

export default function Konvo() {
  const cover = photos.konvoCover;
  return <div className="page case-page">
    <a className="skip-link" href="#main">Skip to content</a>
    <Link className="back-link" href="/work" aria-label="Back to work"><span aria-hidden="true">‹</span></Link>
    <main id="main">
      <figure className="case-product-cover">
        <a className="product-print" href={cover.src} aria-label={`Enlarge photo: ${cover.alt}`}>
          <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 554px) calc(100vw - 64px), 482px" loading="eager" />
        </a>
      </figure>
      <header className="case-header">
        <h1>Konvo</h1>
        <p className="case-meta">Founder, CEO · July 2026 → now</p>
        <nav className="project-links" aria-label="Konvo links">
          <a href={links.konvo} target="_blank" rel="noreferrer">konvoinstall.com</a>
          <a href={links.appStore} target="_blank" rel="noreferrer">App Store</a>
          <a href={links.googlePlay} target="_blank" rel="noreferrer">Google Play</a>
          <a href={links.chromeWebStore} target="_blank" rel="noreferrer">Chrome Web Store</a>
          <a href="#konvo-demo">Demo</a>
          <a href={links.source} target="_blank" rel="noreferrer">Source</a>
          <a href={links.starterStory} target="_blank" rel="noreferrer">Starter Story</a>
        </nav>
      </header>
      <div className="prose opening"><Story slug="konvo-short-intro" /></div>
      <figure className="case-cover" id="konvo-demo"><Video {...projectVideos.konvo} /></figure>
      <section className="case-role" aria-labelledby="konvo-role-heading">
        <h2 id="konvo-role-heading">My part</h2>
        <div className="prose"><Story slug="konvo-short-role" /></div>
      </section>
      <details className="case-summary reading-details">
        <summary>Why I built Konvo</summary>
        <div className="reading-content">
          <div className="prose"><Story slug="konvo-summary" /></div>
          <div className="case-mockups"><Photo photo={photos.konvoCutout} /></div>
          <Photo photo={photos.working} />
        </div>
      </details>
      <KonvoUpdates />
      <div className="case-end"><Link href="/work">← Back to work</Link></div>
    </main>
    <Footer />
  </div>;
}
