/* Pricing cards with a monthly / yearly toggle. Edit the plans in data.js. */
(function () {
  'use strict';
  var F = window.F, $ = F.$, $$ = F.$$, S = F.S, host = $('#plans'); if (!host) return;
  var yearly = false;
  host.innerHTML = S.plans.map(function (p, i) {
    return '<article class="plan' + (p.pop ? ' pop' : '') + '" data-r style="--rd:' + i * 100 + 'ms">' + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') +
      '<div><h3>' + p.name + '</h3><p class="dim">' + p.blurb + '</p></div>' +
      '<div class="price">' + (p.monthly == null ? '<b>Custom</b><span>tailored to you</span>' : '<b data-p="' + p.monthly + '"><span class="num-flip">$' + p.monthly + '</span></b><span class="per">per month</span>') + '</div>' +
      '<a class="btn" href="' + (p.monthly == null ? 'demo.html' : 'demo.html') + '">' + p.cta + '</a>' +
      '<ul>' + p.feats.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></article>';
  }).join('');
  F.observe(host);
  var bill = $('#bill'), ind = $('#billInd'), btns = $$('button', bill);
  function moveInd() { var b = $('button[aria-pressed="true"]', bill); ind.style.width = b.offsetWidth + 'px'; ind.style.transform = 'translateX(' + b.offsetLeft + 'px)'; }
  function render() {
    $$('.price b[data-p]', host).forEach(function (b) {
      var m = +b.dataset.p, v = yearly ? Math.round(m * .8) : m, s = $('.num-flip', b); s.classList.add('out');
      setTimeout(function () { s.textContent = '$' + v; s.classList.remove('out'); }, F.RM ? 0 : 230);
      b.parentNode.querySelector('.per').textContent = yearly ? 'per month, billed yearly' : 'per month';
    });
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { yearly = b.dataset.b === 'y'; btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); moveInd(); render(); }); });
  moveInd(); if (document.fonts) document.fonts.ready.then(moveInd); window.addEventListener('resize', moveInd);
})();
