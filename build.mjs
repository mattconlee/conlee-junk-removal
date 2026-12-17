// Builds the Conlee Junk Removal concept site into dist/.
// Run: npm install && npm run build  (icons come from lucide-static; set LUCIDE_DIR to use another icons folder)
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import * as D from './src/data.mjs';
import * as C from './src/content.mjs';
import { page, resetIcons } from './src/layout.mjs';
import { home, book, pricing, itemIcon } from './src/pages-main.mjs';
import { junkHub, junkDetail, dumpstersPage, cleanoutsHub, cleanoutDetail, commercialHub, commercialDetail, accountPage } from './src/pages-svc.mjs';
import * as P from './src/pages-co.mjs';

const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
const w = (p, s) => { mkdirSync(dirname(join(OUT, p)), { recursive: true }); writeFileSync(join(OUT, p), s); };
const hash = s => createHash('sha1').update(s).digest('hex').slice(0, 8);

// assets
const css = readFileSync('src/css/site.css', 'utf8');
const js = readFileSync('src/js/site.js', 'utf8');
const data = `/* Sample data for a fictional company */\nwindow.CJ=${JSON.stringify({ site: D.site, tiers: D.tiers, items: D.items, cats: D.cats, dumpsters: D.dumpsters, dumpsterTerms: D.dumpsterTerms, debrisTypes: D.debrisTypes, zipRows: D.zipRows, zones: D.zones, yards: D.yards, windows: D.windows, take: C.take, itemIcon })};\n`;
w('assets/css/site.css', css); w('assets/js/site.js', js); w('assets/js/data.js', data);
const ver = { css: hash(css), js: hash(js), data: hash(data) };
cpSync('src/fonts', join(OUT, 'assets/fonts'), { recursive: true });
mkdirSync(join(OUT, 'assets/brand'), { recursive: true });
for (const f of readdirSync('src/brand')) if (/\.(svg|png)$/.test(f)) cpSync(join('src/brand', f), join(OUT, 'assets/brand', f));

const B = ' | Conlee Junk Removal';
const pages = [];
const add = (path, opts, fn) => pages.push({ path, opts, fn });

