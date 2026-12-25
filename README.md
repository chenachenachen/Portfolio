# Jingxian Chen — Portfolio

[Visit the portfolio](https://jingxian-chen-portfolio.vercel.app/) · [Browse projects](https://jingxian-chen-portfolio.vercel.app/#projects)

A personal portfolio built with React, TypeScript, Vite and CSS. The geometric navigation draws on Wassily Kandinsky’s *Point and Line to Plane*.

## Selected work

- **[ReviewFlow](https://reviewflow-demo-five.vercel.app/)** — A full-stack application for reviewing requirements, resolving conflicts and tracking released versions. [Source code](https://github.com/chenachenachen/ReviewFlow)
- **Railway Web Application** — A shared workspace for European rail market research. The case study covers six workflows, the Java and MySQL architecture and my role on the team.
- **[Flight Simulator HUD](https://github.com/chenachenachen/xplane-bluesky-qt-overlay)** — A real-time traffic display integrating BlueSky with X-Plane.
- **Abyss Mirror** — A looping video installation concept for a quantitative trading firm’s lobby, developed as part of a commercial proposal.

## Local development

Use Node.js 24 as specified in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. At the same address, open `/tests/sizes.html` to compare three mobile viewport sizes. Use Tab and Enter to navigate and Esc to return.

## Railway case study

Open `#projects/railway-system` directly or choose **Projects → Railway Web Application → View case study**. Hover over a module, tap it or press Enter or Space to show its workflow. Esc and **All projects** return to the selected catalog entry.

- `src/App.tsx` selects the full-page view using the existing hash navigation.
- `src/Railway.tsx` contains the page structure, train drawing and architecture diagram.
- `src/content.ts` holds the project metadata, module descriptions, layers and contributions.
- `src/interactions.ts` handles module selection, focus and scroll position.
- `src/styles/railway.css` controls the page layout, typography, SVG styling and responsive rules.

## Verification and build

```sh
npm test
npm run build
npm run preview
```

Vitest checks navigation, layout calculations and case study rendering. The build runs TypeScript checks and generates the deployable site in `dist/` and an offline copy at `portable/Jingxian-Chen.html`.

## Fonts

Inter and Jost are bundled locally. Font license notices are included in the build.
