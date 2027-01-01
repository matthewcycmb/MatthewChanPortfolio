import { photos, onboardingScreens, type PortfolioPhoto } from './photos';
export { collection as pokemonCollection } from './pokemon';

export const profile = {
  name: 'Matthew Chan', age: 16, schoolYear: 'Grade 11', location: 'Vancouver, Canada',
  graduation: '2028', updated: 'January 1, 2027', updatedISO: '2027-01-01',
  intro: 'Hello, I’m Matthew, a Grade 11 student at Crimson Global Academy. Outside of building things, I enjoy playing tennis, pickleball, watching Korean dramas with my mom and watching YouTube.',
};

export const links = {
  appStore: 'https://apps.apple.com/us/app/konvo-dms-only/id6794756261',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.matthewchan.konvo',
  chromeWebStore: 'https://chromewebstore.google.com/detail/konvo-dms-only/idgmjfcejigebpealmimgjebhfnfjcnj',
  konvo: 'https://konvoinstall.com',
  coverlane: 'https://coverlane.app/',
  coverlanePlaylist: 'https://coverlane.app/playlist/artist/tkwngroove',
  starterStory: 'https://www.starterstory.com/stories/konvoinstall-com',
  github: 'https://github.com/matthewcycmb',
  source: 'https://github.com/matthewcycmb/konvo/tree/shipaton-2026-v1.9.0',
  sourceReadme: 'https://github.com/matthewcycmb/konvo/tree/shipaton-2026-v1.9.0#how-it-works',
  paywallSource: 'https://github.com/matthewcycmb/konvo/tree/shipaton-2026-v1.9.0#what-broke-and-what-changed',
  paywallTest: 'https://github.com/matthewcycmb/konvo/blob/shipaton-2026-v1.9.0/wrapper/test/test_cage.js',
  linkedin: 'https://www.linkedin.com/in/matthew-chan-12546339b/',
  instagram: 'https://www.instagram.com/matthewasherelol/',
  x: 'https://x.com/matthewcychan',
  hallOfHacks: 'https://hallofhackss.com/',
  hallOfHacksFeed: 'https://hallofhackss.com/feed',
  hallOfHacksReel: 'https://www.instagram.com/reel/DZi9egTviPh/',
  hallOfHacksReelEmbed: 'https://www.instagram.com/p/DZi9egTviPh/embed/',
  hallOfHacksFollowUpReel: 'https://www.instagram.com/reel/DZoXfgOOJrI/',
  roblox: 'https://www.roblox.com/communities/32929438/bgc#!/about',
  devpost: 'https://devpost.com/software/konvo-dm-s-only',
  hackathonResult: 'https://blog.techto.org/p/500k-users-7m-raised-both-were-in-the-room',
  hackathonEvent: 'https://luma.com/techto-hackaton-web-summit-may-10-2026',
};

export const projectVideos = {
  konvo: {
    id: 'aq84DJg2bcY',
    title: 'Matthew demonstrates Konvo: DMs Only, 2 minutes 18 seconds',
    label: 'Watch the Konvo demo on YouTube',
  },
  coverlane: {
    id: 'uVlyv4DnY5w',
    title: 'Coverlane | I built the next Spotify.',
    label: 'Watch the Coverlane video on YouTube',
  },
};

export const onboardingGallery = {
  href: '/work/konvo/onboarding',
  backHref: '/work/konvo#update-october-16-18-2026',
  label: 'View onboarding screens',
  title: 'Onboarding',
  period: 'October 2026',
  story: 'konvo-onboarding-gallery',
  screens: onboardingScreens,
  previewPhotos: onboardingScreens.filter((photo) => ['welcome', 'compare', 'paywall-video'].includes(photo.id)),
};

export const ageOverview = [
  { age: 12, story: 'overview-age-12', format: 'list' },
  { age: 15, story: 'overview-age-15', format: 'list' },
  { age: 16, story: 'overview-age-16', format: 'lines', closingStory: 'overview-age-16-closing' },
];

export const work = [
  { name: "Konvo: DM's Only (40K+ downloads, 5M+ views)", period: 'Jul 2026 → now', status: 'IOS & Android', story: 'work-konvo', href: '/work/konvo', photos: [photos.konvoIcon] },
  { name: '@matthewasherelol (12.8K+ Followers, 10.2M+ views)', period: 'Sep 2025 → now', status: 'Videos about Konvo, my hackathon journey and my story', story: 'work-instagram', href: links.instagram, photos: [photos.instagramLogo] },
  { id: 'yc-startup-school', name: 'Accepted to YC Startup School', href: 'https://www.ycombinator.com/', period: 'London, UK · February 6, 2027', photos: [photos.ycLogo], ticket: photos.ycTicket },
];

