import type { Metadata } from 'next';
import Link from 'next/link';
import { projects, work } from '@/content/portfolio';
import { PortfolioPage } from '@/components/portfolio-page';
import { PhotoStack } from '@/components/photo-stack';
import { Story } from '@/components/story';

export const metadata: Metadata = { title: 'Work | Matthew Chan' };

export default function Work() {
  return <PortfolioPage currentPage="work">
    <header className="intro"><h1>work</h1></header>
    <ul className="work-list">{work.map((project) => {
      const external = project.href.startsWith('https:');
      return <li key={project.name}>
        <Link className="work-link" href={project.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <PhotoStack photos={project.photos} label={project.name.toLowerCase()} />
          <span className="work-copy"><span className="work-title">{project.name}<span className="link-arrow" aria-hidden="true">↗</span></span></span>
          <span className="work-date">{project.period || project.status}</span>
          <div className="work-description"><Story slug={project.story} /></div>
        </Link>
      </li>;
    })}</ul>
    <section className="work-projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <ul className="project-list">{projects.map(({ name, href, logo }) => {
        const content = <>
          {logo && <PhotoStack photos={[logo]} />}
          <span className="work-title">{name}</span>
        </>;
        return <li key={name}>
          {href
            ? <a className="work-link" href={href} target="_blank" rel="noreferrer">{content}</a>
            : <div className="work-link">{content}</div>}
        </li>;
      })}</ul>
    </section>
  </PortfolioPage>;
}
