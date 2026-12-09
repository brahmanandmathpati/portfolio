<div align="center">

<img src="docs/screenshots/hero.jpg" alt="Portfolio hero: big orange PORTFOLIO lettering, portrait, name and animated agent cursors" width="100%">

# Brahmanand Mathpati · Portfolio

### Watch a swarm of AI "agent" cursors build my portfolio, live, as you scroll.

<p>
  <a href="https://portfolio-one-fawn-ofar2z44rv.vercel.app"><img src="https://img.shields.io/badge/%E2%96%B6%20Live%20site-open-f2431e?style=for-the-badge" alt="Live site"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4aa8ff?style=for-the-badge" alt="MIT license"></a>
  <a href="https://github.com/brahmanandmathpati/portfolio/actions"><img src="https://img.shields.io/github/actions/workflow/status/brahmanandmathpati/portfolio/ci.yml?branch=main&style=for-the-badge&label=CI" alt="CI status"></a>
</p>
<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel">
  <img src="https://img.shields.io/badge/dependencies-0-3ddc84?style=flat-square" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/build%20step-none-8b8880?style=flat-square" alt="No build step">
</p>

**[Live site](https://portfolio-one-fawn-ofar2z44rv.vercel.app)** ·
**[Projects](https://portfolio-one-fawn-ofar2z44rv.vercel.app/#work)** ·
**[Contact](https://portfolio-one-fawn-ofar2z44rv.vercel.app/#contact)** ·
**[Report a bug](https://github.com/brahmanandmathpati/portfolio/issues/new/choose)**

</div>

---

## 👋 About

I'm **Brahmanand Mathpati**, a final-year B.Tech CSE (AI) student. I build end-to-end data and ML
projects, from messy CSVs and pipelines to models, dashboards and LLM tools. I'm looking for
**Data Analyst, Data Scientist and AI Engineer internships** and I'm open to relocating anywhere in India.

This repository is my portfolio site. Instead of a static page, the site **performs its own build**:
twelve named cursors fly to each element, draw a blue selection frame around it, and the element types
itself out or fades in, like watching a team of agents ship a website in real time.

<div align="center">
<img src="docs/screenshots/projects.jpg" alt="Featured projects section being built by agent cursors" width="100%">
</div>

## ✨ Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🤖 Agent build sequence</h3>
      Twelve cursors (Layout, Typeset, Palette, Copy, Motion, Deploy and more) with spring physics,
      motion blur, selection frames, size labels and a build queue that follows your scroll.
    </td>
    <td width="50%" valign="top">
      <h3>🎬 Motion with taste</h3>
      Scroll-progress rail, hero parallax, magnetic buttons, card spotlight, a scroll-driven
      outline-lettering strip, click sparks and a typing role line.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>♿ Accessible by design</h3>
      Skip link, semantic landmarks, visible focus, full <code>aria-label</code> text for every
      typed heading and complete <code>prefers-reduced-motion</code> support.
    </td>
    <td valign="top">
      <h3>🔒 Secure by default</h3>
      Strict Content-Security-Policy, HSTS, clickjacking protection and no third-party scripts,
      cookies, trackers or forms.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>⚡ Zero dependencies</h3>
      Plain HTML, CSS and JavaScript. No framework, no bundler, no <code>node_modules</code>.
      Clone it and open it.
    </td>
    <td valign="top">
      <h3>🎛️ You're in control</h3>
      A dock toggle switches the agents off at any time, and small screens run fewer agents.
    </td>
  </tr>
</table>

## 🧠 How the agents build the page

```mermaid
flowchart LR
    A[Element scrolls<br>into view] --> B[Build queue<br>sorted top to bottom]
    B --> C[Two free agents<br>fly to the element]
    C --> D[Blue selection frame<br>grows with size label]
    D --> E{Element type}
    E -->|Heading| F[Types out<br>letter by letter]
    E -->|Anything else| G[Fades in<br>from a blur]
    F --> H[Frame fades,<br>agents released]
    G --> H
```

Every element marked with `data-build` joins the queue when it appears. Text marked with `data-type`
types itself, and everything else fades in. With reduced motion or the agents switched off, content
simply appears.

## 🗂️ What's on the site

| Section | What you'll find |
| --- | --- |
| **Hero** | Name, role, a typing "Aspiring Data Analyst / Data Scientist / AI Engineer" line, stats |
| **Featured projects** | Self-Learning AI Agent, QuickBite, System Capacity & Care Load Analytics, TeleConnect Churn, EduPro Learner Analytics |
| **About** | How I work, and the skills I can defend in an interview |
| **Journey** | Data Analyst internship, AWS Cloud Club Technical Head, B.Tech CSE (AI) |
| **Certifications** | AWS AI Practitioner Challenge, AWS Cloud Practitioner Essentials, Intro to Generative AI, OCI AI Foundations |
| **Contact** | Email (one-click copy), LinkedIn, GitHub and resume |

## 📁 Project structure

```text
portfolio/
├── index.html                  # the page
├── css/
│   ├── style.css               # design system: colours, type, layout, sections
│   └── motion.css              # extra animations and contact styles (optional)
├── js/
│   ├── init.js                 # pre-paint flag for JS / reduced motion
│   ├── app.js                  # agent cursors, selection frames, build queue
│   └── motion.js               # parallax, ring, sparks, copy buttons (optional)
├── assets/
│   └── portrait.png            # transparent cut-out portrait
├── docs/screenshots/           # images used in this README
├── vercel.json                 # security headers and caching
├── robots.txt
├── .well-known/security.txt
└── .github/                    # CI, Dependabot, issue and PR templates
```

> `motion.css` and `motion.js` are fully independent. Delete them (and their two tags in `index.html`)
> to keep only the core agent sequence.

## 🚀 Quick start

```bash
git clone https://github.com/brahmanandmathpati/portfolio.git
cd portfolio

python -m http.server 4173     # or: npx serve .
```

Open **<http://localhost:4173>**. That's it: no install, no build.

## 🎨 Make it your own

| Change | Where |
| --- | --- |
| Text, projects, experience, certifications | `index.html` |
| Photo (transparent PNG, about 4:5, head to hips) | `assets/portrait.png` |
| Colours and fonts | variables at the top of `css/style.css` |
| Agent names and colours | `AGENTS` array in `js/app.js` |
| Typing role line | `PHRASES` in `js/motion.js` |
| Page title, description, Open Graph, canonical URL | `<head>` of `index.html` |

```css
:root {
  --bg: #060606;      /* background */
  --accent: #f2431e;  /* orange */
  --blue: #4aa8ff;    /* selection frames */
}
```

> **Note:** the code is MIT-licensed, but my photo and personal content are not. Replace them before you
> publish your own version. See [NOTICE.md](NOTICE.md).

## ☁️ Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbrahmanandmathpati%2Fportfolio)

Or from the command line:

```bash
npm i -g vercel
vercel deploy --prod
```

Any static host works. `vercel.json` carries the security headers, so copy them if you deploy elsewhere.

## 🔒 Security

| Protection | Setting |
| --- | --- |
| Content-Security-Policy | scripts from the site only; fonts from Google Fonts only |
| Strict-Transport-Security | 2 years, subdomains included |
| Clickjacking | `X-Frame-Options: DENY` and `frame-ancestors 'none'` |
| MIME sniffing | `X-Content-Type-Options: nosniff` |
| Browser features | camera, microphone, location, payment and USB disabled |
| Data collected | none: no cookies, analytics, trackers or forms |

Found a vulnerability? Please report it privately. See [SECURITY.md](SECURITY.md).

## 🤝 Contributing

Bug fixes and accessibility or performance improvements are welcome.
Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) before you open a pull request.

## 📄 License

Code released under the [MIT License](LICENSE) © 2026 Brahmanand Mathpati.
The portrait and personal content are excluded. See [NOTICE.md](NOTICE.md).

---

<div align="center">

### Let's connect

<a href="https://portfolio-one-fawn-ofar2z44rv.vercel.app/#contact"><img src="https://img.shields.io/badge/Website-f2431e?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website"></a>
<a href="https://www.linkedin.com/in/brahmanand-mathpati-b7a0a6334/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
<a href="https://github.com/brahmanandmathpati"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>

<sub>If you like the agent build effect, a ⭐ on the repo is appreciated.</sub>

</div>
