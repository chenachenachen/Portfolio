# Jingxian Chen — Portfolio

[Visit the portfolio](https://jingxian-chen-portfolio.vercel.app/) · [Browse projects](https://jingxian-chen-portfolio.vercel.app/#projects)

A personal portfolio built with React, TypeScript, Vite and CSS. The geometric navigation draws on Wassily Kandinsky’s *Point and Line to Plane*.

## Selected work

- **[ReviewFlow](https://reviewflow-demo-five.vercel.app/)** — A full-stack application for reviewing requirements, resolving conflicts and tracking released versions. [Source code](https://github.com/chenachenachen/ReviewFlow)
- **Railway Web Application** — A custom application for searching and reviewing railway records. I designed and built most of the frontend and contributed to the backend and database integration.
- **[Flight Simulator HUD](https://github.com/chenachenachen/xplane-bluesky-qt-overlay)** — A real-time traffic display integrating BlueSky with X-Plane.
- **Abyss Mirror** — A looping video installation concept for a quantitative trading firm’s lobby, developed as part of a commercial proposal.

## Local development

Use Node.js 24 as specified in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. At the same address, open `/tests/sizes.html` to compare three mobile viewport sizes. Use Tab and Enter to navigate and Esc to return.

## Verification and build

```sh
npm test
npm run build
npm run preview
```

Vitest checks navigation and layout calculations. The build runs TypeScript checks and generates the deployable site in `dist/` and an offline copy at `portable/Jingxian-Chen.html`.

## Fonts

Inter and Jost are bundled locally. Font license notices are included in the build.
