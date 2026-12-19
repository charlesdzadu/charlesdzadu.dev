# dzadu.dev

Charles Dzadu’s portfolio uses Nuxt 4, TypeScript and Nuxt i18n. English lives at `/`, French at `/fr`. The three project pages open directly on a perspective, for example `/work/edomatch-hr-suite#engineering`. The sculpture opens a guided, bilingual preview of Edith. Its replies are authored locally. No model credentials or microphone permissions are involved.

## Local development

Use the Node version in `.nvmrc` and Yarn Classic 1.22.22.

```sh
nvm install
nvm use
yarn install --frozen-lockfile
yarn dev
```

The production container is also available locally at [localhost:5001](http://localhost:5001) with Docker Compose.

```sh
docker compose up --build
```

## Editing the site

- `shared/site.ts` defines the project order, paths, links, language variants and Edith topics. Nuxt pre-renders these routes and the sitemap during the build.
- `i18n/locales/{en,fr}.json` hold the visible text and descriptions. Keep both files in sync. Use confirmed outcomes for client work. The access example is illustrative. The Proofset figures refer to synthetic retrieval examples.
- `app/assets/css/main.css` defines the Signature design. The locally packaged fonts have licence notices under `public/fonts`.
- `shared/art/` contains the geometry for the sculpture and project illustrations. The browser draws them on demand. Run `yarn art` to regenerate the tracked fallback images, touch icon and localized social cards after changing the drawings or social copy.
- On the homepage, pull a thread to control the portrait. A click or Enter opens Edith and Escape returns home. The same 3,601 paths form the sculpture and the face. The four expression controls simulate movement locally. Reduced motion disables automatic movement.
- `public/art/fil-vivant.v1.json` stores the curve data and the mobile and desktop mappings. Bump the filename and its references when changing the data, since the version is cached as immutable. The browser loads it after mounting. Run `node scripts/thread-poster.mjs` to rebuild just the static portrait from those curves.

## Verification

Install the Chromium test browser once, then run the full suite.

```sh
yarn playwright install chromium
yarn run check
```

The suite runs type checking, unit tests, a production build and Playwright against that build. It checks the 14 pages, legacy redirects, localized metadata, keyboard navigation, mobile layouts, reduced motion, script-free reading and portrait failure. Automated axe checks complement manual review.

To test an existing local container, set `TEST_URL=http://127.0.0.1:5001` when running `yarn test:e2e`.

## Hosting

Railway builds the root Dockerfile. The runtime starts Nitro from `.output/server/index.mjs` and reads the injected `PORT`. The current domain targets 8080. Compose maps the local host port 5001 to container port 8080. Keep the site URL set to `https://dzadu.dev` for canonical links and shared images.

Verify a candidate release in an isolated environment before changing production. A direct 200 from `/` is the proposed health check. Check the homepages, language links and old URLs separately. The build and verification commands do not deploy the site.
