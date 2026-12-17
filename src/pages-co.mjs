import { readFileSync } from 'node:fs';
import { site, yards, zones, dumpsters, tiers } from './data.mjs';
import { areas, reviews, reviewTypes, faqs, jobs, take, junkServices } from './content.mjs';
import { i, img, crumbs, esc } from './layout.mjs';
import { truck, dumpsterSolo, areaMap } from './illus.mjs';
import { zipCheck, faqList, reviewCard, stars } from './pages-main.mjs';

const sym = JSON.parse(readFileSync(new URL('./brand/symbols.json', import.meta.url)));
const simpleHero = (trail, kick, title, lead, extra = '', cls = 'sand') => `<section class="pg-hero ${cls}"><div class="wrap">${crumbs(trail)}<div class="pg-hero-one"><p class="kick">${kick}</p><h1>${title}</h1><p class="lead">${lead}</p>${extra}</div></div></section>`;

// ---------- What we take ----------
export function whatWeTake() {
  const letters = [...new Set(take.map(t => t[0][0].toUpperCase()))];
  const lab = { y: 'We take it', f: 'Small fee', n: 'Can’t take' };
  return `${simpleHero([['What we take']], 'What we take', 'Can you take my…?', 'Search over 100 items to see if we take it, what it costs, and where it goes. For anything we can’t take, we tell you where it can go in Nashville instead.')}
<section class="band"><div class="wrap take">
<div class="take-bar" data-take-page>
<label class="srch big"><span class="sr">Search items</span>${i('search')}<input type="search" id="tk-q" placeholder="Search, e.g. treadmill, paint, tires" autocomplete="off"></label>
<div class="chips" role="group" aria-label="Filter"><button type="button" class="chip on" data-f="all">All</button><button type="button" class="chip" data-f="y">${i('check')}We take it</button><button type="button" class="chip" data-f="f">${i('tag')}Small fee</button><button type="button" class="chip" data-f="n">${i('ban')}Can’t take</button></div>
<nav class="az" aria-label="Jump to letter">${letters.map(l => `<a href="#l-${l}">${l}</a>`).join('')}</nav>
<p class="take-count" aria-live="polite"></p>
</div>
<div class="take-list">${letters.map(l => `<section class="tl-g" id="l-${l}"><h2>${l}</h2><ul>${take.filter(t => t[0][0].toUpperCase() === l).map(([n, s, note]) => `<li data-s="${s}" data-n="${esc(n.toLowerCase())}"><span class="tg ${s}">${i(s === 'y' ? 'check' : s === 'f' ? 'tag' : 'ban')}<span class="sr">${lab[s]}</span></span><b>${n}</b>${note ? `<small>${note}</small>` : ''}</li>`).join('')}</ul></section>`).join('')}
<p class="take-none" hidden>${i('camera')}Not on the list? Text a photo to <a href="sms:${site.tel}">${site.phone}</a> and we will tell you in minutes.</p></div>
<aside class="take-side"><div class="card pad"><h2>Hazardous items in Nashville</h2><p>Paint, fuel, chemicals and propane can’t go in our trucks or a landfill. Metro Nashville’s convenience centers and household hazardous waste program take most of them.</p><a class="lnk" href="https://www.nashville.gov/departments/waste-services/convenience-centers">Metro Nashville convenience centers ${i('arrow-right')}</a></div>
<div class="card pad alt"><h2>Ready to book?</h2><p>Price your items and pick a 2-hour window.</p><a class="btn btn-block" href="book.html">${i('calendar-check')}Book online</a></div></aside>
</div></section>`;
}

