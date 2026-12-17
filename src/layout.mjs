import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { site } from './data.mjs';
import { junkServices, cleanouts, commercial, areas } from './content.mjs';

const sym = JSON.parse(readFileSync(new URL('./brand/symbols.json', import.meta.url)));
const dims = JSON.parse(readFileSync(new URL('./imgdims.json', import.meta.url)));
const LUCIDE = process.env.LUCIDE_DIR || fileURLToPath(new URL('../node_modules/lucide-static/icons', import.meta.url));

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const used = new Set();
export const resetIcons = () => used.clear();
export const i = (n, cls = '') => { used.add(n); return `<svg class="ico${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${n}"/></svg>`; };

export function img(name, alt, sizes = '100vw', { eager = false, cls = '' } = {}) {
  const [w, h] = dims[name] || [1600, 1066];
  return `<img${cls ? ` class="${cls}"` : ''} src="{{root}}assets/img/${name}-800.webp" srcset="{{root}}assets/img/${name}-800.webp 800w, {{root}}assets/img/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

function sprite() {
  const icons = [...used].map(n => {
    const raw = readFileSync(`${LUCIDE}/${n}.svg`, 'utf8');
    const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s+/g, ' ').trim();
    return `<symbol id="i-${n}" viewBox="0 0 24 24">${inner}</symbol>`;
  }).join('');
  // white-on-orange logo for dumpsters and orange bands
  const logoW = sym.logo.replace('id="logo"', 'id="logo-w"').replace('var(--m1,#FF5B1F)', '#0E3A43').replace('var(--m2,#0E3A43)', '#FFFFFF').replace('var(--m4,#0E3A43)', '#FF5B1F').replace('var(--l1,#0E3A43)', '#FFFFFF').replace('var(--l2,#FF5B1F)', '#0E3A43');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><!-- Icons: Lucide, ISC License -->${sym.logo}${logoW}${sym.mark}${icons}</svg>`;
}

function megaJunk(r) {
  const a = junkServices.slice(0, 4), b = junkServices.slice(4);
  const link = s => `<a class="mega-a" href="${r}services/${s.slug}.html">${i(s.icon)}<span><strong>${s.nav}</strong><small>${s.handles.slice(0, 3).join(', ')}</small></span></a>`;
  return `<div class="mega" id="m-junk" hidden><div class="wrap mega-in">
<div><h3>Household items</h3>${a.map(link).join('')}</div>
<div><h3>Outdoor, tech & remodel</h3>${b.map(link).join('')}<a class="mega-a" href="${r}junk-removal.html">${i('truck')}<span><strong>All junk removal</strong><small>How it works, what is included, pricing</small></span></a></div>
<aside class="mega-side"><h4>Not sure we take it?</h4><p>Search over 100 items to see if we take it and where it goes.</p><form class="mini-search" action="${r}what-we-take.html" role="search"><label class="sr" for="mq">Search items</label><input id="mq" name="q" type="search" placeholder="Try “piano” or “paint”" autocomplete="off"><button class="btn btn-sm" type="submit">${i('search')}<span class="sr">Search</span></button></form><a class="lnk" href="${r}pricing.html">See all prices ${i('arrow-right')}</a></aside>
</div></div>`;
}
function megaList(id, title, list, base, side) {
  return `<div class="mega" id="${id}" hidden><div class="wrap mega-in mega-2">
<div><h3>${title}</h3><div class="mega-grid">${list.map(s => `<a class="mega-a" href="{{root}}${base}${s.slug}.html">${i(s.icon)}<span><strong>${s.nav}</strong><small>${s.handles.slice(0, 2).join(', ')}</small></span></a>`).join('')}</div></div>
<aside class="mega-side">${side}</aside></div></div>`;
}
function megaAbout() {
  const L = [['about', 'users', 'About Conlee', 'Family-run in Nashville since 2009'], ['where-it-goes', 'recycle', 'Where your junk goes', 'Donation and recycling, by the numbers'], ['reviews', 'star', 'Reviews', `${site.rating} stars from ${site.reviewCount} customers`], ['service-area', 'map-pin', 'Service area', '8 counties, 3 yards, ZIP code check'], ['faq', 'circle-help', 'FAQ', 'Booking, pricing, dumpsters and more'], ['careers', 'hard-hat', 'Careers', 'Hiring crew members and drivers']];
  return `<div class="mega" id="m-about" hidden><div class="wrap mega-in mega-2"><div><h3>Company</h3><div class="mega-grid">${L.map(([h, ic, t, s]) => `<a class="mega-a" href="{{root}}${h}.html">${i(ic)}<span><strong>${t}</strong><small>${s}</small></span></a>`).join('')}</div></div>
<aside class="mega-side"><h4>Talk to a real person</h4><p>${site.phoneHours}.</p><a class="big" href="tel:${site.tel}">${site.phone}</a><a class="lnk" href="{{root}}contact.html">All contact options ${i('arrow-right')}</a></aside></div></div>`;
}

