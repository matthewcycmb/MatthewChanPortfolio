import Image from '@/components/portfolio-image';
import Link from 'next/link';
import { selectedProjects } from '@/content/portfolio';
import { Story } from '@/components/story';
import { PortfolioPage } from '@/components/portfolio-page';

export default function Home() {
  return <PortfolioPage currentPage="home">
    <div className="profile-intro">
      <Story slug="profile" />
    </div>
    <section className="profile-projects" aria-labelledby="projects">
      <h2 id="projects">Selected projects</h2>
      <ul role="list">
        {selectedProjects.map(({ name, href, icon, story }) => <li key={name}>
          <Image src={icon.src} alt="" width={14} height={14} />
          {href.startsWith('https:')
            ? <a href={href} target="_blank" rel="noreferrer">{name}</a>
            : <Link href={href}>{name}</Link>}
          <Story slug={story} />
        </li>)}
      </ul>
    </section>
  </PortfolioPage>;
}
