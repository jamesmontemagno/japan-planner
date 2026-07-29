# 旅 tabi · Japan Trip Planner

A visually stunning, fully static web app that crafts personalized Japan itineraries.
Tell it how long you have (a few days, a week, two weeks, or a month) and what you
love (food, temples, nature, anime, onsen…), and it builds a day-by-day journey with:

- 🗾 **Smart routing** along Japan's travel corridor — Tokyo, Hakone, Kanazawa, Kyoto,
  Nara, Osaka, Hiroshima, Fukuoka and Sapporo, matched to your interests and pace
- 🚄 **Transport details** — shinkansen, limited expresses, domestic flights, airport
  transfers, day trips and even scenic rental-car days, with times and per-person costs
- 💴 **Estimated budget** — transport, lodging, food and activities broken down in a
  donut chart (JPY & USD)
- 🌸 **A living map** — a stylized, animated route map of the archipelago, falling
  sakura petals, and a day-by-day timeline you can print to PDF

## Tech

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript
- [framer-motion](https://www.framer.com/motion/) animations, hand-rolled SVG map & charts
- No backend — the itinerary engine runs entirely in the browser
- Deployed to **GitHub Pages** via **GitHub Actions** (see `.github/workflows/deploy.yml`)

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages.
The site is served under the `/japan-planner/` base path (configured in `vite.config.ts`).
