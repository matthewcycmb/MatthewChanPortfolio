# Matthew Chan’s profile

Vercel deploys the `main` branch of [MatthewChanPortfolio](https://github.com/matthewcycmb/MatthewChanPortfolio) to [matthewcychan.com](https://matthewcychan.com/) through the `matthew` project.

## Preview

Run `npm ci` for a fresh checkout, then `npm run dev`. The production preview uses `npm run build` followed by `npm start`. Both commands serve [localhost:3001](http://localhost:3001/). Page visits to `127.0.0.1:3001` redirect there so YouTube can play the Coverlane video.

## Edit

- Edit the three opening paragraphs in [profile.md](content/stories/profile.md).
- The [selected projects](content/portfolio.ts) point to the project pages and the short descriptions in `content/stories/profile-*.md`.
- The [token activity helper](docs/TOKEN-ACTIVITY.md) keeps the chart below Selected projects up to date.
- The [writing archive](http://localhost:3001/writing) remains available by direct link. It lists published [Konvo updates](content/konvo.ts) in reverse order.
- The portrait, age overview and card preview now live on [About](http://localhost:3001/about). The full project stories, timeline and Pokémon collection retain their URLs.
- The footer theme switch remembers a visitor’s choice in local storage. Dark mode is the default.

See the [interview record](docs/INTERVIEW.md) and [claims audit](docs/CLAIMS.md) for the source material and publication boundaries.

## Check

Run `npm run check` and `npm run build`. With the production preview running, use `node scripts/check-browser.mjs` to test the ten pages. Set `PORTFOLIO_SCREENSHOTS=0` to save only the JSON report.
