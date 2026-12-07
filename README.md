# Caio Ligabo — Portfolio

Personal portfolio for CS 220 at Ensign College, built with React, Next.js, and Tailwind CSS.

- Website (once deployed): https://usabra.github.io/portfolio/
- Repository: https://github.com/USABRA/portfolio

## Template provenance

The repository was generated from [Ensign-College/CS22-portfolio-template](https://github.com/Ensign-College/CS22-portfolio-template) and renamed to `portfolio`. The personalized site source was copied from [CS220-portfolio-template-usabra](https://github.com/Ensign-College/CS220-portfolio-template-usabra), commit `7e09427cfcd327ecd4943cc374f827ffbf4df326`. The group’s page structure, components, styling, and assets form the starting point. The existing local theme-persistence improvement was carried over as well.

At the time of copying, the instructor-provided repository was not marked as a GitHub template (`is_template: false`). Consequently, GitHub’s “Use this template” flow was unavailable for that group repository. The repository metadata records the general course starter; the implementation comes from the group template linked above. If generated-template provenance is required for grading, the instructor needs to enable the template setting and confirm the accepted creation method.

## Personalization

- Home: personal introduction, development notes, education, leadership, and skills.
- About: biography, Ensign College studies, languages, and public project links.
- Projects: portfolio, Lumina Connection, Innovation Club, and Ward Buddy concept.
- Uses: personal workstation and development tools.
- Three statically generated article pages.
- Persistent light/dark theme, mobile navigation, keyboard focus, and skip link.
- GitHub Pages static export, with all internal navigation under `/portfolio/`.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000/portfolio/.

## Validate

```bash
npm run lint:check
npm run format:check
npm run build
```

The build writes the static website to `out/`. No server or environment secrets are required. The template’s empty Button test file is retained; it is not a functional test suite.

## Publish

1. Create the **public** repository `USABRA/portfolio`, with `main` as its default branch.
2. Push this project to `main`.
3. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
4. Run **Deploy portfolio to GitHub Pages** from Actions if the first push happened before Pages was enabled.

The included workflow checks lint, builds the static site, and deploys `out/`. Each push to `main` publishes the latest version.

## Update content

- Profile and project cards: `src/data/profile.js`
- Articles: `src/data/articles.js`
- Biography: `src/app/about/page.jsx`
- Tools: `src/components/Uses/usesData.js`

The “Connect” action links to GitHub; this static site does not collect visitor email addresses.