export const coverlane = {
  name: 'Coverlane',
  href: '/work/coverlane',
  note: 'coverlane-note',
  appScreens: [photos.coverlaneProfile, photos.coverlanePlaylist, photos.coverlanePlayer],
  website: photos.coverlaneWebsite,
};

export const projects = [
  { name: `${coverlane.name} (30+ Creators, 400K+ Followers)`, href: coverlane.href, period: 'Nov 2026 → Present', logo: photos.coverlane, story: 'work-coverlane' },
  { name: 'Hall of Hacks (20K+ visits, 250K+ organic views)', href: '/work/hall-of-hacks', period: 'Jun → Jul 2026', logo: photos.hallOfHacksIcon, story: 'work-hall-of-hacks' },
];

export const selectedProjects = [
  { name: 'Konvo', href: '/work/konvo', icon: photos.konvoIcon, story: 'profile-konvo' },
  { name: coverlane.name, href: coverlane.href, icon: photos.coverlane, story: 'profile-coverlane' },
  { name: 'Hall of Hacks', href: '/work/hall-of-hacks', icon: photos.hallOfHacksIcon, story: 'profile-hall-of-hacks' },
  { name: 'matthewasherelol', href: links.instagram, icon: photos.instagramLogo, story: 'profile-instagram' },
];

export const hallOfHacksJournal = {
  title: 'Hall of Hacks',
  role: 'Founder, CEO',
  period: 'June–July 2026',
  cover: photos.hallOfHacksLogo,
};

export type TimelineEntry = {
  id: string;
  period: string;
  title: string;
  story: string;
  more?: string;
  media?: { photo: PortfolioPhoto; label: string }[];
  href?: string;
  label?: string;
};

export const timeline: TimelineEntry[] = [
  { id: 'roblox', period: 'Sep 2023', title: 'Made and sold my first Roblox items', story: 'timeline-roblox', more: 'roblox-more', media: [{ photo: photos.redPumpkin, label: 'Azazel' }, { photo: photos.bluePumpkin, label: 'Leviathan' }], href: links.roblox, label: 'My Roblox group' },
  { id: 'content', period: 'Jul 2025', title: 'Discovered content creation', story: 'timeline-content', more: 'timeline-more-content', media: [{ photo: photos.earlyInstagram, label: 'My early Instagram account' }], href: links.instagram, label: 'My Instagram' },
  { id: 'coding', period: 'Jan 2026', title: 'Discovered AI coding', story: 'timeline-coding', more: 'timeline-more-coding' },
  { id: 'strive', period: 'Feb 2026', title: '2nd Place - Strive Business Case Competition', story: 'timeline-strive' },
  { id: 'reef-defenders', period: 'Mar 2026', title: '1st Place - Games4Change at the University of Hong Kong', story: 'timeline-reef-defenders' },
  { id: 'hackathon', period: 'May 2026', title: '1st Place - TechTO × Althra Hackathon', story: 'timeline-hackathon', more: 'timeline-more-hackathon', media: [{ photo: photos.techtoHackathon, label: 'I built Smii. Julia Sung led the pitch.' }], href: links.hackathonResult, label: 'The organizer’s recap' },
  { id: 'hall-of-hacks', period: 'Jun 2026', title: 'Launched my first software product', story: 'timeline-hall-of-hacks', more: 'timeline-more-hall-of-hacks', media: [{ photo: photos.hallOfHacksLogo, label: 'Hall of Hacks' }], href: '/work/hall-of-hacks', label: 'The full Hall of Hacks story' },
  { id: 'investify', period: 'Jul 2026', title: '2nd runner up - HKU YBP Case Competition', story: 'timeline-investify', media: [{ photo: photos.investify, label: 'Presenting Investify at HKU' }] },
  { id: 'konvo', period: 'Sep 2026', title: 'Launched my first mobile app', story: 'timeline-konvo', more: 'timeline-more-konvo', media: [{ photo: photos.konvoAppStoreTimeline, label: 'App Store' }], href: '/work/konvo', label: 'The full Konvo story' },
  { id: 'konvo-android', period: 'Dec 2026', title: 'Launched Konvo on Android', story: 'timeline-konvo-android' },
];
