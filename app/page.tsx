import Image from '@/components/portfolio-image';
import Link from 'next/link';
import { selectedProjects } from '@/content/portfolio';
import { Story } from '@/components/story';
import { TokenActivity } from '@/components/token-activity';
import { readTokenActivity } from '@/lib/read-token-activity';
import fallback from '@/content/token-activity.json';
import { PortfolioPage } from '@/components/portfolio-page';

export const revalidate = 900;

export default async function Home() {
  const activity = await readTokenActivity({ next: { revalidate } }) ?? fallback;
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
    <TokenActivity initial={activity} />
  </PortfolioPage>;
}
