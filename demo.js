/* Book a demo: day + time pickers and a form with validation. BACKEND hook marked below. */
(function () {
  'use strict';
  var F = window.F, $ = F.$, $$ = F.$$;
  var days = $('#days'), slots = $('#slots'), selDay = null, selSlot = null;
  var D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var list = [], d = new Date(); d.setHours(12, 0, 0, 0);
  while (list.length < 10) { d = new Date(d.getTime() + 864e5); if (d.getDay() !== 0 && d.getDay() !== 6) list.push(new Date(d)); }
  try { $('#tz').textContent = '(' + Intl.DateTimeFormat().resolvedOptions().timeZone + ')'; } catch (e) { /* ignore */ }
  list.forEach(function (x, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'day'; b.setAttribute('aria-pressed', 'false'); b.innerHTML = '<small>' + D[x.getDay()] + '</small><b>' + x.getDate() + '</b><small>' + M[x.getMonth()] + '</small>';
    b.addEventListener('click', function () { selDay = x; $$('.day', days).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); }); drawSlots(x); }); days.appendChild(b);
    if (i === 0) b.click();
  });
  function drawSlots(x) {
    slots.innerHTML = ''; selSlot = null; var seed = x.getDate() * 7 + x.getMonth();
    ['09:00', '09:30', '10:00', '10:30', '11:00', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'].forEach(function (t, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'slot'; b.textContent = t; b.setAttribute('aria-pressed', 'false'); if ((seed + i * 5) % 7 === 0) b.disabled = true;
      b.addEventListener('click', function () { selSlot = t; $$('.slot', slots).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); }); $('#slotErr').style.display = 'none'; }); slots.appendChild(b);
    });
  }
  var form = $('#demoForm'), thanks = $('#thanks');
  function bad(el, on) { el.closest('.field').classList.toggle('bad', on); return on; }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var nm = $('#dn'), em = $('#de'), first = null;
    if (bad(nm, !nm.value.trim())) first = first || nm; if (bad(em, !/^\S+@\S+\.\S+$/.test(em.value.trim()))) first = first || em;
    if (!selSlot) { $('#slotErr').style.display = 'block'; first = first || slots; }
    if (first) { (first.focus ? first : slots.querySelector('.slot')).focus(); return; }
    var data = { name: nm.value.trim(), email: em.value.trim(), company: $('#dc').value.trim(), team: $('#dt').value, date: selDay.toISOString().slice(0, 10), time: selSlot, notes: $('#dm').value.trim() };
    /* BACKEND: POST `data` to your booking endpoint here, then show the confirmation */
    $('#thanksTxt').textContent = data.name + ', you selected ' + D[selDay.getDay()] + ' ' + selDay.getDate() + ' ' + M[selDay.getMonth()] + ' at ' + selSlot + '. A confirmation would be sent to ' + data.email + '.';
    form.style.display = 'none'; thanks.classList.add('show');
  });
  $$('input', form).forEach(function (i) { i.addEventListener('input', function () { i.closest('.field').classList.remove('bad'); }); });
  $('#again').addEventListener('click', function () { thanks.classList.remove('show'); form.style.display = ''; form.reset(); $('.day', days).click(); });
})();