// ---------- Where it goes ----------
export function whereItGoes() {
  const flows = [['heart-handshake', 'Donated', '21%', 's-d', 'Furniture, housewares, clothes, toys and working appliances go to Nashville thrift stores, refugee resettlement groups and shelters.'], ['recycle', 'Recycled', '41%', 's-r', 'Scrap metal, appliances, e-waste, mattresses, cardboard, clean wood and yard waste go to recyclers in Middle Tennessee.'], ['trash-2', 'Landfilled', '38%', 's-l', 'Only what can’t be reused or recycled, sorted at our yard first, never straight off the truck.']];
  return `${simpleHero([['Where it goes']], 'Where it goes', 'What happens after we drive away', 'Every Conlee truck unloads at our sorting yard in Nashville. Before anything goes to the landfill, our yard team pulls out what can be donated and what can be recycled.')}
<section class="band"><div class="wrap">
<div class="flow">
<div class="fl-a">${i('truck', 'big')}<b>Your pickup</b><small>Loaded and sorted on the truck</small></div>
<div class="fl-arrow">${i('arrow-right')}</div>
<div class="fl-a hub">${i('warehouse', 'big')}<b>Nashville sorting yard</b><small>Every load sorted by hand</small></div>
<div class="fl-arrow">${i('arrow-right')}</div>
<div class="fl-o">${flows.map(([ic, t, p, c]) => `<div class="fl-r"><i class="${c}"></i>${i(ic)}<b>${t}</b><span>${p}</span></div>`).join('')}</div>
</div>
<p class="fine center">Sample 2025 figures for a fictional company.</p>
</div></section>
<section class="band sand"><div class="wrap"><div class="cards c3">${flows.map(([ic, t, p, c, d]) => `<div class="card"><div class="big-n ${c}">${p}</div><h3>${i(ic)}${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="band"><div class="wrap split">
<div class="ph r32">${img('donations', 'Volunteers packing donated items into labeled boxes', '(min-width: 820px) 45vw, 100vw')}</div>
<div><p class="kick">Donations</p><h2>Your old couch could furnish someone’s first apartment</h2><p class="lead">When you book, tick “donate anything usable.” Our crew sets donation pieces aside as they load, and the yard team delivers them to local partners each week. You get an itemized receipt by email for your tax records.</p>
<div class="stats lt">${[['1.9M', 'lbs donated in 2025'], ['14,800', 'Pieces of furniture rehomed'], ['31', 'Local nonprofit partners']].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('')}</div><p class="fine">Sample figures for a fictional company.</p></div>
</div></section>
<section class="band teal"><div class="wrap split">
<div><p class="kick k-lt">Recycling</p><h2>What we recycle, and where it goes</h2></div>
<ul class="rec">${[['Metal', 'Appliances, grills, bed frames and exercise equipment go to scrap yards'], ['Electronics', 'TVs and computers go to a certified e-waste recycler'], ['Mattresses', 'Steel, foam and fiber go to a mattress recycler'], ['Cardboard & paper', 'Baled at our yard and sold to a paper mill'], ['Yard waste', 'Composted into mulch'], ['Concrete & brick', 'Crushed for road base']].map(([t, d]) => `<li>${i('recycle')}<b>${t}</b><span>${d}</span></li>`).join('')}</ul>
</div></section>`;
}

// ---------- Service area ----------
export function serviceArea() {
  const zoneRows = Object.entries(zones).map(([k, z]) => [k, z]);
  return `${simpleHero([['Service area']], 'Service area', 'Junk removal across Greater Nashville', 'Three yards and 18 trucks cover eight Middle Tennessee counties. Check your ZIP code to see your zone and how soon we can come.')}
<section class="band"><div class="wrap area big-area">
<div class="area-m">${areaMap()}<ul class="key">${[['n', 'Nashville core'], ['s', 'South (Franklin yard)'], ['e', 'Southeast (Murfreesboro yard)'], ['x', 'Extended area, next-day']].map(([z, t]) => `<li><i class="z-${z}"></i>${t}</li>`).join('')}<li><i class="yd"></i>Conlee yard</li></ul></div>
<div>${zipCheck('sa-zip', 'Enter your ZIP code')}
<div class="zones">${zoneRows.map(([k, z]) => `<div class="zn"><i class="z-${k}"></i><div><b>${z.name}</b><span>${z.note}</span></div></div>`).join('')}</div>
<h2 class="h3">Cities we serve</h2><ul class="cities">${areas.map(a => `<li><a href="areas/${a.slug}.html">${a.name}</a></li>`).join('')}${['Nashville', 'Smyrna', 'La Vergne', 'Nolensville', 'Gallatin', 'Lebanon', 'Goodlettsville', 'Columbia', 'Springfield', 'Ashland City', 'Thompson’s Station', 'Old Hickory'].map(n => `<li>${n}</li>`).join('')}</ul></div>
</div></section>
<section class="band sand"><div class="wrap"><div class="sec-h"><p class="kick">Our yards</p><h2>Three yards, so a truck is never far away</h2></div>
<div class="cards c3">${yards.map(y => `<div class="card yard">${i('map-pin', 'big')}<h3>${y.name}</h3><p class="mut">${y.role}</p><p>${y.addr}<br>${y.city}</p><p><a href="tel:${y.tel}">${y.phone}</a></p><p class="fine">${y.hours}</p></div>`).join('')}</div><p class="fine">Fictional addresses for a concept site.</p></div></section>`;
}

export function areaPage(a) {
  const z = zones[a.zone], y = yards.find(v => v.id === z.yard);
  const rv = reviews.filter(r => r.a === a.name).concat(reviews.filter(r => r.a !== a.name)).slice(0, 3);
  return `
<section class="pg-hero"><div class="wrap">${crumbs([['Service area', 'service-area.html'], [a.name]])}
<div class="pg-hero-in"><div><p class="kick">${a.county} County</p><h1>Junk removal in ${a.name}, TN</h1><p class="lead">Upfront prices, 2-hour arrival windows and ${z.sameDay ? 'same-day pickup when you book by noon' : 'next-day pickup, often same-day'}. Our crews are ${a.drive.toLowerCase()}.</p>
<p class="btns"><a class="btn btn-lg" href="{{root}}book.html">${i('calendar-check')}Book in ${a.name}</a><a class="btn btn-lg btn-o" href="tel:${site.tel}">${i('phone')}${site.phone}</a></p>
<ul class="trust dk"><li>${i('map-pin')}<span>ZIP codes ${a.zips}</span></li><li>${i('clock')}<span>${z.note}</span></li></ul></div>
<div class="area-m sm">${areaMap()}</div></div></div></section>
<section class="band sand"><div class="wrap split">
<div><p class="kick">Local crews</p><h2>Serving ${a.name} and its neighborhoods</h2><p class="lead">${a.note}</p><ul class="tags">${a.hoods.map(h => `<li>${i('map-pin')}${h}</li>`).join('')}</ul></div>
<div class="card pad"><h3>Nearest yard: ${y.name}</h3><p>${y.addr}, ${y.city}<br><a href="tel:${y.tel}">${y.phone}</a></p><p class="fine">${y.hours}</p><hr>${zipCheck('ar-zip', 'Check your ZIP code')}</div>
</div></section>
<section class="band"><div class="wrap"><div class="sec-h"><p class="kick">Popular in ${a.name}</p><h2>What we haul most here</h2></div>
<div class="cards c4">${junkServices.slice(0, 4).map(s => `<a class="card lk" href="{{root}}services/${s.slug}.html">${i(s.icon, 'big')}<h3>${s.nav}</h3><p>${s.handles.slice(0, 3).join(', ')}</p></a>`).join('')}</div></div></section>
<section class="band sand"><div class="wrap"><div class="sec-h"><p class="kick">Reviews</p><h2>Neighbors who booked Conlee</h2></div><div class="cards c3">${rv.map(reviewCard).join('')}</div><p class="fine">Sample reviews written for this concept site.</p></div></section>`;
}

// ---------- About ----------
export function about() {
  const tl = [['2009', 'One truck, one phone', 'The Conlee family starts hauling junk out of a rented box truck in East Nashville.'], ['2012', 'The sorting yard', 'Our first yard opens so every load can be sorted for donation and recycling before anything is dumped.'], ['2015', 'Franklin yard', 'A second yard opens to serve Williamson County, with four trucks.'], ['2017', 'Dumpster rentals', 'The first 30 roll-off dumpsters arrive for remodelers and roofers.'], ['2020', 'Commercial division', 'Account service launches for property managers and contractors.'], ['2023', 'Murfreesboro yard', 'A third yard opens for Rutherford County.'], ['2026', '18 trucks, 140 dumpsters', 'Ninety-two people across three yards, and still family-owned.']];
  return `
<section class="pg-hero"><div class="wrap">${crumbs([['About']])}
<div class="pg-hero-in"><div><p class="kick">About Conlee</p><h1>A Nashville family business that grew one truck at a time</h1><p class="lead">We started in 2009 with one truck and a simple idea: show up when you say you will, quote an honest price, and treat people’s homes and belongings with respect. Seventeen years later, that is still how every crew works.</p></div>
<div class="ph r43">${img('crew-duo', 'Two Conlee crew members standing in a bright, cleared room', '(min-width: 980px) 45vw, 100vw', { eager: true })}</div></div></div></section>
<section class="band teal"><div class="wrap"><div class="stats">${[[site.trucks, 'Trucks on the road'], [site.dumpsters, 'Roll-off dumpsters'], [site.people, 'Team members'], ['3', 'Yards in Middle Tennessee'], ['61,000+', 'Jobs since 2009']].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('')}</div><p class="fine lt">Sample figures for a fictional company.</p></div></section>
<section class="band"><div class="wrap split">
<div><p class="kick">Our story</p><h2>From one truck to eighteen</h2><ol class="tline">${tl.map(([y, t, d]) => `<li><b>${y}</b><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div>
<div class="sticky-art"><div class="card pad livery">${truck({ fill: false, id: 'ab-tk' })}<p class="fine">Every Conlee truck: white, orange and Cumberland teal, so customers can spot us from the end of the street.</p></div></div>
</div></section>
<section class="band sand"><div class="wrap"><div class="sec-h"><p class="kick">How we work</p><h2>The Conlee standard</h2></div>
<div class="cards c4">${[['badge-check', 'Background-checked crews', 'Every crew member is background-checked, uniformed and trained before they set foot in a customer’s home.'], ['shield-check', 'Licensed & fully insured', 'General liability, auto and workers’ comp coverage. A COI is available on request.'], ['clock', 'On time, or we call', 'Two-hour windows, a call 15 to 30 minutes out, and a heads-up the moment anything changes.'], ['recycle', 'Donate & recycle first', 'Every load is sorted at our yard. We kept 62% of what we hauled in 2025 out of the landfill.']].map(([ic, t, d]) => `<div class="card">${i(ic, 'big')}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="band"><div class="wrap split">
<div class="ph r43">${img('crew-boxes', 'Crew member lifting a moving box', '(min-width: 820px) 45vw, 100vw')}</div>
<div><p class="kick">Careers</p><h2>Good jobs, real raises, a path to lead</h2><p class="lead">Most of our crew leads and dispatchers started on a truck. We pay weekly, split tips evenly, and promote from within.</p><p class="btns"><a class="btn btn-t" href="careers.html">See open roles</a></p></div>
</div></section>`;
}

// ---------- Reviews ----------
export function reviewsPage() {
  const dist = [[5, 91], [4, 7], [3, 1], [2, 0.5], [1, 0.5]];
  return `${simpleHero([['Reviews']], 'Reviews', `${site.rating} stars from ${site.reviewCount} customers`, 'What Nashville homeowners, families and businesses say after the truck pulls away.')}
<section class="band"><div class="wrap rv-page">
<aside class="card pad rv-sum"><b class="rv-big">${site.rating}</b>${stars(5)}<p>${site.reviewCount} reviews</p><ul class="rv-dist">${dist.map(([s, p]) => `<li><span>${s} star</span><i><b style="width:${p}%"></b></i><span>${p}%</span></li>`).join('')}</ul><p class="fine">Sample figures and reviews for a fictional company.</p><a class="btn btn-block" href="book.html">Book online</a></aside>
<div><div class="chips" role="group" aria-label="Filter reviews" data-rv-filter><button type="button" class="chip on" data-s="all">All</button>${Object.entries(reviewTypes).map(([k, v]) => `<button type="button" class="chip" data-s="${k}">${v}</button>`).join('')}</div>
<div class="rv-grid">${reviews.map(reviewCard).join('')}</div></div>
</div></section>`;
}

// ---------- FAQ ----------
export function faqPage() {
  return `${simpleHero([['FAQ']], 'FAQ', 'Frequently asked questions', 'Booking, pricing, what we take, dumpsters and donations. Can’t find it? Call or text ' + site.phone + '.', `<label class="srch big mt"><span class="sr">Search questions</span>${i('search')}<input type="search" id="faq-q" placeholder="Search questions" autocomplete="off"></label>`)}
<section class="band"><div class="wrap faq-page">
<nav class="faq-nav" aria-label="FAQ topics">${faqs.map((g, k) => `<a href="#faq-${k}">${g.g}</a>`).join('')}</nav>
<div>${faqs.map((g, k) => `<section class="faq-g" id="faq-${k}"><h2>${g.g}</h2>${faqList(g.q)}</section>`).join('')}<p class="faq-none" hidden>No questions match. Try another word, or text us at ${site.phone}.</p></div>
</div></section>`;
}

// ---------- Careers ----------
export function careers() {
  return `
<section class="pg-hero"><div class="wrap">${crumbs([['Careers']])}
<div class="pg-hero-in"><div><p class="kick">Careers</p><h1>Strong backs, good attitudes, real careers</h1><p class="lead">We are hiring crew members, drivers and dispatchers at all three yards. Weekly pay, shared tips, paid training, and a clear path from crew member to crew lead to yard manager.</p><p class="btns"><a class="btn btn-lg" href="#apply">Apply in 3 minutes</a></p></div>
<div class="ph r45">${img('gloves', 'Smiling worker in a cap pulling on heavy-duty orange work gloves', '(min-width: 980px) 40vw, 100vw', { eager: true })}</div></div></div></section>
<section class="band sand"><div class="wrap"><div class="sec-h"><p class="kick">Open roles</p><h2>Now hiring</h2></div>
<div class="jobs">${jobs.map(j => `<article class="job"><div><h3>${j.t}</h3><p class="mut">${j.type}</p><p>${j.d}</p></div><div class="job-r"><b>${j.pay}</b><a class="btn btn-sm btn-t" href="#apply" data-role="${esc(j.t)}">Apply</a></div></article>`).join('')}</div><p class="fine">Sample roles and pay for a fictional company.</p></div></section>
<section class="band"><div class="wrap"><div class="sec-h"><p class="kick">Benefits</p><h2>Why crews stay with Conlee</h2></div>
<div class="cards c4">${[['banknote', 'Weekly pay + tips', 'Tips are split evenly across the crew, every week.'], ['heart', 'Health coverage', 'Medical, dental and vision for full-time team members.'], ['award', 'Paid training', 'Safe lifting, customer care and driving, all paid.'], ['trophy', 'Promote from within', 'Most of our leads and dispatchers started on a truck.']].map(([ic, t, d]) => `<div class="card">${i(ic, 'big')}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="band teal" id="apply"><div class="wrap split">
<div><p class="kick k-lt">Apply</p><h2>Apply in about 3 minutes</h2><p class="lead">No resume needed. A hiring manager will text you within two business days.</p></div>
<form class="card pad form" data-form="apply" novalidate><div class="fgrid">
<p class="fld"><label for="ap-n">Full name</label><input id="ap-n" name="name" required autocomplete="name"></p>
<p class="fld"><label for="ap-p">Mobile phone</label><input id="ap-p" name="phone" type="tel" required autocomplete="tel"></p>
<p class="fld"><label for="ap-r">Role</label><select id="ap-r" name="role" required><option value="">Choose a role</option>${jobs.map(j => `<option>${j.t}</option>`).join('')}</select></p>
<p class="fld"><label for="ap-y">Preferred yard</label><select id="ap-y" name="yard">${yards.map(y => `<option>${y.name}</option>`).join('')}</select></p>
<p class="fld span2"><label for="ap-x">Tell us about your work experience <small>(optional)</small></label><textarea id="ap-x" name="exp" rows="3"></textarea></p></div>
<label class="cb"><input type="checkbox" name="lic"><span>I have a valid driver’s license</span></label>
<p class="err" data-err hidden>Please fill in the highlighted fields.</p>
<button class="btn btn-lg btn-block" type="submit">Send application${i('arrow-right')}</button><p class="fine">Concept site: this form is not sent anywhere.</p></form>
</div></section>`;
}

// ---------- Contact ----------
export function contact() {
  return `${simpleHero([['Contact']], 'Contact', 'Talk to a real person', `${site.phoneHours}. The fastest way to a price is to text a photo.`)}
<section class="band"><div class="wrap split contact">
<div><div class="ways">${[['phone', 'Call', site.phone, `tel:${site.tel}`], ['message-square-text', 'Text a photo', site.phone, `sms:${site.tel}`], ['mail', 'Email', site.email, `mailto:${site.email}`], ['building-2', 'Commercial team', site.bizPhone, `tel:${site.bizTel}`]].map(([ic, t, v, h]) => `<a class="way" href="${h}">${i(ic, 'big')}<span><small>${t}</small><b>${v}</b></span></a>`).join('')}</div>
<h2 class="h3 mt">Yards</h2><ul class="yard-l">${yards.map(y => `<li>${i('map-pin')}<span><b>${y.name}</b> · ${y.role}<br>${y.addr}, ${y.city} · <a href="tel:${y.tel}">${y.phone}</a></span></li>`).join('')}</ul><p class="fine">Fictional addresses for a concept site.</p></div>
<form class="card pad form" data-form="contact" novalidate><h2>Send us a message</h2><div class="fgrid">
<p class="fld"><label for="ct-n">Name</label><input id="ct-n" name="name" required autocomplete="name"></p>
<p class="fld"><label for="ct-p">Phone</label><input id="ct-p" name="phone" type="tel" required autocomplete="tel"></p>
<p class="fld span2"><label for="ct-e">Email</label><input id="ct-e" name="email" type="email" required autocomplete="email"></p>
<p class="fld span2"><label for="ct-t">Topic</label><select id="ct-t" name="topic"><option>Junk removal quote</option><option>Dumpster rental</option><option>Cleanout estimate</option><option>Commercial account</option><option>An existing booking</option><option>Something else</option></select></p>
<p class="fld span2"><label for="ct-m">Message</label><textarea id="ct-m" name="msg" rows="4" required></textarea></p></div>
<div class="upl"><label class="upl-l" for="ct-ph">${i('camera')}<span><b>Add photos (optional)</b><small>For a quick quote</small></span></label><input type="file" id="ct-ph" accept="image/*" multiple><div class="upl-p"></div></div>
<p class="err" data-err hidden>Please fill in the highlighted fields.</p>
<button class="btn btn-lg btn-block" type="submit">Send message${i('arrow-right')}</button><p class="fine">Concept site: this form is not sent anywhere.</p></form>
</div></section>`;
}

// ---------- Brand guide ----------
export function brand() {
  const colors = [['Conlee Orange', '#FF5B1F', 'Primary. Buttons, trucks, dumpsters, highlights.', 'o'], ['Cumberland Teal', '#0E3A43', 'Support. Headlines, dark bands, uniforms.', 't'], ['White', '#FFFFFF', 'Ground. Truck bodies and page backgrounds.', 'w'], ['Riverstone', '#1F6B73', 'Secondary teal for maps and charts.', 'r'], ['Sand', '#FBF7F2', 'Warm tint for alternating bands.', 's'], ['Ink', '#14292E', 'Body text.', 'k']];
  return `${simpleHero([['Brand guide']], 'Brand guide', 'The Conlee Junk Removal brand', 'A bold, friendly identity built to be seen from the end of a street. These are the basics for the logo, color, type and voice, from trucks and uniforms down to a favicon.')}
<section class="band"><div class="wrap">
<div class="sec-h"><p class="kick">Logo</p><h2>The tossed box</h2><p class="lead">The mark is a chunky “C” in Cumberland Teal, with a white box tossed out of it: junk on its way out. It sits in an orange rounded square so it reads as an app icon, a truck door decal and a favicon.</p></div>
<div class="br-logos">
<div class="br-l w"><svg viewBox="0 0 ${sym.LW} 66" role="img" aria-label="Primary logo"><use href="#logo"/></svg><small>Primary, on white</small></div>
<div class="br-l t"><svg viewBox="0 0 ${sym.LW} 66" role="img" aria-label="Reverse logo" style="--l1:#fff"><use href="#logo"/></svg><small>Reverse, on teal</small></div>
<div class="br-l o"><svg viewBox="0 0 ${sym.LW} 66" role="img" aria-label="Logo on orange"><use href="#logo-w"/></svg><small>On orange</small></div>
<div class="br-l w"><img src="assets/brand/logo-stacked.svg" alt="Stacked logo" width="212" height="154"><small>Stacked</small></div>
<div class="br-l w marks"><svg viewBox="0 0 64 64" width="96" height="96" aria-hidden="true"><use href="#mark"/></svg><svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><use href="#mark"/></svg><svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true"><use href="#mark"/></svg><svg viewBox="0 0 64 64" width="16" height="16" aria-hidden="true"><use href="#mark"/></svg><small>Mark, 96 to 16 px</small></div>
<div class="br-l w"><img src="assets/brand/logo-mono.svg" alt="One-color logo" width="282" height="66"><small>One color, for stamps and forms</small></div>
</div>
<div class="br-rules"><div class="card pad"><h3>Clear space</h3><p>Keep clear space around the logo equal to the height of the box in the mark. Never place the full-color logo on photos without a solid panel.</p></div><div class="card pad"><h3>Minimum size</h3><p>Full logo: 120 px or 1.25 in wide. Mark: 16 px or 0.25 in. Below that, use the mark alone.</p></div><div class="card pad"><h3>Don’t</h3><p>Don’t recolor the box, stretch the wordmark, add shadows or outlines, or set “conlee” in another font.</p></div></div>
</div></section>
<section class="band sand"><div class="wrap"><div class="sec-h"><p class="kick">Color</p><h2>Orange leads, teal supports</h2><p class="lead">Orange carries the energy, and it is the only color for buttons. Teal does the steady work: headlines, uniforms and dark bands. On orange, set text in Ink or Teal, never white.</p></div>
<div class="swatches">${colors.map(([n, h, d, c]) => `<div class="sw"><i class="sw-${c}"></i><b>${n}</b><code>${h}</code><small>${d}</small></div>`).join('')}</div></div></section>
<section class="band"><div class="wrap split">
<div><p class="kick">Type</p><h2>Rubik for headlines, Figtree for reading</h2><p class="lead">Rubik’s softly rounded corners feel sturdy and friendly, and the wordmark is drawn from Rubik ExtraBold. Figtree keeps body copy clear at every size.</p></div>
<div class="card pad type"><p class="t-r">Junk gone today.</p><p class="t-r2">Rubik 800 · Headlines</p><p class="t-f">Two uniformed movers carry it out, load it, and sweep up behind them.</p><p class="t-r2">Figtree 400–700 · Body, buttons, forms</p></div>
</div></section>
<section class="band teal"><div class="wrap split">
<div><p class="kick k-lt">Fleet & uniforms</p><h2>Trucks you can spot from the end of the street</h2><p class="lead">White box bodies with an orange top rail, a teal base and the logo on both sides. Dumpsters are Conlee Orange with teal rails. Crews wear teal shirts with an orange name patch.</p></div>
<div class="card pad livery">${truck({ fill: false, id: 'br-tk' })}${dumpsterSolo(dumpsters[1])}</div>
</div></section>
<section class="band"><div class="wrap"><div class="sec-h"><p class="kick">Voice</p><h2>Friendly, plain-spoken, upfront</h2></div>
<div class="cards c3">${[['We say', 'Your price is $279. If the load is smaller, you pay less.', 'Lead with the number. Make the promise specific.'], ['We say', 'We take it from wherever it sits, stairs included.', 'Say what we do, not how great we are.'], ['We don’t say', 'Call now for the best junk removal experience!', 'No hype, no shouting, no vague superlatives.']].map(([h, q, d]) => `<div class="card pad"><p class="kick">${h}</p><p class="quote">“${q}”</p><p class="mut">${d}</p></div>`).join('')}</div></div></section>`;
}

export function privacy() {
  return `${simpleHero([['Privacy']], 'Privacy', 'Privacy policy', 'This is a concept site for a fictional company. Forms and bookings on this site are handled in your browser only and are not sent to anyone.')}
<section class="band"><div class="wrap prose">
<h2>What this site collects</h2><p>Nothing is sent to a server. The booking tool remembers your choices in your browser’s session storage until you close the tab, so you can move between pages without losing your load. No analytics, advertising or tracking scripts run on this site.</p>
<h2>Photos you add</h2><p>Photos you attach in the booking or contact forms are previewed in your browser and never uploaded.</p>
<h2>Search engines</h2><p>Every page asks search engines not to index it, because this is a design sample rather than a real business.</p>
<h2>For a real Conlee site</h2><p>A live version would explain how bookings, phone numbers and photos are stored, which processors handle payment and text messages, how long records are kept, and how to ask for your data to be deleted.</p>
</div></section>`;
}

export function notFound() {
  return `<section class="nf"><div class="wrap nf-in"><div><p class="kick">404</p><h1>This page has been hauled away</h1><p class="lead">The page you are looking for isn’t here. It may have been moved, or the link may be mistyped.</p><p class="btns"><a class="btn btn-lg" href="{{root}}index.html">Back to home</a><a class="btn btn-lg btn-o" href="{{root}}book.html">Book a pickup</a></p></div><div class="nf-art">${truck({ fill: false, id: 'nf-tk' })}</div></div></section>`;
}

export function thanks() {
  return `<section class="nf"><div class="wrap nf-in"><div><p class="kick">Thank you</p><h1 data-thx-h>Message received</h1><p class="lead" data-thx-l>Thanks for getting in touch. A real person will reply within one business hour, Monday to Saturday.</p><p class="fine">Concept site: nothing was actually sent.</p><p class="btns"><a class="btn btn-lg" href="index.html">Back to home</a><a class="btn btn-lg btn-o" href="book.html">Book a pickup</a></p></div><div class="nf-art">${truck({ fill: false, id: 'th-tk' })}</div></div></section>`;
}
