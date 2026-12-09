# Security Policy

## Supported versions

This is a static site deployed from the `main` branch. Only the latest deployed version is supported.

## Reporting a vulnerability

Please **do not open a public issue** for security problems.
Report privately through GitHub: **Security → [Report a vulnerability](https://github.com/brahmanandmathpati/portfolio/security/advisories/new)**.

Include what you found, the steps to reproduce it and the impact you expect. You can expect an
acknowledgement within 5 days and a fix or an explanation as soon as practical.

## Security measures in this project

- **No backend, no database, no forms, no cookies, no analytics, no third-party scripts.**
  Nothing is collected from visitors.
- **Content-Security-Policy** (in `vercel.json`) allows scripts only from the site itself, so inline
  or injected scripts do not run. Styles and fonts are limited to the site and Google Fonts.
- Strict-Transport-Security, `X-Content-Type-Options`, `X-Frame-Options: DENY` (clickjacking),
  `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy` headers are set.
- All external links use `rel="noopener noreferrer"`.
- No secrets belong in this repository. `.gitignore` excludes `.env*`, keys and deployment folders.
- Dependabot keeps the GitHub Actions versions up to date.

If you fork this project, keep these headers when you deploy it.
