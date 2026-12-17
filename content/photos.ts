// Public, reviewed copies only. Never point these at private originals.
export type PortfolioPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  fit?: 'cover' | 'contain';
  position?: string;
};

const konvoScreens = {
  alt: 'Konvo’s demo inbox, the Instagram block screen and the five-minute unlock slider with “Call someone” selected.',
  width: 2250, height: 1500, fit: 'contain',
} as const;

export const photos = {
  profile: { src: '/images/matthew-chan.webp', alt: 'Portrait of Matthew Chan', width: 800, height: 800 },
  coverlane: { src: '/images/coverlane.webp', alt: 'Coverlane logo', width: 1024, height: 1024 },
  konvoCover: { ...konvoScreens, src: '/images/konvo-cover-dec-2026.webp' },
  konvoCutout: { ...konvoScreens, src: '/images/konvo-phones-dec-2026.webp' },
  instagramSelfie: { src: '/images/matthew-instagram-selfie.webp', alt: 'Matthew taking a close-up selfie, wearing round glasses and a white shirt.', width: 900, height: 1200, position: '50% 72%' },
  konvo: { src: '/images/konvo-inbox-redacted.webp', alt: 'Konvo’s earlier inbox with account and conversation details redacted.', width: 600, height: 1301, caption: 'Earlier build from my submission. Account and conversation details redacted.', fit: 'contain' },
  konvoAppStoreTimeline: { src: '/images/konvo-app-store-timeline.webp', alt: 'Konvo: DMs Only App Store listing with its blue icon and Reduce Screen Time subtitle.', width: 1092, height: 534, caption: 'Konvo on the App Store.', fit: 'contain' },
  matthew: { src: '/images/matthew-wide.webp', alt: 'Matthew Chan wearing glasses and a black shirt.', width: 430, height: 485, caption: 'A photo from my Konvo submission.' },
  julyHongKong: { src: '/images/konvo-july-hong-kong.webp', alt: 'Two friends sitting together on a bus in Hong Kong.', width: 1170, height: 851, caption: 'Hanging out in Hong Kong.' },
  working: { src: '/images/konvo-working.webp', alt: 'Matthew working on his laptop while sitting on a bed.', width: 756, height: 972, caption: 'Working on my laptop.', fit: 'contain' },
  acceptance: { src: '/images/konvo-acceptance.webp', alt: 'An acceptance message reading that Konvo: DMs Only has been approved for distribution.', width: 1665, height: 944, caption: 'Accepted to the App Store.', fit: 'contain' },
  appStoreScreenshots: { src: '/images/konvo-app-store-screenshots.webp', alt: 'Four Konvo App Store preview images showing messages, hidden Feed, Explore and Reels, and a timed Instagram unlock.', width: 2280, height: 1170, caption: 'My App Store screenshots.', fit: 'contain' },
  appStoreListing: { src: '/images/konvo-app-store-listing.webp', alt: 'Konvo: DMs Only on the App Store, showing the app icon, version 1.9.0 and preview screenshots.', width: 1170, height: 2532, caption: 'Konvo on the App Store, version 1.9.0.', fit: 'contain' },
  appStoreBanner: { src: '/images/konvo-app-store-banner.webp', alt: 'Konvo: DMs Only on the App Store, with its blue app icon, Reduce Screen Time subtitle and listing details.', width: 1800, height: 608 },
  appStorePanel1: { src: '/images/konvo-app-store-panel-1.webp', alt: 'Konvo App Store artwork: Instagram. Just the DMs.', width: 720, height: 1564 },
  appStorePanel2: { src: '/images/konvo-app-store-panel-2.webp', alt: 'Konvo App Store artwork: Your messages work like normal.', width: 720, height: 1564 },
  appStorePanel3: { src: '/images/konvo-app-store-panel-3.webp', alt: 'Konvo App Store artwork: No feed. No Explore. No Reels.', width: 720, height: 1564 },
  appStorePanel4: { src: '/images/konvo-app-store-panel-4.webp', alt: 'Konvo App Store artwork: Post when you need to.', width: 720, height: 1564 },
  apiPrototype: { src: '/images/konvo-api-prototype.webp', alt: 'The early Instamessages prototype, with reply windows and waiting-for-message notices. Usernames are hidden.', width: 430, height: 416, caption: 'My first version using Instagram’s API. Usernames hidden.' },
  linkedinLaunch: { src: '/images/konvo-linkedin-launch.webp', alt: 'Matthew’s LinkedIn launch post showing Konvo and the App Store listing. Test-account details are hidden.', width: 1112, height: 876, caption: 'My LinkedIn launch post.' },
  konvoMarketingReel: { src: '/images/konvo-reel-2-1m.jpg', alt: 'Matthew’s Konvo Reel thumbnail with a displayed view count of 2.1M.', width: 391, height: 659, caption: 'My Konvo Reel, showing 2.1M views.' },
  launchPhoto: { src: '/images/konvo-launch-photo.webp', alt: 'Matthew wearing a mask on a plane, with Konvo and its App Store listing above him. Test-account details are hidden.', width: 1536, height: 2048, caption: 'The photo I used for the launch.' },
  septemberResults: { src: '/images/konvo-september-results.webp', alt: 'RevenueCat shows $1,066 with Last 28 days selected; App Store Connect shows 1.5K first-time downloads.', width: 614, height: 167, caption: 'September 21, 2026. RevenueCat’s 28-day view in USD and App Store downloads.' },
  redPumpkin: { src: '/images/pumpkin-red.webp', alt: 'Azazel, a red pumpkin accessory from my Roblox group.', width: 420, height: 420, caption: 'Azazel', fit: 'contain' },
  bluePumpkin: { src: '/images/pumpkin-blue.webp', alt: 'Leviathan, a blue pumpkin accessory from my Roblox group.', width: 420, height: 420, caption: 'Leviathan', fit: 'contain' },
  hallOfHacks: { src: '/images/hall-of-hacks.webp', alt: 'Hall of Hacks’ browsing feed of hackathon projects.', width: 1200, height: 750, caption: 'The browsing preview from the Hall of Hacks website.' },
  hallOfHacksDatabase: { src: '/images/hall-of-hacks-database.webp', alt: 'Hall of Hacks database with winning project cards, a search field, categories and hackathon filters.', width: 1440, height: 1000, caption: 'Browsing the database. September 30, 2026.' },
  hallOfHacksHealth: { src: '/images/hall-of-hacks-health.webp', alt: 'Hall of Hacks with the Health category selected, showing projects including The Unspillable, Plant Hopper and ARchemy.', width: 1440, height: 1000, caption: 'Filtering projects by category. September 30, 2026.' },
  hallOfHacksLogo: { src: '/images/hall-of-hacks-logo.webp', alt: 'Hall of Hacks name beside a yellow pixel crocodile logo on black.', width: 900, height: 600, caption: 'Hall of Hacks', fit: 'contain' },
  techtoHackathon: { src: '/images/techto-althra-hackathon.webp', alt: 'Group photo at the TechTO × Althra hackathon, in front of a yellow TechTO banner.', width: 1170, height: 844, caption: 'TechTO × Althra hackathon', fit: 'contain' },
  earlyInstagram: { src: '/images/instagram-early-account.webp', alt: 'Matthew’s early Instagram profile, showing 8 posts and 26 followers.', width: 622, height: 432, caption: 'My early Instagram account', fit: 'contain' },
} satisfies Record<string, PortfolioPhoto>;

