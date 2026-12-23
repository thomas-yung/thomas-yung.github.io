# thomasyung.co.uk

React + TypeScript, built with [Vite](https://vite.dev).

## dev

Requires Node 22.12 or newer (`.nvmrc` pins 24).

```
npm install
npm run dev
```

Make and commit changes on the `dev` branch. `npm run build` type-checks and builds to `dist/`; `npm run preview` serves that build.

## layout

- `src/sections`: the pages, top to bottom
- `src/components`: shared pieces, each with its own CSS
- `src/content`: jobs, education and links
- `src/scroll`: moving between sections
- `src/base.css`: colours, type and scroll snapping

## deploy

Every push to `dev` is built and deployed to GitHub Pages by [GitHub Actions](.github/workflows/deploy.yml). Pull requests are built but not deployed. To redeploy without a change, run the workflow by hand from the Actions tab.
