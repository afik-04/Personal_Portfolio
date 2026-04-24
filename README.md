# Personal Portfolio — Afraz Navbahorov

[![CI](https://github.com/afik-04/Personal_Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/afik-04/Personal_Portfolio/actions/workflows/ci.yml)
[![Deploy](https://github.com/afik-04/Personal_Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/afik-04/Personal_Portfolio/actions/workflows/deploy.yml)

Static personal portfolio site built with plain **HTML5 + CSS3 + vanilla JavaScript** — no
framework, no build step. Designed with production quality in mind: accessible, SEO-ready,
fast, and automatically deployed to GitHub Pages.

**Live site:** <https://afik-04.github.io/Personal_Portfolio/>

## Features

- Responsive, accessible layout (semantic HTML, skip link, `:focus-visible`, `prefers-reduced-motion`)
- Complete SEO metadata — unique titles/descriptions per page, Open Graph + Twitter cards,
  canonical URLs, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`
- PWA-ready: `site.webmanifest`, theme color, SVG favicon, apple-touch-icon
- Performance: preconnect/preload fonts, image `width`/`height`, `loading="lazy"`,
  `fetchpriority` hints, hero-image preload
- Contact form with client-side validation, honeypot, accessible error messages, and a
  Formspree-compatible endpoint (see [Contact form setup](#contact-form-setup))
- Custom `404.html`
- Tooling: Prettier, html-validate, EditorConfig
- CI: Prettier + html-validate on every push/PR
- CD: automatic deployment to GitHub Pages from `main`

## Project structure

```
.
├── Css/
│   └── style.css          # Main stylesheet (CSS variables, responsive, a11y)
├── img/                   # Images (bg, portrait, icons)
├── js/
│   └── contact-form.js    # Form validation + Formspree submission
├── .github/workflows/
│   ├── ci.yml             # Lint + HTML validation
│   └── deploy.yml         # GitHub Pages deploy
├── index.html
├── about.html
├── contacts.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── package.json
└── README.md
```

## Getting started

Requires [Node.js](https://nodejs.org/) 18+ (only for local tooling / linting). For just
viewing the site locally you can open `index.html` in a browser — but a local server is
recommended so relative URLs, the manifest, and the form work correctly.

```bash
# Install dev tooling (Prettier + html-validate)
npm install

# Serve locally at http://localhost:8080
npm run serve

# Format code
npm run format

# Check formatting + HTML validity
npm run lint
```

## Contact form setup

The form at [`contacts.html`](./contacts.html) uses [Formspree](https://formspree.io/) for
submissions (no backend needed).

1. Sign up at <https://formspree.io> and create a new form.
2. Copy the form endpoint (looks like `https://formspree.io/f/abc123`).
3. In `contacts.html`, replace `YOUR_FORM_ID` in the `<form action="...">` attribute with
   your actual ID.

Until the endpoint is configured, the form will show a friendly error pointing visitors to
the email address.

## Deployment

Deployment to **GitHub Pages** is fully automated via
[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. Push to `main` (or merge a PR into `main`).
2. The `deploy` workflow uploads the repo as a Pages artifact and publishes it.
3. The site becomes available at
   <https://afik-04.github.io/Personal_Portfolio/>.

**One-time setup (already done once per repo):**

- Go to **Settings → Pages** and set **Source** to **GitHub Actions**.

## Customization

- **Colors / branding** — tweak CSS variables at the top of `Css/style.css`
  (`--color-primary`, `--color-bg`, etc.).
- **Copy / content** — edit `index.html`, `about.html`, `contacts.html`.
- **Images** — replace `img/me.png` and `img/bg.jpg`. Keep the `width`/`height` HTML
  attributes in sync.
- **Social metadata** — update OG/Twitter tags in each HTML file. The canonical URL
  defaults to `https://afik-04.github.io/Personal_Portfolio/`.

## Accessibility

The site targets WCAG 2.1 AA:

- Landmark regions (`<header>`, `<nav>`, `<main>`, `<footer>`)
- Skip-to-content link
- Visible focus styles (`:focus-visible`)
- Proper heading hierarchy
- `aria-current="page"` on the active nav link
- `aria-label` / `aria-hidden` on decorative elements
- Form labels, `aria-invalid`, and live error messages
- `prefers-reduced-motion` support
- Print styles

## License

[MIT](./LICENSE) © Afraz Navbahorov
