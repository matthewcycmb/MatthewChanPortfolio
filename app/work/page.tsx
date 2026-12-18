import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { projects, work } from '@/content/portfolio';
import { PortfolioPage } from '@/components/portfolio-page';
import { PhotoLink } from '@/components/photo';
import { PhotoStack } from '@/components/photo-stack';
import { Story } from '@/components/story';

export const metadata: Metadata = { title: 'Work | Matthew Chan' };

export default function Work() {
  return <PortfolioPage currentPage="work">
    <header className="intro"><h1>work</h1></header>
    <ul className="work-list">{work.map((project) => {
      const stack = <PhotoStack photos={project.photos} label={project.name.toLowerCase()} />;
      if (project.ticket) return <li key={project.name} id={project.id}>
        <PhotoLink className="work-link work-ticket" photo={project.ticket}>
          {stack}
          <span className="work-title">{project.name}</span>
          <span className="work-date">{project.period}</span>
          <span className="ticket-preview">
            <Image src={project.ticket.src} width={project.ticket.width} height={project.ticket.height} sizes="180px" alt="View ticket" />
          </span>
        </PhotoLink>
      </li>;
      const external = project.href.startsWith('https:');
      return <li key={project.name}>
        <Link className="work-link" href={project.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {stack}
          <span className="work-copy"><span className="work-title">{project.name}<span className="link-arrow" aria-hidden="true">↗</span></span></span>
          <span className="work-date">{project.period || project.status}</span>
          <div className="work-description"><Story slug={project.story} /></div>
        </Link>
      </li>;
    })}</ul>
    <section id="projects" className="work-projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <ul className="project-list">{projects.map(({ name, href, logo, story, period }) => {
        const content = <>
          {logo && <PhotoStack photos={[logo]} />}
          <span className="work-title">{name}</span>
          {period && <span className="work-date">{period}</span>}
          {story && <div className="work-description"><Story slug={story} /></div>}
        </>;
        return <li key={name}>
          {href
            ? <Link className="work-link" href={href}>{content}</Link>
            : <div className="work-link">{content}</div>}
        </li>;
      })}</ul>
    </section>
  </PortfolioPage>;
}
