# Conlee Junk Removal: sample website

A concept website for a fictional Nashville junk removal and dumpster rental company. Big Blue Web Services built it as a live sample.

Live at **https://junk.bigblueweb.com**. The site is kept out of search results on purpose.

Conlee Junk Removal is not a real business. Its names, people, reviews, prices and figures are sample content.

## What's on the site

- **Instant price:** customers pick items or a load size, and a truck graphic fills as the price updates.
- **Online booking:** junk pickup, dumpster rental, cleanout estimates and business pickups. It includes a ZIP check, a 14-day calendar, two-hour arrival windows, a running summary and a confirmation with a calendar file.
- **Dumpster rentals:** 10 to 30 yards, drawn to scale, with a size helper.
- **What we take:** a searchable A–Z list of 98 items, plus a page on where the junk goes (donation, recycling, landfill).
- **Service area:** a county map, a ZIP checker and city pages.
- **More pages:** cleanouts, commercial accounts, reviews, FAQ, careers, contact and a brand guide.

There are 41 pages in all, built as plain HTML, CSS and JavaScript with no framework.

## Build

You need Node 18 or newer.

```sh
npm install
npm run build
```

The site is written to `dist/`. This repository also includes `dist/` as it is deployed now.

## Project layout

| Path | What it holds |
| --- | --- |
| `build.mjs` | Generates every page, the CSS and JS bundles, `robots.txt` and `.htaccess` into `dist/` |
| `src/data.mjs` | Pricing tiers, items, dumpster sizes, ZIP codes, zones and arrival windows |
| `src/content.mjs` | Copy for services, cleanouts, commercial pages, areas, reviews, FAQs and jobs |
| `src/layout.mjs` | Page shell: head, header, menus, footer and the icon sprite |
| `src/pages-*.mjs` | Page templates |
| `src/illus.mjs` | SVG illustrations: truck, dumpsters, map |
| `src/css/`, `src/js/` | Styles and site behavior, including the price engine and booking flow |
| `src/brand/`, `src/fonts/`, `src/img/` | Logo files, self-hosted fonts and photos |
| `tools/` | One-off generators whose output is already committed |

The scripts in `tools/` are:

- `map.mjs` rebuilds `src/map.json` from us-atlas: `node tools/map.mjs`.
- `text2path.py` and `brand.py` turn the logo lettering into outlines. They need Python with fontTools and the Rubik and Figtree TTF files.

## Deploy

`dist/` is a static site. To deploy it to Hostinger:

```sh
hostinger up dist --domain junk.bigblueweb.com --yes
```

The site is kept out of search results in three ways:

- Every page has a `noindex` robots meta tag.
- `.htaccess` sends an `X-Robots-Tag: noindex` header on every response.
- `robots.txt` allows crawling on purpose, so crawlers can see the noindex.

Remove all three before using this as a real company's site.

## Credits

- Icons: [Lucide](https://lucide.dev), ISC License (`licenses/ISC-Lucide.txt`)
- Fonts: [Rubik](https://github.com/googlefonts/rubik) and [Figtree](https://github.com/erikdkennedy/figtree), SIL Open Font License 1.1 (`licenses/`)
- Photos: [Pexels](https://www.pexels.com), Pexels License
- County outlines: [us-atlas](https://github.com/topojson/us-atlas), ISC License, from US Census Bureau data
