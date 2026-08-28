# ST4CK Landing Repository Instructions

## Scope

- This repository owns the public ST4CK website: `/`, `/bubble`, `/docs`, `/privacy`, and `/terms`.
- The authenticated product remains in `edo-ceder/fig-video-scribe` and is hosted on Render at `https://app.st4ck.io`.
- Public-site changes belong here so they do not require a Render deployment of the product application.
- Sign-in and product CTAs must point to `https://app.st4ck.io`.

## Deployment

- Host this repository on Vercel in the `inbar-reems-projects` team.
- Use the Vercel project `st4ck-landing`.
- Build with `npm run build`; the output directory is `dist`.
- Verify a preview deployment before promoting a website change to production.
- Do not describe a local build or preview URL as the canonical public website until its production domain has been assigned and verified.

## Branding and previews

- Favicons, Open Graph images, Twitter-card images, and site artwork must be ST4CK-owned. Lovable branding and `lovable-tagger` are not allowed.
- The preview title is `st4ck. Own your software.`
- The preview description is `The product lifecycle platform everyone on your team actually wants to use.`
- The product sequence is `See. Ask. Act.` in that order.
