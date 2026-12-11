// Small enhancements for the DealUp landing page: reveal on scroll, 3D tilt cards,
// sticky-nav border and the footer year. The page works without this file.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----- Reveal on scroll -----
  // Once an element has faded in, its reveal class and delay are removed so they
  // never slow down later hover animations on the same element.
  function settle(el) {
    el.classList.remove('reveal', 'in');
    el.style.transitionDelay = '';
  }
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        el.classList.add('in');
        var done = function () { settle(el); };
        el.addEventListener('transitionend', function onEnd(ev) {
          if (ev.target === el && ev.propertyName === 'translate') {
            el.removeEventListener('transitionend', onEnd);
            done();
          }
        });
        setTimeout(done, 1600); // fallback if transitionend never fires
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    // Stagger siblings that enter together (e.g. a row of cards).
    var groups = new Map();
    items.forEach(function (el) {
      var parent = el.parentElement;
      var i = groups.get(parent) || 0;
      groups.set(parent, i + 1);
      el.style.transitionDelay = Math.min(i, 5) * 80 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(settle);
  }

  // ----- 3D tilt (mouse only) -----
  // Writes CSS variables once per frame; CSS does the easing back to rest.
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var staleRects = [];
    document.querySelectorAll('.tilt').forEach(function (el) {
      var max = parseFloat(el.getAttribute('data-tilt-max')) || 7;
      var rect = null;
      var px = 0.5;
      var py = 0.5;
      var frame = 0;

      function apply() {
        frame = 0;
        el.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      }

      el.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        rect = el.getBoundingClientRect();
        el.classList.add('tilting');
      });
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        if (!rect) rect = el.getBoundingClientRect();
        px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
        if (!frame) frame = requestAnimationFrame(apply);
      });
      staleRects.push(function () { rect = null; });
      el.addEventListener('pointerleave', function () {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        rect = null;
        el.classList.remove('tilting');
        el.style.removeProperty('--rx');
        el.style.removeProperty('--ry');
      });
    });
    // Cached positions go stale when the page scrolls or resizes.
    var forget = function () { staleRects.forEach(function (f) { f(); }); };
    window.addEventListener('scroll', forget, { passive: true });
    window.addEventListener('resize', forget, { passive: true });
  }

  // ----- Nav border once the page scrolls -----
  var nav = document.querySelector('.nav');
  var scrolled = false;
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var s = window.scrollY > 10;
      if (s !== scrolled) {
        scrolled = s;
        nav.classList.toggle('scrolled', s);
      }
    });
  }, { passive: true });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
