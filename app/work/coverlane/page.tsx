import type { Metadata } from 'next';
import Link from 'next/link';
import { coverlane, links, projectVideos } from '@/content/portfolio';
import { Footer } from '@/components/footer';
import { Photo } from '@/components/photo';
import { Story } from '@/components/story';
import { Video } from '@/components/video';

export const metadata: Metadata = {
  title: 'Coverlane | Matthew Chan',
  description: 'I built Coverlane for web, iOS and Android and recruited 30+ Instagram cover artists, solo in 20 days.',
};

export default function Coverlane() {
  return <div className="page case-page">
    <a className="skip-link" href="#main">Skip to content</a>
    <Link className="back-link" href="/work" aria-label="Back to work"><span aria-hidden="true">‹</span></Link>
    <main id="main" className="coverlane-page">
      <header className="case-header coverlane-header">
        <h1>{coverlane.name}</h1>
        <fieldset className="coverlane-switch" aria-label="Coverlane screenshots">
          <label>
            <input type="radio" name="preview" value="app" aria-controls="coverlane-app" defaultChecked />
            <span>App</span>
          </label>
          <label>
            <input type="radio" name="preview" value="website" aria-controls="coverlane-website" />
            <span>Website</span>
          </label>
        </fieldset>
      </header>
      <div className="product-print coverlane-cover">
        <div id="coverlane-app" className="coverlane-preview">
          {coverlane.appScreens.map((photo) => <Photo key={photo.src} photo={photo} sizes="(max-width: 554px) 28vw, 135px" />)}
        </div>
        <div id="coverlane-website" className="coverlane-website">
          <Photo photo={coverlane.website} sizes="(max-width: 554px) calc(100vw - 64px), 482px" />
        </div>
      </div>
      <nav className="project-links" aria-label="Coverlane links">
        <a href={links.coverlane} target="_blank" rel="noreferrer">coverlane.app</a>
        <a href="#coverlane-video">Video</a>
        <a href={links.coverlanePlaylist} target="_blank" rel="noreferrer">Listen to Tony’s playlist</a>
      </nav>
      <figure className="case-cover" id="coverlane-video"><Video {...projectVideos.coverlane} /></figure>
      <ul className="coverlane-note"><Story slug={coverlane.note} as="li" /></ul>
    </main>
    <Footer />
  </div>;
}
