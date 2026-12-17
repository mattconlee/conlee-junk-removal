import { site, yards, tiers, items, cats, dumpsters, dumpsterTerms as DT, debrisTypes, windows } from './data.mjs';
import { junkServices, reviews, reviewTypes, faqs } from './content.mjs';
import { i, img, esc, crumbs } from './layout.mjs';
import { truck, dumpsterLineup, dumpsterSolo, areaMap } from './illus.mjs';

export const itemIcon = { sofa: 'sofa', sectional: 'sofa', loveseat: 'sofa', recliner: 'armchair', mattress: 'bed-double', boxspring: 'bed-double', bedframe: 'bed-double', dresser: 'archive', desk: 'laptop', table: 'utensils', chair: 'armchair', bookcase: 'book-open', entertainment: 'tv', cabinet: 'archive', fridge: 'refrigerator', freezer: 'refrigerator', washer: 'washing-machine', dryer: 'washing-machine', dishwasher: 'washing-machine', range: 'flame', microwave: 'microwave', ac: 'zap', waterheater: 'cylinder', tv: 'tv', crt: 'tv', computer: 'monitor', copier: 'printer', hottub: 'bath', grill: 'flame', patio: 'sun', trampoline: 'circle-dot', playset: 'trees', mower: 'leaf', brush: 'trees', yardbag: 'leaf', treadmill: 'dumbbell', bike: 'bike', weights: 'dumbbell', piano: 'piano', bags: 'trash-2', boxes: 'package', rug: 'layers', tire: 'circle-dot', drywall: 'hammer', cabinets: 'hammer', shingles: 'house', concrete: 'weight' };
const $ = n => '$' + n.toLocaleString('en-US');
export const stars = (n = 5) => `<span class="stars" aria-label="${n} out of 5 stars">${Array.from({ length: 5 }, (_, k) => i('star', k < n ? 'on' : '')).join('')}</span>`;

function itemRow(it) {
  const sub = it.single ? `${$(it.single)} on its own` : 'Priced by space in the load';
  return `<div class="it" data-id="${it.id}" data-cat="${it.cat}" data-n="${esc(it.n.toLowerCase())}"><span class="it-i">${i(itemIcon[it.id] || 'package')}</span><span class="it-n">${it.n}<small>${sub}${it.fee ? ` · ${it.note || '+' + $(it.fee)}` : ''}</small></span><span class="stp"><button type="button" data-d="-1" aria-label="Remove one: ${esc(it.n)}">${i('minus')}</button><output aria-live="polite">0</output><button type="button" data-d="1" aria-label="Add one: ${esc(it.n)}">${i('plus')}</button></span></div>`;
}

// The estimator. mode: 'mini' (home hero) or 'full' (pricing, booking).
export function estimator({ mode = 'full', id = 'est', init = {}, cta = true, heading = 'Instant price' }) {
  const list = mode === 'mini' ? items.filter(x => x.pop) : items;
  const panes = mode === 'mini'
    ? `<div class="its its-mini">${list.map(itemRow).join('')}</div><p class="est-more"><a class="lnk" href="{{root}}book.html">${i('plus')}All ${items.length} items, photos and load sizes</a></p>`
    : `<div class="est-tools"><div class="chips cat-chips" role="group" aria-label="Filter by category"><button type="button" class="chip on" data-cat="all">All</button>${cats.map(c => `<button type="button" class="chip" data-cat="${c.id}">${i(c.icon)}${c.n}</button>`).join('')}</div>
<label class="srch"><span class="sr">Search items</span>${i('search')}<input type="search" class="est-q" id="${id}-q" placeholder="Search items, e.g. treadmill" autocomplete="off"></label></div>
<div class="its">${list.map(itemRow).join('')}<p class="its-none" hidden>No match. Pick the closest item, or choose a load size instead.</p></div>`;
  return `<div class="est est-${mode}" id="${id}" data-est="${mode}" data-init='${JSON.stringify(init)}'>
<div class="est-top"><h2 class="est-h">${heading}</h2><div class="seg" role="tablist" aria-label="How to price"><button type="button" role="tab" aria-selected="true" data-mode="items">Pick items</button><button type="button" role="tab" aria-selected="false" data-mode="size">Pick a load size</button></div></div>
<div class="est-body">
<div class="est-vis"><div class="est-truck">${truck({ id: id + '-tk' })}<span class="est-x" hidden></span></div>
<div class="est-sum" aria-live="polite"><div class="est-pr"><small class="est-load">Add items to see your price</small><b class="est-p">$0</b></div><p class="est-n">Labor, loading, disposal and sweep-up included.</p><p class="est-on">${i('tag')}<span>Book online and save <b>$${site.online}</b></span></p></div></div>
<div class="est-ctl">
<div class="est-pane" data-pane="items">${panes}</div>
<div class="est-pane" data-pane="size" hidden><p class="est-hint">Not sure of every item? Pick about how much of our 15-cubic-yard truck you will fill.</p><div class="sizes">${tiers.map((t, k) => `<button type="button" class="sz" data-k="${k}" aria-pressed="false"><span class="sz-bar"><i style="width:${Math.round(t.f * 100)}%"></i></span><b>${t.label}</b><span>${$(t.price)}</span><small>${t.fits}</small></button>`).join('')}</div></div>
</div></div>
${cta ? `<div class="est-cta"><a class="btn btn-block btn-lg est-go" href="{{root}}book.html">${i('calendar-check')}Book this pickup</a><p>Nothing is charged until the job is done.</p></div>` : ''}
</div>`;
}

