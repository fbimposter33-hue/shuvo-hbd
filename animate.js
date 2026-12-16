/* Setup/landing motion graphics (round 2) — never touches the film.
   Viewer mode (?to=) returns immediately: no DOM changes, no observers. */
(function () {
  if (document.documentElement.classList.contains('viewer-mode')) return;
  var setup = document.getElementById('setup');
  if (!setup) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Step pills under the subtitle: 1 name, 2 theme, 3 send the link. */
  var head = setup.querySelector('.setup__head');
  if (head && !head.querySelector('.sa-steps')) {
    var steps = document.createElement('div');
    steps.className = 'sa-steps';
    steps.setAttribute('aria-hidden', 'true');
    [['১', 'নাম লেখো'], ['২', 'থিম বেছে নাও'], ['৩', 'লিংক পাঠাও']].forEach(function (s) {
      var pill = document.createElement('span');
      pill.className = 'sa-step';
      var num = document.createElement('b');
      num.textContent = s[0];
      pill.appendChild(num);
      pill.appendChild(document.createTextNode(s[1]));
      steps.appendChild(pill);
    });
    head.appendChild(steps);
  }

  /* Staggered entrance + scroll reveal for setup card children.
     The setup screen scrolls internally, so it is the IO root. */
  var card = setup.querySelector('.setup__card');
  if (card && !reduce && 'IntersectionObserver' in window) {
    var kids = Array.prototype.slice.call(card.children);
    kids.forEach(function (el, i) {
      el.classList.add('sa-rise');
      el.style.transitionDelay = Math.min(i, 12) * 70 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('sa-in'); io.unobserve(en.target); }
      });
    }, { root: setup, threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    kids.forEach(function (el) { io.observe(el); });
    /* Safety: never leave setup content hidden if IO misbehaves. */
    setTimeout(function () { kids.forEach(function (el) { el.classList.add('sa-in'); }); }, 3400);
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
    go.addEventListener('animationend', function () { go.classList.remove('sa-press'); }, { once: true });
  });

  /* Flat-colour square burst when the share link is generated. */
  function burst(host) {
    var wrap = document.createElement('span');
    wrap.className = 'sa-burst';
    wrap.setAttribute('aria-hidden', 'true');
    var colours = ['#c41f52', '#e8527a', '#d4a017', '#f3b3c8'];
    for (var i = 0; i < 16; i++) {
      var piece = document.createElement('i');
      var angle = (i / 16) * Math.PI * 2;
      var dist = 70 + (i % 4) * 26;
      piece.style.background = colours[i % colours.length];
      piece.style.setProperty('--tx', Math.round(Math.cos(angle) * dist) + 'px');
      piece.style.setProperty('--ty', Math.round(Math.sin(angle) * dist * 0.72 - 24) + 'px');
      piece.style.setProperty('--r', (i % 2 ? 1 : -1) * (140 + i * 18) + 'deg');
      wrap.appendChild(piece);
    }
    host.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 950);
  }

  /* Share-link generation feedback: pop + burst when it is unhidden. */
  var preview = document.getElementById('linkPreview');
  if (preview && !reduce && 'MutationObserver' in window) {
    new MutationObserver(function () {
      if (!preview.hidden) {
        preview.classList.remove('sa-show'); void preview.offsetWidth; preview.classList.add('sa-show');
        var box = document.getElementById('linkBox');
        if (box) { box.classList.remove('sa-show'); void box.offsetWidth; box.classList.add('sa-show'); }
        burst(preview);
      }
    }).observe(preview, { attributes: true, attributeFilter: ['hidden'] });
  }

  /* ---- Round 4 transitions (setup only; viewer mode already returned) ---- */
  if (!reduce) {
    /* 4 Tab pill glide on lang + film-style rows */
    ['langRow', 'styleRow'].forEach(function (id) {
      var row = document.getElementById(id); if (!row) return;
      row.classList.add('sa4-pillrow');
      var pill = document.createElement('span'); pill.className = 'sa4-pill'; pill.setAttribute('aria-hidden', 'true');
      row.insertBefore(pill, row.firstChild);
      var place = function () {
        var a = row.querySelector('button.active'); if (!a) return;
        pill.style.width = a.offsetWidth + 'px'; pill.style.height = a.offsetHeight + 'px';
        pill.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
        pill.style.opacity = '1'; row.classList.add('sa4-on');
      };
      requestAnimationFrame(place);
      row.addEventListener('click', function () { requestAnimationFrame(place); setTimeout(place, 60); });
      window.addEventListener('resize', place);
    });
    /* 6+3 setupGo: progress fill on click; magnetic lean on desktop */
    if (go) {
      go.addEventListener('click', function () {
        go.classList.add('sa4-progress');
        setTimeout(function () { go.classList.remove('sa4-progress'); }, 1000);
      });
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        go.classList.add('sa4-magnetic');
        go.addEventListener('mousemove', function (e) {
          var r = go.getBoundingClientRect();
          go.classList.add('sa4-mag-on');
          go.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) / r.width * 8) + 'px');
          go.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) / r.height * 5) + 'px');
        });
        go.addEventListener('mouseleave', function () {
          go.classList.remove('sa4-mag-on');
          go.style.setProperty('--mx', '0px'); go.style.setProperty('--my', '0px');
        });
      }
    }
  }
})();
