# Leila Sérine’s portfolio

An interactive portfolio for Bourguig Leila Sérine, frontend web developer and fourth-year computer science student at ESI Algiers. It brings together selected development projects, technical skills, and academic and professional experience.

[Visit the live portfolio](https://leila-serine-portfolio.vercel.app)

## Features

- Procedural liquid-chrome sculptures that respond to pointer movement and scrolling.
- An editorial About section with the approved chrome portrait and a scroll-driven image reveal.
- Selected projects with case studies, a responsive project gallery, and links to public source where available.
- Keyboard-accessible navigation and contact form, with support for reduced motion.
- Direct contact form submissions through Formspree.

## Technology stack

- Next.js App Router, React, and TypeScript.
- Three.js, React Three Fiber, and Drei for the 3D scenes.
- GSAP ScrollTrigger and Lenis for scroll effects and motion.
- Tailwind CSS and CSS Modules for styling, with Vercel for production hosting.

## Run locally

Use Node.js 22 or newer.

```sh
git clone https://github.com/Leila-Serine/leila-serine-portfolio.git
cd leila-serine-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Update the profile

- `src/data/portfolio.ts` contains the introduction, education, internships, languages, and public contact links. The toolkit in `src/components/sections/Skills.tsx` links each technology to relevant work where applicable.
- `src/data/projects.ts` contains the case studies. The first three entries appear in the featured work rail. When cleared for public use, add a project screenshot under `public/` and set its `previewImage` or `screenshots` field with descriptive alt text.
- To offer a downloadable résumé, put a public-safe copy in `public/` and set `portfolio.resume` to its public path. The supplied private CV is not part of this source package.
- Set `NEXT_PUBLIC_SITE_URL` when using a custom canonical domain. Vercel’s production domain supplies the default for canonical links, the sitemap, and social sharing metadata. Preview deployments are excluded from indexing.

## Motion and interaction

The hero and contact chapter use procedural chrome sculptures built in Three.js and React Three Fiber. The hero shares one GSAP ScrollTrigger progress value across its camera, GLSL reflection sweep, and the lighting transition into About. About layers a masked reveal over the approved portrait. The toolkit responds to focus, hover, and touch. The project rail adds depth to approved screenshots as they scroll, supports arrow controls and keyboard navigation, and becomes a vertical list on phones.

Wheel and touch scrolling stay native. Lenis eases chapter links. The sculptures adjust pixel ratio during sustained slowdowns, use lighter geometry on mobile, and release their canvases offscreen. Static WebP images provide the same compositions when WebGL is unavailable or the system requests reduced motion.

## Contact form

The contact modal posts directly to the configured public [Formspree endpoint](https://formspree.io/f/mljnrvwv). It uses the same endpoint on localhost and on Vercel by default. Set `NEXT_PUBLIC_FORMSPREE_FORM_ID` before a build only when intentionally switching to another form. The form resets after Formspree acknowledges the submission.

If domain restrictions are enabled in Formspree, allow the production hostname and any local or preview hosts where submissions should work. Formspree handles email notifications and spam filtering. The modal includes its honeypot field and handles rate-limit responses.

## Build checks

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

For static hosting, set `PORTFOLIO_STATIC=1` before building. Publish `out/` at the domain root.

## Vercel

The public GitHub repository is connected to the existing Vercel project `flying-peridot-yk9zquz`. Pushes to `luxury-tech-redesign` automatically deploy to the [live portfolio](https://leila-serine-portfolio.vercel.app). The production environment sets `NEXT_PUBLIC_SITE_URL` to that domain for canonical links and the sitemap.

Manual deployment is available with `npx vercel deploy --prod` from a directory linked to the same project. The project uses [Vercel Hobby](https://vercel.com/docs/plans/hobby).

## Content sources

Education, internships, achievements, languages, skills, and the private Screening Humanitaire description come from the supplied CVs. The public Wythin screenshot was captured from the [Wythin repository](https://github.com/Leila-Serine/wythin). The portrait and Djezzy screenshots came from the portfolio owner. Screening Humanitaire uses only the approved login screenshot. [Refactoring Swarm’s attributed commits](https://github.com/Leila-Serine/Refactoring-Swarm-Equipe-33/commits?author=Leila-Serine) support the project’s individual contribution summary. Technology logos come from [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0), with its license in `public/brands/LICENSE.txt`.

