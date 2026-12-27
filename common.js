/* Shared behaviour: theme, header, mobile menu, heading transitions, reveals, counters,
   object parallax, FAQ, magnetic buttons. No dependencies. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (a, b, x) { return Math.min(b, Math.max(a, x)); };
  var E = { o3: function (t) { return 1 - Math.pow(1 - t, 3); }, io3: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } };
  var F = window.F = { $: $, $$: $$, RM: RM, clamp: clamp, E: E, S: window.SITE };

  /* ---------- theme (saved choice, else system) ---------- */
  var root = document.documentElement;
  /* The choice is kept in several places so it survives page changes even when one is blocked. */
  function readTheme() {
    var v = null;
    try { v = localStorage.getItem('helio_theme'); } catch (e) { /* ignore */ }
    if (!v) { try { v = sessionStorage.getItem('helio_theme'); } catch (e) { /* ignore */ } }
    if (!v) { var m = /helio_theme=(light|dark)/.exec(window.name || ''); if (m) v = m[1]; }
    if (!v) { var c = /(?:^|; )helio_theme=(light|dark)/.exec(document.cookie || ''); if (c) v = c[1]; }
    return v === 'light' || v === 'dark' ? v : null;
  }
  function saveTheme(v) {
    try { localStorage.setItem('helio_theme', v); } catch (e) { /* ignore */ }
    try { sessionStorage.setItem('helio_theme', v); } catch (e) { /* ignore */ }
    try { window.name = (window.name || '').replace(/helio_theme=(light|dark);?/, '') + 'helio_theme=' + v + ';'; } catch (e) { /* ignore */ }
    try { document.cookie = 'helio_theme=' + v + '; path=/; max-age=31536000; SameSite=Lax'; } catch (e) { /* ignore */ }
  }
  function applyTheme() { var t = readTheme(); if (t) root.setAttribute('data-theme', t); }
  applyTheme();
  window.addEventListener('pageshow', applyTheme);
  var tbtn = $('#themeBtn');
  if (tbtn) tbtn.addEventListener('click', function () {
    var cur = root.getAttribute('data-theme');
    var dark = cur === 'dark' || (!cur && matchMedia('(prefers-color-scheme: dark)').matches);
    var next = dark ? 'light' : 'dark'; root.setAttribute('data-theme', next); saveTheme(next);
  });

  /* ---------- fill SITE ---------- */
  $$('[data-site]').forEach(function (el) { var v = F.S[el.dataset.site]; if (v != null) el.textContent = v; });
  $$('[data-href]').forEach(function (el) { var v = F.S[el.dataset.href]; if (v && v !== '#') el.setAttribute('href', v);
    else if (el.dataset.href === 'appUrl') { el.href = 'product.html#stream'; el.textContent = 'Try Helio'; } });
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- header: hide on scroll down, show on up ---------- */
  var head = $('#head'), lastY = Math.max(0, window.scrollY);
  function showHeader() { head.classList.remove('hide'); }
  head.addEventListener('focusin', showHeader);
  window.addEventListener('scroll', function () {
    var limit = document.documentElement.scrollHeight - innerHeight;
    var y = clamp(0, Math.max(0, limit), window.scrollY);
    if (y <= 8 || document.body.classList.contains('menu-open')) {
      showHeader();
    } else {
      if (Math.abs(y - lastY) < 5) return;
      head.classList.toggle('hide', y > lastY);
    }
    lastY = y;
  }, { passive: true });
  window.addEventListener('pageshow', function () { lastY = scrollY; showHeader(); });
  window.addEventListener('resize', function () { if (innerWidth > 900) closeMenu(); });
  var mBtn = $('#menuBtn');
  function closeMenu() { document.body.classList.remove('menu-open'); mBtn.setAttribute('aria-expanded', 'false'); }
  mBtn.addEventListener('click', function () { var o = !document.body.classList.contains('menu-open'); document.body.classList.toggle('menu-open', o); mBtn.setAttribute('aria-expanded', String(o)); });
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- helpers ---------- */
  F.smoothTo = function (y, dur) {
    var y0 = window.scrollY, d = y - y0, t0 = performance.now(); dur = (RM ? .01 : dur || 1.2) * 1000;
    (function step(now) { var k = clamp(0, 1, (now - t0) / dur); window.scrollTo(0, y0 + d * E.io3(k)); if (k < 1) requestAnimationFrame(step); })(t0);
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href') === '#') return;
    var el = document.getElementById(a.getAttribute('href').slice(1)); if (!el) return; e.preventDefault(); F.smoothTo(el.getBoundingClientRect().top + window.scrollY - 90, 1.2);
  });
  F.say = function (msg, ms) { var t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(F._tt); F._tt = setTimeout(function () { t.classList.remove('show'); }, ms || 2600); };

  // Keep native word wrapping and punctuation intact during heading reveals.
  document.documentElement.classList.add('motion-ready');

  /* ---------- count up ---------- */
  function countUp(el) {
    var to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    var f = function (v) { var s = v.toFixed(dec); if (el.dataset.sep) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec }); return pre + s + suf; };
    if (RM) { el.textContent = f(to); return; }
    var t0 = performance.now(); (function s(now) { var k = clamp(0, 1, (now - t0) / 1900); el.textContent = f(to * E.o3(k)); if (k < 1) requestAnimationFrame(s); })(t0);
  }
  F.countUp = countUp;
  /* ---------- reveals ---------- */
  F.observe = function (root) {
    root = root || document;
    if (!('IntersectionObserver' in window)) { $$('.split', root).forEach(function (e) { e.classList.add('vis'); }); $$('[data-count]', root).forEach(countUp); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return; var el = en.target; io.unobserve(el);
        if (el.classList.contains('split')) el.classList.add('vis');
        if (el.hasAttribute('data-r')) { el.classList.remove('rv-init'); el.classList.add('rv-in'); }
        if (el.hasAttribute('data-count')) countUp(el); $$('[data-count]', el).forEach(countUp);
      });
    }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    $$('[data-r]', root).forEach(function (el) { if (!el.classList.contains('rv-in')) el.classList.add('rv-init'); });
    $$('[data-count]', root).forEach(function (el) { el.textContent = (el.dataset.pre || '') + (0).toFixed(+el.dataset.dec || 0) + (el.dataset.suf || ''); });
    $$('.split, [data-r], [data-count]', root).forEach(function (el) { io.observe(el); });
  };
  F.observe();
  if (RM) $$('video.vbg').forEach(function (video) { video.pause(); });

  /* ---------- parallax objects: scroll + mouse (uses translate so it never fights CSS animation) ---------- */
  var pars = $$('[data-par]'), mx = 0, my = 0, tx = 0, ty = 0, raf = 0;
  if (pars.length && !RM) {
    window.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
    var vis = new Set(); var io2 = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) vis.add(x.target); else vis.delete(x.target); }); }, { rootMargin: '200px' }); pars.forEach(function (p) { io2.observe(p.parentNode); p._host = p.parentNode; });
    (function loop() {
      mx += (tx - mx) * .06; my += (ty - my) * .06; var h = innerHeight;
      pars.forEach(function (p) {
        var host = p._host; if (!vis.has(host)) return; var r = host.getBoundingClientRect(), d = parseFloat(p.dataset.par) || .1, m = parseFloat(p.dataset.m || 1);
        var sy = ((r.top + r.height / 2) - h / 2) * -d; p.style.translate = (mx * 40 * d * m * 10).toFixed(1) + 'px ' + (sy + my * 30 * d * m * 10).toFixed(1) + 'px';
      });
      raf = requestAnimationFrame(loop);
    })();
  }

  /* ---------- progress bar ---------- */
  var bar = $('#sbar');
  window.addEventListener('scroll', function () { var m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (m > 0 ? clamp(0, 1, scrollY / m) : 0).toFixed(4) + ')'; }, { passive: true });

  /* ---------- FAQ accordion ---------- */
  $$('.fa').forEach(function (fa) {
    var q = $('.fa-q', fa); q.addEventListener('click', function () {
      var open = !fa.classList.contains('open');
      $$('.fa', fa.parentNode).forEach(function (o) { o.classList.remove('open'); $('.fa-q', o).setAttribute('aria-expanded', 'false'); });
      fa.classList.toggle('open', open); q.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- magnetic buttons ---------- */
  if (!RM) $$('.btn:not(.sm)').forEach(function (b) {
    b.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var r = b.getBoundingClientRect(); b.style.translate = ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * .28).toFixed(1) + 'px'; });
    b.addEventListener('pointerleave', function () { b.style.translate = '0 0'; });
  });

  /* ---------- cta email form (BACKEND hook) ---------- */
  var cf = $('#ctaForm');
  if (cf) cf.addEventListener('submit', function (e) {
    e.preventDefault(); var v = $('#ctaMail').value.trim();
    if (!/^\S+@\S+\.\S+$/.test(v)) { F.say('Please enter a valid work email'); $('#ctaMail').focus(); return; }
    /* BACKEND: send `v` to your sign-up / newsletter endpoint here */
    $('#ctaOk').classList.add('show'); $('#ctaOk').textContent = 'Demo preview only. Your email was not saved or sent.'; cf.reset();
  });
})();
