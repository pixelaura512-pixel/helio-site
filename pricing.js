/* Pricing page: ROI calculator. All maths is shown to the visitor in the note under the result. */
(function () {
  'use strict';
  var F = window.F, $ = F.$, RM = F.RM;
  var team = $('#rTeam'), items = $('#rItems'), rate = $('#rRate'), val = $('#rVal'), shown = { v: 0, h: 0, x: 0 }, raf = 0;
  var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
  function calc() {
    var t = +team.value, i = +items.value, r = +rate.value, plan = F.S.plans[1].monthly;
    var hours = (i * 2 / 60) * .7 + t * 1.5, dollars = hours * r;
    [team, items, rate].forEach(function (s) { s.style.setProperty('--p', ((s.value - s.min) / (s.max - s.min) * 100) + '%'); });
    $('#oTeam').textContent = t; $('#oItems').textContent = fmt(i); $('#oRate').textContent = '$' + r; $('#rCost').textContent = '$' + plan;
    var to = { v: dollars, h: hours, x: dollars / plan }; cancelAnimationFrame(raf); var from = { v: shown.v, h: shown.h, x: shown.x }, t0 = performance.now();
    (function step(now) {
      var k = RM ? 1 : Math.min(1, (now - t0) / 600), e = 1 - Math.pow(1 - k, 3);
      shown.v = from.v + (to.v - from.v) * e; shown.h = from.h + (to.h - from.h) * e; shown.x = from.x + (to.x - from.x) * e;
      val.innerHTML = '$' + fmt(shown.v) + '<em>/mo</em>'; $('#rHrs').textContent = fmt(shown.h) + ' h'; $('#rX').textContent = shown.x.toFixed(shown.x < 10 ? 1 : 0) + '×';
      if (k < 1) raf = requestAnimationFrame(step);
    })(t0);
  }
  [team, items, rate].forEach(function (s) { s.addEventListener('input', calc); }); calc();
})();
