# Portfolio

My personal site. React + Vite + Framer Motion, deployed on GitHub Pages.

## Editing

Copy and data live in `src/content.js`. Colors and fonts are the variables at
the top of `src/styles/tokens.css`. Page title and meta tags are in
`index.html`; the tab icon is `public/favicon.svg`.

## Run

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # output in dist/

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and
publishes to GitHub Pages. One-time setup on GitHub: Settings > Pages > Build
and deployment > Source > GitHub Actions. Asset paths are relative, so it works
at either `username.github.io` or a project subpath.
