import { site, items, dumpsters, dumpsterTerms as DT, debrisTypes } from './data.mjs';
import { junkServices, cleanouts, commercial, reviews, faqs } from './content.mjs';
import { i, img, crumbs } from './layout.mjs';
import { truck, dumpsterLineup, dumpsterSolo } from './illus.mjs';
import { itemIcon, faqList, reviewCard, tierLadder, estimator } from './pages-main.mjs';

const $ = n => '$' + n.toLocaleString('en-US');
const hero = ({ trail, kick, title, lead, ph, alt, btns, extra = '' }) => `
<section class="pg-hero"><div class="wrap">${crumbs(trail)}
<div class="pg-hero-in"><div><p class="kick">${kick}</p><h1>${title}</h1><p class="lead">${lead}</p>${btns}${extra}</div>
<div class="ph r43">${img(ph, alt, '(min-width: 980px) 45vw, 100vw', { eager: true })}</div></div></div></section>`;
const bookBtns = (hash = '', label = 'Book online') => `<p class="btns"><a class="btn btn-lg" href="{{root}}book.html${hash}">${i('calendar-check')}${label}</a><a class="btn btn-lg btn-o" href="tel:${site.tel}">${i('phone')}${site.phone}</a></p>`;
const chips = list => `<ul class="tags">${list.map(t => `<li>${i('check')}${t}</li>`).join('')}</ul>`;
const steps = list => `<ol class="steps">${list.map(([t, d], k) => `<li>${i(['calendar-check', 'truck', 'recycle', 'circle-check'][k] || 'check')}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;

// ---------- Junk removal hub ----------
export function junkHub() {
  return `${hero({ trail: [['Junk removal']], kick: 'Residential junk removal', title: 'Junk removal for Nashville homes', lead: 'From a single recliner to a packed two-car garage, two uniformed movers carry it out, load it, and sweep up behind them. Prices are upfront, and same-day pickup is available when you book by noon.', ph: 'crew-doorway', alt: 'Conlee crew member carrying a sofa through a brick doorway', btns: bookBtns() })}
<section class="band sand"><div class="wrap">
<div class="sec-h"><p class="kick">What we haul</p><h2>Choose a category</h2></div>
<div class="cards c4">${junkServices.map(s => `<a class="card lk" href="services/${s.slug}.html">${i(s.icon, 'big')}<h3>${s.nav}</h3><p>${s.handles.slice(0, 4).join(', ')}</p><span class="lnk">From ${$(Math.min(...s.items.map(id => items.find(x => x.id === id)).filter(x => x.single).map(x => x.single).concat([119])))} ${i('arrow-right')}</span></a>`).join('')}<a class="card lk alt" href="what-we-take.html">${i('search', 'big')}<h3>Something else?</h3><p>Search over 100 items to see if we take it, and where it goes.</p><span class="lnk">What we take ${i('arrow-right')}</span></a></div>
</div></section>
<section class="band"><div class="wrap">
<div class="sec-h"><p class="kick">How it works</p><h2>What happens on the day</h2></div>
${steps([['You book a 2-hour window', 'Online in a minute, or by text with a photo. Same-day when you book by noon.'], ['We call ahead and confirm', 'The crew calls 15 to 30 minutes out, looks at the load, and confirms the price before lifting anything.'], ['We load, sort and sweep', 'We take it from wherever it sits, sort donations as we load, and sweep the area.'], ['You pay when it is gone', 'Card, Apple Pay or check after the job. Receipt and donation receipt by email.']])}
</div></section>
<section class="band sand"><div class="wrap split">
<div><p class="kick">Pricing</p><h2>Upfront prices, by the space you use</h2><p class="lead">Pick items for an exact upfront price, or choose a load size. Everything is included except a few listed disposal fees.</p><p class="btns"><a class="btn" href="pricing.html">${i('receipt')}Full price list</a></p></div>
<div class="card pad">${tierLadder()}</div>
</div></section>
<section class="band" data-scroller><div class="wrap">
<div class="sec-h row"><div><p class="kick">Reviews</p><h2>What homeowners say</h2></div><div class="sc-btns"><button type="button" data-prev aria-label="Previous reviews">${i('arrow-left')}</button><button type="button" data-next aria-label="Next reviews">${i('arrow-right')}</button></div></div>
<div class="scroller" tabindex="0" aria-label="Customer reviews">${reviews.filter(r => r.s === 'junk').map(reviewCard).join('')}</div><p class="fine">Sample reviews written for this concept site.</p>
</div></section>`;
}

