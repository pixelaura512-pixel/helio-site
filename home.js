/* Home page: live hero, pinned problem story, scroll-fill text, how-it-works, tabs, expanding photo, testimonials. */
(function () {
  'use strict';
  var F = window.F, $ = F.$, $$ = F.$$, RM = F.RM, clamp = F.clamp, E = F.E;
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ================= HERO: live feed + ranking ================= */
  var feed = $('#feed'), rank = $('#rank'), stItems = $('#stItems');
  var ROWH = 70, items = [
    { name: 'Faster bulk export', s: 94 }, { name: 'Fix SSO login loop', s: 81 }, { name: 'Offline mobile mode', s: 63 }, { name: 'Custom report builder', s: 48 }, { name: 'Dark theme', s: 31 }
  ];
  var els = items.map(function (it, i) {
    var d = document.createElement('div'); d.className = 'ri'; d.innerHTML = '<span class="n"></span><div class="t"><b>' + it.name + '</b><span><i></i></span></div><div class="sc"><b class="sv"></b><small>score</small></div><span class="plus"></span>';
    rank.appendChild(d); it.el = d; return d;
  });
  rank.style.height = (items.length * ROWH) + 'px';
  function paint() {
    var sorted = items.slice().sort(function (a, b) { return b.s - a.s; });
    sorted.forEach(function (it, pos) {
      it.el.style.transform = 'translateY(' + pos * ROWH + 'px)'; $('.n', it.el).textContent = pos + 1; it.el.classList.toggle('top', pos === 0);
      $('.t i', it.el).style.width = Math.min(100, it.s) + '%'; $('.sv', it.el).textContent = Math.round(it.s);
    });
  }
  paint();
  var FEED = [
    { a: 1, n: 'Priya', src: 'Email', q: 'Exports time out on our biggest accounts.', t: 0 }, { a: 2, n: 'Marcus', src: 'Ticket', q: 'SSO keeps looping me back to login.', t: 1 },
    { a: 3, n: 'Clara', src: 'Review', q: 'Love it, but I need it offline on my phone.', t: 2 }, { a: 4, n: 'Daniel', src: 'Call', q: 'We build custom reports by hand every week.', t: 3 },
    { a: 5, n: 'Elena', src: 'Chat', q: 'Can we export all themes to a spreadsheet?', t: 0 }, { a: 6, n: 'Omar', src: 'Survey', q: 'A dark theme would be great for night shifts.', t: 4 }
  ];
  var fi = 0, ft = 0;
  function mkFeed(f) {
    var d = document.createElement('div'); d.className = 'fi new'; d.innerHTML = '<span class="av sm" style="--c:#cfd8ff"><img src="assets/av-' + f.a + '.webp" width="200" height="200" alt=""></span><div><b>' + f.n + '<em>' + f.src + '</em></b><p>' + f.q + '</p></div>'; return d;
  }
  function flip(list, mutate) {
    var before = [].map.call(list.children, function (c) { return c.getBoundingClientRect().top; }); mutate();
    [].forEach.call(list.children, function (c, i) { if (c.classList.contains('new') && i === 0) return; var b = before[i - 1]; if (b == null) return; var dy = b - c.getBoundingClientRect().top; if (!dy) return; c.style.transition = 'none'; c.style.transform = 'translateY(' + dy + 'px)'; });
    void list.offsetWidth; [].forEach.call(list.children, function (c) { c.style.transition = 'transform .8s cubic-bezier(.2,.8,.2,1)'; c.style.transform = ''; });
  }
  for (var k = 3; k >= 0; k--) { var n0 = mkFeed(FEED[k]); n0.classList.remove('new'); feed.appendChild(n0); } fi = 4;
  var bump = 0;
  function tick() {
    var f = FEED[fi % FEED.length]; fi++;
    flip(feed, function () { feed.insertBefore(mkFeed(f), feed.firstChild); while (feed.children.length > 4) feed.removeChild(feed.lastChild); });
    var tgt = items[f.t], inc = 7 + Math.random() * 8; tgt.s += inc;
    if (tgt.s > 99) items.forEach(function (it) { it.s = Math.max(12, it.s - 14); });
    items.forEach(function (it) { it.el.classList.remove('hit'); });
    var plus = $('.plus', tgt.el); plus.textContent = '+1 from ' + f.n; tgt.el.classList.remove('hit'); void tgt.el.offsetWidth; tgt.el.classList.add('hit');
    paint(); stItems.textContent = (12480 + (++bump) * 37).toLocaleString('en-US');
  }
  var heroVis = $('#heroVis'), heroOn = true, paused = RM, feedToggle = $('#feedToggle');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { heroOn = en[0].isIntersecting; }).observe(heroVis);
  }
  function updateControl() {
    feedToggle.textContent = paused ? 'Play' : 'Live';
    feedToggle.setAttribute('aria-label', paused ? 'Play sample feed' : 'Pause sample feed');
    feedToggle.classList.toggle('paused', paused);
  }
  feedToggle.addEventListener('click', function () { paused = !paused; updateControl(); });
  updateControl();
  setInterval(function () { if (!paused && heroOn && !document.hidden) tick(); }, 4200);

  /* ================= PROBLEM: pinned scroll story ================= */
  var prob = $('#problem'), stage = $('#pstage'), ph1 = $('.ph1'), ph2 = $('#ph2'), pbar = $('.pbar'), plabel = $('#pLabel');
  var ICON = { mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>', star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.8 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/>', ticket: '<path d="M3 9a2 2 0 0 0 0 6v3h18v-3a2 2 0 0 1 0-6V6H3z"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>' };
  var SRC = [['mail', '#2c47ff'], ['phone', '#16b894'], ['star', '#f59e0b'], ['ticket', '#ef4565'], ['chat', '#7a5cff']];
  var THEMES = [
    { t: 'Export speed', n: '×48', q: ['Exports time out on big files', 'Need a bulk CSV export', 'Report download keeps failing', 'Why is exporting so slow?', 'Export froze our browser', 'Can we schedule exports?'] },
    { t: 'Login loops', n: '×31', q: ['SSO sends me back to login', 'Logged out every morning', 'Reset email never arrived', 'Two-factor code loops', 'Session expires too fast', 'Cannot sign in on Safari'] },
    { t: 'Mobile app', n: '×22', q: ['No offline mode in the app', 'Push alerts arrive late', 'Cannot edit on my phone', 'App crashes on upload', 'Dark mode for mobile?', 'Tablet layout is cramped'] }
  ];
  // Final positions come from normal grid flow, including the tallest heading.
  var groups = THEMES.map(function (theme, index) {
    var group = document.createElement('div');
    group.className = 'theme-group';
    group.innerHTML = '<h3 class="pcol-t">' + theme.t + '<em>' + theme.n + '</em></h3>';
    stage.appendChild(group);
    theme.q.forEach(function (quote, row) {
      var source = SRC[(index * 2 + row) % SRC.length], chip = document.createElement('div');
      chip.className = 'pchip';
      chip.innerHTML = '<span class="src" style="--sc:' + source[1] + '"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + ICON[source[0]] + '</svg></span><p>' + quote + '</p>';
      group.appendChild(chip);
    });
    return group;
  });
  var pin = $('#probIn'), still, distances = [], scheduled = false;
  function layoutProb() {
    prob.classList.remove('unpin');
    still = RM || innerWidth < 740 || innerHeight < 550;
    // Reveal complete rows only. On compact screens use ordinary stacked sections.
    var rows = still ? 3 : 6;
    function useRows() {
      groups.forEach(function (g) {
        Array.prototype.forEach.call(g.children, function (child, i) { child.hidden = i > rows; });
      });
    }
    useRows();
    while (!still && rows > 2 && pin.scrollHeight > pin.clientHeight + 1) {
      rows--; useRows();
    }
    if (!still && pin.scrollHeight > pin.clientHeight + 1) still = true;
    prob.classList.toggle('unpin', still);
    distances = [];
    if (!still) groups.forEach(function (g, col) {
      for (var row = 1; row <= rows; row++) {
        var origin = groups[(col + 1 + row % 2) % groups.length];
        distances.push({node:g.children[row], dx:origin.offsetLeft - g.offsetLeft, delay:(row - 1) * .035});
      }
    });
    drawProb();
  }
  function drawProb() {
    scheduled = false;
    var bounds = prob.getBoundingClientRect();
    var p = still ? 1 : clamp(0, 1, -bounds.top / Math.max(1, bounds.height - pin.offsetHeight));
    var a = clamp(0, 1, (p - .15) / .15), b = clamp(0, 1, (p - .30) / .15);
    ph1.style.opacity = 1 - a; ph2.style.opacity = b;
    ph1.setAttribute('aria-hidden', String(a >= .5)); ph2.setAttribute('aria-hidden', String(a < .5));
    distances.forEach(function (item) {
      var t = clamp(0, 1, (p - .18 - item.delay) / .4);
      // Fade each mixed row before it changes columns, keeping quotes legible.
      var visible = Math.abs(2 * t - 1);
      item.node.style.transform = 'translateX(' + (t < .5 ? item.dx : 0) + 'px) scale(' + (.94 + .06 * visible) + ')';
      item.node.style.opacity = E.o3(visible);
    });
    stage.style.setProperty('--sorted', clamp(0, 1, (p - .52) / .18));
    pbar.style.setProperty('--pp', p.toFixed(3));
    plabel.textContent = p < .18 ? 'Scroll to sort' : p < .76 ? 'Sorting feedback…' : 'Sorted by theme';
  }
  layoutProb();
  window.addEventListener('resize', layoutProb);
  window.addEventListener('scroll', function () {
    if (!scheduled && !still) { scheduled = true; requestAnimationFrame(drawProb); }
  }, { passive:true });
  if (document.fonts) document.fonts.ready.then(layoutProb);

  /* ================= VALUE: scroll-fill text ================= */
  var fill = $('#fill'), words = [];
  (function () {
    function walk(node, hl) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (p) { if (!p) return; if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; } var s = document.createElement('span'); s.className = 'fw' + (hl ? ' hl' : ''); s.textContent = p; frag.appendChild(s); words.push(s); });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n, hl || n.classList.contains('hlw'));
      });
    }
    walk(fill, false);
  })();
  function fillTick() {
    var r = fill.getBoundingClientRect(), h = innerHeight, p = clamp(0, 1, (h * .82 - r.top) / (r.height + h * .3)), n = p * words.length * 1.08;
    words.forEach(function (w, i) { w.classList.toggle('on', RM || i < n); });
  }
  window.addEventListener('scroll', fillTick, { passive: true }); fillTick();

  /* ================= HOW IT WORKS ================= */
  var steps = $$('.step'), dms = $$('.dm'), dmTitle = $('#dmTitle'), TITLES = ['Connected sources', 'Themes found', 'Ranked roadmap'];
  function setStep(i) { steps.forEach(function (s, n) { s.classList.toggle('on', n === i); }); dms.forEach(function (d, n) { d.classList.toggle('on', n === i); }); dmTitle.textContent = TITLES[i]; }
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) setStep(+x.target.dataset.i); }); }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { sio.observe(s); });
  }
  steps.forEach(function (s) { s.addEventListener('click', function () { setStep(+s.dataset.i); }); });

  /* ================= USE CASE TABS ================= */
  var tabs = $$('.uc-tab'), panels = $$('.uc-p'), ind = $('#ucInd');
  function moveUc() { var t = $('.uc-tab[aria-selected="true"]'); ind.style.width = t.offsetWidth + 'px'; ind.style.transform = 'translateX(' + t.offsetLeft + 'px)'; }
  tabs.forEach(function (t) { t.addEventListener('click', function () { var i = +t.dataset.i; tabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); }); panels.forEach(function (p, n) { p.classList.toggle('on', n === i); }); moveUc(); }); });
  tabs.forEach(function (t, i) {
    t.setAttribute('aria-controls', 'usecase-' + i);
    panels[i].id = 'usecase-' + i;
    panels[i].setAttribute('role', 'tabpanel');
    t.addEventListener('keydown', function (e) {
      var next = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[e.key];
      if (next == null) return;
      e.preventDefault(); tabs[next].focus(); tabs[next].click();
    });
  });
  moveUc(); if (document.fonts) document.fonts.ready.then(moveUc); window.addEventListener('resize', moveUc);

  /* ================= EXPANDING PHOTO ================= */
  var exp = $('#expand'), card = $('#expCard');
  function expTick() {
    var r = exp.getBoundingClientRect(), total = exp.offsetHeight - innerHeight, p = clamp(0, 1, -r.top / total), e = E.io3(clamp(0, 1, p / .7)), mob = innerWidth < 760;
    card.style.setProperty('--w', lerp(mob ? 86 : 58, 100, e).toFixed(2) + '%'); card.style.setProperty('--h', lerp(mob ? 58 : 62, 100, e).toFixed(2) + 'vh');
    card.style.setProperty('--rad', lerp(mob ? 28 : 44, 0, e).toFixed(1) + 'px'); card.style.setProperty('--zi', lerp(1.2, 1, e).toFixed(3)); card.style.setProperty('--t', clamp(0, 1, (p - .4) / .3).toFixed(3));
  }
  window.addEventListener('scroll', expTick, { passive: true }); window.addEventListener('resize', expTick); expTick();

  /* ================= TESTIMONIALS ================= */
  var tp = $$('.tm-ph'), ts = $$('.tm-s'), dots = $('#tmDots'), ti = 0, tAuto;
  ts.forEach(function (_, i) { var b = document.createElement('button'); b.setAttribute('aria-label', 'Testimonial ' + (i + 1)); b.addEventListener('click', function () { show(i, true); }); dots.appendChild(b); });
  function show(i, user) {
    ti = (i + ts.length) % ts.length; tp.forEach(function (x, n) { x.classList.toggle('on', n === ti); }); ts.forEach(function (x, n) { x.classList.toggle('on', n === ti); });
    $$('button', dots).forEach(function (b, n) { b.setAttribute('aria-current', String(n === ti)); }); if (user) { clearInterval(tAuto); }
  }
  $('#tmPrev').addEventListener('click', function () { show(ti - 1, true); }); $('#tmNext').addEventListener('click', function () { show(ti + 1, true); });
  show(0); if (!RM) tAuto = setInterval(function () { if (!document.hidden) show(ti + 1); }, 7500);
  $$('.tm-ph img').forEach(function (i) { i.loading = 'eager'; });
})();

(function () {
  var v = document.getElementById('filmVid'), b = document.getElementById('filmBtn'); if (!v || !b) return;
  if (window.F && F.RM) { v.removeAttribute('autoplay'); v.pause(); b.classList.add('paused'); b.setAttribute('aria-label', 'Play video'); }
  function unavailable() { b.hidden = true; b.style.display = 'none'; v.poster = 'assets/ambient-poster.jpg'; }
  if (v.error || (!v.canPlayType('video/mp4') && !v.canPlayType('video/webm'))) { unavailable(); return; }
  v.addEventListener('error', unavailable);
  b.addEventListener('click', function () {
    if (v.paused) { v.play().catch(unavailable); b.classList.remove('paused'); b.setAttribute('aria-label', 'Pause video'); }
    else { v.pause(); b.classList.add('paused'); b.setAttribute('aria-label', 'Play video'); }
  });
})();