add('index.html', { title: 'Conlee Junk Removal | Junk Removal & Dumpster Rentals in Nashville, TN', desc: 'Upfront online prices, same-day pickup when you book by noon, and dumpster rentals from $389 across Greater Nashville. Family-owned since 2009.', search: 'Nashville junk removal home page with instant price estimator, services, pricing, dumpsters, reviews and service area' }, home);
add('book.html', { title: 'Book Junk Removal or a Dumpster Online' + B, desc: 'Price your load, pick a 2-hour arrival window and book in about a minute. Save $20 when you book online.', search: 'Online booking: junk removal, dumpster rental, cleanout estimate or business pickup', cta: false, mbar: false, cls: 'pg-book' }, book);
add('pricing.html', { title: 'Junk Removal Prices in Nashville' + B, desc: 'Load-size and single-item junk removal prices, extra fees listed in full, and dumpster rental pricing.', active: 'pricing' }, pricing);
add('junk-removal.html', { title: 'Residential Junk Removal in Nashville' + B, desc: 'Two uniformed movers, upfront prices and same-day pickup for furniture, appliances, hot tubs and more.', active: 'junk' }, junkHub);
for (const s of C.junkServices) add(`services/${s.slug}.html`, { title: s.title + B, desc: s.meta, active: 'junk' }, () => junkDetail(s));
add('dumpster-rentals.html', { title: 'Dumpster Rentals in Nashville, 10 to 30 Yards' + B, desc: '10, 15, 20 and 30-yard roll-off dumpsters with 7 days, delivery on boards and the weight shown included.', active: 'dumpsters' }, dumpstersPage);
add('cleanouts.html', { title: 'Cleanout Services in Nashville' + B, desc: 'Estate, hoarding, foreclosure, garage and move-out cleanouts with a free estimate and a written price.', active: 'clean' }, cleanoutsHub);
for (const s of C.cleanouts) add(`cleanouts/${s.slug}.html`, { title: s.title + B, desc: s.meta, active: 'clean' }, () => cleanoutDetail(s));
add('commercial.html', { title: 'Commercial Junk Removal & Dumpsters' + B, desc: 'Net-30 accounts, priority dispatch and photo proof for property managers, offices, retailers and contractors.', active: 'biz' }, commercialHub);
for (const s of C.commercial) add(`commercial/${s.slug}.html`, { title: s.title + B, desc: s.meta, active: 'biz' }, () => commercialDetail(s));
add('commercial/account.html', { title: 'Open a Commercial Account' + B, desc: 'Apply for a Conlee commercial account in about two minutes. No fee and no minimum volume.', active: 'biz' }, accountPage);
add('what-we-take.html', { title: 'What We Take: Searchable Item List' + B, desc: 'Search over 100 items to see if we take it, what it costs and where hazardous items can go in Nashville.', active: 'junk' }, P.whatWeTake);
add('where-it-goes.html', { title: 'Where Your Junk Goes: Donation & Recycling' + B, desc: 'Every load is sorted at our Nashville yard so usable items are donated and materials are recycled first.', active: 'about' }, P.whereItGoes);
add('service-area.html', { title: 'Service Area: 8 Middle Tennessee Counties' + B, desc: 'Three yards in Nashville, Franklin and Murfreesboro. Check your ZIP code for same-day or next-day pickup.', active: 'about' }, P.serviceArea);
for (const a of C.areas) add(`areas/${a.slug}.html`, { title: `Junk Removal in ${a.name}, TN` + B, desc: `Upfront prices and fast pickup in ${a.name} and ${a.county} County. Junk removal, dumpsters and cleanouts.`, active: 'about' }, () => P.areaPage(a));
add('about.html', { title: 'About Us: Family-Owned Since 2009' + B, desc: 'From one truck in 2009 to 18 trucks, 140 dumpsters and three yards across Middle Tennessee.', active: 'about' }, P.about);
add('reviews.html', { title: 'Customer Reviews' + B, desc: `${D.site.rating} stars from ${D.site.reviewCount} customers across Greater Nashville.`, active: 'about' }, P.reviewsPage);
add('faq.html', { title: 'Frequently Asked Questions' + B, desc: 'Booking, pricing, what we take, dumpster rentals, donations and recycling.', active: 'about' }, P.faqPage);
add('careers.html', { title: 'Careers: Now Hiring Crew & Drivers' + B, desc: 'Weekly pay, shared tips, paid training and a path to crew lead. Apply in about 3 minutes.', active: 'about' }, P.careers);
add('contact.html', { title: 'Contact Us' + B, desc: 'Call, text a photo or send a message. Three yards in Nashville, Franklin and Murfreesboro.', active: 'about' }, P.contact);
add('brand.html', { title: 'Brand Guide' + B, desc: 'Logo, color, type, fleet livery and voice for the Conlee Junk Removal brand.' }, P.brand);
add('privacy.html', { title: 'Privacy' + B, desc: 'How this concept site handles what you type: it stays in your browser.' }, P.privacy);
add('thank-you.html', { title: 'Thank You' + B, desc: 'Your message was received.', cta: false }, P.thanks);
add('404.html', { title: 'Page Not Found' + B, desc: 'This page has been hauled away.', cta: false, root: '/' }, P.notFound);

let allHtml = '';
for (const p of pages) {
  resetIcons();
  const body = p.fn();
  const html = page({ path: p.path, ...p.opts, body, ver });
  allHtml += html; w(p.path, html);
}
// copy only the photos a page uses, plus the share image
mkdirSync(join(OUT, 'assets/img'), { recursive: true });
for (const f of readdirSync('src/img')) if (f === 'og.jpg' || allHtml.includes('assets/img/' + f)) cpSync(join('src/img', f), join(OUT, 'assets/img', f));

w('robots.txt', `# Conlee Junk Removal is a concept site and is kept out of search results.
# Crawling is allowed on purpose: every page and response carries "noindex", and a crawler has to fetch a page to see that.
# Blocking crawling here would hide the noindex and let bare URLs be listed.
User-agent: *
Allow: /
`);
w('.htaccess', `# Conlee Junk Removal: concept site by Big Blue Web Services. Keep every file out of search results.
<IfModule mod_headers.c>
  Header always set X-Robots-Tag "noindex, nofollow, noarchive, nosnippet, noimageindex"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddType font/woff2 .woff2
AddType image/webp .webp
AddType text/calendar .ics
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 month"
  ExpiresByType image/png "access plus 1 month"
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
`);
console.log(`Built ${pages.length} pages into ${OUT}/`, ver, existsSync('src/img/og.jpg') ? '' : '(no og.jpg yet)');