export function zipCheck(id, label = 'Check your ZIP code') {
  return `<form class="zipck" data-zip novalidate><label for="${id}">${label}</label><div class="zipck-r"><input id="${id}" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" placeholder="e.g. 37206"><button class="btn btn-t" type="submit">Check</button></div><p class="zipck-o" role="status" aria-live="polite"></p></form>`;
}

export function faqList(list, open = 0) {
  return `<div class="faq">${list.map(([q, a], k) => `<details${k < open ? ' open' : ''}><summary>${q}${i('plus')}</summary><div><p>${a}</p></div></details>`).join('')}</div>`;
}

export function reviewCard(rv) {
  return `<figure class="rv" data-s="${rv.s}">${stars(rv.r)}<blockquote><p>${rv.t}</p></blockquote><figcaption><b>${rv.n}</b><span>${rv.a} · ${reviewTypes[rv.s]} · ${rv.d}</span></figcaption></figure>`;
}

export function tierLadder() {
  return `<ol class="ladder">${tiers.map(t => `<li><span class="lad-l">${t.label}</span><span class="lad-b"><i style="width:${Math.max(6, Math.round(t.f * 100))}%"></i></span><b>${$(t.price)}</b><small>${t.fits}</small></li>`).join('')}</ol>`;
}

// ---------------- HOME ----------------
export function home() {
  const rv = reviews.slice(0, 8);
  const svc = [
    ['junk-removal.html', 'Junk removal', 'From $99', 'Furniture, appliances, mattresses, hot tubs and whole garages. We do all the lifting.', `<div class="svc-art t">${truck({ fill: false, id: 'svc-tk' })}</div>`],
    ['dumpster-rentals.html', 'Dumpster rentals', `From ${$(dumpsters[0].price)}`, '10 to 30-yard roll-offs for remodels, roofs and big cleanouts. 7 days included.', `<div class="svc-art d">${dumpsterSolo(dumpsters[2])}</div>`],
    ['cleanouts.html', 'Cleanouts', 'Free estimate', 'Estate, hoarding, foreclosure, garage and move-out cleanouts with a written price.', `<div class="svc-art p">${img('declutter', 'Boxes labeled keep, donate and trash', '(min-width: 980px) 25vw, 100vw')}</div>`],
    ['commercial.html', 'Commercial', 'Net-30 accounts', 'Property managers, offices, retail and contractors, all on one account with photo proof.', `<div class="svc-art p">${img('crew-van', 'Crew member loading a white van', '(min-width: 980px) 25vw, 100vw')}</div>`],
  ];
  return `
<section class="hero"><div class="wrap hero-in">
<div class="hero-t">
<p class="kick k-dk">Greater Nashville and 8 Middle Tennessee counties</p>
<h1>Junk removal with your price upfront</h1>
<p class="lead">Pick what is going, see your price, and choose a 2-hour arrival window. A uniformed two-person crew does all the lifting, sweeps up, and donates or recycles everything they can.</p>
<div class="btns"><a class="btn btn-lg btn-t" href="book.html">${i('calendar-check')}Book online</a><a class="btn btn-lg btn-w" href="sms:${site.tel}">${i('camera')}Text a photo</a></div>
<ul class="trust"><li>${stars(5)}<span><b>${site.rating}</b> from ${site.reviewCount} reviews</span></li><li>${i('clock')}<span>Same-day when you book by noon</span></li><li>${i('shield-check')}<span>Licensed, insured, background-checked</span></li></ul>
</div>
<div class="hero-v">
<div class="hero-ph">${img('hero-sofa', 'Two Conlee crew members lifting a green sofa out of a bright living room', '(min-width: 980px) 46vw, 100vw', { eager: true })}<span class="hero-tag">${i('recycle')}62% donated or recycled in 2025</span></div>
${estimator({ mode: 'mini', id: 'hero-est', init: { sofa: 1, mattress: 1, bags: 4 } })}
</div>
</div></section>

<section class="band"><div class="wrap">
<div class="sec-h"><p class="kick">How it works</p><h2>Booked in a minute, gone the same day</h2></div>
<ol class="steps">
<li>${i('calendar-check')}<h3>Book online or text a photo</h3><p>Choose items or a load size, see your price, and pick a 2-hour window. Prefer to talk? Call or text ${site.phone}.</p></li>
<li>${i('phone-call')}<h3>We call ahead</h3><p>Your crew calls or texts 15 to 30 minutes out. They confirm the price on site before they lift anything.</p></li>
<li>${i('truck')}<h3>We haul it from anywhere</h3><p>Basement, attic, backyard or third floor. Stairs, carrying and taking things apart are all included.</p></li>
<li>${i('recycle')}<h3>We sort, donate and recycle</h3><p>Every load goes to our Nashville sorting yard, where usable items go to charity and the rest is recycled first.</p></li>
</ol>
</div></section>

<section class="band sand"><div class="wrap">
<div class="sec-h row"><div><p class="kick">Services</p><h2>One call for anything you need gone</h2></div><p>Our own trucks, our own dumpsters and our own crews, from one couch to a whole estate.</p></div>
<div class="svc4">${svc.map(([h, t, p, d, art]) => `<a class="svc" href="${h}">${art}<span class="svc-b"><span class="svc-p">${p}</span><strong>${t}</strong><span>${d}</span><span class="lnk">Learn more ${i('arrow-right')}</span></span></a>`).join('')}</div>
</div></section>

<section class="band"><div class="wrap split">
<div><p class="kick">Pricing</p><h2>You pay for the space your junk takes up</h2>
<p class="lead">Every price includes two movers, loading from anywhere, disposal fees and a sweep-up. Single bulky items have their own flat prices.</p>
<div class="singles">${[['mattress', 'Mattress'], ['sofa', 'Sofa'], ['fridge', 'Refrigerator'], ['tv', 'Flat-screen TV'], ['treadmill', 'Treadmill'], ['hottub', 'Hot tub']].map(([id, n]) => { const it = items.find(x => x.id === id); return `<span>${i(itemIcon[id])}${n}<b>${$(it.single)}</b></span>`; }).join('')}</div>
<div class="btns"><a class="btn" href="pricing.html">${i('receipt')}See all prices</a><a class="btn btn-o" href="book.html">Build your load</a></div></div>
<div class="card pad">${tierLadder()}<p class="fine">Truck: 15 cubic yards, about 6 pickup-truck loads. Sample pricing for a fictional company.</p></div>
</div></section>

<section class="band teal"><div class="wrap">
<div class="sec-h row"><div><p class="kick k-lt">Dumpster rentals</p><h2>Four sizes, drawn to scale</h2></div><p>Delivered on boards to protect your driveway. Seven days and the weight allowance shown are included. Swaps the next morning.</p></div>
<div class="dz-wrap">${dumpsterLineup(dumpsters)}</div>
<div class="dz-cards">${dumpsters.map(d => `<a class="dzc" href="dumpster-rentals.html#size-${d.yd}"><b>${d.yd} yard</b><span class="dzc-p">${$(d.price)}</span><span>${d.tons} ton${d.tons === 1 ? '' : 's'} included · ${d.fits}</span><small>${d.best}</small></a>`).join('')}</div>
<p class="btns"><a class="btn" href="book.html#dumpster">${i('container')}Book a dumpster</a><a class="btn btn-w" href="dumpster-rentals.html#helper">Which size do I need?</a></p>
</div></section>

<section class="band"><div class="wrap split">
<div><p class="kick">What we take</p><h2>If two people can carry it, we can probably take it</h2><p class="lead">Search any item to see if we take it, what it costs, and where it ends up. If it is hazardous, we tell you where it can go in Nashville instead.</p>
<ul class="take3"><li><span class="tg y">${i('check')}We take it</span>Furniture, appliances, electronics, yard waste, remodel debris</li><li><span class="tg f">${i('tag')}Small fee</span>Mattresses, refrigerant appliances, tires, tube TVs</li><li><span class="tg n">${i('ban')}We can't take it</span>Wet paint, fuel, propane, chemicals, asbestos</li></ul></div>
<div class="card pad take-mini" data-take><label class="srch big"><span class="sr">Search what we take</span>${i('search')}<input type="search" id="home-take" value="mattress" placeholder="Search any item" autocomplete="off"></label><div class="chips">${['piano', 'paint', 'hot tub', 'tires', 'propane'].map(q => `<button type="button" class="chip" data-q="${q}">${q}</button>`).join('')}</div><ul class="take-res" aria-live="polite"></ul><a class="lnk" href="what-we-take.html">Full A–Z list ${i('arrow-right')}</a></div>
</div></section>

<section class="band sand"><div class="wrap impact">
<div><p class="kick">Where it goes</p><h2>62% of what we hauled in 2025 stayed out of the landfill</h2><p class="lead">Every truck unloads at our Nashville sorting yard, not straight at the dump. Furniture goes to local charities and resettlement groups. Metal, appliances, electronics, mattresses, cardboard and green waste go to recyclers.</p><a class="lnk" href="where-it-goes.html">How our sorting yard works ${i('arrow-right')}</a></div>
<div class="card pad"><div class="stack" role="img" aria-label="2025 totals: 21% donated, 41% recycled, 38% landfilled"><i class="s-d" style="width:21%"></i><i class="s-r" style="width:41%"></i><i class="s-l" style="width:38%"></i></div>
<ul class="stack-k"><li><i class="s-d"></i><b>21%</b> donated<small>1.9 million lbs of furniture and household goods</small></li><li><i class="s-r"></i><b>41%</b> recycled<small>Metal, e-waste, mattresses, cardboard and yard waste</small></li><li><i class="s-l"></i><b>38%</b> landfilled<small>What could not be reused or recycled</small></li></ul><p class="fine">Sample 2025 figures for a fictional company.</p></div>
</div></section>

<section class="band" data-scroller><div class="wrap">
<div class="sec-h row"><div><p class="kick">Reviews</p><h2>${site.rating} stars from ${site.reviewCount} Nashville customers</h2></div><div class="sc-btns"><button type="button" data-prev aria-label="Previous reviews">${i('arrow-left')}</button><button type="button" data-next aria-label="Next reviews">${i('arrow-right')}</button></div></div>
<div class="scroller" tabindex="0" aria-label="Customer reviews">${rv.map(reviewCard).join('')}</div>
<p class="fine">Sample reviews written for this concept site. <a href="reviews.html">Read all reviews</a></p>
</div></section>

<section class="band sand"><div class="wrap area">
<div class="area-m">${areaMap()}</div>
<div><p class="kick">Service area</p><h2>Three yards, eight counties, trucks all over town</h2><p class="lead">Crews leave from Nashville, Franklin and Murfreesboro every morning, so most homes in Davidson, Williamson and Rutherford counties can get same-day pickup.</p>
${zipCheck('home-zip')}
<ul class="yards">${yards.map(y => `<li>${i('map-pin')}<span><b>${y.name}</b>${y.role}</span></li>`).join('')}</ul>
<a class="lnk" href="service-area.html">Every city and county we serve ${i('arrow-right')}</a></div>
</div></section>

<section class="band"><div class="wrap split">
<div class="ph r43">${img('crew-van', 'Conlee crew member loading a white van on a city street', '(min-width: 820px) 45vw, 100vw')}</div>
<div><p class="kick">Commercial</p><h2>One account for every property, office and jobsite</h2><p class="lead">Property managers, offices, retailers and builders use Conlee for unit turnovers, cleanouts and dumpster swaps, billed net-30 with photo proof of every job.</p>
<ul class="check">${['Priority same-day dispatch, 6 days a week', 'Before and after photos in your account portal', 'Certificates of insurance and e-waste recycling', 'Recurring routes for bulk-trash days'].map(t => `<li>${i('circle-check')}${t}</li>`).join('')}</ul>
<p class="btns"><a class="btn btn-t" href="commercial/account.html">Open an account</a><a class="btn btn-o" href="commercial.html">Commercial services</a></p></div>
</div></section>

<section class="band sand"><div class="wrap split faq-split">
<div><p class="kick">Questions</p><h2>Good to know before you book</h2><p class="lead">Still unsure? Text a photo to ${site.phone} and a real person will reply with a price, usually within 15 minutes.</p><a class="lnk" href="faq.html">All frequently asked questions ${i('arrow-right')}</a></div>
${faqList([faqs[1].q[1], faqs[0].q[0], faqs[1].q[2], faqs[0].q[2], faqs[2].q[0]], 1)}
</div></section>`;
}

