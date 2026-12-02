/* ==========================================================================
   Nox Properties — main.js
   Shared behaviour loaded on every page: header, mobile menu, reveal
   animations, counters, toast, back-to-top, property-card renderer,
   and the contact form (validation + ?property= prefill).
   Requires: data.js loaded first.
   ========================================================================== */
(function () {
'use strict';

var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

/* ---------- inline icons used by rendered cards ---------- */
var ICONS = {
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 7v11"/><path d="M3 16h18v2"/><path d="M3 11h18v5"/><path d="M6 11V9.5A1.5 1.5 0 0 1 7.5 8h2A1.5 1.5 0 0 1 11 9.5V11"/></svg>',
  bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 12h18v1.5A5.5 5.5 0 0 1 15.5 19h-7A5.5 5.5 0 0 1 3 13.5V12Z"/><path d="M6 12V6.5A2.5 2.5 0 0 1 8.5 4c1.2 0 2 .7 2.3 1.7"/></svg>',
  area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
  floor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V9l7-6 7 6v12"/><path d="M9 21v-6h6v6"/></svg>',
  plot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12h8M12 8v8"/></svg>',
  road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 20l4-8 4 3 5-9 5 5"/><path d="M3 20h18"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'
};
window.NOX_ICONS = ICONS;

/* ---------- property card renderer (shared by home + properties pages) ----------
   Bangladeshi convention: the big figure is the FLAT SIZE in sft (or katha
   for land, or monthly rent for rentals) — never a purchase price. */
function statusBadge(L) {
  var s = L.status;
  if (s === 'ready') return { cls: 'b-ready', txt: 'Ready to Move' };
  if (s === 'ongoing') return { cls: 'b-new', txt: 'Ongoing' };
  if (s === 'new') return { cls: 'b-new', txt: 'New Launch' };
  if (s === 'rent') return { cls: 'b-rent', txt: 'For Rent' };
  return null;
}
function cardHTML(L, mode) {
  var sb = statusBadge(L);
  var badgeList = (L.badges || []).slice(0);
  if (sb) badgeList.push(sb.txt);
  var badges = badgeList.map(function (b) {
    var cls = b === 'Featured' ? 'b-feat' : (sb && b === sb.txt ? sb.cls : 'b-new');
    return '<span class="' + cls + '">' + b + '</span>';
  }).join('');
  var meta = L.meta.slice(0, 3).map(function (m) {
    return '<span>' + (ICONS[m[1]] || ICONS.area) + m[0] + '</span>';
  }).join('');
  var headline = L.rentLabel
    ? L.rentLabel + (L.rentSuffix ? ' <small>' + L.rentSuffix + '</small>' : '')
    : L.sizeLabel;
  var inner =
    '<span class="card-img"><img src="' + IMG + L.imgs[0] + '" alt="' + L.title + ' \u2014 ' + L.loc + '" loading="lazy" decoding="async">' +
    (badges ? '<span class="bdg">' + badges + '</span>' : '') + '</span>' +
    '<span class="card-body">' +
    '<span class="card-price">' + headline + '</span>' +
    (L.rentLabel ? '' : '<span class="card-price-note">Rate on request</span>') +
    '<span class="card-title">' + L.title + '</span>' +
    '<span class="card-loc">' + ICONS.pin + L.loc + '</span>' +
    '<span class="card-meta">' + meta + '</span>' +
    '<span class="card-cta">' + (mode === 'link' ? 'View &amp; Enquire ' : 'View Details ') + ICONS.arrow + '</span>' +
    '</span>';
  if (mode === 'link') {
    return '<a class="card card-link reveal" href="properties.html?property=' + L.id + '" aria-label="' + L.title + ', ' + L.loc + ' \u2014 view details">' + inner + '</a>';
  }
  return '<article class="card reveal" tabindex="0" role="button" aria-label="' + L.title + ', ' + L.loc + ' \u2014 view details" data-id="' + L.id + '" data-loc="' + L.areaKey + '" data-type="' + L.type + '" data-status="' + L.status + '" data-size="' + L.sizeSft + '">' + inner + '</article>';
}
window.NOX_cardHTML = cardHTML;
window.NOX_findListing = function (id) {
  for (var i = 0; i < LISTINGS.length; i++) if (LISTINGS[i].id === id) return LISTINGS[i];
  return null;
};

/* ---------- toast ---------- */
var toastEl = $('#toast'), toastMsg = $('#toastMsg'), toastTimer;
window.NOX_toast = function (msg) {
  if (!toastEl) return;
  toastMsg.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3800);
};

/* ---------- header / mobile nav ---------- */
var head = $('#siteHead'), burger = $('#burger'), mnav = $('#mnav');
window.addEventListener('scroll', function () {
  if (head) head.classList.toggle('scrolled', window.scrollY > 30);
  var top = $('#toTop');
  if (top) top.classList.toggle('show', window.scrollY > 600);
}, { passive: true });
function setMenu(open) {
  if (!mnav) return;
  mnav.classList.toggle('open', open);
  document.body.classList.toggle('lock', open);
  burger.setAttribute('aria-expanded', open);
  mnav.setAttribute('aria-hidden', !open);
}
if (burger) burger.addEventListener('click', function () { setMenu(!mnav.classList.contains('open')); });
var mnavClose = $('#mnavClose');
if (mnavClose) mnavClose.addEventListener('click', function () { setMenu(false); });
$$('#mnav a, .mnav .btn').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

/* ---------- animated counters ---------- */
function animateCount(el) {
  var target = parseInt(el.getAttribute('data-count'), 10);
  var t0 = null, dur = 1600;
  function frame(t) {
    if (!t0) t0 = t;
    var p = Math.min((t - t0) / dur, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-US');
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
var cIO = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (en.isIntersecting) { animateCount(en.target); cIO.unobserve(en.target); }
  });
}, { threshold: .4 });
$$('[data-count]').forEach(function (el) { cIO.observe(el); });

