# eis-core-web

Static website for E.I.S CORE, deployed as a Cloudflare Workers Static Assets worker.

- Name: `eis-core-web`
- Static assets directory: `./website`
- Candidate target: `https://eis-core-web.3zcod3.workers.dev`

This repository is independent from the desktop project at `ezshelbyx/eis-core`. It does not modify that repository.

## Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Cloudflare Workers Static Assets
- Wrangler

## Project layout

```text
eis-core-web/
├── website/
│   ├── index.html
│   ├── assets/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   └── pages/
├── wrangler.jsonc
├── README.md
├── LICENSE
└── .gitignore
```

## Pages

- `index.html` — home
- `pages/product.html` — product overview
- `pages/docs.html` — documentation reference
- `pages/about.html` — about

## Local preview

```bash
# The simplest preview is to serve the static site directly.
# Wrangler can also serve static assets locally:
npx wrangler pages dev ./website
```

## Deploy

Deployment depends on a Cloudflare account and the `3zcod3` subdomain being available and authorized.

```bash
npx wrangler deploy
```

Do not deploy without the required account authorization.

## Repository split

- Desktop project: `https://github.com/ezshelbyx/eis-core`
- Website project: `https://github.com/ezshelbyx/eis-core-web`

## License

MIT, see `LICENSE`.
