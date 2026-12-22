import Link from 'next/link';
import Image from 'next/image';
import { photos } from '@/content/photos';
import { homeIntro, ageOverview, pokemonCollection } from '@/content/portfolio';
import { cardImage } from '@/lib/pokemon';
import { Photo } from '@/components/photo';
import { Story } from '@/components/story';
import { PortfolioPage } from '@/components/portfolio-page';

export default function Home() {
  return <PortfolioPage currentPage="home">
    <header className="intro">
      <div className="intro-profile">
        <Photo photo={photos.profile} sizes="176px" />
        <div className="intro-copy">
          <h1>HEY, I&apos;M MATTHEW CHAN</h1>
          <Story slug={homeIntro.story} />
        </div>
      </div>
      <section className="intro-project" aria-labelledby="intro-project-heading">
        <h2 id="intro-project-heading"><a href={homeIntro.href} target="_blank" rel="noreferrer">{homeIntro.label}</a></h2>
        <Story slug={homeIntro.projectStory} />
      </section>
    </header>
    <section className="home-section age-overview" aria-labelledby="age-overview-heading">
      <h2 id="age-overview-heading">so far:</h2>
      {ageOverview.map(({ age, story, format, closingStory }) => <section className="age-chapter" key={age} aria-labelledby={`age-${age}`}>
        <h3 id={`age-${age}`}>@{age}</h3>
        {format === 'lines' ? <div className="age-lines">
          <Story slug={story} />
          {closingStory && <div className="age-closing"><Story slug={closingStory} /></div>}
        </div> : <ul role="list"><Story slug={story} as="li" /></ul>}
      </section>)}
    </section>
    <section className="collection-preview" aria-labelledby="collection-heading">
      <Link href={pokemonCollection.href}>
        <div>
          <h2 id="collection-heading">{pokemonCollection.title}</h2>
          <p>{pokemonCollection.count} cards <span aria-hidden="true">→</span></p>
        </div>
        <div className="collection-fan" aria-hidden="true">
          {pokemonCollection.preview.map((id, index) => {
            const offset = index - (pokemonCollection.preview.length - 1) / 2;
            return <Image key={id} alt="" src={cardImage(id)} width={90} height={126} sizes="78px"
              style={{ rotate: `${offset * 6}deg`, translate: `${offset * 40}% ${offset ** 2 * 1.6}%` }} />;
          })}
        </div>
      </Link>
    </section>
  </PortfolioPage>;
}