/* ---------- reveal on scroll ---------- */
var rIO = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (en.isIntersecting) { en.target.classList.add('in'); rIO.unobserve(en.target); }
  });
}, { threshold: .12, rootMargin: '0px 0px -30px 0px' });
function observeReveals(scope) { $$('.reveal', scope || document).forEach(function (el) { rIO.observe(el); }); }
observeReveals();
window.NOX_observeReveals = observeReveals;

/* ---------- back to top / year ---------- */
var toTop = $('#toTop');
if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
var yr = $('#yr');
if (yr) yr.textContent = new Date().getFullYear();
$$('.js-soon').forEach(function (a) {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    var msg = a.getAttribute('data-soon') === 'social'
      ? 'Our official social profiles will be linked when the live domain launches.'
      : 'Our full Privacy Policy & Terms of Service will be published with the live domain.';
    window.NOX_toast(msg);
  });
});

/* ---------- contact form (validation + ?property= prefill) ---------- */
var form = $('#contactForm');
if (form) {
  var params = new URLSearchParams(location.search);
  var propId = params.get('property');
  var interestParam = params.get('interest');
  if (interestParam) {
    var sel = $('#inInterest');
    sel.value = interestParam;
    if (sel.value !== interestParam) sel.value = 'buying';
  }
  if (params.get('topic') === 'landowner' && !$('#inMsg').value) {
    $('#inMsg').value = 'I\u2019d like to discuss a landowner valuation or joint-venture development advisory for my plot in Dhaka.';
  }
  if (propId) {
    var L = window.NOX_findListing(propId);
    if (L) {
      var spec = L.rentLabel
        ? L.rentLabel + ' ' + (L.rentSuffix || '')
        : L.sizeLabel + ' \u00b7 ' + STATUS_LABEL[L.status];
      $('#inMsg').value = 'I\u2019d like more details about ' + L.title + ' (' + L.loc + ', ' + spec + '). Please call me with the current rate.';
      $('#inInterest').value = L.interest || 'buying';
    }
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    var gName = $('#gName'), gPhone = $('#gPhone'), gEmail = $('#gEmail');
    var name = $('#inName').value.trim();
    var phone = $('#inPhone').value.replace(/[\s\-()]/g, '');
    var email = $('#inEmail').value.trim();
    gName.classList.remove('err'); gPhone.classList.remove('err');
    if (gEmail) gEmail.classList.remove('err');
    if (name.length < 2) { gName.classList.add('err'); ok = false; }
    var validBd = /^(\+?88)?01[3-9]\d{8}$/.test(phone);
    var validIntl = /^(\+|00)\d{7,15}$/.test(phone);
    if (!validBd && !validIntl) { gPhone.classList.add('err'); ok = false; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      if (gEmail) gEmail.classList.add('err');
      else window.NOX_toast('That email address doesn\u2019t look right \u2014 please check it.');
      ok = false;
    }
    if (!ok) return;
    var first = name.split(/\s+/)[0];
    window.NOX_toast('Thank you, ' + first + '! Your message is with our advisors \u2014 expect a call within one working day.');
    this.reset();
  });
}
})();
