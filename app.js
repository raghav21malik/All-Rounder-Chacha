(function () {
'use strict';
var S = window.SHOP, POP = window.POPULAR || [], OFF = S.muttonOff || 0;
var $ = function (id) { return document.getElementById(id); };
var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
var cats = [], items = [], cart = {}, tab = 'All', query = '', lastFocus = null;

/* ---------- parse menu ---------- */
try {
  window.MENU_TEXT.trim().split('\n').forEach(function (l) {
    l = l.trim(); if (!l) return;
    if (l[0] === '#') { cats.push({ name: l.replace(/^#\s*/, ''), its: [] }); return; }
    var p = l.split('|'), it = { id: items.length, name: p[0], prices: p.slice(1).map(Number), mutton: /mutton/i.test(p[0]) };
    if (!it.prices.length || it.prices.some(isNaN) || !cats.length) throw new Error('Bad menu line: ' + l);
    items.push(it); cats[cats.length - 1].its.push(it);
  });
} catch (e) {
  console.error(e);
  $('menu').innerHTML = '<p class="none">The menu could not load. Please call us to order.</p>';
}

var eff = function (it, v) { return it.prices[v] - (it.mutton ? OFF : 0); };
var lab = function (it, v) { return it.prices.length > 1 ? (+v ? 'Full' : 'Half') : ''; };
var slug = function (s) { return s.split(' (')[0].toLowerCase().replace(/[^a-z]+/g, '-'); };
var plain = function (s) { return s.replace(/ \(.*\)/, ''); };

function totals() {
  var n = 0, sub = 0, disc = 0;
  for (var k in cart) { var a = k.split('_'), it = items[a[0]], q = cart[k]; n += q; sub += it.prices[a[1]] * q; if (it.mutton) disc += OFF * q; }
  return { n: n, sub: sub, disc: disc, total: sub - disc };
}

/* ---------- render ---------- */
function opt(it, v) {
  var k = it.id + '_' + v, n = cart[k] || 0, e = eff(it, v), l = lab(it, v), nm = esc(it.name + (l ? ' ' + l : ''));
  var pr = it.mutton ? '<s>₹' + it.prices[v] + '</s><b>₹' + e + '</b>' : '<b>₹' + e + '</b>';
  var c = n
    ? '<span class="qty"><button data-k="' + k + '" data-d="-1" aria-label="Remove one ' + nm + '">−</button><span aria-label="' + n + ' in cart">' + n + '</span><button data-k="' + k + '" data-d="1" aria-label="Add one more ' + nm + '">+</button></span>'
    : '<button class="add" data-k="' + k + '" data-d="1" aria-label="Add ' + nm + ' for ₹' + e + '">+ Add</button>';
  return '<div class="opt">' + (l ? '<em>' + l + '</em>' : '') + '<span class="pr">' + pr + '</span>' + c + '</div>';
}
var tagHtml = function (it) { return it.mutton && OFF ? '<span class="tag">₹' + OFF + ' OFF</span>' : ''; };

function renderMenu() {
  var shown = 0, h = '';
  cats.forEach(function (c) {
    if (tab !== 'All' && tab !== c.name) return;
    var L = c.its.filter(function (it) { return it.name.toLowerCase().indexOf(query) >= 0; });
    if (!L.length) return; shown += L.length;
    var note = (c.name.match(/\((.*)\)/) || [])[1] || '';
    h += '<section class="sec" id="' + slug(c.name) + '"><h2>' + plain(c.name) + '<span>' + note + '</span></h2><div class="grid">' +
      L.map(function (it) { return '<article class="item"><div class="nm">' + esc(it.name) + tagHtml(it) + '</div><div class="opts">' + it.prices.map(function (_, v) { return opt(it, v); }).join('') + '</div></article>'; }).join('') +
      '</div></section>';
  });
  $('menu').innerHTML = h || '<p class="none">No dishes found. Try another word.</p>';
  $('sum').textContent = items.length ? 'Showing ' + shown + ' of ' + items.length + ' dishes' : '';
  $('popular').hidden = !!query || tab !== 'All';
}
function renderPop() {
  var h = '';
  POP.forEach(function (p) {
    var it = items.filter(function (x) { return x.name === p.name; })[0]; if (!it) return;
    var top = p.img ? '<img src="' + p.img + '" alt="' + esc(it.name) + '" loading="lazy" width="440" height="320">' : '<div class="pop-ph" aria-hidden="true">' + (p.emoji || '🍽️') + '</div>';
    h += '<article class="pop">' + top + '<div class="pop-b"><h3>' + esc(it.name) + tagHtml(it) + '</h3><div class="opts">' + it.prices.map(function (_, v) { return opt(it, v); }).join('') + '</div></div></article>';
  });
  $('popGrid').innerHTML = h; $('popular').style.display = h ? '' : 'none';
}
function renderTabs() {
  $('tabs').innerHTML = ['All'].concat(cats.map(function (c) { return c.name; })).map(function (t) {
    return '<button class="tab" data-t="' + esc(t) + '" aria-pressed="' + (t === tab) + '">' + esc(plain(t)) + '</button>';
  }).join('');
}

function trustHtml() {
  var r = [];
  if (S.address) r.push(['📍', 'Shop address', S.mapUrl ? '<a href="' + esc(S.mapUrl) + '" target="_blank" rel="noopener">' + esc(S.address) + '</a>' : esc(S.address)]);
  if (S.deliveryArea) r.push(['🛵', 'Delivery area', esc(S.deliveryArea)]);
  if (S.eta) r.push(['⏱️', 'Approx. delivery time', esc(S.eta)]);
  if (S.minOrder) r.push(['🧾', 'Minimum delivery order', '₹' + S.minOrder]);
  if (S.fssai) r.push(['🧼', 'FSSAI licence', esc(S.fssai)]);
  r.push(['💳', 'Payment', 'Pay by UPI (scan the QR, then attach the screenshot in WhatsApp) or choose Cash.']);
  if (S.cancelNote) r.push(['↩️', 'Changes & cancellation', esc(S.cancelNote)]);
  return '<details class="trust" open><summary>Delivery &amp; payment info</summary><ul>' + r.map(function (x) { return '<li><span aria-hidden="true">' + x[0] + '</span><span><b>' + x[1] + ':</b> ' + x[2] + '</span></li>'; }).join('') + '</ul></details>';
}
function payHtml(total) {
  var up = 'upi://pay?pa=' + S.upi + '&pn=' + encodeURIComponent(S.payee) + '&cu=INR' + (total ? '&am=' + total : '') + '&tn=' + encodeURIComponent('All Rounder Chacha order');
  return '<h3>Pay by UPI</h3><p>Scan this QR with any UPI app' + (total ? ' and pay <b>₹' + total + '</b>' : '') + ', then attach the payment screenshot in the WhatsApp chat.</p><img src="assets/qr.png" alt="UPI payment QR code" width="340" height="340"><div class="upi">' + esc(S.upi) + '<button type="button" class="mini" data-copy="1">Copy</button></div><p>Name: ' + esc(S.payee) + '</p><p><a class="mini" href="' + up + '">Open UPI app (phone)</a></p>';
}

function renderCart() {
  var t = totals(), h = '';
  for (var k in cart) {
    var a = k.split('_'), it = items[a[0]], q = cart[k], l = lab(it, a[1]), nm = esc(it.name + (l ? ' (' + l + ')' : ''));
    h += '<div class="row"><div><b>' + nm + '</b><small>₹' + eff(it, a[1]) + ' × ' + q + ' = ₹' + eff(it, a[1]) * q + '</small></div><span class="qty"><button data-k="' + k + '" data-d="-1" aria-label="Remove one ' + nm + '">−</button><span>' + q + '</span><button data-k="' + k + '" data-d="1" aria-label="Add one more ' + nm + '">+</button></span></div>';
  }
  $('rows').innerHTML = h || '<p class="none">Your cart is empty. Add dishes from the menu, or type cigarettes / cold drinks below.</p>';
  $('ts').textContent = '₹' + t.sub; $('td').textContent = '-₹' + t.disc; $('tdr').style.display = t.disc ? 'flex' : 'none'; $('tt').textContent = '₹' + t.total;
  $('dCount').textContent = t.n ? '(' + t.n + (t.n > 1 ? ' items)' : ' item)') : '';
  $('hc').textContent = t.n; $('bn').textContent = t.n; $('bt').textContent = '₹' + t.total; $('bar').classList.toggle('on', t.n > 0);
  $('topCart').setAttribute('aria-label', 'Open cart, ' + t.n + ' items');
  $('payBox').innerHTML = payHtml(t.total);
  $('shot').style.display = $('cpay').value === 'Pay by UPI' ? '' : 'none';
  updateCta();
}
function hasExtras() { return !!($('csmoke').value.trim() || $('cdrink').value.trim()); }
function updateCta() {
  var t = totals(), b = $('send');
  b.textContent = t.n ? 'Place ₹' + t.total + ' Order on WhatsApp' : (hasExtras() ? 'Send Request on WhatsApp' : 'Add items to order');
  b.disabled = !t.n && !hasExtras();
}

/* ---------- cart actions ---------- */
var toastTimer;
function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('on'); }, 1500); }
function change(k, d, container) {
  var a = k.split('_'), it = items[a[0]], l = lab(it, a[1]);
  cart[k] = Math.max(0, (cart[k] || 0) + d); if (!cart[k]) delete cart[k];
  renderMenu(); renderPop(); renderCart();
  var t = totals(), nm = it.name + (l ? ' (' + l + ')' : '');
  var msg = (d > 0 ? nm + ' added' : nm + ' removed') + '. ' + t.n + ' items, total ₹' + t.total;
  $('live').textContent = msg;
  if (d > 0 && !$('drawer').classList.contains('on')) { toast('Added: ' + nm); }
  var c = $('topCart'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  if (container) { var el = container.querySelector('[data-k="' + k + '"][data-d="1"]') || container.querySelector('[data-k="' + k + '"]'); if (el) el.focus(); }
}

/* ---------- drawer: dialog semantics, focus trap, Escape ---------- */
var bg = ['topbar', 'main', 'bar'];
function focusables() { return Array.prototype.filter.call($('drawer').querySelectorAll('a[href],button:not([disabled]),input,select,textarea,summary'), function (e) { return e.offsetParent !== null; }); }
function openCart(focusId) {
  lastFocus = document.activeElement; renderCart();
  $('shade').classList.add('on'); $('drawer').classList.add('on'); $('drawer').setAttribute('aria-hidden', 'false');
  bg.forEach(function (id) { var e = $(id); if (e) e.setAttribute('inert', ''); });
  document.body.style.overflow = 'hidden';
  setTimeout(function () { ($(focusId) || $('close')).focus(); }, 60);
}
function closeCart() {
  $('shade').classList.remove('on'); $('drawer').classList.remove('on'); $('drawer').setAttribute('aria-hidden', 'true');
  bg.forEach(function (id) { var e = $(id); if (e) e.removeAttribute('inert'); });
  document.body.style.overflow = '';
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); else $('topCart').focus();
}
document.addEventListener('keydown', function (e) {
  if (!$('drawer').classList.contains('on')) return;
  if (e.key === 'Escape') { e.preventDefault(); closeCart(); return; }
  if (e.key !== 'Tab') return;
  var f = focusables(); if (!f.length) return;
  var first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  else if (!$('drawer').contains(document.activeElement)) { e.preventDefault(); first.focus(); }
});

/* ---------- checkout ---------- */
function fieldErr(id, msg) {
  var el = $(id), er = $('e-' + id); if (!er) return;
  er.textContent = msg || ''; if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
}
function message() {
  var t = totals(), L = ['*New order - All Rounder Chacha*', ''];
  for (var k in cart) { var a = k.split('_'), it = items[a[0]], q = cart[k], l = lab(it, a[1]); L.push('• ' + it.name + (l ? ' (' + l + ')' : '') + ' x ' + q + ' = ₹' + eff(it, a[1]) * q); }
  if (t.n) { L.push('', 'Subtotal: ₹' + t.sub); if (t.disc) L.push('Mutton discount: -₹' + t.disc); L.push('*Total: ₹' + t.total + '*'); }
  L.push('', 'Type: ' + $('cmode').value, 'Payment: ' + $('cpay').value, 'Name: ' + $('cname').value.trim());
  if ($('cmode').value === 'Delivery') L.push('Address: ' + $('caddr').value.trim());
  if ($('cnote').value.trim()) L.push('Note: ' + $('cnote').value.trim());
  if ($('csmoke').value.trim()) L.push('', 'Cigarettes: ' + $('csmoke').value.trim());
  if ($('cdrink').value.trim()) L.push('', 'Cold drinks: ' + $('cdrink').value.trim());
  if (hasExtras()) L.push('(Please confirm price for these)');
  if ($('cpay').value === 'Pay by UPI') L.push('', 'Please attach the payment screenshot in this chat.');
  return L.join('\n');
}
function send() {
  var t = totals(), e = $('err'), bad = null; e.textContent = '';
  fieldErr('cname', ''); fieldErr('caddr', '');
  if (!t.n && !hasExtras()) { e.textContent = 'Please add a dish, or type cigarettes / cold drinks.'; return; }
  if (!$('cname').value.trim()) { fieldErr('cname', 'Please enter your name.'); bad = bad || $('cname'); }
  var delivery = $('cmode').value === 'Delivery';
  if (delivery && !$('caddr').value.trim()) { fieldErr('caddr', 'Please enter your delivery address.'); bad = bad || $('caddr'); }
  if (delivery && S.minOrder && t.n && t.total < S.minOrder) { e.textContent = 'Minimum delivery order is ₹' + S.minOrder + '. Add ₹' + (S.minOrder - t.total) + ' more, or choose Takeaway.'; return; }
  if (bad) { e.textContent = 'Please fix the highlighted field.'; bad.focus(); return; }
  try {
    if ($('cremember').checked) { localStorage.setItem('arc_name', $('cname').value); localStorage.setItem('arc_addr', $('caddr').value); localStorage.setItem('arc_rem', '1'); }
    else { localStorage.removeItem('arc_name'); localStorage.removeItem('arc_addr'); localStorage.removeItem('arc_rem'); }
  } catch (x) {}
  var url = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(message());
  var w = null; try { w = window.open(url, '_blank', 'noopener'); } catch (x) {}
  if (!w) location.href = url;
}

/* ---------- events ---------- */
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-k]');
  if (b) { change(b.dataset.k, +b.dataset.d, b.closest('#popGrid,#menu,#rows')); return; }
  var t = e.target.closest('[data-t]');
  if (t) { tab = t.dataset.t; renderTabs(); renderMenu(); return; }
  var c = e.target.closest('[data-copy]');
  if (c) {
    var done = function () { c.textContent = 'Copied'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(S.upi).then(done, function () { prompt('UPI ID:', S.upi); });
    else prompt('UPI ID:', S.upi);
  }
});
$('q').addEventListener('input', function (e) { query = e.target.value.toLowerCase().trim(); renderMenu(); });
$('topCart').onclick = $('barBtn').onclick = function () { openCart(); };
$('close').onclick = $('shade').onclick = closeCart;
$('send').onclick = send;
$('cmode').onchange = function () { $('addrWrap').style.display = $('cmode').value === 'Delivery' ? '' : 'none'; if ($('cmode').value !== 'Delivery') fieldErr('caddr', ''); };
$('cpay').onchange = function () { $('shot').style.display = $('cpay').value === 'Pay by UPI' ? '' : 'none'; };
['cname', 'caddr'].forEach(function (id) { $(id).addEventListener('input', function () { fieldErr(id, ''); $('err').textContent = ''; }); });
['csmoke', 'cdrink'].forEach(function (id) { $(id).addEventListener('input', updateCta); });
$('forget').onclick = function () { try { localStorage.removeItem('arc_name'); localStorage.removeItem('arc_addr'); localStorage.removeItem('arc_rem'); } catch (x) {} $('cname').value = ''; $('caddr').value = ''; $('cremember').checked = false; toast('Saved details cleared'); };
$('orderNow').addEventListener('click', function (e) { var target = $('popular').hidden || $('popular').style.display === 'none' ? $('menu') : $('popular'); e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); });

/* ---------- init ---------- */
try { if (localStorage.getItem('arc_rem')) { $('cname').value = localStorage.getItem('arc_name') || ''; $('caddr').value = localStorage.getItem('arc_addr') || ''; $('cremember').checked = true; } } catch (x) {}
var chips = ['<span class="chip">🛵 24×7 delivery</span>'];
if (S.deliveryArea) chips.push('<span class="chip">📍 ' + esc(S.deliveryArea) + '</span>');
if (S.eta) chips.push('<span class="chip">⏱️ ' + esc(S.eta) + '</span>');
chips.push('<a class="chip" href="https://wa.me/' + S.whatsapp + '" target="_blank" rel="noopener">💬 Order on WhatsApp</a>');
$('heroChips').innerHTML = chips.join('');
$('callNow').href = 'tel:' + S.callNumbers[0];
$('footCalls').textContent = S.callNumbers.map(function (n) { return n.replace('+91', ''); }).join(' · ');
var tr = trustHtml(); $('trustBox').innerHTML = tr; $('trustFoot').innerHTML = tr.replace(' open>', '>');
$('payFoot').innerHTML = payHtml(0);
renderTabs(); renderMenu(); renderPop(); renderCart();
})();
