/* ==========================================================================
   Nox Properties — properties.js
   Properties page only: renders the listing grid, applies search filters
   (chips, search bar, and ?loc=&type=&status=&chip= URL parameters),
   and drives the property detail modal.
   Requires: data.js, main.js loaded first.
   ========================================================================== */
(function () {
'use strict';

var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
var ICONS = window.NOX_ICONS;

/* ---------- render the grid ---------- */
var pgrid = $('#pgrid');
pgrid.innerHTML = LISTINGS.map(function (L, i) {
  return window.NOX_cardHTML(L, 'modal').replace('class="card', 'class="card d' + (i % 3));
}).join('');
window.NOX_observeReveals(pgrid);
var cards = $$('.card', pgrid);

/* ---------- filter state ---------- */
var fLoc = $('#fLoc'), fType = $('#fType'), fStatus = $('#fStatus');
var state = { loc: 'any', type: 'any', status: 'any', chip: 'all' };

function setSelect(sel, val) {
  sel.value = val;
  if (sel.value !== val) sel.value = 'any';
  sel.dispatchEvent(new Event('change', { bubbles: true }));
}
function setChip(chip) {
  state.chip = chip;
  $$('.chip').forEach(function (c) {
    var on = c.getAttribute('data-chip') === chip;
    c.classList.toggle('active', on);
    c.setAttribute('aria-selected', on);
  });
}
function statusMatch(st, s) {
  if (s === 'any') return true;
  return st === s;
}
function chipMatch(type, status, chip) {
  if (chip === 'all') return true;
  if (chip === 'apartment') return type === 'apartment';
  if (chip === 'luxury') return type === 'penthouse' || type === 'duplex';
  if (chip === 'plot') return type === 'plot';
  if (chip === 'rent') return status === 'rent';
  return true;
}
function applyFilters(animate) {
  var shown = 0;
  cards.forEach(function (card) {
    var d = card.dataset;
    var ok = (state.loc === 'any' || d.loc === state.loc) &&
             (state.type === 'any' || d.type === state.type) &&
             statusMatch(d.status, state.status) &&
             chipMatch(d.type, d.status, state.chip);
    card.style.display = ok ? '' : 'none';
    if (ok) {
      if (animate) {
        card.classList.remove('card-enter');
        void card.offsetWidth;
        card.classList.add('in', 'card-enter');
      }
      shown++;
    }
  });
  $('#countNote').innerHTML = '<b>' + shown + '</b> of <b>' + cards.length + '</b> homes showing' +
    ((state.loc !== 'any' || state.type !== 'any' || state.status !== 'any' || state.chip !== 'all')
      ? ' &middot; <button type="button" id="miniReset">Reset</button>' : '');
  var mini = $('#miniReset');
  if (mini) mini.addEventListener('click', resetFilters);
  $('#noResults').classList.toggle('show', shown === 0);
  if (shown === 0) {
    var msg = 'Off-market stock is common here \u2014 we usually hold quiet listings that never reach the website.';
    if (state.loc !== 'any' && AREA_NAMES[state.loc]) msg = 'We hold frequent off-market stock in ' + AREA_NAMES[state.loc] + ' \u2014 tell us what you need and an advisor will send options within 24 hours.';
    $('#noResultsMsg').textContent = msg;
  }
}
function resetFilters() {
  state = { loc: 'any', type: 'any', status: 'any', chip: 'all' };
  setSelect(fLoc, 'any'); setSelect(fType, 'any'); setSelect(fStatus, 'any');
  setChip('all');
  applyFilters(true);
}

/* ---------- search bar (this page: filters in place) ---------- */
$('#heroSearch').addEventListener('submit', function (e) {
  e.preventDefault();
  state.loc = fLoc.value; state.type = fType.value; state.status = fStatus.value;
  setChip(state.status === 'rent' ? 'rent' : 'all');
  applyFilters(true);
  var n = cards.filter(function (c) { return c.style.display !== 'none'; }).length;
  window.NOX_toast(n ? n + ' matching ' + (n === 1 ? 'home' : 'homes') + ' found \u2014 showing them below.' : 'No exact matches on the website \u2014 off-market options exist. Call us.');
});
var chipEls = $$('.chip');
chipEls.forEach(function (chip, idx) {
  chip.addEventListener('click', function () {
    var which = chip.getAttribute('data-chip');
    setChip(which);
    if (which === 'all') {
      state.loc = 'any'; state.type = 'any'; state.status = 'any';
      setSelect(fLoc, 'any'); setSelect(fType, 'any'); setSelect(fStatus, 'any');
    } else if (which === 'rent') {
      state.type = 'any'; setSelect(fType, 'any');
      state.status = 'rent'; setSelect(fStatus, 'rent');
    } else {
      state.type = 'any'; setSelect(fType, 'any');
      if (state.status === 'rent') { state.status = 'any'; setSelect(fStatus, 'any'); }
    }
    applyFilters(true);
  });
  chip.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    var next = chipEls[(idx + (e.key === 'ArrowRight' ? 1 : -1) + chipEls.length) % chipEls.length];
    next.focus();
    next.click();
  });
});
$('#resetFilters').addEventListener('click', resetFilters);

