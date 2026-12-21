# Dylan Schaffer — L&D, Enablement & Operations Training Portfolio

Standalone Learning & Development, Systems Enablement, and Operations Training portfolio built with **Vite**, **React (TypeScript)**, and **Tailwind CSS**, deployed automatically to **GitHub Pages** (`https://cyan-mp3.github.io/`).

## Highlights

- **Single Typed Data Source**: All portfolio copy, case studies, interactive job aids, timeline entries, and credentials live in [`src/data/portfolioData.ts`](./src/data/portfolioData.ts).
- **2–3 Minute Walkthrough Slot**: Configured via `videoConfig.embedUrl` in `src/data/portfolioData.ts`. While `null`, it renders a structured walkthrough preview card; paste any Loom share/embed URL or YouTube watch/embed URL to activate the embedded video player immediately.
- **Interactive Case Studies**: Filterable and stage-navigable (`Challenge → Approach → Artifacts → Outcome`) covering Oracle Opera PMS enablement, 48–72 hour onboarding SOPs & cross-training, and remote moderator cohort facilitation.
- **Printable Sample Artifacts**: 100% sanitized illustrative Tier 1 / Tier 2 PMS Job Aid and 48–72 Hour New-Hire Onboarding Roadmap with dedicated `@media print` formatting (`Print / Save as PDF`).

## Local Development

```bash
npm install
npm run dev
```

## Type Check & Production Build

```bash
npx tsc --noEmit
npm run build
```

## Deployment

Pushes to `main` automatically run [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) to type-check, build, and publish `./dist` to GitHub Pages at root path `/`.