// ---------------- BOOK ----------------
export function book() {
  const svcOpt = [
    ['junk', 'truck', 'Junk removal', 'We load and haul. Price it now by item or load size.', 'Most popular'],
    ['dumpster', 'container', 'Dumpster rental', '10 to 30-yard roll-off, 7 days included.', ''],
    ['cleanout', 'key-round', 'Cleanout estimate', 'Free walk-through for estates, hoarding and whole homes.', ''],
    ['commercial', 'building-2', 'Business pickup', 'Property, office, retail or jobsite.', ''],
  ];
  const radio = (name, val, title, sub, extra = '') => `<label class="opt"><input type="radio" name="${name}" value="${val}"${extra}><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></label>`;
  const nav = (back = true, next = 'Continue') => `<div class="bk-nav">${back ? `<button type="button" class="btn btn-o" data-back>${i('arrow-left')}Back</button>` : '<span></span>'}<button type="button" class="btn btn-lg" data-next>${next}${i('arrow-right')}</button></div>`;
  return `
<section class="bk-hero"><div class="wrap">${crumbs([['Book online']])}
<h1>Book your pickup</h1><p>It takes about a minute. You save $${site.online} by booking online, and nothing is charged until the job is done.</p>
<ol class="prog" aria-label="Booking steps"></ol></div></section>
<section class="bk-band"><div class="wrap bk">
<form class="bk-main" id="bk" novalidate>

<section class="bk-step" data-step="service" aria-labelledby="h-service">
<h2 id="h-service">What can we help with?</h2>
<div class="svc-opts">${svcOpt.map(([v, ic, t, s, tag]) => `<label class="sopt"><input type="radio" name="service" value="${v}">${i(ic)}<span><b>${t}</b><small>${s}</small></span>${tag ? `<em>${tag}</em>` : ''}</label>`).join('')}</div>
<p class="err" data-err="service" hidden>Choose a service to continue.</p>
${nav(false)}
</section>

<section class="bk-step" data-step="load" hidden aria-labelledby="h-load">
<h2 id="h-load">What’s going?</h2>
<p class="bk-sub">Add items or choose a load size. The crew confirms the size on site, and if it is smaller, you pay less.</p>
${estimator({ mode: 'full', id: 'bk-est', cta: false, heading: 'Your load' })}
<fieldset class="fs"><legend>Where are the items?</legend><div class="opts opts-4">${[['curb', 'Curb or driveway'], ['garage', 'Garage or carport'], ['inside', 'Inside the home'], ['upstairs', 'Upstairs, attic or basement'], ['yard', 'Backyard or shed'], ['several', 'Several places']].map(([v, t], k) => radio('where', v, t, '', k === 0 ? ' checked' : '')).join('')}</div></fieldset>
<div class="upl"><label class="upl-l" for="bk-photos">${i('camera')}<span><b>Add photos (optional)</b><small>Helps the crew bring the right tools. JPG or PNG.</small></span></label><input type="file" id="bk-photos" accept="image/*" multiple><div class="upl-p"></div></div>
<p class="err" data-err="load" hidden>Add at least one item or choose a load size.</p>
${nav()}
</section>

<section class="bk-step" data-step="dumpster" hidden aria-labelledby="h-dz">
<h2 id="h-dz">Choose your dumpster</h2>
<div class="dz-pick">${dumpsters.map(d => `<label class="dzo"><input type="radio" name="dz" value="${d.yd}"${d.pop ? ' checked' : ''}><span><b>${d.yd} yard</b><span class="dzo-p">${$(d.price)}</span><small>${d.len} × ${d.wid} × ${d.h} ft · ${d.tons} ton${d.tons === 1 ? '' : 's'} included</small><small>${d.best}</small>${d.pop ? '<em>Most popular</em>' : ''}</span></label>`).join('')}</div>
<fieldset class="fs"><legend>What are you throwing away?</legend><div class="opts">${debrisTypes.map((t, k) => radio('debris', t.id, t.n, t.note, k === 0 ? ' checked' : '')).join('')}</div></fieldset>
<fieldset class="fs"><legend>How long do you need it?</legend><div class="opts opts-3">${radio('days', '3', '3 days', `$${DT.short.off} less`)}${radio('days', '7', '7 days', 'Standard', ' checked')}${radio('days', '14', '14 days', `$${DT.long.add} more`)}</div></fieldset>
<fieldset class="fs"><legend>Where should we put it?</legend><div class="opts opts-3">${radio('place', 'driveway', 'Driveway', 'We lay boards first', ' checked')}${radio('place', 'street', 'Street', 'May need a city permit')}${radio('place', 'other', 'Somewhere else', 'Tell us in the notes')}</div></fieldset>
<p class="note" data-permit hidden>${i('info')}Street placement may need a permit from your city. We check your address and tell you before delivery.</p>
${nav()}
</section>

<section class="bk-step" data-step="cleanout" hidden aria-labelledby="h-co">
<h2 id="h-co">Tell us about the cleanout</h2>
<fieldset class="fs"><legend>Type of cleanout</legend><div class="opts">${[['estate', 'Estate'], ['hoarding', 'Hoarding'], ['foreclosure', 'Foreclosure or eviction'], ['garage', 'Garage, attic or basement'], ['moveout', 'Moving or downsizing'], ['other', 'Something else']].map(([v, t], k) => radio('cotype', v, t, '', k === 0 ? ' checked' : '')).join('')}</div></fieldset>
<fieldset class="fs"><legend>How much space?</legend><div class="opts">${[['rooms', '1 or 2 rooms', 'Usually $279–$599'], ['small', 'Small home or apartment', 'Usually $600–$1,400'], ['house', '3-bedroom home', 'Usually $1,400–$2,800'], ['large', 'Large home or property', 'Usually $2,800–$4,500']].map(([v, t, s], k) => radio('cosize', v, t, s, k === 2 ? ' checked' : '')).join('')}</div></fieldset>
<fieldset class="fs"><legend>Estimate visit</legend><div class="opts opts-2">${radio('visit', 'person', 'In person', '30 minutes on site', ' checked')}${radio('visit', 'video', 'Video call', '15 minutes on your phone')}</div></fieldset>
${nav()}
</section>

<section class="bk-step" data-step="biz" hidden aria-labelledby="h-biz">
<h2 id="h-biz">About your business pickup</h2>
<div class="fgrid"><p class="fld"><label for="bk-co">Company name</label><input id="bk-co" name="company" autocomplete="organization" required></p><p class="fld"><label for="bk-po">PO or job number <small>(optional)</small></label><input id="bk-po" name="po"></p></div>
<fieldset class="fs"><legend>Business type</legend><div class="opts">${[['pm', 'Property management'], ['office', 'Office'], ['retail', 'Retail or restaurant'], ['contractor', 'Contractor or builder'], ['other', 'Other']].map(([v, t], k) => radio('biztype', v, t, '', k === 0 ? ' checked' : '')).join('')}</div></fieldset>
<fieldset class="fs"><legend>About how much?</legend><div class="sizes sizes-c">${tiers.map((t, k) => `<label class="szr"><input type="radio" name="biztier" value="${k}"${k === 4 ? ' checked' : ''}><span><b>${t.label}</b>${$(t.price)}</span></label>`).join('')}</div></fieldset>
<label class="cb"><input type="checkbox" name="recurring"><span>This will be a recurring pickup (weekly or monthly)</span></label>
<p class="err" data-err="biz" hidden>Enter your company name.</p>
${nav()}
</section>

<section class="bk-step" data-step="where" hidden aria-labelledby="h-where">
<h2 id="h-where">Where are we going?</h2>
<div class="fgrid">
<p class="fld span2"><label for="bk-addr">Street address</label><input id="bk-addr" name="addr" autocomplete="street-address" required placeholder="1234 Main St"></p>
<p class="fld"><label for="bk-unit">Apt, suite or gate code <small>(optional)</small></label><input id="bk-unit" name="unit"></p>
<p class="fld"><label for="bk-zip">ZIP code</label><input id="bk-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" required placeholder="37206"></p>
</div>
<p class="zip-out" role="status" aria-live="polite"></p>
<p class="fld"><label for="bk-park">Parking or access notes <small>(optional)</small></label><textarea id="bk-park" name="access" rows="2" placeholder="e.g. Park in the alley, items are in the detached garage"></textarea></p>
<p class="err" data-err="where" hidden>Enter a street address and a 5-digit ZIP code.</p>
${nav()}
</section>

<section class="bk-step" data-step="when" hidden aria-labelledby="h-when">
<h2 id="h-when"><span data-when-t>Pick a day and arrival window</span></h2>
<p class="bk-sub" data-when-s>The crew calls or texts 15 to 30 minutes before they arrive.</p>
<div class="days-w"><div class="days" role="radiogroup" aria-label="Day"></div></div>
<div class="wins" role="radiogroup" aria-label="Arrival window"></div>
<p class="err" data-err="when" hidden>Choose a day and an arrival window.</p>
${nav()}
</section>

<section class="bk-step" data-step="you" hidden aria-labelledby="h-you">
<h2 id="h-you">Your details</h2>
<div class="fgrid">
<p class="fld"><label for="bk-fn">First name</label><input id="bk-fn" name="first" autocomplete="given-name" required></p>
<p class="fld"><label for="bk-ln">Last name</label><input id="bk-ln" name="last" autocomplete="family-name" required></p>
<p class="fld"><label for="bk-ph">Mobile phone</label><input id="bk-ph" name="phone" type="tel" autocomplete="tel" required placeholder="(615) 555-0100"></p>
<p class="fld"><label for="bk-em">Email</label><input id="bk-em" name="email" type="email" autocomplete="email" required placeholder="you@example.com"></p>
</div>
<label class="cb"><input type="checkbox" name="texts" checked><span>Text me arrival updates and a live map link</span></label>
<label class="cb"><input type="checkbox" name="donate" checked><span>Donate anything usable, and email me a donation receipt</span></label>
<p class="fld"><label for="bk-notes">Anything else we should know? <small>(optional)</small></label><textarea id="bk-notes" name="notes" rows="3" placeholder="e.g. The fridge is in the basement, the dog will be inside"></textarea></p>
<p class="err" data-err="you" hidden>Enter your name, a 10-digit phone number and a valid email.</p>
${nav()}
</section>

<section class="bk-step" data-step="review" hidden aria-labelledby="h-rev">
<h2 id="h-rev">Review and confirm</h2>
<dl class="rev-l"></dl>
<label class="cb"><input type="checkbox" name="agree"><span>I understand the crew confirms the final price on site before any work starts, and that I pay only after the job is done.</span></label>
<p class="err" data-err="review" hidden>Please tick the box to confirm.</p>
${nav(true, 'Confirm booking')}
</section>

<section class="bk-done" hidden tabindex="-1" aria-labelledby="h-done">
<div class="done-h">${i('circle-check')}<div><p class="kick">Booking <span data-bid></span></p><h2 id="h-done">You’re booked!</h2></div></div>
<p class="lead" data-done-l></p>
<dl class="rev-l" data-done-d></dl>
<h3>What happens next</h3>
<ol class="tl"><li><b>Now</b>A confirmation text and email are on their way. On this concept site, nothing is actually sent.</li><li><b>The evening before</b>We text a reminder with your crew’s names and photos.</li><li><b>15–30 minutes before</b>Your crew calls or texts with a live map link.</li><li><b>On site</b>They confirm the price before lifting anything, then haul, sweep and send a receipt.</li></ol>
<p class="btns"><button type="button" class="btn btn-t" data-ics>${i('calendar')}Add to calendar</button><a class="btn btn-o" href="book.html">Book another pickup</a><a class="btn btn-o" href="index.html">Back to home</a></p>
</section>
</form>

<aside class="bk-side" aria-label="Booking summary">
<div class="sum">
<h2 class="sum-h">Your booking</h2>
<div class="sum-vis"></div>
<dl class="sum-l"></dl>
<div class="sum-t"><span>Upfront price</span><b data-total>—</b></div>
<p class="sum-on" hidden>${i('tag')}Includes $${site.online} online discount</p>
<p class="sum-n">Labor, loading, disposal and sweep-up included. Pay after the job.</p>
</div>
<div class="sum-help"><p><b>Rather talk to someone?</b>${site.phoneHours}.</p><a href="tel:${site.tel}" class="big">${site.phone}</a></div>
</aside>
</div>
<div class="bk-bar"><div><small>Upfront price</small><b data-total-m>—</b></div><button type="button" class="btn" data-next-m>Continue${i('arrow-right')}</button></div>
</section>
<template id="dz-svgs">${dumpsters.map(d => `<div data-yd="${d.yd}">${dumpsterSolo(d)}</div>`).join('')}</template>`;
}

