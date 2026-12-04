# Leila Sérine’s portfolio

A Next.js portfolio for Bourguig Leila Sérine, frontend web developer and fourth-year computer science student at ESI Algiers.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Press Ctrl+K or Cmd+K to search the site’s sections.

## Update the profile

- `src/data/portfolio.ts` contains the introduction, education, skills, spoken languages, and public contact links. Add related project slugs to each skill group to link real examples to the interactive map.
- `src/data/projects.ts` contains the case studies. The first entry is featured in the scroll-driven case study. When cleared for public use, add a project screenshot under `public/` and set its `previewImage` or `screenshots` field with descriptive alt text.
- To offer a downloadable résumé, put a public-safe copy in `public/` and set `portfolio.resume` to its public path. The supplied private CV is not part of this source package.
- Set `NEXT_PUBLIC_SITE_URL` in `.env.local` when deploying. It controls canonical links, the sitemap, social sharing metadata, and indexing.

## Motion and interaction

The toolkit uses SVG for the wiring, Canvas for moving signals, and GSAP ScrollTrigger for the scroll-linked reorganization. The Wythin case study has manual chapter controls in addition to desktop scroll playback. Phone layouts put the diagram in normal document flow. Reduced motion disables continuous signals and scroll-linked movement.

## Build checks

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

For static hosting, set `PORTFOLIO_STATIC=1` before building. Publish `out/` at the domain root.

## Content sources

Education, achievement, languages, skills, and the private Screening Humanitaire description come from the supplied CV. The [Wythin repository](https://github.com/Leila-Serine/wythin) documents its public landing page, focus timer preview, and in-progress application. The Djezzy repository documentation supports the internship project summary. [Refactoring Swarm’s attributed commits](https://github.com/Leila-Serine/Refactoring-Swarm-Equipe-33/commits?author=Leila-Serine) support the project’s individual contribution summary. The portfolio carries no private source, screenshots, records, or deployment details.