// All supplied onboarding screens and variations, in the source gallery order.
// Matthew authorized the visible names and chat previews on October 22, 2026.
export type OnboardingScreen = PortfolioPhoto & { id: string };
export const onboardingScreens: OnboardingScreen[] = [
  {"id": "welcome", "src": "/images/konvo-onboarding/build-290/welcome.jpg", "alt": "Konvo onboarding: Same Instagram, no distractions.", "width": 585, "height": 1266, "caption": "Same Instagram, no distractions"},
  {"id": "compare", "src": "/images/konvo-onboarding/build-290/compare.jpg", "alt": "Konvo onboarding: Before & after.", "width": 585, "height": 1266, "caption": "Before & after"},
  {"id": "meet-kip", "src": "/images/konvo-onboarding/build-290/meet-kip.jpg", "alt": "Konvo onboarding: Meet Matthew.", "width": 585, "height": 1266, "caption": "Meet Matthew"},
  {"id": "promise", "src": "/images/konvo-onboarding/build-290/promise.jpg", "alt": "Konvo onboarding: Keep you close.", "width": 585, "height": 1266, "caption": "Keep you close"},
  {"id": "name", "src": "/images/konvo-onboarding/build-290/name.jpg", "alt": "Konvo onboarding: Your name.", "width": 585, "height": 1266, "caption": "Your name"},
  {"id": "personal-welcome", "src": "/images/konvo-onboarding/build-290/personal-welcome.jpg", "alt": "Konvo onboarding: A personal welcome.", "width": 585, "height": 1266, "caption": "A personal welcome"},
  {"id": "goal", "src": "/images/konvo-onboarding/build-290/goal.jpg", "alt": "Konvo onboarding: What matters most.", "width": 585, "height": 1266, "caption": "What matters most"},
  {"id": "goal-response", "src": "/images/konvo-onboarding/build-290/goal-response.jpg", "alt": "Konvo onboarding: Your goal, understood.", "width": 585, "height": 1266, "caption": "Your goal, understood"},
  {"id": "age", "src": "/images/konvo-onboarding/build-290/age.jpg", "alt": "Konvo onboarding: Your age.", "width": 585, "height": 1266, "caption": "Your age"},
  {"id": "age-response", "src": "/images/konvo-onboarding/build-290/age-response.jpg", "alt": "Konvo onboarding: Your age, understood.", "width": 585, "height": 1266, "caption": "Your age, understood"},
  {"id": "time", "src": "/images/konvo-onboarding/build-290/time.jpg", "alt": "Konvo onboarding: Instagram each day.", "width": 585, "height": 1266, "caption": "Instagram each day"},
  {"id": "time-response", "src": "/images/konvo-onboarding/build-290/time-response.jpg", "alt": "Konvo onboarding: Scrolling or connection?", "width": 585, "height": 1266, "caption": "Scrolling or connection?"},
  {"id": "messaging", "src": "/images/konvo-onboarding/build-290/messaging.jpg", "alt": "Konvo onboarding: Time for conversations.", "width": 585, "height": 1266, "caption": "Time for conversations"},
  {"id": "messaging-response", "src": "/images/konvo-onboarding/build-290/messaging-response.jpg", "alt": "Konvo onboarding: Keep the connection.", "width": 585, "height": 1266, "caption": "Keep the connection"},
  {"id": "analysis", "src": "/images/konvo-onboarding/build-290/analysis.jpg", "alt": "Konvo onboarding: Reviewing your responses.", "width": 585, "height": 1266, "caption": "Reviewing your responses"},
  {"id": "perspective", "src": "/images/konvo-onboarding/build-290/perspective.jpg", "alt": "Konvo onboarding: You’re not alone.", "width": 585, "height": 1266, "caption": "You’re not alone"},
  {"id": "weeks", "src": "/images/konvo-onboarding/build-290/weeks.jpg", "alt": "Konvo onboarding: Your life in weeks.", "width": 585, "height": 1266, "caption": "Your life in weeks"},
  {"id": "percent", "src": "/images/konvo-onboarding/build-290/percent.jpg", "alt": "Konvo onboarding: Minutes lost to scrolling.", "width": 585, "height": 1266, "caption": "Minutes lost to scrolling"},
  {"id": "chart", "src": "/images/konvo-onboarding/build-290/chart.jpg", "alt": "Konvo onboarding: Keep the connection.", "width": 585, "height": 1266, "caption": "Keep the connection"},
  {"id": "regain", "src": "/images/konvo-onboarding/build-290/regain.jpg", "alt": "Konvo onboarding: Time you could regain.", "width": 585, "height": 1266, "caption": "Time you could regain"},
  {"id": "summary", "src": "/images/konvo-onboarding/build-290/summary.jpg", "alt": "Konvo onboarding: Your personal plan.", "width": 585, "height": 1266, "caption": "Your personal plan"},
  {"id": "trial-milestone", "src": "/images/konvo-onboarding/build-290/trial-milestone.jpg", "alt": "Konvo onboarding: Your first step.", "width": 585, "height": 1266, "caption": "Your first step"},
  {"id": "community", "src": "/images/konvo-onboarding/build-290/community.jpg", "alt": "Konvo onboarding: People like you.", "width": 585, "height": 1266, "caption": "People like you"},
  {"id": "connect", "src": "/images/konvo-onboarding/build-290/connect.jpg", "alt": "Konvo onboarding: Link Instagram.", "width": 585, "height": 1266, "caption": "Link Instagram"},
  {"id": "connected", "src": "/images/konvo-onboarding/build-290/connected.jpg", "alt": "Konvo onboarding: Instagram connected.", "width": 585, "height": 1266, "caption": "Instagram connected"},
  {"id": "inbox-controls", "src": "/images/konvo-onboarding/build-290/inbox-controls.jpg", "alt": "Konvo onboarding: Set up your inbox.", "width": 585, "height": 1266, "caption": "Set up your inbox"},
  {"id": "activate", "src": "/images/konvo-onboarding/build-290/activate.jpg", "alt": "Konvo onboarding: Preparing your space.", "width": 585, "height": 1266, "caption": "Preparing your space"},
  {"id": "inbox-showcase", "src": "/images/konvo-onboarding/build-290/inbox-showcase.jpg", "alt": "Konvo onboarding: Your DMs are ready.", "width": 585, "height": 1266, "caption": "Your DMs are ready."},
  {"id": "feature-table", "src": "/images/konvo-onboarding/build-290/feature-table.jpg", "alt": "Konvo onboarding: Are you ready to quit scrolling?", "width": 585, "height": 1266, "caption": "Are you ready to quit scrolling?"},
  {"id": "trial-journey-intro", "src": "/images/konvo-onboarding/build-290/trial-journey-intro.jpg", "alt": "Konvo onboarding: We want you to try Konvo.", "width": 585, "height": 1266, "caption": "We want you to try Konvo"},
  {"id": "trial-journey-reminder", "src": "/images/konvo-onboarding/build-290/trial-journey-reminder.jpg", "alt": "Konvo onboarding: You’ll get a reminder.", "width": 585, "height": 1266, "caption": "You’ll get a reminder"},
  {"id": "paywall-video", "src": "/images/konvo-onboarding/build-290/paywall-video.jpg", "alt": "Konvo onboarding: Timeline · 3-day annual trial + weekly.", "width": 585, "height": 1266, "caption": "Timeline · 3-day annual trial + weekly"},
  {"id": "trial-started", "src": "/images/konvo-onboarding/build-290/trial-started.jpg", "alt": "Konvo onboarding: Your free trial has started!", "width": 585, "height": 1266, "caption": "Your free trial has started!"},
  {"id": "permission", "src": "/images/konvo-onboarding/build-290/permission.jpg", "alt": "Konvo onboarding: Connect Konvo to Screen Time.", "width": 585, "height": 1266, "caption": "Connect Konvo to Screen Time"},
  {"id": "choose", "src": "/images/konvo-onboarding/build-290/choose.jpg", "alt": "Konvo onboarding: Select Instagram.", "width": 585, "height": 1266, "caption": "Select Instagram"},
  {"id": "notify", "src": "/images/konvo-onboarding/build-290/notify.jpg", "alt": "Konvo onboarding: Enable message notifications.", "width": 585, "height": 1266, "caption": "Enable message notifications"},
  {"id": "inbox-milestone", "src": "/images/konvo-onboarding/build-290/inbox-milestone.jpg", "alt": "Konvo onboarding: Your inbox is now ready.", "width": 585, "height": 1266, "caption": "Your inbox is now ready"},
  {"id": "timeline-design-trial", "src": "/images/konvo-onboarding/build-290/timeline-design-trial.jpg", "alt": "Konvo onboarding: Design your Trial experience · Page 42 duplicate.", "width": 585, "height": 1266, "caption": "Design your Trial experience · Page 42 duplicate"},
  {"id": "timeline-trial-choices", "src": "/images/konvo-onboarding/build-290/timeline-trial-choices.jpg", "alt": "Konvo onboarding: Design your Trial experience · Stacked choices.", "width": 585, "height": 1266, "caption": "Design your Trial experience · Stacked choices"},
  {"id": "timeline-price-per-week", "src": "/images/konvo-onboarding/build-290/timeline-price-per-week.jpg", "alt": "Konvo onboarding: Design your Trial experience · Weekly price framing.", "width": 585, "height": 1266, "caption": "Design your Trial experience · Weekly price framing"},
  {"id": "timeline-outline-trial", "src": "/images/konvo-onboarding/build-290/timeline-outline-trial.jpg", "alt": "Konvo onboarding: Design your Trial experience · Outlined timeline.", "width": 585, "height": 1266, "caption": "Design your Trial experience · Outlined timeline"},
  {"id": "timeline-native-graphics", "src": "/images/konvo-onboarding/build-290/timeline-native-graphics.jpg", "alt": "Konvo onboarding: Design your Trial experience · Cal AI timeline graphics.", "width": 585, "height": 1266, "caption": "Design your Trial experience · Cal AI timeline graphics"},
  {"id": "timeline-monochrome", "src": "/images/konvo-onboarding/build-290/timeline-monochrome.jpg", "alt": "Konvo onboarding: Design your Trial experience · Black and white.", "width": 585, "height": 1266, "caption": "Design your Trial experience · Black and white"},
  {"id": "timeline-billed-total", "src": "/images/konvo-onboarding/build-290/timeline-billed-total.jpg", "alt": "Konvo onboarding: Page 54 copy · Monthly and yearly pricing.", "width": 585, "height": 1266, "caption": "Page 54 copy · Monthly and yearly pricing"},
  {"id": "timeline-focus-headline", "src": "/images/konvo-onboarding/build-290/timeline-focus-headline.jpg", "alt": "Konvo onboarding: Matthew, your Focus · Starts Today. · Timeline.", "width": 585, "height": 1266, "caption": "Matthew, your Focus · Starts Today. · Timeline"},
  {"id": "timeline-free-trial-headline", "src": "/images/konvo-onboarding/build-290/timeline-free-trial-headline.jpg", "alt": "Konvo onboarding: Start your 3-day FREE · trial to continue · Timeline.", "width": 585, "height": 1266, "caption": "Start your 3-day FREE · trial to continue · Timeline"},
  {"id": "timeline-personal-trial-headline", "src": "/images/konvo-onboarding/build-290/timeline-personal-trial-headline.jpg", "alt": "Konvo onboarding: Matthew, start your 3-day · FREE trial to continue · Timeline.", "width": 585, "height": 1266, "caption": "Matthew, start your 3-day · FREE trial to continue · Timeline"},
  {"id": "timeline-design-trial-headline", "src": "/images/konvo-onboarding/build-290/timeline-design-trial-headline.jpg", "alt": "Konvo onboarding: Design your Trial experience · Timeline.", "width": 585, "height": 1266, "caption": "Design your Trial experience · Timeline"},
  {"id": "timeline-instagram-dms-headline", "src": "/images/konvo-onboarding/build-290/timeline-instagram-dms-headline.jpg", "alt": "Konvo onboarding: Keep your Instagram DMs · Timeline.", "width": 585, "height": 1266, "caption": "Keep your Instagram DMs · Timeline"},
  {"id": "student-offer", "src": "/images/konvo-onboarding/build-290/student-offer.png", "alt": "Konvo onboarding: Are you a student? Get 3 months for free.", "width": 390, "height": 844, "caption": "Are you a student? Get 3 months for free"},
  {"id": "student-email", "src": "/images/konvo-onboarding/build-290/student-email.png", "alt": "Konvo onboarding: Enter your Student Email.", "width": 390, "height": 844, "caption": "Enter your Student Email"},
  {"id": "student-confirmed", "src": "/images/konvo-onboarding/build-290/student-confirmed.png", "alt": "Konvo onboarding: Your 3 free months start today.", "width": 390, "height": 844, "caption": "Your 3 free months start today"},
  {"id": "student-notifications", "src": "/images/konvo-onboarding/build-290/student-notifications.png", "alt": "Konvo onboarding: Enable message notifications?", "width": 390, "height": 844, "caption": "Enable message notifications?"},
  {"id": "student-expired", "src": "/images/konvo-onboarding/build-290/student-expired.jpg", "alt": "Konvo onboarding: After 3 months · Choose a plan.", "width": 585, "height": 1266, "caption": "After 3 months · Choose a plan"},
  {"id": "student-email-verification-parked", "src": "/images/konvo-onboarding/build-290/student-email-verification-parked.jpg", "alt": "Konvo onboarding: Enter your Student Email · Verification flow.", "width": 585, "height": 1266, "caption": "Enter your Student Email · Verification flow"},
  {"id": "student-verify", "src": "/images/konvo-onboarding/build-290/student-verify.jpg", "alt": "Konvo onboarding: Check your School Email.", "width": 585, "height": 1266, "caption": "Check your School Email"},
  {"id": "message-notifications-onboarding", "src": "/images/konvo-onboarding/build-290/message-notifications-onboarding.jpg", "alt": "Konvo onboarding: Message notifications · After Instagram sign-in.", "width": 585, "height": 1266, "caption": "Message notifications · After Instagram sign-in"},
  {"id": "message-notifications-existing", "src": "/images/konvo-onboarding/build-290/message-notifications-existing.jpg", "alt": "Konvo onboarding: Message notifications · Existing user prompt.", "width": 585, "height": 1266, "caption": "Message notifications · Existing user prompt"},
  {"id": "discord-club", "src": "/images/konvo-onboarding/build-290/discord-club.jpg", "alt": "Konvo onboarding: Join the secret Konvo club.", "width": 585, "height": 1266, "caption": "Join the secret Konvo club"},
];
