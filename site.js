// ---- Config: edit these lines ----
var BOOKING_URL = '';   // paste a calendar link (e.g. Calendly) to replace the email button for partners
var DATA_ROOM_URL = ''; // paste your access-code platform address; "Request access" links appear when set
var EMAIL = 'lance@wearejaldo.com';
// -----------------------------------

function $(s) { return document.querySelector(s); }
function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
function mail(subject) { return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject); }

// Calls to action
$$('.cta').forEach(function (a) {
  var kind = a.getAttribute('data-cta');
  if (kind === 'investor') a.href = mail('Investor conversation');
  else if (kind === 'docs') a.href = mail('Document request');
  else a.href = BOOKING_URL || mail('Workflow session');
});
$$('.dataroom').forEach(function (a) {
  if (DATA_ROOM_URL) { a.href = DATA_ROOM_URL; a.hidden = false; } else { a.hidden = true; }
});

// Generic tab groups: buttons with data-tabgroup="x" data-tab="y" show panels data-panelgroup="x" data-panel="y"
function initTabs(group) {
  var btns = $$('[data-tabgroup="' + group + '"]');
  var panels = $$('[data-panelgroup="' + group + '"]');
  if (!btns.length) return;
  function show(name) {
    btns.forEach(function (b) {
      var on = b.getAttribute('data-tab') === name;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-tab')); }); });
  show(btns[0].getAttribute('data-tab'));
}
['walk', 'sector'].forEach(initTabs);

// Illustrative Travel licence scenarios: hotels x A$1,500 x 12
var sel = $('#hotelCount');
if (sel) {
  var out = $('#arrOut');
  var fmt = function (n) { return 'A$' + n.toLocaleString('en-AU'); };
  var upd = function () { out.textContent = fmt(parseInt(sel.value, 10) * 1500 * 12); };
  sel.addEventListener('change', upd);
  upd();
}