// ---------- Junk service detail ----------
export function junkDetail(s) {
  const its = s.items.map(id => items.find(x => x.id === id));
  const rel = junkServices.filter(x => x.slug !== s.slug).slice(0, 3);
  const init = Object.fromEntries([[its[0].id, 1]]);
  return `${hero({ trail: [['Junk removal', 'junk-removal.html'], [s.nav]], kick: 'Junk removal', title: s.title, lead: s.lead, ph: s.img, alt: s.alt, btns: bookBtns() })}
<section class="band sand"><div class="wrap split">
<div><p class="kick">What we take</p><h2>We handle all of it</h2>${chips(s.handles)}
<div class="card pad mt"><h3>Typical prices</h3><ul class="plist">${its.map(it => `<li>${i(itemIcon[it.id] || 'package')}<span>${it.n}${it.note ? `<small>${it.note}</small>` : ''}</span><b>${it.single ? $(it.single) : 'By load size'}</b></li>`).join('')}</ul><p class="fine">Single-item prices. Several items are priced by load size, whichever costs you less.</p></div></div>
${estimator({ mode: 'full', id: 'svc-est', init, heading: 'Price it now' })}
</div></section>
<section class="band"><div class="wrap">
<div class="sec-h"><p class="kick">How it works</p><h2>From booking to swept floor</h2></div>${steps(s.steps)}
</div></section>
<section class="band teal"><div class="wrap split">
<div><p class="kick k-lt">Where it goes</p><h2>Donated and recycled first</h2><p class="lead">${s.goes}</p><a class="lnk lt" href="{{root}}where-it-goes.html">Inside our sorting yard ${i('arrow-right')}</a></div>
<div class="ph r32">${img('donations', 'Volunteers sorting donated items into labeled boxes', '(min-width: 820px) 45vw, 100vw')}</div>
</div></section>
<section class="band"><div class="wrap split faq-split">
<div><p class="kick">Questions</p><h2>${s.nav}: common questions</h2></div>${faqList(s.faqs, 1)}
</div></section>
<section class="band sand"><div class="wrap"><div class="sec-h"><h2>We also haul</h2></div>
<div class="cards c3">${rel.map(x => `<a class="card lk" href="${x.slug}.html">${i(x.icon, 'big')}<h3>${x.nav}</h3><p>${x.handles.slice(0, 4).join(', ')}</p><span class="lnk">Learn more ${i('arrow-right')}</span></a>`).join('')}</div></div></section>`;
}

