# Wheatstone Gates — Sample Website (Ideation)

> **Status: ideation / sample project.** This is a concept build for Wheatstone
> Gates, a solar energy company in Nigeria — not the company's official live
> site. Contact details, testimonials, stats and product specs throughout the
> site are illustrative placeholders. See [Before this goes live](#before-this-goes-live)
> before using it as the real public site.

A dark, editorial-style marketing site: home, about, projects, products, and a
conversational multi-step "get a quote" form.

## Tech stack

Plain HTML, CSS and vanilla JavaScript. No framework, no build step, no
dependencies to install. It deploys as-is to any static host.

## Project structure

```
.
├── index.html          Home
├── about.html           About / story / process
├── projects.html        Project gallery
├── products.html        Product catalogue
├── contact.html         Multi-step "get a quote" form
├── css/style.css        Shared stylesheet (layout, responsive rules, hover/focus states)
├── js/site.js            Scroll-reveal, parallax and stat count-up (shared by every page)
├── js/quote-form.js      Multi-step quote form logic (contact.html only)
├── assets/               Images and logo
├── robots.txt / sitemap.xml
└── vercel.json           Clean URLs config (/about instead of /about.html)
```

## Running it locally

No build step — just serve the folder.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Double-clicking `index.html` also works
directly (the site makes no network requests other than loading Google
Fonts), but a local server is closer to how it behaves once deployed.

## Deploying

This repo is ready to import into [Vercel](https://vercel.com) as-is:

1. New Project → Import this GitHub repo.
2. No build command / output directory needed — it's static.
3. Vercel auto-deploys every push to `main`.

`vercel.json` enables clean URLs, so `/about` serves `about.html` (and
`/about.html` redirects to `/about`).

## SEO

Each page has a unique `<title>` and `<meta name="description">`, a
`rel="canonical"` link, Open Graph + Twitter Card tags for link previews, and
a favicon. The homepage includes `LocalBusiness` JSON-LD structured data. A
`robots.txt` and `sitemap.xml` are included at the site root.

### Before this goes live

The scaffolding above is real, but a few things are placeholders from the
ideation stage and need attention before this represents the actual business
publicly:

- **Domain.** Canonical URLs, Open Graph tags, `robots.txt` and
  `sitemap.xml` currently point at
  `https://wheatstone-gates-solar-website.vercel.app`. Once there's a real
  production domain, find-and-replace that string across all `.html` files,
  `robots.txt`, and `sitemap.xml`.
- **Contact info.** The phone number (`+234 800 000 0000`), email, and
  Instagram/WhatsApp handles are sample values reused throughout the site,
  the footer, and the homepage's JSON-LD — swap them for the real business
  details (and keep them consistent everywhere — inconsistent name/address/
  phone info across a site actively hurts local SEO).
- **Content.** Testimonials, install stats (200+ installations, 1200kW,
  etc.), and product specs on the Products page are illustrative, not real
  figures — replace with verified numbers before publishing.
- **Indexing.** If you don't want this sample discovered by search engines
  before the real content is in place, add `<meta name="robots"
  content="noindex">` to each page's `<head>`, or use Vercel's password
  protection / a preview deployment instead of promoting it to production —
  then remove that tag once the real content ships.
- Once live, submit `sitemap.xml` to Google Search Console and Bing Webmaster
  Tools.
