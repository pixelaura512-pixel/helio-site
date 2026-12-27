/* Customers page: industry filter. */
(function () {
  'use strict';
  var F = window.F, $$ = F.$$, RM = F.RM, btns = $$('#filters button'), cards = $$('#csGrid .cs');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); var f = b.dataset.f, n = 0;
      cards.forEach(function (c) { var show = f === 'all' || c.dataset.ind === f; c.classList.toggle('hide', !show); if (show && !RM && c.animate) c.animate([{ opacity: 0, transform: 'translateY(30px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: n++ * 90, easing: 'cubic-bezier(.2,.9,.2,1)', fill: 'backwards' }); });
    });
  });
})();