function header(r, active) {
  const A = k => (active === k ? ' aria-current="page"' : '');
  const B = (k, label, id) => `<li><button class="nav-a${active === k ? ' on' : ''}" type="button" aria-expanded="false" aria-controls="${id}">${label}${i('chevron-down')}</button></li>`;
  return `<a class="skip" href="#main">Skip to content</a>
<div class="demo" role="note"><div class="wrap"><p><strong>Concept site.</strong> <span class="demo-l">Conlee Junk Removal is a fictional company. Prices, figures, reviews and bookings are sample content, and nothing you enter is sent anywhere. Photography: Pexels.</span><span class="demo-s">Fictional company, sample content.</span></p><button type="button" class="demo-x" aria-label="Hide this notice">${i('x')}</button></div></div>
<div class="util"><div class="wrap">
<p>${i('clock')}<span>Same-day pickup when you book by noon</span></p>
<div class="util-r"><a class="hide-s" href="${r}service-area.html">${i('map-pin')}8 Middle Tennessee counties</a><a class="hide-s" href="${r}commercial.html">Commercial accounts</a><a class="hide-s" href="${r}careers.html">Careers</a><a href="sms:${site.tel}">${i('camera')}Text a photo for a quote</a></div>
</div></div>
<header class="hdr"><div class="wrap hdr-in">
<a class="brand" href="${r}index.html" aria-label="${site.name} home"><svg class="logo" viewBox="0 0 ${sym.LW} 66" aria-hidden="true"><use href="#logo"/></svg></a>
<nav class="nav" aria-label="Main"><ul>
${B('junk', 'Junk removal', 'm-junk')}
<li><a class="nav-a" href="${r}dumpster-rentals.html"${A('dumpsters')}>Dumpsters</a></li>
${B('clean', 'Cleanouts', 'm-clean')}
${B('biz', 'Commercial', 'm-biz')}
<li><a class="nav-a" href="${r}pricing.html"${A('pricing')}>Pricing</a></li>
${B('about', 'About', 'm-about')}
</ul></nav>
<div class="hdr-cta"><a class="hdr-tel" href="tel:${site.tel}"><small>Call or text</small><b>${site.phone}</b></a><a class="btn btn-sm" href="${r}book.html">${i('calendar-check')}Book online</a></div>
<button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu">${i('menu')}</button>
</div>
${megaJunk(r)}
${megaList('m-clean', 'Cleanouts', cleanouts, 'cleanouts/', `<h4>Free estimate visit</h4><p>Bigger cleanouts get a free walk-through, in person or by video, and a written price that will not go up.</p><a class="btn btn-sm" href="{{root}}book.html#cleanout">Book an estimate</a><a class="lnk" href="{{root}}cleanouts.html">All cleanout services ${i('arrow-right')}</a>`)}
${megaList('m-biz', 'For businesses', commercial, 'commercial/', `<h4>Open an account</h4><p>Net-30 billing, priority dispatch and photo proof for every job.</p><a class="btn btn-sm" href="{{root}}commercial/account.html">Apply in 2 minutes</a><a class="big" href="tel:${site.bizTel}">${site.bizPhone}</a>`)}
${megaAbout()}
</header>
<dialog class="mnav" id="mnav" aria-label="Menu">
<div class="mnav-top"><svg class="logo" viewBox="0 0 ${sym.LW} 66" aria-hidden="true"><use href="#logo"/></svg><button type="button" class="mnav-x" aria-label="Close menu">${i('x')}</button></div>
<nav aria-label="Mobile"><details><summary>Junk removal${i('chevron-down')}</summary><ul>${junkServices.map(s => `<li><a href="${r}services/${s.slug}.html">${i(s.icon)}${s.nav}</a></li>`).join('')}<li><a href="${r}what-we-take.html">${i('search')}What we take</a></li></ul></details>
<a class="mlink" href="${r}dumpster-rentals.html">Dumpster rentals${i('arrow-right')}</a>
<details><summary>Cleanouts${i('chevron-down')}</summary><ul>${cleanouts.map(s => `<li><a href="${r}cleanouts/${s.slug}.html">${i(s.icon)}${s.nav}</a></li>`).join('')}</ul></details>
<details><summary>Commercial${i('chevron-down')}</summary><ul>${commercial.map(s => `<li><a href="${r}commercial/${s.slug}.html">${i(s.icon)}${s.nav}</a></li>`).join('')}<li><a href="${r}commercial/account.html">${i('file-text')}Open an account</a></li></ul></details>
<a class="mlink" href="${r}pricing.html">Pricing${i('arrow-right')}</a>
<details><summary>Company${i('chevron-down')}</summary><ul><li><a href="${r}about.html">${i('users')}About Conlee</a></li><li><a href="${r}where-it-goes.html">${i('recycle')}Where it goes</a></li><li><a href="${r}reviews.html">${i('star')}Reviews</a></li><li><a href="${r}service-area.html">${i('map-pin')}Service area</a></li><li><a href="${r}faq.html">${i('circle-help')}FAQ</a></li><li><a href="${r}careers.html">${i('hard-hat')}Careers</a></li><li><a href="${r}contact.html">${i('mail')}Contact</a></li></ul></details>
</nav>
<div class="mnav-foot"><a class="btn btn-block" href="${r}book.html">${i('calendar-check')}Book online, save $${site.online}</a><a class="btn btn-t btn-block" href="tel:${site.tel}">${i('phone')}Call ${site.phone}</a><p>${site.phoneHours}</p></div>
</dialog>`;
}

