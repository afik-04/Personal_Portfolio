# Personal Portfolio — Afraz Navbahorov

A lightweight, animated personal portfolio built with vanilla HTML, CSS, and JavaScript. No build step required.

## Pages

- `index.html` — Landing page
- `about.html` — About me / stack
- `contacts.html` — Contact form
- `404.html` — Not-found page

## Features

- Clean, responsive layout (desktop, tablet, mobile)
- Smooth entrance animations (fade-up, slide-down, slide-in)
- Scroll-triggered reveal via `IntersectionObserver`
- Animated nav underline and button micro-interactions
- Accessible: skip link, `aria-current`, visually-hidden labels, focus-visible styles
- Respects `prefers-reduced-motion`
- SEO-ready: per-page titles, descriptions, Open Graph and Twitter cards, canonical links, `robots.txt`
- Self-hosted Google Fonts (Montserrat) with `preconnect`
- Progressive enhancement: the site works with JavaScript disabled

## Local development

Any static file server works. From the repo root:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then open http://localhost:8000 in your browser.

## Deployment

The site is 100% static and can be deployed to:

- GitHub Pages (enable Pages → `main` / root)
- Netlify (drop the folder in the dashboard or connect the repo)
- Vercel (`vercel deploy`)
- Cloudflare Pages
- Any static host / CDN

## Project structure

```
.
├── Css/
│   └── style.css        # Styles, design tokens, animations, media queries
├── img/
│   ├── bg.jpg           # Background image
│   ├── code.svg         # Logo / favicon
│   ├── mail.svg
│   ├── me.png           # Portrait
│   └── tel.svg
├── js/
│   └── main.js          # Scroll reveal + form handling
├── 404.html
├── about.html
├── contacts.html
├── index.html
├── robots.txt
└── README.md
```

## License

All rights reserved © Afraz Navbahorov.
