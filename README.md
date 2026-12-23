# thomasyung.co.uk

React + TypeScript, built with [Vite](https://vite.dev).

## dev

Requires Node 22.12 or newer (`.nvmrc` pins 24).

```
npm install
npm run dev
```

Make and commit changes on the `dev` branch. `npm run build` type-checks and builds to `dist/`; `npm run preview` serves that build.

## deploy

Every push to `dev` is built and deployed to GitHub Pages by [GitHub Actions](.github/workflows/deploy.yml). Pull requests are built but not deployed. To redeploy without a change, run the workflow by hand from the Actions tab.