export function ctaBand() {
  return `<section class="cta"><div class="wrap cta-in">
<div><h2>Ready to get it gone?</h2><p>See your price in under a minute. Book by noon for same-day pickup, and save $${site.online} when you book online.</p></div>
<div class="cta-b"><a class="btn btn-lg btn-t" href="{{root}}book.html">${i('calendar-check')}Book online</a><a class="btn btn-lg btn-w" href="tel:${site.tel}">${i('phone')}${site.phone}</a></div>
</div></section>`;
}

function footer(r, mbar = true) {
  return `<footer class="ftr"><div class="wrap">
<div class="ftr-top">
<div class="ftr-brand"><svg class="logo" viewBox="0 0 ${sym.LW} 66" aria-hidden="true"><use href="#logo"/></svg><p>Junk removal, dumpster rentals and cleanouts across Greater Nashville since ${site.founded}. Family-owned, with ${site.trucks} trucks and ${site.dumpsters} roll-off dumpsters.</p>
<p class="ftr-c"><a href="tel:${site.tel}">${i('phone')}${site.phone}</a><a href="sms:${site.tel}">${i('message-square-text')}Text a photo</a><a href="mailto:${site.email}">${i('mail')}${site.email}</a></p><p class="ftr-h">${site.hours}</p></div>
<div><h4>Junk removal</h4><ul>${junkServices.map(s => `<li><a href="${r}services/${s.slug}.html">${s.nav}</a></li>`).join('')}<li><a href="${r}what-we-take.html">What we take</a></li></ul></div>
<div><h4>Dumpsters & cleanouts</h4><ul><li><a href="${r}dumpster-rentals.html">Dumpster rentals</a></li>${cleanouts.map(s => `<li><a href="${r}cleanouts/${s.slug}.html">${s.nav}</a></li>`).join('')}</ul></div>
<div><h4>Commercial</h4><ul>${commercial.map(s => `<li><a href="${r}commercial/${s.slug}.html">${s.nav}</a></li>`).join('')}<li><a href="${r}commercial/account.html">Open an account</a></li></ul><h4 class="mt">Company</h4><ul><li><a href="${r}about.html">About</a></li><li><a href="${r}reviews.html">Reviews</a></li><li><a href="${r}careers.html">Careers</a></li><li><a href="${r}contact.html">Contact</a></li></ul></div>
<div><h4>Service area</h4><ul>${areas.map(a => `<li><a href="${r}areas/${a.slug}.html">${a.name}</a></li>`).join('')}<li><a href="${r}service-area.html">All 8 counties</a></li></ul></div>
</div>
<div class="ftr-bot"><p>© 2026 ${site.name}. A fictional company on a concept site.</p><p><a href="${r}pricing.html">Pricing</a><a href="${r}faq.html">FAQ</a><a href="${r}privacy.html">Privacy</a><a href="${r}brand.html">Brand guide</a><a href="https://bigblueweb.com/">Concept site by Big Blue Web Services</a></p></div>
</div></footer>
${mbar ? `<div class="mbar" role="navigation" aria-label="Quick actions"><a href="tel:${site.tel}">${i('phone')}<span>Call</span></a><a href="sms:${site.tel}">${i('camera')}<span>Text a photo</span></a><a class="btn" href="${r}book.html">${i('calendar-check')}Book online</a></div>` : ''}`;
}

export function crumbs(list) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{{root}}index.html">Home</a></li>${list.map(([t, h]) => h ? `<li><a href="{{root}}${h}">${t}</a></li>` : `<li aria-current="page">${t}</li>`).join('')}</ol></nav>`;
}

export function page({ path, title, desc, search, body, active = '', cta = true, cls = '', mbar = true, ver, root }) {
  const depth = path.split('/').length - 1;
  const r = root ?? '../'.repeat(depth);
  const main = body;
  const head = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(search || desc)}">
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex">
<meta name="googlebot" content="noindex, nofollow">
<meta name="theme-color" content="#0E3A43">
<meta name="color-scheme" content="light">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website"><meta property="og:site_name" content="${site.name}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${site.url}/assets/img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/brand/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${r}assets/brand/apple-touch-icon.png">
<link rel="preload" href="${r}assets/fonts/rubik.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/site.css?v=${ver.css}">
<script src="${r}assets/js/data.js?v=${ver.data}" defer></script>
<script src="${r}assets/js/site.js?v=${ver.js}" defer></script>
</head>`;
  // header/footer register icons, so render them before the sprite
  const hdr = header(r, active), ftr = footer(r, mbar), cb = cta ? ctaBand() : '';
  const html = `${head}
<body class="${cls}${mbar ? ' has-mbar' : ''}" data-root="${r}">
${sprite()}
${hdr}
<main id="main">
${main}
</main>
${cb}
${ftr}
</body>
</html>
`;
  return html.replaceAll('{{root}}', r);
}
