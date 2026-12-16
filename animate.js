/* Setup/landing animation only — never touches the film experience. */
(function () {
  if (document.documentElement.classList.contains('viewer-mode')) return;
  var setup = document.getElementById('setup');
  if (!setup) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Staggered entrance + scroll reveal for setup card children.
     The setup screen scrolls internally, so it is the IO root. */
  var card = setup.querySelector('.setup__card');
  if (card && !reduce && 'IntersectionObserver' in window) {
    var kids = Array.prototype.slice.call(card.children);
    kids.forEach(function (el, i) {
      el.classList.add('sa-rise');
      el.style.transitionDelay = Math.min(i, 10) * 45 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('sa-in'); io.unobserve(en.target); }
      });
    }, { root: setup, threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    kids.forEach(function (el) { io.observe(el); });
    /* Safety: never leave setup content hidden if IO misbehaves. */
    setTimeout(function () { kids.forEach(function (el) { el.classList.add('sa-in'); }); }, 2600);
  }

  function pop(el) {
    if (reduce || !el) return;
    el.classList.remove('sa-pop');
    void el.offsetWidth; /* restart animation */
    el.classList.add('sa-pop');
    el.addEventListener('animationend', function () { el.classList.remove('sa-pop'); }, { once: true });
  }
  ['langRow', 'tplRow', 'styleRow', 'themeRow'].forEach(function (id) {
    var row = document.getElementById(id);
    if (row) row.addEventListener('click', function (e) { pop(e.target.closest('button')); });
  });

  var go = document.getElementById('setupGo');
  if (go && !reduce) go.addEventListener('click', function () {
    go.classList.remove('sa-press'); void go.offsetWidth; go.classList.add('sa-press');
  });

  /* Share-link generation feedback: pop the preview when it is unhidden. */
  var preview = document.getElementById('linkPreview');
  if (preview && !reduce && 'MutationObserver' in window) {
    new MutationObserver(function () {
      if (!preview.hidden) {
        preview.classList.remove('sa-show'); void preview.offsetWidth; preview.classList.add('sa-show');
        var box = document.getElementById('linkBox');
        if (box) { box.classList.remove('sa-show'); void box.offsetWidth; box.classList.add('sa-show'); }
      }
    }).observe(preview, { attributes: true, attributeFilter: ['hidden'] });
  }
})();
