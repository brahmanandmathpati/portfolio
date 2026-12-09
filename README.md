<div align="center">

# Brahmanand Mathpati · Portfolio

**A dark, bold-type portfolio where a swarm of animated "agent" cursors builds the page in front of you.**

[![Live site](https://img.shields.io/badge/live-site-f2431e?style=flat-square)](https://personal-portfolio-brahma15.vercel.app)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/brahmanandmathpati/portfolio/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/brahmanandmathpati/portfolio/actions)
![Dependencies](https://img.shields.io/badge/dependencies-0-3ddc84?style=flat-square)
![Vanilla](https://img.shields.io/badge/HTML%20·%20CSS%20·%20JS-vanilla-060606?style=flat-square)

[**View the live site →**](https://personal-portfolio-brahma15.vercel.app)

</div>

---

## About

This is the personal portfolio of **Brahmanand Mathpati**, a final-year B.Tech CSE (AI) student looking
for Data Analyst, Data Scientist and AI Engineer internships. It showcases five data and ML projects,
experience, education and certifications.

The page is built as a small piece of theatre: as you scroll, named cursors fly to each element, draw a
blue selection frame around it, and the element is "built" by typing it out or fading it in. It is plain
HTML, CSS and JavaScript with **no framework, no build step and no dependencies**.

## Features

- **Agent build sequence.** Twelve named cursors with spring physics and motion blur, selection frames with
  size labels and handles, a build queue and a boot screen.
- **Rich but tasteful motion.** Scroll-progress rail, hero parallax, follower ring, magnetic buttons, card
  spotlight, a scroll-driven outline-lettering strip, click sparks and a typing role line.
- **Contact that works.** Copy-to-clipboard email, plus LinkedIn, GitHub and resume links.
- **Accessible.** Semantic landmarks, a skip link, visible focus states, full text for every typed heading
  (screen readers get the whole string) and full `prefers-reduced-motion` support.
- **Controllable.** A dock toggle turns the agents off at any time. Fewer agents run on small screens.
- **Fast.** One image, animations on `transform` and `opacity`, no JavaScript libraries.
- **Secure by default.** A strict Content-Security-Policy and hardened response headers (see [Security](#security)).

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, `translate` and `mask`) |
| Behaviour | Vanilla JavaScript, `IntersectionObserver`, Web Animations API |
| Fonts | Anton, Inter and JetBrains Mono from Google Fonts |
| Hosting | Vercel (static) |

## Project structure

```text
.
├── index.html                 # the page
├── css/
│   ├── style.css              # base design: colours, type, layout, sections
│   └── motion.css             # extra animation and contact-detail styles (optional)
├── js/
│   ├── init.js                # pre-paint flag for JS / reduced motion
│   ├── app.js                 # agent cursors, selection frames, build queue
│   └── motion.js              # parallax, ring, sparks, copy buttons (optional)
├── assets/
│   └── portrait.png           # transparent cut-out portrait
├── vercel.json                # security headers and caching
├── robots.txt
├── .well-known/security.txt
├── .github/                   # CI, Dependabot, issue and PR templates, CODEOWNERS
├── LICENSE, NOTICE.md         # MIT for the code; personal content excluded
├── SECURITY.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, CHANGELOG.md
└── README.md
```

`motion.css` and `motion.js` are independent of the base files. Delete both (and their two tags in
`index.html`) to remove every extra effect and keep only the core agent sequence.

## Getting started

You only need a static file server.

```bash
git clone https://github.com/brahmanandmathpati/portfolio.git
cd portfolio

# pick one
python -m http.server 4173
npx serve .
```

Then open <http://localhost:4173>.

## Make it your own

1. **Content.** Edit the text, project cards, experience and certifications in `index.html`.
2. **Photo.** Replace `assets/portrait.png` with your own **transparent PNG** at about 4:5 (for example 900 × 1125),
   cropped from the head to the hips. A plain, evenly lit background makes a cleaner cut-out.
3. **Colours and fonts.** Change the variables at the top of `css/style.css`:
   ```css
   :root { --bg: #060606; --accent: #f2431e; --blue: #4aa8ff; /* ... */ }
   ```
4. **Agents.** Rename or recolour the cursors in the `AGENTS` array at the top of `js/app.js`.
5. **Typing role line.** Edit `PHRASES` in `js/motion.js`.
6. **Links and metadata.** Update the contact links, `<title>`, description and Open Graph tags in `index.html`,
   and `Contact`, `Canonical` and `Policy` in `.well-known/security.txt`.

Please read [NOTICE.md](NOTICE.md) as well: the code is MIT, but the photo and personal content are not.

## Deployment

The site is static, so any static host works. With Vercel:

```bash
npm i -g vercel
vercel deploy --prod
```

`vercel.json` applies the security headers and long-term caching for `assets/`. On another host, copy those
headers into its configuration.

## Security

- No backend, forms, cookies, analytics or third-party scripts: the site collects nothing from visitors.
- A strict **Content-Security-Policy** allows scripts only from the site itself.
- HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and
  `Cross-Origin-Opener-Policy` are set in `vercel.json`.
- External links use `rel="noopener noreferrer"`.

To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Accessibility and performance

- Typed text keeps its full string in an `aria-label`, so assistive technology never reads it letter by letter.
- With `prefers-reduced-motion: reduce`, or with the dock toggle off, content appears at once: no cursors,
  no typing and no parallax.
- Animations use `transform` and `opacity`, and the cursors run in a single `requestAnimationFrame` loop.

## Contributing

Bug fixes and accessibility or performance improvements are welcome. Please read
[CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) first.

## License

Code: [MIT](LICENSE) © 2026 Brahmanand Mathpati.
The portrait photo and personal content are **not** covered by the MIT license. See [NOTICE.md](NOTICE.md).

## Contact

- Website: [personal-portfolio-brahma15.vercel.app](https://personal-portfolio-brahma15.vercel.app/#contact)
- LinkedIn: [brahmanand-mathpati](https://www.linkedin.com/in/brahmanand-mathpati-b7a0a6334/)
- GitHub: [@brahmanandmathpati](https://github.com/brahmanandmathpati)
