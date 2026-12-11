# sushant-ipte.github.io

Personal developer portfolio of Sushant Ipte, served at
<https://sushant-ipte.github.io>.

A static multi-page site (Home, Work, Open source, About, Colophon) built with
Next.js (App Router, static export) and Tailwind CSS. No CMS, no backend, no
analytics, no cookies. Visitors can pick one of seven visual styles from the
header, or let System follow their OS light/dark setting.

## Local development

Requires Node.js 22 or newer.

```bash
npm install          # install dependencies
npm run dev          # dev server at http://localhost:3000
npm run lint         # ESLint
npm run typecheck    # TypeScript, no emit
npm test             # checks data/projects.ts and colour contrast of every style
npm run build        # static export into ./out
```

To preview the production build, serve the `out/` folder with any static
server, for example `npx serve out`.

## Adding an open-source project

Projects in the "Open source" section come from `data/projects.ts`. Add an
entry to the `projects` array:

```ts
{
  name: "my-new-repo",
  url: "https://github.com/owner/my-new-repo",
  description: "One or two plain sentences on what it does.",
  tags: ["TypeScript", "MIT"], // optional
},
```

`npm test` fails if an entry is missing a name or description, or if its
`url` is not a `https://github.com/owner/repo` link.

The rest of the copy lives in `data/profile.ts`.

## Styles

Each style is one block of CSS custom properties in `app/globals.css`, listed
in `data/themes.ts`. To add one, add an entry to `themes` and a matching
`[data-theme="<id>"]` block; `tests/contrast.test.ts` checks its text colours
meet WCAG AA.

## Deployment

`.github/workflows/deploy.yml` lints, typechecks, tests and builds the site on
every push to `main`, then deploys `out/` to GitHub Pages. In the repository
settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Licence

[MIT](LICENSE)