// ---------- Dumpsters ----------
export function dumpstersPage() {
  const no = ['Wet paint, solvents & chemicals', 'Tires (unless arranged)', 'Batteries', 'Propane tanks & fuel', 'Asbestos', 'Appliances with refrigerant', 'Mattresses (unless arranged)', 'Medical waste'];
  return `
<section class="pg-hero"><div class="wrap">${crumbs([['Dumpster rentals']])}
<div class="pg-hero-in dz-hero"><div><p class="kick">Roll-off dumpster rentals</p><h1>Dumpster rentals in Nashville, delivered on time</h1><p class="lead">Ten, 15, 20 and 30-yard roll-offs for remodels, roofs, cleanouts and builds. The price includes delivery on boards, 7 days, pickup and the weight shown. Full dumpster? Swaps come the next morning.</p>${bookBtns('#dumpster', 'Book a dumpster')}</div>
<div class="dz-feature">${dumpsterSolo(dumpsters[2])}<p>20-yard dumpster, next to a 6-foot person</p></div></div></div></section>
<section class="band sand" id="sizes"><div class="wrap">
<div class="sec-h row"><div><p class="kick">Sizes & prices</p><h2>Pick a size</h2></div><p>All sizes are 8 feet wide and fit a standard driveway. Allow 60 feet of straight-line room for the truck.</p></div>
<div class="dz-tabs" role="tablist" aria-label="Dumpster sizes">${dumpsters.map((d, k) => `<button type="button" role="tab" id="tab-${d.yd}" aria-controls="size-${d.yd}" aria-selected="${k === 2}"><b>${d.yd} yd</b><span>${$(d.price)}</span></button>`).join('')}</div>
${dumpsters.map((d, k) => `<div class="dz-panel" role="tabpanel" id="size-${d.yd}" aria-labelledby="tab-${d.yd}"${k === 2 ? '' : ' hidden'}>
<div class="dz-art">${dumpsterSolo(d)}</div>
<div><h3>${d.yd}-yard dumpster</h3><p class="dz-pr">${$(d.price)} <small>7 days · delivery & pickup</small></p>
<dl class="specs"><div><dt>Size</dt><dd>${d.len} × ${d.wid} × ${d.h} ft</dd></div><div><dt>Weight included</dt><dd>${d.tons} ton${d.tons === 1 ? '' : 's'}</dd></div><div><dt>Holds about</dt><dd>${d.loads} pickup loads</dd></div><div><dt>Extra day</dt><dd>$${DT.extraDay}</dd></div></dl>
<p><b>Best for:</b> ${d.best}.</p><p class="btns"><a class="btn" href="book.html#dumpster">Book the ${d.yd} yard</a></p></div></div>`).join('')}
</div></section>
<section class="band" id="helper"><div class="wrap split">
<div><p class="kick">Size helper</p><h2>Which size do I need?</h2><p class="lead">Answer two questions and we will recommend a size. Our dispatchers double-check every order, so you will not end up with too little room.</p><div class="dz-line-sm">${dumpsterLineup(dumpsters)}</div></div>
<form class="card pad helper" data-helper>
<fieldset class="fs"><legend>What is the project?</legend><div class="opts opts-2">${[['clean', 'Cleanout or declutter'], ['kitchen', 'Kitchen or bath remodel'], ['floor', 'Flooring or carpet'], ['roof', 'Roof replacement'], ['yard', 'Yard or landscaping'], ['heavy', 'Concrete, brick or dirt'], ['build', 'New build or addition'], ['estate', 'Whole-house or estate']].map(([v, t], k) => `<label class="opt"><input type="radio" name="proj" value="${v}"${k === 0 ? ' checked' : ''}><span><b>${t}</b></span></label>`).join('')}</div></fieldset>
<fieldset class="fs"><legend>How big?</legend><div class="opts opts-3">${[['s', 'Small', 'One room or under 1,000 sq ft'], ['m', 'Medium', 'A few rooms or a single-story roof'], ['l', 'Large', 'Whole house or two stories']].map(([v, t, s], k) => `<label class="opt"><input type="radio" name="big" value="${v}"${k === 1 ? ' checked' : ''}><span><b>${t}</b><small>${s}</small></span></label>`).join('')}</div></fieldset>
<div class="helper-o" aria-live="polite"></div>
</form>
</div></section>
<section class="band teal"><div class="wrap">
<div class="sec-h"><p class="kick k-lt">How rental works</p><h2>Delivery to pickup</h2></div>
<ol class="steps lt">${[['calendar-check', 'Book online', 'Pick a size, the dates and where you want it. Morning or afternoon delivery windows.'], ['truck', 'We deliver on boards', 'The driver places it where you marked it, on boards that protect your driveway.'], ['package', 'Fill it up', 'Load it level with the top rails. Extra days are $15 if the project runs long.'], ['repeat', 'Swap or pickup', 'Text us when it is full. Call by 3 pm for a next-morning swap or pickup.']].map(([ic, t, d]) => `<li>${i(ic)}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>
<section class="band"><div class="wrap split">
<div><p class="kick">Rules of the road</p><h2>What can’t go in a dumpster</h2><p class="lead">Landfills turn away hazardous materials, and some items need separate recycling. If you have these, our junk removal crews can often take them separately.</p><ul class="nolist">${no.map(t => `<li>${i('ban')}${t}</li>`).join('')}</ul></div>
<div class="card pad"><h3>Placement checklist</h3><ul class="check">${['Driveway or flat, firm ground, with 60 ft of straight-line truck access', 'At least 23 ft of overhead clearance: watch for wires and branches', 'Cars moved out of the way on delivery day', 'Street placement may need a city permit, and we tell you before delivery', 'Fill no higher than the top rails, so the load is legal to tow'].map(t => `<li>${i('circle-check')}${t}</li>`).join('')}</ul><p class="note">${i('weight')}Shingles, concrete and dirt are heavy. Use a 10, 15 or 20 yard for roofs, and our flat-rate 10 yard for concrete, brick or dirt.</p></div>
</div></section>
<section class="band sand"><div class="wrap split faq-split"><div><p class="kick">Questions</p><h2>Dumpster rental questions</h2></div>${faqList(faqs[3].q, 1)}</div></section>`;
}

// ---------- Cleanouts ----------
export function cleanoutsHub() {
  return `${hero({ trail: [['Cleanouts']], kick: 'Cleanout services', title: 'Whole-home and property cleanouts', lead: 'For estates, hoarding situations, foreclosures, garages and moves. We start with a free walk-through and a written price that will not go up, then clear it, donate what we can and leave it broom-clean.', ph: 'declutter', alt: 'Boxes labeled keep, donate and trash in a sunlit room', btns: bookBtns('#cleanout', 'Book a free estimate') })}
<section class="band sand"><div class="wrap"><div class="sec-h"><p class="kick">Cleanout types</p><h2>Every kind of cleanout, handled with care</h2></div>
<div class="cards c3 tall">${cleanouts.map(s => `<a class="card lk ph-card" href="cleanouts/${s.slug}.html"><div class="ph r32">${img(s.img, s.alt, '(min-width: 980px) 30vw, 100vw')}</div><div class="pc-b">${i(s.icon, 'big')}<h3>${s.nav}</h3><p>${s.lead.split('. ')[0]}.</p><span class="lnk">Learn more ${i('arrow-right')}</span></div></a>`).join('')}
<div class="card pad alt"><h3>Not sure which you need?</h3><p>Tell us about the space and the timeline. A cleanout coordinator will call you back within one business hour.</p><p class="btns"><a class="btn btn-t" href="book.html#cleanout">Request an estimate</a></p><a class="big" href="tel:${site.tel}">${site.phone}</a></div></div>
</div></section>
<section class="band"><div class="wrap split">
<div class="ph r45">${img('declutter-sort', 'Person sorting clothes into keep, donate and trash boxes', '(min-width: 820px) 40vw, 100vw')}</div>
<div><p class="kick">Our cleanout promise</p><h2>Careful with what matters, fast with the rest</h2>
<ul class="check">${['A written, not-to-exceed price after a free walk-through', 'Papers, photos, cash and keepsakes set aside, never thrown away', 'Donations first, with itemized receipts', 'Before and after photos for family who can’t be there', 'Broom-swept and ready for listing, sale or move-in'].map(t => `<li>${i('circle-check')}${t}</li>`).join('')}</ul></div>
</div></section>`;
}

export function cleanoutDetail(s) {
  const rel = cleanouts.filter(x => x.slug !== s.slug).slice(0, 3);
  return `${hero({ trail: [['Cleanouts', 'cleanouts.html'], [s.nav]], kick: 'Cleanouts', title: s.title, lead: s.lead, ph: s.img, alt: s.alt, btns: bookBtns('#cleanout', 'Book a free estimate') })}
<section class="band sand"><div class="wrap split">
<div><p class="kick">What’s included</p><h2>Everything it takes to clear the space</h2>${chips(s.handles)}</div>
<div class="card pad price-card">${i('receipt', 'big')}<h3>What it costs</h3><p>${s.price}</p><p class="btns"><a class="btn" href="{{root}}book.html#cleanout">Get your free estimate</a></p><p class="fine">Sample pricing for a fictional company.</p></div>
</div></section>
<section class="band"><div class="wrap"><div class="sec-h"><p class="kick">Our process</p><h2>How a ${s.nav.toLowerCase().replace(/s$/, '')} works</h2></div>${steps(s.steps)}</div></section>
<section class="band teal"><div class="wrap split faq-split"><div><p class="kick k-lt">Questions</p><h2>Common questions</h2><p class="lead">Every situation is different. Call our cleanout coordinator at ${site.phone} to talk it through, with no obligation.</p></div>${faqList(s.faqs, 1)}</div></section>
<section class="band"><div class="wrap"><div class="sec-h"><h2>Other cleanouts</h2></div>
<div class="cards c3">${rel.map(x => `<a class="card lk" href="${x.slug}.html">${i(x.icon, 'big')}<h3>${x.nav}</h3><p>${x.lead.split('. ')[0]}.</p><span class="lnk">Learn more ${i('arrow-right')}</span></a>`).join('')}</div></div></section>`;
}

// ---------- Commercial ----------
export function commercialHub() {
  return `${hero({ trail: [['Commercial']], kick: 'Commercial services', title: 'Junk removal and dumpsters for business', lead: 'Property managers, offices, retailers, restaurants and builders across Middle Tennessee use Conlee to keep properties and jobsites clear. Priority dispatch, net-30 billing, and photo proof of every job.', ph: 'crew-van', alt: 'Conlee crew member loading a van on a city street', btns: `<p class="btns"><a class="btn btn-lg" href="commercial/account.html">${i('file-text')}Open an account</a><a class="btn btn-lg btn-o" href="tel:${site.bizTel}">${i('phone')}${site.bizPhone}</a></p>` })}
<section class="band sand"><div class="wrap"><div class="sec-h"><p class="kick">Who we serve</p><h2>Built for the way your business works</h2></div>
<div class="cards c3 tall">${commercial.map(s => `<a class="card lk ph-card" href="commercial/${s.slug}.html"><div class="ph r32">${img(s.img, s.alt, '(min-width: 980px) 30vw, 100vw')}</div><div class="pc-b">${i(s.icon, 'big')}<h3>${s.nav}</h3><p>${s.lead.split('. ')[0]}.</p><span class="lnk">Learn more ${i('arrow-right')}</span></div></a>`).join('')}</div></div></section>
<section class="band"><div class="wrap">
<div class="sec-h"><p class="kick">Account benefits</p><h2>What you get with a Conlee account</h2></div>
<div class="cards c4">${[['credit-card', 'Net-30 billing', 'Monthly invoices by property or job, with PO numbers.'], ['camera', 'Photo proof', 'Before and after photos for every job, in your portal.'], ['timer', 'Priority dispatch', 'Same-day crews held for account customers.'], ['file-check', 'Paperwork handled', 'COIs, W-9s, and certificates of recycling and destruction.']].map(([ic, t, d]) => `<div class="card">${i(ic, 'big')}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
<div class="stats lt mt">${[['220+', 'Commercial accounts'], ['3,400', 'Unit turnovers in 2025'], ['94%', 'Same-day completion for accounts'], ['$0', 'Fee to open an account']].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('')}</div><p class="fine">Sample figures for a fictional company.</p>
</div></section>
<section class="band teal" data-scroller><div class="wrap">
<div class="sec-h row"><div><p class="kick k-lt">Reviews</p><h2>From our commercial customers</h2></div></div>
<div class="cards c3">${reviews.filter(r => r.s === 'commercial').map(reviewCard).join('')}</div><p class="fine lt">Sample reviews written for this concept site.</p>
</div></section>`;
}

export function commercialDetail(s) {
  return `${hero({ trail: [['Commercial', 'commercial.html'], [s.nav]], kick: 'Commercial', title: s.title, lead: s.lead, ph: s.img, alt: s.alt, btns: `<p class="btns"><a class="btn btn-lg" href="account.html">${i('file-text')}Open an account</a><a class="btn btn-lg btn-o" href="tel:${site.bizTel}">${i('phone')}${site.bizPhone}</a></p>` })}
<section class="band sand"><div class="wrap split">
<div><p class="kick">What we handle</p><h2>One crew for all of it</h2>${chips(s.handles)}</div>
<div class="cards c2">${s.perks.map(([t, d], k) => `<div class="card">${i(['credit-card', 'camera', 'timer', 'repeat'][k], 'big')}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>
<section class="band"><div class="wrap split faq-split"><div><p class="kick">Questions</p><h2>Common questions</h2><p class="lead">Talk to our commercial team at ${site.bizPhone} or <a href="mailto:${site.bizEmail}">${site.bizEmail}</a>.</p></div>${faqList(s.faqs, 1)}</div></section>`;
}

export function accountPage() {
  return `
<section class="pg-hero sand"><div class="wrap">${crumbs([['Commercial', 'commercial.html'], ['Open an account']])}
<div class="pg-hero-in form-hero"><div><p class="kick">Commercial account</p><h1>Open a commercial account</h1><p class="lead">It takes about two minutes. We will set up billing, send your COI and introduce your account manager within one business day.</p>
<ul class="check">${['No fee to open, and no minimum volume', 'Net-30 invoices by property, job or PO', 'Priority same-day dispatch', 'Online booking for your whole team'].map(t => `<li>${i('circle-check')}${t}</li>`).join('')}</ul>
<p class="note">${i('phone')}Rather talk? Call our commercial team at <a href="tel:${site.bizTel}">${site.bizPhone}</a>.</p></div>
<form class="card pad form" data-form="account" novalidate>
<h2>Company details</h2>
<div class="fgrid">
<p class="fld span2"><label for="ac-co">Company name</label><input id="ac-co" name="company" required autocomplete="organization"></p>
<p class="fld"><label for="ac-type">Business type</label><select id="ac-type" name="type" required><option value="">Choose one</option><option>Property management</option><option>Office or corporate</option><option>Retail or restaurant</option><option>Contractor or builder</option><option>Real estate</option><option>Other</option></select></p>
<p class="fld"><label for="ac-props">Number of locations</label><select id="ac-props" name="locations"><option>1</option><option>2–5</option><option>6–20</option><option>21+</option></select></p>
<p class="fld"><label for="ac-name">Your name</label><input id="ac-name" name="name" required autocomplete="name"></p>
<p class="fld"><label for="ac-title">Job title <small>(optional)</small></label><input id="ac-title" name="title" autocomplete="organization-title"></p>
<p class="fld"><label for="ac-em">Work email</label><input id="ac-em" name="email" type="email" required autocomplete="email"></p>
<p class="fld"><label for="ac-ph">Phone</label><input id="ac-ph" name="phone" type="tel" required autocomplete="tel"></p>
<p class="fld span2"><label for="ac-need">What do you need most?</label><select id="ac-need" name="need"><option>One-time pickups as needed</option><option>Recurring pickups</option><option>Dumpster rentals and swaps</option><option>A mix of all three</option></select></p>
<p class="fld span2"><label for="ac-notes">Anything else? <small>(optional)</small></label><textarea id="ac-notes" name="notes" rows="3"></textarea></p>
</div>
<p class="err" data-err hidden>Please fill in the highlighted fields.</p>
<button class="btn btn-lg btn-block" type="submit">Submit application${i('arrow-right')}</button>
<p class="fine">Concept site: this form is not sent anywhere.</p>
</form></div></div></section>`;
}
