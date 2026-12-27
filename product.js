/* Product page demos: stream filter, theme explorer, live ranking, Ask Helio, roadmap board. */
(function () {
  'use strict';
  var F = window.F, $ = F.$, $$ = F.$$, RM = F.RM;

  /* ---- stream filter ---- */
  var srcF = $('#srcF'), list = $('#stream-list');
  $$('button', srcF).forEach(function (b) {
    b.addEventListener('click', function () {
      $$('button', srcF).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var f = b.dataset.f, n = 0;
      $$('.fi', list).forEach(function (c) {
        var show = f === 'all' || c.dataset.src === f; c.classList.toggle('gone', !show);
        if (show) { c.classList.remove('new'); void c.offsetWidth; c.style.animationDelay = (n++ * 70) + 'ms'; c.classList.add('new'); }
      });
    });
  });

  /* ---- themes ---- */
  var TH = [
    { n: 'Slow exports', c: 48, tr: '+34%', q: ['“Exports time out on our biggest accounts.”', '“CSV download fails for large reports.”', '“Why does exporting take ten minutes?”'] },
    { n: 'Login loops', c: 31, tr: '+12%', q: ['“SSO keeps looping me back to login.”', '“I get logged out every morning.”', '“The reset email never arrives.”'] },
    { n: 'Offline mode', c: 22, tr: '+8%', q: ['“I need it offline on my phone.”', '“Notes vanish when my signal drops.”', '“Can I edit on a flight?”'] },
    { n: 'Report builder', c: 17, tr: '+21%', q: ['“We build the same report by hand every Friday.”', '“Let me save custom report layouts.”', '“Can I schedule a report to my boss?”'] },
    { n: 'Dark theme', c: 14, tr: '+5%', q: ['“A dark theme would help for night shifts.”', '“The white background hurts my eyes.”', '“Please add dark mode.”'] },
    { n: 'Pricing clarity', c: 11, tr: '-4%', q: ['“I cannot tell which plan I need.”', '“What counts as a seat?”', '“Is there a yearly discount?”'] }
  ];
  var chipsEl = $('#themeChips'), det = $('#themeDetail');
  function showTheme(i) {
    var t = TH[i]; $$('.th', chipsEl).forEach(function (c, n) { c.classList.toggle('on', n === i); });
    det.innerHTML = '<div><b>' + t.n + '</b><span class="mono" style="color:var(--blue)">' + t.c + ' mentions · ' + t.tr + ' this month</span></div>' + t.q.map(function (q) { return '<div class="q">' + q + '</div>'; }).join('');
    if (!RM && det.animate) det.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  TH.forEach(function (t, i) { var b = document.createElement('button'); b.className = 'th'; b.type = 'button'; b.innerHTML = t.n + ' <em>×' + t.c + '</em>'; b.addEventListener('click', function () { showTheme(i); }); chipsEl.appendChild(b); });
  showTheme(0);

  /* ---- ranking with sliders ---- */
  var RK = [{ n: 'Faster bulk export', v: 92, r: 90, u: 60 }, { n: 'Fix SSO login loop', v: 70, r: 64, u: 95 }, { n: 'Offline mobile mode', v: 50, r: 38, u: 30 }, { n: 'Custom report builder', v: 38, r: 50, u: 55 }, { n: 'Dark theme', v: 30, r: 12, u: 20 }, { n: 'Clearer pricing page', v: 22, r: 40, u: 45 }];
  var rk = $('#rk'), ROW = 70; rk.style.height = RK.length * ROW + 'px';
  RK.forEach(function (it) { var d = document.createElement('div'); d.className = 'ri'; d.innerHTML = '<span class="n"></span><div class="t"><b>' + it.n + '</b><span><i></i></span></div><div class="sc"><b class="sv"></b><small>score</small></div>'; rk.appendChild(d); it.el = d; });
  var wV = $('#wV'), wR = $('#wR'), wU = $('#wU');
  function rankUpdate() {
    var a = +wV.value, b = +wR.value, c = +wU.value, tot = a + b + c || 1;
    [[wV, 'oV'], [wR, 'oR'], [wU, 'oU']].forEach(function (p) { $('#' + p[1]).textContent = p[0].value; p[0].style.setProperty('--p', p[0].value + '%'); });
    RK.forEach(function (it) { it.s = (it.v * a + it.r * b + it.u * c) / tot; });
    RK.slice().sort(function (x, y) { return y.s - x.s; }).forEach(function (it, pos) {
      it.el.style.transform = 'translateY(' + pos * ROW + 'px)'; $('.n', it.el).textContent = pos + 1; it.el.classList.toggle('top', pos === 0);
      $('.t i', it.el).style.width = it.s.toFixed(0) + '%'; $('.sv', it.el).textContent = Math.round(it.s);
    });
  }
  [wV, wR, wU].forEach(function (s) { s.addEventListener('input', rankUpdate); }); rankUpdate();

  /* ---- Ask Helio (demo answers) ---- */
  var QA = [
    { q: 'What is hurting renewals?', a: 'Slow exports and the SSO login loop show up in 62% of at-risk accounts. Together they put about $710k of renewals in question. The most common quote: “Exports time out on our biggest accounts.”' },
    { q: 'What changed this week?', a: 'Mentions of the SSO login loop are up 41% since Monday, mostly from enterprise tickets. Offline mode requests are flat. A new theme, “Report scheduling”, appeared with 9 mentions.' },
    { q: 'What do new users complain about?', a: 'In their first 14 days, new users mention onboarding emails arriving late and not finding the import tool. 18 of 27 first-week comments are about those two things.' },
    { q: 'Should we build offline mode?', a: 'It ranks third: 22 mentions worth about $176k, growing slowly. Bulk export is bigger and faster growing. If you can only ship one this quarter, the data favours export.' }
  ];
  var ch = $('#askCh'), out = $('#askOut'), inp = $('#askIn'), typing = 0;
  function say(text) {
    clearInterval(typing); out.innerHTML = '<span class="caret"></span>'; var i = 0;
    if (RM) { out.textContent = text; return; }
    typing = setInterval(function () { i += 2; out.innerHTML = ''; out.appendChild(document.createTextNode(text.slice(0, i))); var c = document.createElement('span'); c.className = 'caret'; out.appendChild(c); if (i >= text.length) { clearInterval(typing); c.remove(); } }, 22);
  }
  QA.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.textContent = x.q; b.addEventListener('click', function () { inp.value = x.q; say(x.a); }); ch.appendChild(b); });
  function ask() {
    var v = inp.value.trim().toLowerCase(); if (!v) { F.say('Type a question or pick one below'); return; }
    var hit = QA.filter(function (x) { return x.q.toLowerCase() === v; })[0] || (/renew|churn|risk/.test(v) ? QA[0] : /week|change|new theme/.test(v) ? QA[1] : /onboard|new user/.test(v) ? QA[2] : /build|offline|ship/.test(v) ? QA[3] : null);
    say(hit ? hit.a : 'This demo only knows a few questions. Pick one of the suggestions above, or book a demo to ask about your own feedback.');
  }
  $('#askGo').addEventListener('click', ask); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ask(); });
  out.textContent = 'Pick a question above, or type your own.';

  /* ---- roadmap board ---- */
  var cards = [
    { id: 'sso', t: 'Fix SSO login loop', s: '31 asked · $298k', st: 1, n: 31 }, { id: 'exp', t: 'Faster bulk export', s: '48 asked · $412k', st: 0, n: 48 }, { id: 'off', t: 'Offline mobile mode', s: '22 asked · $176k', st: 0, n: 22 }
  ];
  var QUEUE = ['sso', 'exp', 'exp', 'off', 'off'], qi = 0, cols = {}; $$('.kcol').forEach(function (c) { cols[c.dataset.c] = c; });
  var STAGES = ['plan', 'build', 'ship'];
  function board() {
    Object.keys(cols).forEach(function (k) { $$('.kc', cols[k]).forEach(function (n) { n.remove(); }); });
    var cnt = { plan: 0, build: 0, ship: 0 };
    cards.forEach(function (c) { var d = document.createElement('div'); d.className = 'kc' + (c.st === 2 ? ' done' : ''); d.innerHTML = c.t + '<small>' + (c.st === 2 ? c.n + ' customers notified' : c.s) + '</small>'; if (c.just) { d.classList.add('in'); c.just = false; } cols[STAGES[c.st]].appendChild(d); cnt[STAGES[c.st]]++; });
    Object.keys(cols).forEach(function (k) { $('h5 span', cols[k]).textContent = cnt[k]; });
  }
  board();
  $('#shipBtn').addEventListener('click', function () {
    if (qi >= QUEUE.length) { cards.forEach(function (c, i) { c.st = i === 0 ? 1 : 0; }); qi = 0; $('#shipMsg').textContent = 'Board reset.'; board(); return; }
    var c = cards.filter(function (x) { return x.id === QUEUE[qi]; })[0]; qi++; c.st = Math.min(2, c.st + 1); c.just = true; board();
    $('#shipMsg').textContent = c.st === 2 ? c.n + ' customers notified (demo, nothing was sent).' : c.t + ' moved to Building.';
    if (qi >= QUEUE.length) $('#shipBtn').textContent = 'Reset the board';
  });
})();
