/* Conlee Junk Removal — site behaviour. Concept site: nothing is sent anywhere. */
(function () {
  'use strict';
  var CJ = window.CJ || {};
  var doc = document, body = doc.body;
  var ROOT = body.getAttribute('data-root') || '';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var store = {
    get: function (k, s) { try { var v = (s ? sessionStorage : localStorage).getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
    set: function (k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k, s) { try { (s ? sessionStorage : localStorage).removeItem(k); } catch (e) {} }
  };
  var icon = function (n) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var byId = {};
  (CJ.items || []).forEach(function (it) { byId[it.id] = it; });
  var TRUCK = 15;

  /* ---------- Chrome: demo bar, header, menus ---------- */
  var demo = $('.demo');
  if (demo) {
    if (store.get('cj-demo')) demo.hidden = true;
    $('.demo-x', demo).addEventListener('click', function () { demo.hidden = true; store.set('cj-demo', 1); });
  }
  var hdr = $('.hdr');
  var onScroll = function () { if (hdr) hdr.classList.toggle('sc', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var megaBtns = $$('.nav-a[aria-controls]');
  function closeMega(except) {
    megaBtns.forEach(function (b) {
      if (b === except) return;
      b.setAttribute('aria-expanded', 'false');
      var m = doc.getElementById(b.getAttribute('aria-controls')); if (m) m.hidden = true;
    });
  }
  megaBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      closeMega(b);
      b.setAttribute('aria-expanded', open ? 'false' : 'true');
      doc.getElementById(b.getAttribute('aria-controls')).hidden = open;
    });
  });
  doc.addEventListener('click', function (e) { if (hdr && !hdr.contains(e.target)) closeMega(); });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openBtn = megaBtns.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
    if (openBtn) { closeMega(); openBtn.focus(); }
  });

  var burger = $('.burger'), mnav = $('#mnav');
  if (burger && mnav && mnav.showModal) {
    burger.addEventListener('click', function () { mnav.showModal(); burger.setAttribute('aria-expanded', 'true'); });
    $('.mnav-x', mnav).addEventListener('click', function () { mnav.close(); });
    mnav.addEventListener('click', function (e) { if (e.target === mnav) mnav.close(); });
    mnav.addEventListener('close', function () { burger.setAttribute('aria-expanded', 'false'); });
  }

  /* ---------- Pricing engine ---------- */
  function calc(st) {
    var tiers = CJ.tiers;
    if (st.m === 'size') {
      if (st.k == null) return null;
      var t = tiers[st.k];
      return { total: t.price, frac: t.f, trucks: 1, n: 0, label: t.label, sub: t.fits, kind: 'size' };
    }
    var vol = 0, fees = 0, n = 0, singles = 0, allSingle = true;
    Object.keys(st.c).forEach(function (id) {
      var c = st.c[id], it = byId[id]; if (!c || !it) return;
      vol += it.vol * c; fees += (it.fee || 0) * c; n += c;
      if (it.single) singles += it.single * c; else allSingle = false;
    });
    if (!n) return null;
    var trucks = Math.max(1, Math.ceil(vol / TRUCK - 1e-9));
    var rem = vol - (trucks - 1) * TRUCK, tier = tiers[tiers.length - 1];
    for (var k = 0; k < tiers.length; k++) { if (tiers[k].f * TRUCK >= rem - 1e-9) { tier = tiers[k]; break; } }
    var load = (trucks - 1) * tiers[tiers.length - 1].price + tier.price + fees;
    var loadLabel = trucks > 1 ? (trucks - 1) + ' full truck' + (trucks > 2 ? 's' : '') + ' + ' + tier.label : tier.label;
    var useSingle = allSingle && singles <= load;
    return {
      total: useSingle ? singles : load, frac: Math.min(vol / TRUCK, 1), trucks: trucks, n: n, vol: vol, fees: fees,
      label: useSingle ? (n === 1 ? 'single-item price' : 'single-item prices') : loadLabel, kind: useSingle ? 'single' : 'load'
    };
  }
  function loadSummary(st) {
    if (st.m === 'size') return st.k == null ? '' : CJ.tiers[st.k].label + ' load';
    var parts = [];
    Object.keys(st.c).forEach(function (id) { var c = st.c[id]; if (c && byId[id]) parts.push(byId[id].n + (c > 1 ? ' ×' + c : '')); });
    if (parts.length > 4) return parts.slice(0, 4).join(', ') + ' and ' + (parts.length - 4) + ' more';
    return parts.join(', ');
  }

  /* ---------- Estimator ---------- */
  var ESTS = {};
  function initEstimator(el) {
    var mode = el.getAttribute('data-est');
    var init = {}; try { init = JSON.parse(el.getAttribute('data-init') || '{}'); } catch (e) {}
    var saved = store.get('cj-load', true);
    var st = saved && (saved.m === 'size' ? saved.k != null : Object.keys(saved.c || {}).some(function (k) { return saved.c[k] > 0; }))
      ? { c: saved.c || {}, m: saved.m || 'items', k: saved.k == null ? null : saved.k }
      : { c: init, m: 'items', k: null };
    var rows = $$('.it', el), pile = $('.tk-pile', el), drop = $('.tk-drop', el), badge = $('.est-x', el);
    var pEl = $('.est-p', el), lEl = $('.est-load', el), onEl = $('.est-on', el);
    var segs = $$('.seg button', el), panes = $$('.est-pane', el), szs = $$('.sz', el);
    var go = $('.est-go', el);
    var last = -1;

    function render(anim) {
      rows.forEach(function (r) {
        var c = st.c[r.getAttribute('data-id')] || 0;
        $('output', r).textContent = c;
        r.classList.toggle('on', c > 0);
        $('[data-d="-1"]', r).disabled = c === 0;
      });
      segs.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-mode') === st.m ? 'true' : 'false'); });
      panes.forEach(function (p) { p.hidden = p.getAttribute('data-pane') !== st.m; });
      szs.forEach(function (b) { b.setAttribute('aria-pressed', st.m === 'size' && +b.getAttribute('data-k') === st.k ? 'true' : 'false'); });
      var r = calc(st);
      var f = r ? Math.max(r.frac, 0.07) : 0;
      if (pile) pile.style.transform = 'translateY(' + (100 * (1 - f)).toFixed(1) + 'px)';
      if (badge) { badge.hidden = !(r && r.trucks > 1); if (r) badge.textContent = r.trucks + ' trucks'; }
      if (!r) {
        pEl.textContent = '$0'; lEl.textContent = st.m === 'size' ? 'Pick a load size to see your price' : 'Add items to see your price';
        onEl.innerHTML = icon('tag') + '<span>Book online and save <b>' + money(CJ.site.online) + '</b></span>';
      } else {
        pEl.textContent = money(r.total);
        lEl.textContent = r.kind === 'size' ? r.label + ' · ' + r.sub : r.n + ' item' + (r.n === 1 ? '' : 's') + ' · ' + r.label;
        onEl.innerHTML = icon('tag') + '<span>Book online and pay <b>' + money(r.total - CJ.site.online) + '</b></span>';
        if (anim && r.total !== last && !RM) { pEl.classList.remove('bump'); void pEl.offsetWidth; pEl.classList.add('bump'); }
      }
      last = r ? r.total : -1;
      store.set('cj-load', st, true);
      el.dispatchEvent(new CustomEvent('est:change', { bubbles: true }));
    }
    function dropBox(r) {
      if (RM || !drop || !drop.animate || !r) return;
      var x = 60 + Math.random() * 180, y = 56 + 100 * (1 - Math.max(r.frac, 0.07)) + 4;
      drop.animate([
        { transform: 'translate(' + x + 'px,-4px) rotate(-25deg)', opacity: 1 },
        { transform: 'translate(' + x + 'px,' + y + 'px) rotate(12deg)', opacity: 1, offset: 0.8 },
        { transform: 'translate(' + x + 'px,' + y + 'px) rotate(12deg)', opacity: 0 }
      ], { duration: 520, easing: 'cubic-bezier(.5,0,.75,0)' });
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-d')) {
        var id = b.closest('.it').getAttribute('data-id'), d = +b.getAttribute('data-d');
        st.c[id] = Math.max(0, Math.min(99, (st.c[id] || 0) + d));
        if (st.c[id] === 0) delete st.c[id];
        st.m = 'items'; render(true);
        if (d > 0) dropBox(calc(st));
      } else if (b.hasAttribute('data-mode')) {
        st.m = b.getAttribute('data-mode'); render(true);
      } else if (b.classList.contains('sz')) {
        st.k = +b.getAttribute('data-k'); st.m = 'size'; render(true);
      } else if (b.hasAttribute('data-cat')) {
        $$('.cat-chips .chip', el).forEach(function (c) { c.classList.toggle('on', c === b); });
        filter();
      }
    });
    var q = $('.est-q', el), none = $('.its-none', el);
    function filter() {
      var on = $('.cat-chips .chip.on', el), cat = on ? on.getAttribute('data-cat') : 'all';
      var term = q ? q.value.trim().toLowerCase() : '', shown = 0;
      rows.forEach(function (r) {
        var ok = (cat === 'all' || r.getAttribute('data-cat') === cat) && (!term || r.getAttribute('data-n').indexOf(term) > -1);
        r.hidden = !ok; if (ok) shown++;
      });
      if (none) none.hidden = shown > 0;
    }
    if (q) q.addEventListener('input', function () {
      if (q.value) $$('.cat-chips .chip', el).forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-cat') === 'all'); });
      filter();
    });
    if (go) go.setAttribute('href', go.getAttribute('href').split('#')[0] + '#junk');
    render(false);
    var api = { el: el, st: st, calc: function () { return calc(st); }, summary: function () { return loadSummary(st); }, svg: function () { return $('.est-truck svg', el); } };
    ESTS[el.id] = api;
    return api;
  }
  $$('[data-est]').forEach(initEstimator);

  /* ---------- ZIP lookup ---------- */
  function zipInfo(z) {
    var row = (CJ.zipRows || []).filter(function (r) { return r[0] === z; })[0];
    if (row) return { zip: z, zone: row[1], county: row[2], z: CJ.zones[row[1]] };
    return null;
  }
  function zipMsg(z) {
    if (!/^\d{5}$/.test(z)) return { cls: 'no-t', ico: 'circle-alert', html: 'Enter a 5-digit ZIP code.', ok: false };
    var info = zipInfo(z);
    if (info) return { cls: 'ok-t', ico: 'circle-check', html: '<span><b>Yes, we serve ' + z + '.</b> ' + info.county + ' County · ' + info.z.name + '. ' + info.z.note + '</span>', ok: true, info: info };
    if (/^3[78]/.test(z)) return { cls: 'mb-t', ico: 'info', html: '<span>' + z + ' is just outside our regular area. Book anyway and we will call to confirm, or call ' + CJ.site.phone + '.</span>', ok: true };
    return { cls: 'no-t', ico: 'circle-alert', html: '<span>We serve Greater Nashville and Middle Tennessee, and ' + z + ' looks outside our area.</span>', ok: false };
  }
  $$('[data-zip]').forEach(function (f) {
    var inp = $('input', f), out = $('.zipck-o', f);
    function check() {
      var m = zipMsg(inp.value.trim());
      out.className = 'zipck-o ' + m.cls;
      out.innerHTML = icon(m.ico) + m.html + (m.ok && m.info ? ' <a class="lnk" href="' + ROOT + 'book.html">Book now</a>' : '');
    }
    f.addEventListener('submit', function (e) { e.preventDefault(); check(); });
    inp.addEventListener('input', function () { inp.value = inp.value.replace(/\D/g, '').slice(0, 5); if (inp.value.length === 5) check(); });
  });

  /* ---------- What we take ---------- */
  var home = $('[data-take]');
  if (home) {
    var hi = $('input', home), res = $('.take-res', home);
    var lab = { y: ['check', 'We take it'], f: ['tag', 'Small fee'], n: ['ban', 'Can’t take'] };
    var run = function () {
      var q = hi.value.trim().toLowerCase();
      if (!q) { res.innerHTML = '<li class="empty">Type an item to see if we take it.</li>'; return; }
      var hits = (CJ.take || []).filter(function (t) { return t[0].toLowerCase().indexOf(q) > -1 || (t[2] || '').toLowerCase().indexOf(q) > -1; })
        .sort(function (a, b) { return (a[0].toLowerCase().indexOf(q) > -1 ? 0 : 1) - (b[0].toLowerCase().indexOf(q) > -1 ? 0 : 1); }).slice(0, 4);
      res.innerHTML = hits.length ? hits.map(function (t) {
        return '<li><span class="tg ' + t[1] + '">' + icon(lab[t[1]][0]) + lab[t[1]][1] + '</span><b>' + t[0] + '</b>' + (t[2] ? '<small>' + t[2] + '</small>' : '') + '</li>';
      }).join('') : '<li class="empty">Not on our list yet. Text a photo to ' + CJ.site.phone + ' and we will tell you in minutes.</li>';
    };
    hi.addEventListener('input', run);
    $$('[data-q]', home).forEach(function (b) { b.addEventListener('click', function () { hi.value = b.getAttribute('data-q'); run(); }); });
    run();
  }
  var tp = $('[data-take-page]');
  if (tp) {
    var tq = $('#tk-q'), lis = $$('.take-list li[data-s]'), groups = $$('.tl-g'), cnt = $('.take-count'), tnone = $('.take-none');
    var tf = 'all';
    var trun = function () {
      var q = tq.value.trim().toLowerCase(), n = 0;
      lis.forEach(function (li) {
        var ok = (tf === 'all' || li.getAttribute('data-s') === tf) && (!q || li.textContent.toLowerCase().indexOf(q) > -1);
        li.hidden = !ok; if (ok) n++;
      });
      groups.forEach(function (g) { g.hidden = !$$('li[data-s]', g).some(function (li) { return !li.hidden; }); });
      cnt.textContent = (q || tf !== 'all') ? 'Showing ' + n + ' of ' + lis.length + ' items' : lis.length + ' items, A to Z';
      tnone.hidden = n > 0;
    };
    $$('.chip[data-f]', tp).forEach(function (b) {
      b.addEventListener('click', function () { tf = b.getAttribute('data-f'); $$('.chip[data-f]', tp).forEach(function (c) { c.classList.toggle('on', c === b); }); trun(); });
    });
    tq.addEventListener('input', trun);
    try { var qs = new URLSearchParams(location.search).get('q'); if (qs) tq.value = qs; } catch (e) {}
    trun();
  }

  /* ---------- Dumpster tabs + size helper ---------- */
  var tabs = $$('.dz-tabs [role="tab"]');
  function selectTab(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1;
      doc.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
  }
  if (tabs.length) {
    tabs.forEach(function (t, k) {
      t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
      t.addEventListener('click', function () { selectTab(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); selectTab(tabs[(k + d + tabs.length) % tabs.length], true); }
      });
    });
    var fromHash = function () {
      var m = /^#size-(\d+)$/.exec(location.hash);
      if (m) { var t = doc.getElementById('tab-' + m[1]); if (t) { selectTab(t); doc.getElementById('sizes').scrollIntoView(); } }
    };
    fromHash(); window.addEventListener('hashchange', fromHash);
  }
  var helper = $('[data-helper]');
  if (helper) {
    var REC = { clean: [10, 15, 20], kitchen: [10, 15, 20], floor: [10, 15, 20], roof: [10, 15, 20], yard: [10, 15, 20], heavy: [10, 10, 10], build: [20, 30, 30], estate: [15, 20, 30] };
    var WHY = {
      clean: 'Room for furniture, boxes and bulky junk without paying for space you will not use.',
      kitchen: 'Cabinets, counters, drywall and flooring take up more room than people expect.',
      floor: 'Flooring is dense, so this size keeps you under the weight allowance.',
      roof: 'Shingles are heavy. Roofs go in a 10, 15 or 20 yard so the load stays legal to haul.',
      yard: 'Brush and branches are bulky but light, so volume matters more than weight.',
      heavy: 'Concrete, brick and dirt only go in our 10 yard, at a flat $' + CJ.dumpsterTerms.heavy.price + ' for up to ' + CJ.dumpsterTerms.heavy.tons + ' tons.',
      build: 'New construction makes steady, bulky debris. Swaps come the next morning when it fills.',
      estate: 'Whole-house cleanouts fill fast. Our dispatchers will confirm the size with you.'
    };
    var hout = $('.helper-o', helper);
    var hrun = function () {
      var p = ($('input[name="proj"]:checked', helper) || {}).value || 'clean';
      var b = ($('input[name="big"]:checked', helper) || {}).value || 'm';
      var yd = REC[p][{ s: 0, m: 1, l: 2 }[b]];
      var d = CJ.dumpsters.filter(function (x) { return x.yd === yd; })[0];
      var pr = p === 'heavy' ? CJ.dumpsterTerms.heavy.price : d.price;
      var art = $('#size-' + yd + ' .dz-art');
      hout.innerHTML = '<div class="helper-r"><small>We recommend</small><span class="pr">' + money(pr) + '</span><h3>' + yd + '-yard dumpster</h3>' +
        (art ? art.innerHTML : '') + '<p>' + WHY[p] + ' ' + d.tons + ' ton' + (d.tons === 1 ? '' : 's') + ' and 7 days included.</p>' +
        '<a class="btn" href="' + ROOT + 'book.html#dumpster" data-pick="' + yd + '" data-heavy="' + (p === 'heavy' ? 1 : p === 'roof' ? 2 : 0) + '">' + icon('calendar-check') + 'Book the ' + yd + ' yard</a></div>';
    };
    helper.addEventListener('change', hrun);
    helper.addEventListener('submit', function (e) { e.preventDefault(); });
    hrun();
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest('[data-pick]');
    if (a) store.set('cj-dz', { yd: +a.getAttribute('data-pick'), debris: ['', 'heavy', 'roofing'][+a.getAttribute('data-heavy')] || '' }, true);
  });

  /* ---------- Reviews filter, FAQ search, scrollers ---------- */
  var rvf = $('[data-rv-filter]');
  if (rvf) rvf.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    var s = b.getAttribute('data-s');
    $$('.chip', rvf).forEach(function (c) { c.classList.toggle('on', c === b); });
    $$('.rv-grid .rv').forEach(function (r) { r.hidden = s !== 'all' && r.getAttribute('data-s') !== s; });
  });
  var fq = $('#faq-q');
  if (fq) fq.addEventListener('input', function () {
    var q = fq.value.trim().toLowerCase(), any = false;
    $$('.faq-g').forEach(function (g) {
      var vis = 0;
      $$('details', g).forEach(function (d) {
        var ok = !q || d.textContent.toLowerCase().indexOf(q) > -1;
        d.hidden = !ok; if (ok) vis++;
        if (q.length > 2) d.open = ok;
      });
      g.hidden = vis === 0; if (vis) any = true;
    });
    $('.faq-none').hidden = any;
  });
  $$('[data-scroller]').forEach(function (s) {
    var sc = $('.scroller', s); if (!sc) return;
    var step = function (d) { var c = $('.rv', sc); sc.scrollBy({ left: d * ((c ? c.offsetWidth : 320) + 20), behavior: RM ? 'auto' : 'smooth' }); };
    var p = $('[data-prev]', s), n = $('[data-next]', s);
    if (p) p.addEventListener('click', function () { step(-1); });
    if (n) n.addEventListener('click', function () { step(1); });
  });

  /* ---------- Photo previews ---------- */
  $$('.upl input[type="file"]').forEach(function (inp) {
    inp.addEventListener('change', function () {
      var out = $('.upl-p', inp.closest('.upl')); out.innerHTML = '';
      Array.prototype.slice.call(inp.files || [], 0, 8).forEach(function (f) {
        if (!/^image\//.test(f.type)) return;
        var im = new Image(); im.alt = f.name; im.src = URL.createObjectURL(f); out.appendChild(im);
      });
    });
  });

  /* ---------- Simple forms (contact, careers, account) ---------- */
  function validField(f) {
    var v = (f.value || '').trim();
    if (f.required && !v) return false;
    if (v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return false;
    if (v && f.type === 'tel' && v.replace(/\D/g, '').length < 10) return false;
    return true;
  }
  $$('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [];
      $$('input,select,textarea', form).forEach(function (f) {
        if (f.type === 'file' || f.type === 'checkbox') return;
        var ok = validField(f); f.setAttribute('aria-invalid', ok ? 'false' : 'true'); if (!ok) bad.push(f);
      });
      var err = $('.err', form);
      if (bad.length) { err.hidden = false; bad[0].focus(); return; }
      err.hidden = true;
      store.set('cj-thx', form.getAttribute('data-form'), true);
      location.href = ROOT + 'thank-you.html';
    });
    form.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid') === 'true' && validField(e.target)) e.target.setAttribute('aria-invalid', 'false'); });
  });
  $$('[data-role]').forEach(function (a) {
    a.addEventListener('click', function () { var s = $('#ap-r'); if (s) s.value = a.getAttribute('data-role'); });
  });
  var thx = $('[data-thx-h]');
  if (thx) {
    var kind = store.get('cj-thx', true);
    var T = {
      apply: ['Application received', 'Thanks for applying to Conlee. A hiring manager will text you within two business days.'],
      account: ['Account request received', 'Our commercial team will set up billing, send your COI and call you within one business day.']
    };
    if (T[kind]) { thx.textContent = T[kind][0]; $('[data-thx-l]').textContent = T[kind][1]; }
  }

  /* ---------- Booking flow ---------- */
  var bk = $('#bk');
  if (bk) initBooking(bk);

  function initBooking(form) {
    var FLOWS = {
      junk: ['service', 'load', 'where', 'when', 'you', 'review'],
      dumpster: ['service', 'dumpster', 'where', 'when', 'you', 'review'],
      cleanout: ['service', 'cleanout', 'where', 'when', 'you', 'review'],
      commercial: ['service', 'biz', 'where', 'when', 'you', 'review']
    };
    var LABEL = { service: 'Service', load: 'Your load', dumpster: 'Dumpster', cleanout: 'Cleanout', biz: 'Business', where: 'Address', when: 'Date & time', you: 'Your details', review: 'Confirm' };
    var SVC = { junk: 'Junk removal', dumpster: 'Dumpster rental', cleanout: 'Cleanout estimate', commercial: 'Business pickup' };
    var DZWIN = ['Morning, 7–11 am', 'Afternoon, 12–4 pm'];
    var steps = {}; $$('.bk-step', form).forEach(function (s) { steps[s.getAttribute('data-step')] = s; });
    var prog = $('.prog'), done = $('.bk-done', form), est = ESTS['bk-est'];
    var sumVis = $('.sum-vis'), sumL = $('.sum-l'), tot = $('[data-total]'), totM = $('[data-total-m]'), sumOn = $('.sum-on'), nextM = $('[data-next-m]');
    var bar = $('.bk-bar');
    var S = { svc: null, step: 'service', day: null, win: null, info: null };
    var val = function (n) { var el = form.elements[n]; if (!el) return ''; if (el.length && !el.tagName) { var c = $('input[name="' + n + '"]:checked', form); return c ? c.value : ''; } return el.type === 'checkbox' ? el.checked : (el.value || '').trim(); };
    var radioText = function (n) { var c = $('input[name="' + n + '"]:checked', form); return c ? $('b', c.closest('label')).textContent : ''; };
    var flow = function () { return FLOWS[S.svc || 'junk']; };

    function renderProg() {
      var f = flow(), i = f.indexOf(S.step);
      prog.innerHTML = f.map(function (s, k) {
        return '<li class="' + (k < i ? 'done' : k === i ? 'cur' : '') + '"' + (k === i ? ' aria-current="step"' : '') + '><span>' + LABEL[s] + '</span></li>';
      }).join('');
    }
    function go(step, focus) {
      S.step = step;
      Object.keys(steps).forEach(function (k) { steps[k].hidden = k !== step; });
      if (step === 'when') buildDays();
      if (step === 'review') buildReview();
      renderProg(); summary();
      nextM.innerHTML = (step === 'review' ? 'Confirm' : 'Continue') + icon('arrow-right');
      if (focus !== false) {
        var h = $('h2', steps[step]); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
        var top = form.getBoundingClientRect().top + window.scrollY - (hdr ? hdr.offsetHeight : 70) - 12;
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: RM ? 'auto' : 'smooth' });
      }
    }
    function err(step, show) { var e = $('[data-err="' + step + '"]', form); if (e) e.hidden = !show; }
    function mark(name, ok) { var el = form.elements[name]; if (el && el.setAttribute) el.setAttribute('aria-invalid', ok ? 'false' : 'true'); return ok; }
    function validate(step) {
      var ok = true;
      if (step === 'service') ok = !!S.svc;
      if (step === 'load') ok = !!(est && est.calc());
      if (step === 'biz') ok = mark('company', !!val('company'));
      if (step === 'where') {
        var a = mark('addr', val('addr').length >= 4), z = mark('zip', /^\d{5}$/.test(val('zip')));
        ok = a && z;
        if (z) { var m = zipMsg(val('zip')); if (!m.ok) { ok = false; mark('zip', false); } }
      }
      if (step === 'when') ok = !!(S.day && S.win != null);
      if (step === 'you') {
        var r = [mark('first', !!val('first')), mark('last', !!val('last')), mark('phone', val('phone').replace(/\D/g, '').length >= 10), mark('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')))];
        ok = r.every(Boolean);
      }
      if (step === 'review') ok = !!val('agree');
      err(step, !ok);
      if (!ok) { var bad = $('[aria-invalid="true"]', steps[step]); if (bad) bad.focus(); }
      return ok;
    }
    function next() {
      if (!validate(S.step)) return;
      var f = flow(), i = f.indexOf(S.step);
      if (S.step === 'review') return confirm();
      go(f[i + 1]);
    }
    function back() { var f = flow(), i = f.indexOf(S.step); if (i > 0) go(f[i - 1]); }
    form.addEventListener('click', function (e) {
      if (e.target.closest('[data-next]')) { e.preventDefault(); next(); }
      else if (e.target.closest('[data-back]')) { e.preventDefault(); back(); }
      else if (e.target.closest('[data-edit]')) { e.preventDefault(); go(e.target.closest('[data-edit]').getAttribute('data-edit')); }
    });
    nextM.addEventListener('click', next);
    form.addEventListener('submit', function (e) { e.preventDefault(); next(); });
    form.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && e.target.type !== 'radio' && !e.target.closest('.est')) { e.preventDefault(); next(); }
    });

    // service choice
    $$('input[name="service"]', form).forEach(function (r) {
      r.addEventListener('change', function () { S.svc = r.value; S.day = null; S.win = null; err('service', false); renderProg(); summary(); });
    });
    // dumpster constraints
    function dzRules() {
      var deb = val('debris'), max = deb === 'heavy' ? 10 : deb === 'roofing' ? 20 : 99;
      $$('input[name="dz"]', form).forEach(function (r) { r.disabled = +r.value > max; });
      var cur = $('input[name="dz"]:checked', form);
      if (!cur || cur.disabled) { var ok = $$('input[name="dz"]', form).filter(function (r) { return !r.disabled; }); ok[ok.length - 1].checked = true; }
      $('[data-permit]', form).hidden = val('place') !== 'street';
    }
    form.addEventListener('change', function (e) {
      var n = e.target.name;
      if (n === 'debris' || n === 'place') dzRules();
      if (n === 'zip' || n === 'addr') S.info = null;
      if (e.target.getAttribute('aria-invalid') === 'true') mark(n, true);
      summary();
    });
    form.addEventListener('est:change', function () { err('load', false); summary(); });
    var zipIn = form.elements.zip, zipOut = $('.zip-out', form);
    zipIn.addEventListener('input', function () {
      zipIn.value = zipIn.value.replace(/\D/g, '').slice(0, 5);
      if (zipIn.value.length === 5) { var m = zipMsg(zipIn.value); zipOut.className = 'zip-out ' + m.cls; zipOut.innerHTML = icon(m.ico) + m.html; S.info = m.info || null; mark('zip', m.ok); }
      else { zipOut.innerHTML = ''; S.info = null; }
      summary();
    });

    // days & windows
    var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    function wins() { return S.svc === 'dumpster' ? DZWIN : CJ.windows; }
    function winStart(k) { return S.svc === 'dumpster' ? [7, 12][k] : [8, 10, 12, 14, 16][k]; }
    function seed(d, k) { return (d.getDate() * 31 + d.getMonth() * 7 + k * 17 + (S.svc === 'dumpster' ? 5 : 0)) % 11; }
    function sameDayOK() {
      var z = S.info || zipInfo(val('zip'));
      return (S.svc === 'junk' || S.svc === 'commercial') && (!z || z.z.sameDay) && new Date().getHours() < 12;
    }
    function buildDays() {
      var t = { junk: 'Pick a day and arrival window', dumpster: 'Pick a delivery day', cleanout: 'Pick a time for your free estimate', commercial: 'Pick a day and arrival window' }[S.svc || 'junk'];
      var sub = { junk: 'The crew calls or texts 15 to 30 minutes before they arrive.', dumpster: 'Delivery comes in a morning or afternoon window. Pickup is 7 days later, or sooner if you text us.', cleanout: (val('visit') === 'video' ? 'A 15-minute video walk-through on your phone.' : 'A 30-minute walk-through at the property.') + ' A cleanout coordinator confirms by text.', commercial: 'Account customers get priority dispatch. The crew calls 15 to 30 minutes out.' }[S.svc || 'junk'];
      $('[data-when-t]', form).textContent = t; $('[data-when-s]', form).textContent = sub;
      var box = $('.days', form), now = new Date(), html = '';
      for (var k = 0; k < 14; k++) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k);
        var key = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
        var closed = d.getDay() === 0, todayNo = k === 0 && !sameDayOK();
        var full = !closed && !todayNo && seed(d, 9) === 3;
        var st = closed ? 'Closed' : todayNo ? 'Booked' : full ? 'Full' : k === 0 ? 'Same day' : 'Open';
        var dis = closed || todayNo || full;
        html += '<button type="button" class="day" role="radio" data-day="' + key + '" aria-checked="' + (S.day === key && !dis) + '"' + (dis ? ' disabled' : '') +
          ' aria-label="' + LONG[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate() + ': ' + st + '"><small>' + (k === 0 ? 'Today' : DOW[d.getDay()]) + '</small><b>' + d.getDate() + '</b><i>' + (k === 0 || d.getDate() === 1 ? MON[d.getMonth()] + ' · ' : '') + st + '</i></button>';
      }
      box.innerHTML = html;
      if (!S.day || !$('.day[data-day="' + S.day + '"]:not(:disabled)', box)) {
        var first = $('.day:not(:disabled)', box); S.day = first ? first.getAttribute('data-day') : null; S.win = null;
        if (first) first.setAttribute('aria-checked', 'true');
      }
      buildWins();
    }
    function dayDate(key) { var p = key.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    function buildWins() {
      var box = $('.wins', form), d = dayDate(S.day), now = new Date();
      var isToday = d.toDateString() === now.toDateString();
      box.innerHTML = wins().map(function (w, k) {
        var past = isToday && winStart(k) < now.getHours() + 2;
        var s = seed(d, k), full = !past && s === 0, low = !past && !full && (s === 4 || s === 7);
        var dis = past || full;
        return '<button type="button" class="win" role="radio" data-win="' + k + '" aria-checked="' + (S.win === k && !dis) + '"' + (dis ? ' disabled' : '') + '><b>' + w + '</b><small' + (low ? ' class="lo"' : '') + '>' + (past ? 'Passed' : full ? 'Full' : low ? '1 crew left' : 'Available') + '</small></button>';
      }).join('');
      if (S.win != null && !$('.win[data-win="' + S.win + '"]:not(:disabled)', box)) S.win = null;
    }
    $('.days', form).addEventListener('click', function (e) {
      var b = e.target.closest('.day'); if (!b || b.disabled) return;
      S.day = b.getAttribute('data-day');
      $$('.day', form).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
      buildWins(); summary();
    });
    $('.wins', form).addEventListener('click', function (e) {
      var b = e.target.closest('.win'); if (!b || b.disabled) return;
      S.win = +b.getAttribute('data-win');
      $$('.win', form).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
      err('when', false); summary();
    });
    function whenText() {
      if (!S.day) return '';
      var d = dayDate(S.day);
      return DOW[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + (S.win != null ? ' · ' + wins()[S.win] : '');
    }

    // pricing per service
    function quote() {
      var s = S.svc, q = { rows: [], total: null, totalText: '—', online: false, vis: '' };
      if (!s) return q;
      q.rows.push(['Service', SVC[s]]);
      if (s === 'junk') {
        var r = est && est.calc();
        if (r) {
          q.rows.push(['Load', r.kind === 'size' ? r.label : r.n + ' item' + (r.n === 1 ? '' : 's') + ' · ' + r.label]);
          if (r.fees && r.kind === 'load') q.rows.push(['Disposal fees', 'Included: ' + money(r.fees)]);
          q.total = r.total - CJ.site.online; q.online = true;
        }
        var svg = est && est.svg();
        if (svg) q.vis = svg.outerHTML.split('bk-est-tk').join('sum-tk');
      } else if (s === 'dumpster') {
        var yd = +val('dz'), d = CJ.dumpsters.filter(function (x) { return x.yd === yd; })[0], days = +val('days') || 7, DT = CJ.dumpsterTerms;
        var base = val('debris') === 'heavy' ? DT.heavy.price : d.price;
        if (days === 3) base -= DT.short.off; if (days === 14) base += DT.long.add;
        q.rows.push(['Dumpster', yd + ' yard · ' + days + ' days']);
        q.rows.push(['Weight', val('debris') === 'heavy' ? 'Up to ' + DT.heavy.tons + ' tons, flat rate' : d.tons + ' ton' + (d.tons === 1 ? '' : 's') + ', then $' + DT.overTon + '/ton']);
        q.total = base - CJ.site.online; q.online = true;
        var tpl = $('#dz-svgs'); if (tpl) { var n = tpl.content.querySelector('[data-yd="' + yd + '"]'); if (n) q.vis = n.innerHTML; }
      } else if (s === 'cleanout') {
        q.rows.push(['Cleanout', radioText('cotype')]);
        var c = $('input[name="cosize"]:checked', form);
        if (c) q.rows.push(['Typical range', $('small', c.closest('label')).textContent.replace('Usually ', '')]);
        q.rows.push(['Estimate', val('visit') === 'video' ? 'Video call' : 'In person']);
        q.totalText = 'Free';
      } else if (s === 'commercial') {
        var t = CJ.tiers[+val('biztier') || 0];
        if (val('company')) q.rows.push(['Company', val('company')]);
        q.rows.push(['Load', t.label + (val('recurring') ? ' · recurring' : '')]);
        q.total = t.price;
      }
      if (S.info || /^\d{5}$/.test(val('zip'))) q.rows.push(['ZIP code', val('zip') + (S.info ? ' · ' + S.info.county : '')]);
      if (S.day) q.rows.push([s === 'dumpster' ? 'Delivery' : s === 'cleanout' ? 'Visit' : 'Arrival', whenText()]);
      if (q.total != null) q.totalText = money(q.total);
      return q;
    }
    function summary() {
      var q = quote();
      sumL.innerHTML = q.rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
      sumVis.innerHTML = q.vis;
      tot.textContent = q.totalText; totM.textContent = q.totalText;
      sumOn.hidden = !q.online || q.total == null;
      return q;
    }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function reviewRows() {
      var s = S.svc, rows = [];
      rows.push(['Service', SVC[s], '', 'service']);
      if (s === 'junk') {
        var r = est.calc();
        rows.push(['Your load', est.summary(), r.kind === 'size' ? 'Load size: ' + r.label : r.label.charAt(0).toUpperCase() + r.label.slice(1), 'load']);
        rows.push(['Items are', radioText('where'), '', 'load']);
      } else if (s === 'dumpster') {
        rows.push(['Dumpster', val('dz') + '-yard · ' + val('days') + ' days', radioText('debris') + ' · ' + radioText('place'), 'dumpster']);
      } else if (s === 'cleanout') {
        rows.push(['Cleanout', radioText('cotype') + ' · ' + radioText('cosize'), (val('visit') === 'video' ? 'Video' : 'In-person') + ' estimate', 'cleanout']);
      } else {
        rows.push(['Business', val('company'), radioText('biztype') + ' · ' + CJ.tiers[+val('biztier')].label + (val('po') ? ' · PO ' + val('po') : ''), 'biz']);
      }
      rows.push(['Address', val('addr') + (val('unit') ? ', ' + val('unit') : ''), val('zip') + (S.info ? ', ' + S.info.county + ' County' : ''), 'where']);
      rows.push([s === 'dumpster' ? 'Delivery' : s === 'cleanout' ? 'Estimate visit' : 'Arrival', whenText(), s === 'junk' || s === 'commercial' ? 'Crew calls 15–30 minutes ahead' : '', 'when']);
      rows.push(['Contact', val('first') + ' ' + val('last'), val('phone') + ' · ' + val('email'), 'you']);
      return rows;
    }
    function rowsHTML(rows, edit) {
      return rows.map(function (r) {
        return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + (r[2] ? '<small>' + esc(r[2]) + '</small>' : '') + '</dd>' + (edit && r[3] ? '<button type="button" data-edit="' + r[3] + '">Edit<span class="sr"> ' + r[0] + '</span></button>' : '') + '</div>';
      }).join('');
    }
    function buildReview() {
      var q = quote(), rows = reviewRows();
      var price = S.svc === 'cleanout' ? 'Free' : q.totalText;
      var note = S.svc === 'cleanout' ? 'Written, not-to-exceed price on the visit' : q.online ? 'Includes $' + CJ.site.online + ' online discount' : S.svc === 'commercial' ? 'Estimate, confirmed on site' : '';
      $('.rev-l', steps.review).innerHTML = rowsHTML(rows, true) + '<div class="tot"><dt>Upfront price</dt><dd>' + esc(price) + (note ? '<small>' + esc(note) + '</small>' : '') + '</dd></div>';
    }
    function confirm() {
      var id = 'CJ-' + String(Math.floor(10000 + Math.random() * 89999));
      var rows = reviewRows(), q = quote();
      Object.keys(steps).forEach(function (k) { steps[k].hidden = true; });
      prog.innerHTML = flow().map(function () { return '<li class="done"><span></span></li>'; }).join('');
      $('[data-bid]', done).textContent = id;
      var first = val('first'), w = whenText();
      var lead = {
        junk: 'Thanks, ' + first + '. Your crew arrives ' + w + '. Your upfront price is ' + q.totalText + ', confirmed on site before anything is lifted.',
        dumpster: 'Thanks, ' + first + '. Your ' + val('dz') + '-yard dumpster will be delivered ' + w + '. Your price is ' + q.totalText + ' for ' + val('days') + ' days.',
        cleanout: 'Thanks, ' + first + '. Your free cleanout estimate is booked for ' + w + '. You will get a written price that will not go up.',
        commercial: 'Thanks, ' + first + '. A crew is booked for ' + val('company') + ', ' + w + '. Our commercial team will confirm billing by email.'
      }[S.svc];
      $('[data-done-l]', done).textContent = lead;
      $('[data-done-d]', done).innerHTML = rowsHTML(rows, false);
      done.hidden = false; if (bar) bar.hidden = true;
      done.focus({ preventScroll: true });
      window.scrollTo({ top: Math.max(0, form.getBoundingClientRect().top + window.scrollY - 120), behavior: RM ? 'auto' : 'smooth' });
      store.del('cj-load', true);
      var ics = $('[data-ics]', done);
      ics.onclick = function () {
        try {
          var d = dayDate(S.day), h = winStart(S.win), len = S.svc === 'dumpster' ? 4 : 2;
          var pad = function (n) { return (n < 10 ? '0' : '') + n; };
          var fmt = function (H) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(H) + '0000'; };
          var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Conlee Junk Removal//Concept//EN', 'BEGIN:VEVENT', 'UID:' + id + '@conleejunk.example',
            'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z', 'DTSTART:' + fmt(h), 'DTEND:' + fmt(h + len),
            'SUMMARY:Conlee ' + SVC[S.svc] + ' (' + id + ')', 'LOCATION:' + (val('addr') + ' ' + val('zip')).replace(/[,;]/g, ' '),
            'DESCRIPTION:Concept booking on a sample site. Call ' + CJ.site.phone + ' with questions.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
          var a = doc.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = 'conlee-' + id + '.ics';
          doc.body.appendChild(a); a.click(); a.remove();
        } catch (e) {}
      };
    }

    // entry: hash preselects a service
    var pre = store.get('cj-dz', true);
    if (pre) {
      if (pre.debris) { var dr = $('input[name="debris"][value="' + pre.debris + '"]', form); if (dr) dr.checked = true; }
      dzRules();
      var dz = $('input[name="dz"][value="' + pre.yd + '"]', form); if (dz && !dz.disabled) dz.checked = true;
      store.del('cj-dz', true);
    }
    function fromHash(focus) {
      var h = (location.hash || '').slice(1);
      if (!FLOWS[h]) return false;
      $('input[name="service"][value="' + h + '"]', form).checked = true;
      S.svc = h; S.day = null; S.win = null; done.hidden = true; if (bar) bar.hidden = false;
      go(FLOWS[h][1], focus);
      return true;
    }
    if (!fromHash(false)) go('service', false);
    window.addEventListener('hashchange', function () { fromHash(true); });
    dzRules(); summary();
  }
})();
