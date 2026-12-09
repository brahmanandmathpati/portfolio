# Contributing

Thanks for taking an interest. This is a personal portfolio, so I mostly welcome **bug fixes,
accessibility improvements, performance fixes and documentation**. Content changes (my bio,
projects, photo) are not accepted, but you are free to fork the project and make it your own.

## Getting started

```bash
git clone https://github.com/brahmanandmathpati/portfolio.git
cd portfolio
python -m http.server 4173   # or: npx serve .
```

Open <http://localhost:4173>. There is no build step and there are no dependencies.

## Before you open a pull request

1. Open an issue first for anything bigger than a small fix.
2. Keep the project dependency-free (plain HTML, CSS and JavaScript).
3. Do not add inline scripts or third-party scripts. The Content-Security-Policy forbids them.
4. Keep `prefers-reduced-motion` working: every animation needs a calm fallback.
5. Check keyboard navigation and contrast (WCAG AA) after UI changes.
6. Run `node --check js/init.js js/app.js js/motion.js` and make sure the console has no errors.
7. Use [Conventional Commits](https://www.conventionalcommits.org), such as `fix: ...`, `feat: ...` or `docs: ...`.

## Licence

By contributing you agree that your code is released under the [MIT License](LICENSE).
