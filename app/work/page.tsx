import type { Metadata } from 'next';
import Image from '@/components/portfolio-image';
import Link from 'next/link';
import { projects, work } from '@/content/portfolio';
import type { PortfolioPhoto } from '@/content/photos';
import { PortfolioPage } from '@/components/portfolio-page';
import { PhotoLink } from '@/components/photo';
import { PhotoStack } from '@/components/photo-stack';
import { Story } from '@/components/story';

export const metadata: Metadata = { title: 'Work | Matthew Chan' };

function workLinkClass(photo?: PortfolioPhoto) {
  return photo && photo.width === photo.height ? 'work-link square-logo' : 'work-link';
}

export default function Work() {
  return <PortfolioPage currentPage="work">
    <header className="intro"><h1>Work</h1></header>
    <ul className="work-list">{work.map((project) => {
      const stack = <PhotoStack photos={project.photos} label={project.name.toLowerCase()} />;
      if (project.ticket) return <li key={project.name} id={project.id} className="work-link work-ticket">
        {stack}
        <a className="work-title" href={project.href} target="_blank" rel="noreferrer">{project.name}</a>
        <span className="work-date">{project.period}</span>
        <PhotoLink className="ticket-preview" photo={project.ticket}>
          <Image src={project.ticket.src} width={project.ticket.width} height={project.ticket.height} sizes="180px" alt="View ticket" />
        </PhotoLink>
      </li>;
      const external = project.href.startsWith('https:');
      return <li key={project.name}>
        <Link className={workLinkClass(project.photos[0])} href={project.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {stack}
          <span className="work-copy"><span className="work-title">{project.name}<span className="link-arrow" aria-hidden="true">↗</span></span></span>
          <span className="work-date">{project.period || project.status}</span>
          <div className="work-description"><Story slug={project.story} /></div>
        </Link>
      </li>;
    })}</ul>
    <section id="projects" className="work-projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <ul className="project-list">{projects.map(({ name, href, logo, story, period }) => <li key={name}>
        <Link className={workLinkClass(logo)} href={href}>
          <PhotoStack photos={[logo]} />
          <span className="work-title">{name}</span>
          <span className="work-date">{period}</span>
          <div className="work-description"><Story slug={story} /></div>
        </Link>
      </li>)}</ul>
    </section>
  </PortfolioPage>;
}
