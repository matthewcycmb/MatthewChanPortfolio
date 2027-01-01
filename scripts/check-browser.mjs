import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

await mkdir('artifacts', { recursive: true });
const localPreview = 'http://localhost:3001';
const numericPreview = 'http://127.0.0.1:3001';
const target = process.env.PORTFOLIO_TEST_URL || localPreview;
const base = target === numericPreview ? localPreview : target;
const testEmbeds = process.env.PORTFOLIO_TEST_EMBEDS === '1';
const screenshots = process.env.PORTFOLIO_SCREENSHOTS !== '0';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const report = { externalPlayersTested: testEmbeds, layouts: [], reading: [], errors: [], checks: [], thirdPartyAccessibility: [] };
const navRoutes = ['/about', '/work', '/timeline', '/pokemon'];
const profileRoutes = ['/', ...navRoutes, '/writing'];
const routes = [...profileRoutes, '/work/konvo', '/work/hall-of-hacks', '/work/coverlane', '/work/konvo/onboarding'];
const projectRoutes = ['/work/konvo', '/work/coverlane', '/work/hall-of-hacks', 'https://www.instagram.com/matthewasherelol/'];
const writingRoutes = [
  'december-10-2026', 'november-29-2026', 'october-28-2026', 'october-16-18-2026',
  'september-2026', 'september-1-2026', 'august-2026', 'july-2026',
].map(id => '/work/konvo#update-' + id);
const konvoCover = '/images/konvo-cover-dec-2026.webp';
const konvoPhones = '/images/konvo-phones-dec-2026.webp';
const timelineIds = [
  'roblox', 'content', 'coding', 'strive', 'reef-defenders', 'hackathon',
  'hall-of-hacks', 'investify', 'konvo', 'konvo-android',
].map((id) => 'chapter-' + id);
const schoolURL = 'https://www.crimsonglobalacademy.school/ca';
const profilePhoto = '/images/matthew-chan.webp';
const ycTicket = '/images/yc-startup-school-london.webp';
const ycSite = 'https://www.ycombinator.com/';
const hallOfHacksReel = 'https://www.instagram.com/reel/DZi9egTviPh/';
const supersededClaims = /#1\b|\$0\s+CAC\b|won (?:4|four) (?:straight |consecutive )?hackathons/i;
function hrefs(links) {
  return links.evaluateAll(anchors => anchors.map(link => link.getAttribute('href')));
}
async function checkNavigation(page, route) {
  const x = page.locator('footer').getByRole('link', { name: 'X (@matthewcychan)', exact: true });
  assert.equal(await x.getAttribute('href'), 'https://x.com/matthewcychan');
  assert.equal(await x.getAttribute('target'), '_blank');
  assert.equal(await x.locator('use').getAttribute('href'), '/icons/social.svg#x');
  const header = page.locator('.home-header');
  const nav = header.getByRole('navigation', { name: 'Main navigation' });
  assert.deepEqual(await hrefs(nav.locator('a')), navRoutes);
  assert.deepEqual(await hrefs(nav.locator('[aria-current="page"]')), navRoutes.includes(route) ? [route] : []);
  if (route === '/') {
    assert.equal(await header.locator('h1').innerText(), 'Matthew Chan');
    assert.equal(await header.locator('h1 a').count(), 0);
  } else {
    assert.equal(await header.locator('a.site-name[href="/"]').innerText(), 'Matthew Chan');
  }
}
async function checkHome(page, { interactive = true } = {}) {
  const intro = page.locator('.profile-intro');
  const paragraphs = await intro.locator('p').allInnerTexts();
  assert.equal(paragraphs.length, 3);
  assert.deepEqual(await hrefs(intro.locator('p a')), [
    '/work/konvo', 'https://www.instagram.com/matthewasherelol/',
  ]);
  assert.equal(paragraphs[0], "I’m a 16 year old high school student from Vancouver, currently building Hugo, a unified inbox for your WhatsApp, Instagram, and LinkedIn messages with a personal assistant that understands what's important to you.");
  assert.equal(paragraphs[1], 'I previously built Konvo, an app that removes Reels from Instagram and only shows your messages. I built and grew it solo to 40,000+ downloads.');
  const width = page.viewportSize().width;
  const separator = width <= 640 ? ' ' : '\n';
  assert.equal(paragraphs[2], `When I have time, I make videos on Instagram, where I have 12,800+ followers and${separator}10.2 million views. Feel free to check out my account here.`);
  if (width <= 640) {
    const column = await intro.boundingBox();
    assert.equal(column.x, 24);
    assert.equal(column.width, width - 48);
    assert.equal(await intro.locator('p').first().evaluate(p => getComputedStyle(p).textWrap), 'wrap');
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    assert.equal(await nav.evaluate(el => getComputedStyle(el).columnGap), width <= 359 ? '14px' : '24px');
  }
  const account = intro.getByRole('link', { name: 'here', exact: true });
  assert.equal(await account.getAttribute('href'), 'https://www.instagram.com/matthewasherelol/');
  assert.equal(await account.evaluate(link => getComputedStyle(link).textDecorationLine), 'underline');
  const projectLinks = page.locator('.profile-projects a');
  assert.deepEqual(await hrefs(projectLinks), projectRoutes);
  assert.equal(await projectLinks.last().innerText(), 'matthewasherelol');
  assert.equal(await projectLinks.last().getAttribute('target'), '_blank');
  assert.deepEqual(await page.locator('.profile-projects li p').allInnerTexts(), [
    'Instagram without Reels, and only your messages.',
    'The Spotify for Instagram Music Cover Artists.',
    'A database of 50+ winning hackathon projects.',
    '12.8K followers and 10.2M+ views on Instagram.',
  ]);
  assert.equal(await page.locator('.profile-writing, .writing-list').count(), 0);
  assert.equal(await page.getByRole('heading', { name: 'Latest writing' }).count(), 0);
  await checkTokenActivity(page, interactive);
}
async function checkTokenActivity(page, interactive) {
  const activity = page.locator('.profile-projects + #token-activity');
  assert.ok(await activity.getByRole('heading', { name: 'Token activity' }).isVisible());
  const link = activity.getByRole('link', { name: 'Token activity on ChatGPT' });
  assert.equal(await link.getAttribute('href'), 'https://chatgpt.com/u/jchanh');
  assert.equal(await link.getAttribute('target'), '_blank');
  const chart = activity.getByRole('slider');
  assert.equal(await chart.getAttribute('data-view'), 'daily');
  const days = await chart.locator('[data-level]').count();
  assert.equal(Math.ceil(days / 7), 52);
  assert.equal(await chart.getAttribute('aria-valuemax'), String(days));
  assert.ok(await chart.locator('[data-level]:not([data-level="0"]):visible').count());
  const months = await activity.locator('[aria-hidden="true"] > span:visible').allInnerTexts();
  assert.ok(months.length > 1 && months.every(month => /^[A-Z][a-z]{2}$/.test(month)));
  if (!interactive) return;

  const views = activity.getByRole('group', { name: 'Activity view' });
  assert.equal(await views.getByRole('button', { pressed: true }).innerText(), 'Daily');
  for (const [name, detail] of [['Weekly', /^Week of /], ['Cumulative', /^Through /], ['Daily', /Level [0-4] of 4$/]]) {
    await views.getByRole('button', { name }).click();
    await activity.getByRole('slider', { name: name + ' token activity' }).waitFor();
    assert.equal(await views.getByRole('button', { pressed: true }).innerText(), name);
    assert.match(await chart.getAttribute('aria-valuetext'), detail);
    assert.equal(await chart.locator('[data-level]').count(), name === 'Daily' ? days : 52 * 7);
  }
  for (const [key, value] of [['Home', 1], ['ArrowDown', 2], ['ArrowRight', 9], ['End', days]]) {
    await chart.press(key);
    assert.equal(await chart.getAttribute('aria-valuenow'), String(value));
    assert.ok(await activity.getByText(await chart.getAttribute('aria-valuetext'), { exact: true }).isVisible());
  }
  await chart.blur();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
}
async function checkWriting(page) {
  assert.deepEqual(await hrefs(page.locator('.writing-list a')), writingRoutes);
}
async function checkAbout(page) {
  assert.equal(await page.locator('.collection-preview a').getAttribute('href'), '/pokemon');
  assert.equal(await page.getByRole('link', { name: 'Crimson Global Academy' }).getAttribute('href'), schoolURL);
  const portrait = page.locator('.intro-profile .photo-print');
  assert.equal(await portrait.getAttribute('href'), profilePhoto);
  assert.ok(await portrait.locator('img').isVisible());
  const academy = page.getByRole('link', { name: 'The Horowitz Andreessen Academy' });
  const academyVideo = 'https://www.instagram.com/p/DgsjODxBC9y/';
  assert.equal(await page.locator('.intro-profile').locator(academy).getAttribute('href'), academyVideo);
  assert.match(await page.locator('.intro-profile').innerText(), /It got featured by The Horowitz Andreessen Academy \(a16z academy\)\./);
  assert.equal(await page.getByRole('link', { name: /read the konvo story/i }).count(), 0);
  assert.deepEqual((await page.locator('#age-12 + ul li').allInnerTexts()).slice(1), [
    "built b'gc - 3,000 members on roblox",
    'hired a team of 4 (16 - 19 year olds)',
  ]);
  assert.match(await page.locator('#age-12 + ul').innerText(), /5K\+ USD/);
  assert.equal(await page.locator('[aria-labelledby="age-12"] img').count(), 0);
  const age15 = page.locator('#age-15 + ul');
  assert.equal(await age15.locator('li').count(), 5);
  const results = age15.locator('li:nth-child(-n+2)');
  assert.deepEqual(await results.allInnerTexts(), [
    '1st place @ TechTO × Althra Hackathon (YC judges)',
    '1st place @ Games4Change at the University of Hong Kong',
  ]);
  assert.equal(await results.locator('a').count(), 0);
  const hallOfHacks = age15.getByRole('link', { name: 'Hall of Hacks', exact: true });
  assert.equal(await hallOfHacks.getAttribute('href'), 'https://hallofhackss.com/');
  assert.equal(await hallOfHacks.getAttribute('target'), '_blank');
  assert.match(await age15.innerText(), /database of 50\+ winning hackathon projects/);
  assert.equal(await age15.getByRole('link', { name: 'Watch here' }).getAttribute('href'), hallOfHacksReel);
  const age16 = await page.locator('#age-16 + .age-lines').innerText();
  assert.match(age16, /^built & launched Konvo solo on IOS & Android\n40K\+ downloads, 5M\+ organic views & 5 figures in revenue$/m);
  assert.match(age16, /^12,800\+ Followers & 10\.2M\+ Views on @matthewasherelol$/m);
  assert.equal(await page.locator('#age-16 + .age-lines').getByRole('link', { name: '@matthewasherelol' }).getAttribute('href'), 'https://www.instagram.com/matthewasherelol/');
  assert.match(age16, /\$0 spent on marketing\./);
  const acceptance = page.locator('#age-16 + .age-lines > p:has(a[href*="matthewasherelol"]) + p');
  assert.equal((await acceptance.innerText()).replaceAll('\u00a0', ' '), "Accepted to YC Startup School @ London '27\nInterviewed by Cory Levy @ Z Fellows");
  assert.equal(await acceptance.locator('br').count(), 1);
  const ycLink = acceptance.getByRole('link', { name: 'YC Startup School' });
  assert.equal(await ycLink.getAttribute('href'), ycSite);
  assert.equal(await ycLink.getAttribute('target'), '_blank');
  assert.equal(await acceptance.getByRole('link', { name: 'Cory Levy' }).getAttribute('href'), 'https://x.com/cory');
  assert.equal(await acceptance.getByRole('link', { name: 'Z Fellows' }).getAttribute('href'), 'https://www.zfellows.com/');
  const closing = page.locator('#age-16 + .age-lines > p + .age-closing');
  assert.doesNotMatch(age16, /featured by/i);
  assert.equal(await closing.innerText(), 'Applying to The Horowitz Andreessen Academy');
  assert.equal(await closing.locator(academy).getAttribute('href'), 'https://theacademysf.com/');
  assert.doesNotMatch(await page.locator('.age-overview').innerText(), /Starter Story|side-projects|in 3 days/i);
}
async function checkTimeline(page) {
  assert.match(await page.locator('#chapter-content').innerText(), /12\.8K\+ followers and 10\.2M\+ views/);
  assert.match(await page.locator('#chapter-konvo-android').innerText(), /40,000\+ downloads/);
  assert.match(await page.locator('#chapter-roblox').innerText(), /5K\+ USD/);
  assert.deepEqual(await page.locator('.timeline > li').evaluateAll((entries) => entries.map((entry) => entry.id)), timelineIds);
  assert.doesNotMatch((await page.locator('.timeline-heading h3').allTextContents()).join('\n'), /\b20\d{2}\b/);
  assert.match(await page.locator('#chapter-hackathon').innerText(), /Julia Sung/);
  assert.equal(await page.locator('#chapter-hackathon').getByRole('link', { name: 'TechTO’s recap' }).getAttribute('href'), 'https://blog.techto.org/p/500k-users-7m-raised-both-were-in-the-room');
  const investify = page.locator('#chapter-investify');
  assert.equal(await investify.locator('h3').innerText(), '2nd runner up - HKU YBP Case Competition');
  assert.equal(await investify.locator('.photo-print').getAttribute('href'), '/images/investify-hku.webp');
}
async function checkWorkIcon(link, src) {
  const icon = link.locator('.photo-stack img');
  assert.ok(decodeURIComponent(await icon.getAttribute('src')).includes(src));
  assert.ok(await icon.evaluate(img => img.clientWidth > 0 && img.clientWidth === img.clientHeight && getComputedStyle(img).objectFit === 'contain'));
}
async function checkProjectLinks(page) {
  assert.equal(await page.locator('.work-list + section > h2').textContent(), 'Projects');
  assert.deepEqual(await page.locator('.work-list a').evaluateAll((links) => links.map((link) => link.getAttribute('href'))), [
    '/work/konvo', 'https://www.instagram.com/matthewasherelol/', ycSite, ycTicket,
  ]);
  const instagram = page.locator('.work-list a[href="https://www.instagram.com/matthewasherelol/"]');
  assert.equal(await instagram.locator('.work-title').innerText(), '@matthewasherelol (12.8K+ Followers, 10.2M+ views)');
  await checkWorkIcon(instagram, '/images/instagram-logo.webp');
  const event = page.locator('.work-list #yc-startup-school');
  assert.equal(await event.locator('.work-title').innerText(), 'Accepted to YC Startup School');
  assert.equal(await event.locator('.work-title').getAttribute('href'), ycSite);
  assert.equal(await event.locator('.work-title').getAttribute('target'), '_blank');
  assert.equal(await event.locator('.work-date').innerText(), 'London, UK · February 6, 2027');
  assert.equal(await event.locator('.photo-stack img').evaluate(img => new URL(img.src).pathname), '/images/y-combinator.svg');
  assert.ok(decodeURIComponent(await event.locator('.ticket-preview img').getAttribute('src')).includes(ycTicket));
  const projects = page.getByRole('region', { name: 'Projects' });
  assert.equal(await projects.getAttribute('id'), 'projects');
  assert.deepEqual(await projects.locator('.work-title').allTextContents(), [
    'Coverlane (30+ Creators, 400K+ Followers)', 'Hall of Hacks (20K+ visits, 250K+ organic views)',
  ]);
  const hall = projects.getByRole('link', { name: /^Hall of Hacks/ });
  assert.equal(await hall.getAttribute('href'), '/work/hall-of-hacks');
  assert.equal(await hall.locator('.work-date').innerText(), 'Jun → Jul 2026');
  assert.match(await hall.locator('.work-description').innerText(), /50\+ winning projects.*20,000\+ visits/);
  await checkWorkIcon(hall, '/images/hall-of-hacks-icon.png');
  const coverlane = projects.getByRole('link', { name: /^Coverlane/ });
  assert.equal(await coverlane.getAttribute('href'), '/work/coverlane');
  assert.equal(await coverlane.getAttribute('target'), null);
  assert.equal(await coverlane.locator('.work-date').innerText(), 'Nov 2026 → Present');
  assert.equal(await projects.locator('li').first().getByRole('link').count(), 1);
  assert.match(await coverlane.locator('.work-description').innerText(), /30\+ Instagram cover artists.*400K\+ followers.*14K\+ visits.*in review on both iPhone and Android/);
  assert.ok(decodeURIComponent(await coverlane.locator('img').getAttribute('src')).includes('/images/coverlane.webp'));
  const konvo = page.locator('.work-link[href="/work/konvo"]');
  assert.equal(await konvo.locator('.work-title').innerText(), "Konvo: DM's Only (40K+ downloads, 5M+ views)");
  assert.equal(await konvo.locator('.work-description').innerText(), 'Built Instagram without Reels, currently on IOS & Android');
  await checkWorkIcon(konvo, '/images/konvo-icon.webp');
}
async function checkCoverlane(page) {
  assert.equal(await page.locator('h1').innerText(), 'Coverlane');
  assert.equal(await page.locator('.coverlane-cover + .project-links + #coverlane-video + .coverlane-note').count(), 1);
  const bullets = await page.locator('main ul > li').allInnerTexts();
  assert.equal(bullets.length, 4);
  assert.match(bullets[0], /Sidequest.*The Horowitz Andreessen Academy/);
  assert.match(bullets[1], /electric guitar covers.*centralised platform.*So I built the solution\./);
  assert.match(bullets[2], /website.*iOS and Android.*recruited\n30\+ creators.*400K\+ followers.*solo.*20 days/);
  assert.match(bullets[3], /As of December 17th.*14K\+ page visits.*solo.*\$0 spent on marketing in 20 days/);
  assert.doesNotMatch(await page.locator('main').innerText(), /Songify|Week [23]|Day 1/);
  assert.equal(await page.getByRole('link', { name: 'coverlane.app', exact: true }).getAttribute('href'), 'https://coverlane.app/');
  assert.equal(await page.getByRole('link', { name: 'Listen to Tony’s playlist' }).getAttribute('href'), 'https://coverlane.app/playlist/artist/tkwngroove');
  assert.equal(await page.getByRole('link', { name: 'Video', exact: true }).getAttribute('href'), '#coverlane-video');
  const player = page.locator('#coverlane-video .demo');
  const video = player.locator('iframe');
  assert.equal(await video.getAttribute('src'), 'https://www.youtube-nocookie.com/embed/uVlyv4DnY5w?rel=0');
  assert.match(await video.getAttribute('title'), /Coverlane/);
  assert.ok(await video.isVisible());
  const frameSize = await video.boundingBox();
  assert.ok(Math.abs(frameSize.width / frameSize.height - 16 / 9) < .01);
  assert.ok(await player.evaluate(el => parseFloat(getComputedStyle(el).borderRadius) > 0));
  const app = page.getByRole('radio', { name: 'App', exact: true });
  const website = page.getByRole('radio', { name: 'Website', exact: true });
  const previews = page.locator('.coverlane-cover .photo-print:visible');
  assert.equal(await app.isChecked(), true);
  assert.deepEqual(await previews.evaluateAll((links) => links.map((link) => link.getAttribute('href'))), [
    '/images/coverlane-tony-profile.webp', '/images/coverlane-tony-playlist.webp', '/images/coverlane-tony-player.webp',
  ]);
  for (const preview of await previews.locator('img').all()) {
    const ratio = await preview.evaluate(async (image) => {
      await image.decode();
      return image.naturalWidth / image.naturalHeight;
    });
    assert.ok(Math.abs(ratio - 1170 / 2256) < 0.01, 'App preview matches the current screen dimensions');
  }
  const frame = page.locator('.coverlane-cover');
  const height = (await frame.boundingBox()).height;
  await website.check();
  assert.equal(await previews.count(), 1);
  assert.equal(await previews.getAttribute('href'), '/images/coverlane-website.webp');
  await previews.locator('img').evaluate((image) => image.decode());
  assert.ok(Math.abs((await frame.boundingBox()).height - height) < 1, 'Switching previews keeps the note in place');
  await app.check();
}
async function configurePage(page) {
  // Local layout checks should not depend on third-party players finishing requests.
  if (!testEmbeds) await page.route('https://**/*', (route) => route.abort());
}
async function settleImages(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.locator('img:visible').evaluateAll(async (images) => {
    images.forEach((img) => { img.loading = 'eager'; });
    await Promise.all(images.map((img) => img.decode()));
  });
}
async function checkWorkImageFallback() {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const origin = new URL(base).origin;
  const blocked = new Set();
  const ycLogo = '/images/y-combinator.svg';
  let ycAttempts = 0;
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === ycLogo && ++ycAttempts === 1) return route.abort();
    if (url.pathname !== '/_next/image') return route.continue();
    blocked.add(url.searchParams.get('url'));
    return route.abort();
  });
  const page = await context.newPage();
  page.on('pageerror', error => report.errors.push(error.message));
  await page.goto(base + '/work', { waitUntil: 'domcontentloaded' });
  const selector = '.photo-stack img, .ticket-preview img';
  // Hydration can replace the failed images. Wait for the new sources before decoding.
  await page.waitForFunction(selector => {
    const images = Array.from(document.querySelectorAll(selector));
    return images.length === 6 && images.every(img => img.complete && img.naturalWidth && img.naturalHeight);
  }, selector);
  const sources = await page.locator(selector).evaluateAll(images => Promise.all(images.map(async img => {
    await img.decode();
    return img.checkVisibility() && img.clientWidth && img.clientHeight && new URL(img.currentSrc).pathname;
  })));
  assert.deepEqual(sources, [
    '/images/konvo-icon.webp', '/images/instagram-logo.webp', ycLogo,
    ycTicket, '/images/coverlane.webp', '/images/hall-of-hacks-icon.png',
  ]);
  assert.equal(ycAttempts, 2, 'The direct YC logo should retry once');
  for (const src of sources) {
    if (src !== ycLogo) assert.ok(blocked.has(src), 'Expected an optimizer request for ' + src);
  }
  report.checks.push('All five Work logos and the ticket thumbnail are visible and decode from local files after optimizer failures and a single YC logo retry.');
  await context.close();
}
try {
  await checkWorkImageFallback();
  for (const width of [1440, 768, 390, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await configurePage(page);
    page.on('pageerror', (error) => report.errors.push(error.message));
    for (const route of routes) {
      const checkRedirect = base === localPreview && route === '/work/coverlane';
      const response = await page.goto((checkRedirect ? numericPreview : base) + route, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200);
      if (checkRedirect) assert.equal(page.url(), localPreview + route);
      await settleImages(page);
      if (route === '/') {
        // Measure contrast once the staggered intro has reached its final opacity.
        await page.evaluate(() => Promise.allSettled(document.getAnimations().map(animation => animation.finished)));
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert.equal(overflow, false, `${route} overflows at ${width}px`);
      const anchors = await page.locator('a[href^="#"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')).filter((href) => !document.getElementById(href.slice(1))));
      assert.deepEqual(anchors, []);
      assert.equal(await page.locator('h1').count(), 1);
      assert.doesNotMatch(await page.locator('main').innerText(), supersededClaims);
      assert.equal(await page.locator('a[href^="file:"]').count(), 0);
      assert.equal(await page.locator('link[rel="icon"]').evaluate((icon) => new URL(icon.href).pathname), '/icon.png');
      assert.equal(await page.locator('a[href="/writing"]').count(), 0);
      if (profileRoutes.includes(route)) {
        await checkNavigation(page, route);
        assert.equal(await page.locator('.work-list > li').count(), route === '/work' ? 3 : 0);
        if (route === '/timeline') await checkTimeline(page);
        else assert.equal(await page.locator('.timeline > li').count(), 0);
        if (route === '/') await checkHome(page);
        if (route === '/about') await checkAbout(page);
        if (route === '/writing') await checkWriting(page);
        if (route === '/work') await checkProjectLinks(page);
        assert.equal(await page.locator('.age-chapter').count(), route === '/about' ? 3 : 0);
      }
      assert.equal(await page.locator('iframe').evaluateAll((frames) => frames.every((frame) => Boolean(frame.title.trim()))), true);
      const auditor = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']);
      if (!testEmbeds) auditor.exclude('iframe');
      const audit = await auditor.analyze();
      // Keep external players' internal findings visible, separate from markup we control.
      const findings = audit.violations.map(({ id, impact, nodes }) => ({ id, impact, elements: nodes.map((n) => n.target) }));
      const isExternalPlayer = (target) => ['/work/konvo', '/work/hall-of-hacks', '/work/coverlane'].includes(route) && target.length > 1 && target[0] === 'iframe';
      const accessibility = findings.map((finding) => ({ ...finding, elements: finding.elements.filter((target) => !isExternalPlayer(target)) })).filter((finding) => finding.elements.length);
      const thirdParty = findings.map((finding) => ({ ...finding, elements: finding.elements.filter(isExternalPlayer) })).filter((finding) => finding.elements.length);
      if (thirdParty.length) report.thirdPartyAccessibility.push({ route, width, findings: thirdParty });
      report.layouts.push({ route, width, overflow, accessibility });
      await writeFile('artifacts/browser-report.json', JSON.stringify(report, null, 2));
      if (testEmbeds && route === '/work/hall-of-hacks' && (width === 1440 || width === 390)) {
        await page.locator('.journal-reel iframe').scrollIntoViewIfNeeded();
        await page.frameLocator('.journal-reel iframe').getByRole('button', { name: 'Control', exact: true }).waitFor({ state: 'visible', timeout: 20000 });
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      }
      if (screenshots && (width === 1440 || width === 390)) {
        await page.screenshot({ path: `artifacts/${route === '/' ? 'home' : route.split('/').pop()}-${width}.png`, fullPage: true });
        if (route === '/work/konvo') await page.screenshot({ path: `artifacts/konvo-opening-${width}.png` });
      }
      if (route === '/work/konvo') {
        const updates = await page.locator('.monthly-entry').evaluateAll(entries => entries.map(entry => '/work/konvo#' + entry.id));
        assert.deepEqual(updates.reverse(), writingRoutes);
        assert.match(await page.locator('.opening').innerText(), /40,000\+ downloads/);
        const cover = page.locator('.case-product-cover a');
        assert.equal(await cover.getAttribute('href'), konvoCover);
        assert.ok(decodeURIComponent(await cover.locator('img').getAttribute('src')).includes(konvoCover));
        assert.equal(await page.locator('.case-mockups a').getAttribute('href'), konvoPhones);
        const visibleWords = (await page.locator('main').innerText()).trim().split(/\s+/).length;
        assert.equal(await page.locator('.reading-details[open]').count(), 0);
        assert.equal(await page.locator('.monthly-preview-photo .photo-print:visible').count(), 4);
        const sections = await page.locator('.monthly-details').all();
        assert.equal(sections.length, 4);
        assert.equal(await page.locator('.reading-details').count(), 5);
        assert.equal(await page.locator('#update-september-2026 .monthly-preview p').count(), 1);
        assert.equal(await page.locator('#update-september-2026 details').count(), 0);
        assert.equal(await page.locator('#update-october-8-2026').count(), 0);
        assert.equal(await page.locator('#update-september-1-2026 .monthly-preview p').count(), 1);
        assert.equal(await page.locator('#update-september-1-2026 details').count(), 0);
        assert.match(await page.locator('#update-october-28-2026').innerText(), /Both are still in development/);
        assert.equal(await page.locator('#update-november-29-2026 .monthly-preview p').count(), 1);
        assert.equal(await page.locator('#update-december-10-2026 .monthly-preview p').count(), 1);
        assert.equal(await page.getByRole('link', { name: 'Google Play', exact: true }).getAttribute('href'), 'https://play.google.com/store/apps/details?id=com.matthewchan.konvo');
        assert.equal(await page.getByRole('link', { name: 'Chrome Web Store', exact: true }).getAttribute('href'), 'https://chromewebstore.google.com/detail/konvo-dms-only/idgmjfcejigebpealmimgjebhfnfjcnj');
        assert.equal(await page.locator('.monthly-placeholders').count(), 0);
        const note = page.locator('#update-october-16-18-2026');
        assert.match(await note.innerText(), /72 hours redesigning Konvo's onboarding pages from October 16 to 18/);
        assert.equal(await note.locator('details').count(), 0);
        assert.equal(await note.locator('.update-gallery img').count(), 3);
        assert.equal(await note.locator('.update-gallery').getAttribute('href'), '/work/konvo/onboarding');
        if (screenshots && (width === 1440 || width === 390)) {
          await page.locator('#update-september-2026').screenshot({ path: `artifacts/konvo-topics-${width}.png`, style: '.skip-link:not(:focus) { visibility: hidden; }' });
        }
        for (const entry of sections) {
          const id = await entry.getAttribute('id');
          const summary = entry.locator('summary');
          const full = entry.locator('.monthly-full');
          assert.equal(await full.isVisible(), false);
          await summary.focus();
          await page.keyboard.press('Enter');
          assert.equal(await full.isVisible(), true);
          await settleImages(page);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${id} expanded at ${width}px`);
          await page.keyboard.press('Space');
          assert.equal(await full.isVisible(), false);
          assert.equal(await summary.evaluate((element) => element === document.activeElement), true);
        }
        report.reading.push({ width, visibleWords, monthlyDisclosures: 'The launch fix, marketing, onboarding and customer requests each use one paragraph without topic disclosures. Keyboard opens and closes all four July/August sections; expanded content fits.' });
      }
      if (route === '/pokemon') {
        const cards = page.getByRole('list', { name: 'Pokémon cards' });
        assert.equal(await cards.getByRole('link').count(), 28);
        const rowSizes = await cards.locator('li').evaluateAll(items =>
          Object.values(Object.groupBy(items, item => item.offsetTop)).map(row => row.length));
        assert.deepEqual(rowSizes, [4, 4, 4, 4, 4, 4, 4]);
        const firstRow = await cards.locator('img').evaluateAll(images => images.slice(0, 4).map(img => img.alt));
        assert.deepEqual(firstRow, ['Sylveon ex', 'Espeon ex', 'Terapagos ex', 'Dedenne ex']);
        await page.getByRole('button', { name: 'Terastal / Rainbow', exact: true }).click();
        assert.deepEqual(await cards.locator('img').evaluateAll(images => images.map(img => img.alt)), firstRow);
        await page.getByRole('button', { name: 'Gold', exact: true }).click();
        assert.equal(await cards.getByRole('link').count(), 4);
        const ball = cards.getByRole('link', { name: /Ultra Ball, Traditional Chinese, 126\/100/ });
        await ball.press('Enter');
        const viewer = page.getByRole('dialog', { name: 'Card details' });
        await viewer.waitFor();
        assert.match(await viewer.innerText(), /Star Birth/);
        assert.equal(await viewer.locator('figcaption a').getAttribute('href'), 'https://tcgc2c.com/cards/zh-tw-S9-126');
        await page.keyboard.press('ArrowRight');
        assert.equal(await viewer.locator('h2').innerText(), 'Ninetales');
        await page.keyboard.press('ArrowLeft');
        await settleImages(page);
        if (screenshots) await page.screenshot({ path: `artifacts/pokemon-viewer-${width}.png`, animations: 'disabled' });
        assert.equal(await viewer.evaluate(el => el.scrollWidth > el.clientWidth), false);
        await page.keyboard.press('Escape');
        await viewer.waitFor({ state: 'detached' });
        assert.equal(await ball.evaluate(el => el === document.activeElement), true);
        await page.getByRole('button', { name: 'All colors' }).click();
        assert.equal(await cards.getByRole('link').count(), 28);
      }
      if (route === '/work/konvo/onboarding') {
        const screens = page.getByRole('list', { name: 'Onboarding screens and variations' });
        assert.equal(await screens.locator('li').count(), 59);
        assert.equal(await page.locator('iframe, video').count(), 0);
        if (width === 390) {
          for (const photo of await screens.locator('.photo-print').all()) {
            await photo.focus();
            await page.keyboard.press('Enter');
            assert.equal(await page.locator('dialog[open]').count(), 1);
            assert.equal(await page.locator('dialog[open]').getAttribute('aria-label'), (await photo.getAttribute('aria-label')).replace('Enlarge photo: ', ''));
            const enlarged = page.locator('dialog[open] > img');
            await enlarged.evaluate((image) => image.decode());
            assert.ok((await enlarged.boundingBox()).height > 200);
            await page.keyboard.press('Escape');
            await page.waitForFunction((element) => element === document.activeElement, await photo.elementHandle(), { timeout: 5000 });
          }
          report.checks.push('All 59 onboarding screens enlarge by keyboard, close with Escape and restore focus.');
        }
      }
      if (route === '/work/coverlane') {
        await checkCoverlane(page);
        if (testEmbeds && width === 1440) {
          await page.frameLocator('#coverlane-video iframe').getByText('I built the next Spotify.', { exact: true })
            .first().waitFor({ state: 'visible', timeout: 20000 });
        }
        if (screenshots && (width === 1440 || width === 390)) {
          await page.getByRole('radio', { name: 'Website' }).check();
          await page.screenshot({ path: `artifacts/coverlane-website-${width}.png`, fullPage: true });
        }
      }
      if (route === '/work/hall-of-hacks') {
        assert.equal(await page.locator('details').count(), 0);
        assert.equal(await page.locator('.journal-gallery .photo-print').count(), 2);
        assert.match(await page.locator('main').innerText(), /Lougheed Mall/);
        assert.match(await page.locator('main').innerText(), /Julia handled most of the pitch/);
        assert.match(await page.locator('main').innerText(), /two weeks later for personal reasons/);
        assert.equal(await page.locator('.journal-reel iframe').getAttribute('src'), 'https://www.instagram.com/p/DZi9egTviPh/embed/');
        assert.equal(await page.locator('.opening').getByRole('link', { name: 'Watch here' }).getAttribute('href'), hallOfHacksReel);
        assert.equal(await page.getByRole('link', { name: 'Watch on Instagram', exact: true }).getAttribute('href'), hallOfHacksReel);
        assert.equal(await page.getByRole('link', { name: 'Follow-up video', exact: true }).getAttribute('href'), 'https://www.instagram.com/reel/DZoXfgOOJrI/');
        if (width === 390) {
          for (const photo of await page.locator('.journal-gallery .photo-print').all()) {
            await photo.focus();
            await page.keyboard.press('Enter');
            assert.equal(await page.locator('dialog[open]').count(), 1);
            await page.keyboard.press('Escape');
            await page.waitForFunction((element) => element === document.activeElement, await photo.elementHandle(), { timeout: 5000 });
          }
          report.checks.push('Hall of Hacks is fully expanded; both database images enlarge by keyboard and restore focus. Launch and follow-up Reel links are distinct.');
        }
      }
    }
    if (width === 390) {
      await page.goto(base + '/timeline', { waitUntil: 'domcontentloaded' });
      assert.equal(await page.locator('.timeline summary').count(), 0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      const photo = page.getByRole('link', { name: 'Enlarge photo: Azazel, a red pumpkin accessory from my Roblox group.' });
      await photo.click();
      assert.equal(await page.locator('dialog[open]').count(), 1);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('dialog[open]').count(), 0);
      await page.waitForFunction((element) => element === document.activeElement, await photo.elementHandle(), { timeout: 5000 });
      await photo.click();
      await page.getByRole('button', { name: 'Close photo' }).click();
      assert.equal(await page.locator('dialog[open]').count(), 0);
      await page.locator('.home-header a[href="/work"]').click();
      await page.waitForURL(base + '/work');
      await page.locator('.work-link[href="/work/konvo"]').click();
      await page.waitForURL('**/work/konvo');
      const video = page.locator('.demo iframe');
      assert.equal(await video.count(), 1);
      assert.equal(await video.isVisible(), true);
      assert.equal(await video.getAttribute('loading'), 'eager');
      assert.equal(await video.getAttribute('title'), 'Matthew demonstrates Konvo: DMs Only, 2 minutes 18 seconds');
      assert.equal(await video.getAttribute('src'), 'https://www.youtube-nocookie.com/embed/aq84DJg2bcY?rel=0');
      const layout = await page.evaluate(() => {
        const cover = document.querySelector('.case-product-cover').getBoundingClientRect();
        const title = document.querySelector('.case-header').getBoundingClientRect();
        const intro = document.querySelector('.opening').getBoundingClientRect();
        const video = document.querySelector('.demo');
        const frame = video.getBoundingClientRect();
        return { ordered: cover.bottom <= title.top && title.bottom < intro.top && intro.bottom < frame.top, ratio: frame.width / frame.height, radius: parseFloat(getComputedStyle(video).borderRadius) };
      });
      assert.equal(layout.ordered, true);
      assert.ok(Math.abs(layout.ratio - 16 / 9) < .01);
      assert.ok(layout.radius > 0);
      await page.getByRole('link', { name: '← Back to work' }).click();
      await page.waitForURL(base + '/work');
      report.checks.push('The timeline has no More disclosures; photo enlargement, focus restoration and case navigation work. Product cover precedes the title; the eager rounded YouTube player follows the description.');
    }
    await context.close();
  }
  const reducedContext = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  const reduced = await reducedContext.newPage();
  await configurePage(reduced);
  await reduced.goto(base, { waitUntil: 'domcontentloaded' });
  assert.equal(await reduced.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  await reduced.keyboard.press('Tab');
  assert.equal(await reduced.evaluate(() => document.activeElement?.textContent), 'Skip to content');
  report.checks.push('Reduced motion and keyboard skip link work.');
  await reduced.locator('.home-header a[href="/about"]').press('Enter');
  await reduced.waitForURL(base + '/about');
  const portrait = reduced.locator('.intro-profile .photo-print');
  await portrait.focus();
  await reduced.keyboard.press('Enter');
  await reduced.locator('.intro-profile dialog[open] img').evaluate((image) => image.decode());
  await reduced.keyboard.press('Escape');
  assert.equal(await portrait.evaluate((link) => link === document.activeElement), true);
  report.checks.push('About opens by keyboard and the portrait restores focus on Escape.');
  await reduced.locator('.home-header a.site-name').press('Enter');
  await reduced.waitForURL(base + '/');
  await reduced.locator('.profile-intro').waitFor();
  await checkHome(reduced);
  await reduced.goto(base + '/writing', { waitUntil: 'domcontentloaded' });
  await reduced.locator('.writing-list a').first().press('Enter');
  await reduced.waitForURL(base + writingRoutes[0]);
  assert.ok(await reduced.locator('#update-december-10-2026').isVisible());
  report.checks.push('The site name returns home and the direct writing page opens the latest article by keyboard.');
  await reduced.goto(base + '/work', { waitUntil: 'domcontentloaded' });
  await reduced.getByRole('link', { name: 'Accepted to YC Startup School' }).focus();
  await reduced.keyboard.press('Tab');
  const ticketLink = reduced.locator('#yc-startup-school .ticket-preview');
  assert.ok(await ticketLink.evaluate(link => link === document.activeElement));
  await ticketLink.press('Enter');
  await reduced.locator('#yc-startup-school dialog[open] img').evaluate((image) => image.decode());
  await reduced.keyboard.press('Escape');
  assert.ok(await ticketLink.evaluate((link) => link === document.activeElement));
  report.checks.push('The YC link and ticket are separate keyboard targets. The ticket restores focus when dismissed.');
  await reduced.goto(base, { waitUntil: 'domcontentloaded' });
  await reduced.locator('.home-header a[href="/timeline"]').press('Enter');
  await reduced.waitForURL(base + '/timeline');
  const investify = reduced.locator('#chapter-investify .photo-print');
  await investify.press('Enter');
  await reduced.locator('#chapter-investify dialog[open] img').evaluate((image) => image.decode());
  await reduced.keyboard.press('Escape');
  assert.equal(await investify.evaluate((link) => link === document.activeElement), true);
  report.checks.push('The timeline and Investify presentation open by keyboard with reduced motion.');
  await reduced.goto(base + '/work/konvo', { waitUntil: 'domcontentloaded' });
  const reducedSummary = reduced.locator('#update-july-2026-api summary');
  await reducedSummary.focus();
  await reduced.keyboard.press('Enter');
  assert.equal(await reduced.locator('#update-july-2026-api .monthly-full').isVisible(), true);
  assert.equal(await reducedSummary.evaluate((element) => getComputedStyle(element).transitionDuration), '0s');
  report.checks.push('The July API section opens with the keyboard with reduced motion enabled.');
  await reduced.goto(base + '/work/hall-of-hacks', { waitUntil: 'domcontentloaded' });
  assert.equal(await reduced.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  await reduced.locator('a[href="#hall-of-hacks-reel"]').focus();
  await reduced.keyboard.press('Enter');
  assert.equal(await reduced.locator('.journal-reel iframe').isVisible(), true);
  report.checks.push('Hall of Hacks Reel navigation works by keyboard with reduced motion.');
  await reduced.goto(base + '/work', { waitUntil: 'domcontentloaded' });
  await reduced.getByRole('link', { name: /^Coverlane/ }).press('Enter');
  await reduced.waitForURL('**/work/coverlane');
  await checkCoverlane(reduced);
  for (const photo of await reduced.locator('.coverlane-cover .photo-print').all()) {
    if (!(await photo.isVisible())) await reduced.getByRole('radio', { name: 'App', exact: true }).press('ArrowRight');
    assert.equal(await photo.isVisible(), true);
    await photo.press('Enter');
    await reduced.locator('dialog[open] img').evaluate((image) => image.decode());
    assert.equal(await reduced.locator('dialog[open]').getAttribute('aria-label'), await photo.locator('img').getAttribute('alt'));
    await reduced.keyboard.press('Escape');
    assert.equal(await photo.evaluate((link) => link === document.activeElement), true);
  }
  report.checks.push('Keyboard navigation switches between App and Website, opens all four Coverlane images and restores focus with reduced motion.');
  await reduced.goto(base + '/work/konvo/onboarding', { waitUntil: 'domcontentloaded' });
  assert.equal(await reduced.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  const galleryPhoto = reduced.getByRole('link', { name: 'Enlarge photo: Konvo onboarding: Same Instagram, no distractions.' });
  await galleryPhoto.focus();
  await reduced.keyboard.press('Enter');
  assert.equal(await reduced.locator('dialog[open]').count(), 1);
  const dialogAudit = await new AxeBuilder({ page: reduced }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  assert.equal(dialogAudit.violations.length, 0);
  await reduced.keyboard.press('Escape');
  await reduced.waitForFunction((element) => element === document.activeElement, await galleryPhoto.elementHandle(), { timeout: 5000 });
  report.checks.push('Onboarding enlargement works with reduced motion and has no detected axe violations while open.');
  await reduced.goto(base + '/pokemon');
  await reduced.getByRole('link', { name: /^Sylveon ex, Japanese, 212\/187/ }).click();
  assert.equal(await reduced.locator('dialog[open]').evaluate(el => el.getAnimations({ subtree: true }).length), 0);
  await reducedContext.close();
  // Use instant anchor scrolling so history restoration finishes before the next click.
  const nojs = await browser.newPage({ javaScriptEnabled: false, reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  await configurePage(nojs);
  await nojs.goto(base, { waitUntil: 'domcontentloaded' });
  await checkNavigation(nojs, '/');
  await checkHome(nojs, { interactive: false });
  await nojs.goto(base + '/writing', { waitUntil: 'domcontentloaded' });
  await checkNavigation(nojs, '/writing');
  await checkWriting(nojs);
  await nojs.locator('.writing-list a').first().click();
  await nojs.waitForURL(base + writingRoutes[0]);
  assert.ok(await nojs.locator('#update-december-10-2026').isVisible());
  await nojs.goBack();
  await nojs.waitForURL(base + '/writing');
  await nojs.locator('.home-header a[href="/about"]').click();
  await nojs.waitForURL(base + '/about');
  await checkAbout(nojs);
  report.checks.push('Without JavaScript the profile, dated writing links and About page remain readable.');
  await nojs.locator('.collection-preview a').click();
  await nojs.waitForURL('**/pokemon');
  assert.equal(await nojs.locator('main li p:visible').count(), 28);
  await nojs.getByRole('link', { name: /^Sylveon ex,/ }).click();
  await nojs.waitForURL('**/sylveon-ex.webp');
  await nojs.goto(base + '/about', { waitUntil: 'domcontentloaded' });
  await nojs.locator('.intro-profile .photo-print').click();
  await nojs.waitForURL(base + profilePhoto);
  await nojs.goBack();
  await nojs.waitForURL(base + '/about');
  assert.equal(await nojs.locator('.timeline').count(), 0);
  assert.equal(await nojs.locator('.work-list').count(), 0);
  await nojs.locator('.home-header a[href="/timeline"]').click();
  await nojs.waitForURL(base + '/timeline');
  await checkTimeline(nojs);
  await nojs.locator('#chapter-investify .photo-print').click();
  await nojs.waitForURL('**/images/investify-hku.webp');
  await nojs.goBack();
  await nojs.waitForURL(base + '/timeline');
  assert.equal(await nojs.locator('.timeline details').count(), 0);
  await nojs.locator('.home-header a[href="/work"]').click();
  await nojs.waitForURL(base + '/work');
  await checkProjectLinks(nojs);
  await nojs.locator('#yc-startup-school .ticket-preview').click();
  await nojs.waitForURL(base + ycTicket);
  await nojs.goBack();
  await nojs.waitForURL(base + '/work');
  await nojs.getByRole('link', { name: /^Coverlane/ }).locator('img').click();
  await nojs.waitForURL('**/work/coverlane');
  await checkCoverlane(nojs);
  assert.equal(await nojs.getByRole('link', { name: 'Watch the Coverlane video on YouTube' }).getAttribute('href'), 'https://www.youtube.com/watch?v=uVlyv4DnY5w');
  await nojs.locator('.coverlane-preview .photo-print').first().click();
  await nojs.waitForURL('**/images/coverlane-tony-profile.webp');
  await nojs.goBack();
  await nojs.getByRole('radio', { name: 'Website' }).check();
  await nojs.locator('.coverlane-website .photo-print').click();
  await nojs.waitForURL('**/images/coverlane-website.webp');
  await nojs.goBack();
  await nojs.getByRole('link', { name: 'Back to work', exact: true }).click();
  await nojs.waitForURL('**/work');
  report.checks.push('The Coverlane note, App and Website previews, full-size images and return to Work are available without JavaScript.');
  await nojs.locator('.work-link[href="/work/konvo"]').click();
  await nojs.waitForURL('**/work/konvo');
  await nojs.locator('.case-product-cover a').click();
  await nojs.waitForURL(base + konvoCover);
  assert.equal(await nojs.locator('img').evaluate((img) => img.naturalWidth), 2250);
  await nojs.goBack();
  await nojs.waitForURL('**/work/konvo');
  assert.equal(await nojs.locator('.demo iframe').count(), 1);
  assert.equal(await nojs.getByRole('link', { name: 'Watch the Konvo demo on YouTube' }).getAttribute('href'), 'https://www.youtube.com/watch?v=aq84DJg2bcY');
  assert.equal(await nojs.locator('.reading-details[open]').count(), 0);
  const disclosures = await nojs.locator('.reading-details > summary').all();
  for (const summary of disclosures) {
    await summary.click();
  }
  assert.equal(await nojs.locator('.reading-details[open]').count(), disclosures.length);
  assert.equal(await nojs.locator('.case-summary .prose').isVisible(), true);
  assert.match(await nojs.locator('#update-july-2026-api .monthly-full').innerText(), /24-hour window/);
  assert.equal(await nojs.locator('.monthly-video video').isVisible(), true);
  assert.equal(await nojs.locator('#update-september-2026 .monthly-preview p').count(), 1);
  assert.equal(await nojs.locator('.monthly-placeholders').count(), 0);
  report.checks.push('Without JavaScript all four July/August sections and the complete origin story expand; the short dated notes and August video remain available.');
  report.checks.push('Without JavaScript the timeline, page navigation and YouTube fallback remain usable.');
  await nojs.locator('.update-gallery').click();
  await nojs.waitForURL('**/work/konvo/onboarding');
  assert.equal(await nojs.getByRole('list', { name: 'Onboarding screens and variations' }).locator('li').count(), 59);
  const directScreen = nojs.getByRole('link', { name: 'Enlarge photo: Konvo onboarding: Same Instagram, no distractions.' });
  await directScreen.click();
  await nojs.waitForURL('**/images/konvo-onboarding/build-290/welcome.jpg');
  await nojs.goBack();
  await nojs.locator('header').getByRole('link', { name: '← Back to the update' }).click();
  await nojs.waitForURL('**/work/konvo#update-october-16-18-2026');
  assert.equal(await nojs.locator('#update-october-16-18-2026').isVisible(), true);
  report.checks.push('Without JavaScript the short update opens the gallery, all 59 screens render, a screen opens directly and the return link reaches the dated update.');
  await nojs.goto(base + '/work', { waitUntil: 'domcontentloaded' });
  await nojs.locator('.work-link[href="/work/hall-of-hacks"]').click();
  await nojs.waitForURL('**/work/hall-of-hacks');
  assert.match(await nojs.locator('main').innerText(), /Claude Fable/);
  assert.match(await nojs.locator('main').innerText(), /197,000 views/);
  assert.equal(await nojs.getByRole('link', { name: 'Watch on Instagram', exact: true }).isVisible(), true);
  assert.equal(await nojs.locator('.journal-gallery .photo-print').count(), 2);
  const databasePhoto = nojs.locator('.journal-gallery a[href="/images/hall-of-hacks-database.webp"]');
  await databasePhoto.click();
  await nojs.waitForURL('**/images/hall-of-hacks-database.webp');
  report.checks.push('Without JavaScript the separate Work page opens the Hall of Hacks journal, all prose and direct video links are available, and a screenshot opens directly.');
  await nojs.close();
  assert.deepEqual(report.errors, []);
  await writeFile('artifacts/browser-report.json', JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  assert.equal(report.layouts.flatMap((layout) => layout.accessibility).length, 0, 'Accessibility issues need fixing');
} finally { await browser.close(); }
