/* ==========================================================================
   Nox Properties — home.js
   Home page only: renders the featured-property cards from data.js and
   drives the testimonial slider.
   Requires: data.js, main.js loaded first.
   ========================================================================== */
(function () {
'use strict';

var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

/* ---------- featured properties & status tabs ---------- */
var grid = $('#featuredGrid');
function renderHomeGrid(filterKey, animate) {
  if (!grid || !window.LISTINGS) return;
  var items;
  if (filterKey === 'featured') {
    items = LISTINGS.filter(function (L) { return (L.badges || []).indexOf('Featured') !== -1; }).slice(0, 3);
    if (!items.length) items = LISTINGS.slice(0, 3);
  } else {
    items = LISTINGS.filter(function (L) { return L.status === filterKey; }).slice(0, 3);
  }
  grid.innerHTML = items.map(function (L, i) {
    var html = window.NOX_cardHTML(L, 'link').replace('class="card', 'class="card d' + (i % 3));
    return animate ? html.replace('reveal', 'in card-enter') : html;
  }).join('');
  if (!animate) window.NOX_observeReveals(grid);
}
if (grid) {
  renderHomeGrid('featured', false);
  var tabEls = $$('#homeTabs button');
  tabEls.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      tabEls.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on);
      });
      renderHomeGrid(btn.getAttribute('data-hstatus'), true);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var next = tabEls[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabEls.length) % tabEls.length];
      next.focus();
      next.click();
    });
  });
}
var browseAll = $('#browseAllBtn');
if (browseAll && window.LISTINGS) {
  browseAll.textContent = 'Browse All ' + LISTINGS.length + ' Homes';
}

/* ---------- testimonial slider ---------- */
var track = $('#tstTrack');
if (track) {
  var slides = $$('.tst-slide', track), dotsBox = $('#tstDots');
  var idx = 0, auto;
  slides.forEach(function (_, i) {
    var d = document.createElement('button');
    d.type = 'button';
    d.setAttribute('aria-label', 'Testimonial ' + (i + 1));
    if (i === 0) d.classList.add('active');
    d.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(d);
  });
  function go(i) {
    idx = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (idx * 100) + '%)';
    $$('#tstDots button').forEach(function (d, j) { d.classList.toggle('active', j === idx); });
  }
  function restart() { clearInterval(auto); auto = setInterval(function () { go(idx + 1); }, 6500); }
  var prev = $('#tstPrev'), next = $('#tstNext');
  if (prev) prev.addEventListener('click', function () { go(idx - 1); restart(); });
  if (next) next.addEventListener('click', function () { go(idx + 1); restart(); });
  var wrap = $('.tst-wrap');
  if (wrap) {
    wrap.addEventListener('mouseenter', function () { clearInterval(auto); });
    wrap.addEventListener('mouseleave', restart);
  }
  var touchX = null;
  track.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) { go(dx < 0 ? idx + 1 : idx - 1); restart(); }
    touchX = null;
  }, { passive: true });
  restart();
}
})();