/* ---------- URL parameters (?loc=&type=&status=&chip=) ---------- */
var params = new URLSearchParams(location.search);
['loc', 'type', 'status'].forEach(function (k) {
  var v = params.get(k);
  if (v) {
    if (k === 'loc') { state.loc = v; setSelect(fLoc, v); }
    if (k === 'type') { state.type = v; setSelect(fType, v); }
    if (k === 'status') { state.status = v; setSelect(fStatus, v); }
  }
});
var chipParam = params.get('chip');
if (chipParam) setChip(chipParam);
applyFilters();

/* ---------- property detail modal ---------- */
var modal = $('#pModal'), lastFocus = null, current = null, imgFadeTimer;
function setMain(src, alt, fade) {
  var img = $('#mMainImg');
  clearTimeout(imgFadeTimer);
  if (!fade) {
    img.classList.remove('is-fading');
    img.src = src; img.alt = alt;
    return;
  }
  img.classList.add('is-fading');
  imgFadeTimer = setTimeout(function () {
    img.src = src; img.alt = alt;
    requestAnimationFrame(function () { img.classList.remove('is-fading'); });
  }, 150);
}
function openModal(id) {
  var L = window.NOX_findListing(id);
  if (!L) return;
  current = L;
  if (L.rentLabel) {
    $('#mPrice').innerHTML = L.rentLabel + (L.rentSuffix ? ' <small>' + L.rentSuffix + '</small>' : '');
    $('#mPriceNote').innerHTML = 'Service charge included \u00b7 registered 11-month agreement.';
  } else {
    $('#mPrice').textContent = L.sizeLabel;
    $('#mPriceNote').innerHTML = '<b>Rate on request</b> \u2014 the current per-sft rate is quoted privately after enquiry, as is standard in Dhaka. Call <a href="tel:+8801712458900">+880 1712 458 900</a> or enquire below.';
  }
  $('#mLoc').innerHTML = ICONS.pin + L.loc;
  $('#mTitle').textContent = L.title;
  var metaItems = L.meta.slice(0);
  metaItems.push([STATUS_LABEL[L.status], 'plot']);
  $('#mMeta').innerHTML = metaItems.map(function (m) {
    return '<span>' + (ICONS[m[1]] || ICONS.area) + m[0] + '</span>';
  }).join('');
  $('#mDesc').textContent = L.desc;
  var specsBox = $('#mSpecs');
  if (specsBox) {
    if (L.specs) {
      specsBox.innerHTML =
        '<div><span>Facing</span><b>' + L.specs.facing + '</b></div>' +
        '<div><span>Layout</span><b>' + L.specs.layout + '</b></div>' +
        '<div><span>Parking</span><b>' + L.specs.parking + '</b></div>' +
        '<div><span>Handover</span><b>' + L.specs.handover + '</b></div>';
      specsBox.style.display = '';
    } else {
      specsBox.style.display = 'none';
    }
  }
  $('#mFeats').innerHTML = L.feats.map(function (f) { return '<span>' + f + '</span>'; }).join('');
  $('#mAgentAv').textContent = L.agent.av;
  $('#mAgentName').textContent = L.agent.name;
  $('#mAgentRole').textContent = L.agent.role;
  $('#mAgentTel').href = 'tel:' + L.agent.tel.replace(/[^+\d]/g, '');
  var thumbs = $('#mThumbs');
  thumbs.innerHTML = '';
  L.imgs.forEach(function (file, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = i === 0 ? 'active' : '';
    b.setAttribute('aria-label', 'Photo ' + (i + 1) + ' of ' + L.title);
    b.innerHTML = '<img src="' + IMG + file + '" alt="" loading="lazy">';
    b.addEventListener('click', function () {
      setMain(IMG + file, L.title + ' \u2014 photo ' + (i + 1), true);
      $$('#mThumbs button').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
    });
    thumbs.appendChild(b);
  });
  setMain(IMG + L.imgs[0], L.title);
  lastFocus = document.activeElement;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  $('#modalClose').focus();
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock');
  if (lastFocus) lastFocus.focus();
}
cards.forEach(function (card) {
  var open = function () { openModal(card.getAttribute('data-id')); };
  card.addEventListener('click', open);
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
});
$('#modalClose').addEventListener('click', closeModal);
$('#modalVeil').addEventListener('click', closeModal);
document.addEventListener('keydown', function (e) {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.key === 'Tab') {
    var focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', $('#modalBox')).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }
});

/* ---------- deep link: ?property=<id> opens the modal directly ---------- */
var deep = params.get('property');
if (deep) {
  window.setTimeout(function () { openModal(deep); }, 350);
}

/* ---------- enquire -> contact.html?property=<id> ---------- */
$('#mEnquire').addEventListener('click', function () {
  if (!current) return;
  closeModal();
  window.NOX_toast('Taking you to the enquiry form \u2014 your details will pre-fill.');
  window.setTimeout(function () {
    location.href = 'contact.html?property=' + current.id;
  }, 500);
});
})();