// ---------------- PRICING ----------------
export function pricing() {
  const singles = items.filter(x => x.single);
  const extras = [['Refrigerant recovery', 'Fridges, freezers, AC units, dehumidifiers', 35], ['Mattress or box spring recycling', 'Per piece, in any load', 15], ['Tire recycling', '$25 with the rim on', 15], ['Tube (CRT) TV e-waste', 'Leaded glass costs more to process', 35], ['Heavy debris', 'Concrete, brick, tile, shingles. Per wheelbarrow or square', 15], ['Hot tub cut-up', 'Already in the $449 flat price', 120]];
  return `
<section class="pg-hero sand"><div class="wrap">${crumbs([['Pricing']])}
<div class="pg-hero-in"><div><p class="kick">Pricing</p><h1>Honest, upfront junk removal prices</h1><p class="lead">You pay for the space your junk takes up in our truck, or a flat price for single bulky items. Labor, loading from anywhere, disposal fees and a sweep-up are always included.</p>
<ul class="check">${['The crew confirms the price before lifting anything', 'Smaller load than you booked? You pay less', 'Bigger? You approve the new price first, or pay nothing', `Book online and save $${site.online}`].map(t => `<li>${i('circle-check')}${t}</li>`).join('')}</ul></div>
${estimator({ mode: 'full', id: 'pr-est', init: { recliner: 1, dresser: 1, boxes: 6, tv: 1 }, heading: 'Price your load' })}
</div></div></section>

<section class="band"><div class="wrap split">
<div><p class="kick">Load-size pricing</p><h2>Nine load sizes, one simple truck</h2><p class="lead">Our trucks hold 15 cubic yards, about six pickup-truck loads. Most homes need between ¼ and ¾ of a truck. Bigger jobs are priced in whole trucks plus the remaining fraction.</p>
<ul class="check">${['Two uniformed, insured movers', 'Loading from any room, floor or yard', 'Taking apart beds, sectionals and playsets', 'All dump, recycling and donation fees', 'Sweep-up of the area we cleared'].map(t => `<li>${i('check')}${t}</li>`).join('')}</ul></div>
<div class="card pad">${tierLadder()}</div>
</div></section>

<section class="band sand"><div class="wrap">
<div class="sec-h row"><div><p class="kick">Single items</p><h2>Just one thing? Flat prices</h2></div><p>When it is the only item you are booking, these prices include everything. Add more and we switch to load-size pricing, whichever costs you less.</p></div>
<div class="price-grid">${singles.map(it => `<div class="pi">${i(itemIcon[it.id] || 'package')}<span>${it.n}${it.note ? `<small>${it.note}</small>` : ''}</span><b>${$(it.single)}</b></div>`).join('')}</div>
</div></section>

<section class="band"><div class="wrap split">
<div><p class="kick">Extra fees</p><h2>The only extras, listed in full</h2><p class="lead">Some items cost us more to dispose of responsibly. These fees are shown in your price before you book, and they never appear as a surprise on the invoice.</p></div>
<div class="card"><table class="tbl stack"><thead><tr><th>Fee</th><th>Applies to</th><th>Price</th></tr></thead><tbody>${extras.map(([a, b, c]) => `<tr><td><b>${a}</b></td><td>${b}</td><td class="num">$${c}</td></tr>`).join('')}</tbody></table></div>
</div></section>

<section class="band teal"><div class="wrap">
<div class="sec-h row"><div><p class="kick k-lt">Dumpster pricing</p><h2>Roll-off dumpsters, 7 days included</h2></div><p>Extra days are $${DT.extraDay}. Extra weight is $${DT.overTon} a ton, prorated from the landfill scale ticket. A 3-day rental is $${DT.short.off} less.</p></div>
<div class="dz-cards">${dumpsters.map(d => `<a class="dzc" href="dumpster-rentals.html#size-${d.yd}"><b>${d.yd} yard</b><span class="dzc-p">${$(d.price)}</span><span>${d.tons} ton${d.tons === 1 ? '' : 's'} included · ${d.len} × ${d.wid} × ${d.h} ft</span><small>${d.best}</small></a>`).join('')}</div>
<p class="note lt">${i('weight')}Concrete, brick and dirt: 10-yard dumpster at a flat $${DT.heavy.price}, up to ${DT.heavy.tons} tons.</p>
</div></section>

<section class="band"><div class="wrap split faq-split">
<div><p class="kick">Pricing questions</p><h2>How our pricing works</h2></div>
${faqList(faqs[1].q, 1)}
</div></section>`;
}
