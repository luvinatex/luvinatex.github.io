/* LUVINA pages: filter, choose colours, order on WhatsApp. Every link works without this file too. */
(function () {
  var d = document, EN = d.documentElement.lang === 'en';
  var $ = function (s) { return d.querySelector(s); }, all = function (s) { return [].slice.call(d.querySelectorAll(s)); };

  /* Visitor numbers run on the real site only, so local previews are never counted */
  if (/(^|\.)luvinatex\.com$/.test(location.hostname)) {
    var s = d.createElement('script'); s.src = '/analytics.js'; s.defer = true; d.head.appendChild(s);
    /* The Meta pixel the site already used on some pages, now on all of them */
    if (!window.fbq) {
      var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      var f = d.createElement('script'); f.async = true; f.src = 'https://connect.facebook.net/en_US/fbevents.js'; d.head.appendChild(f);
      fbq('init', '1497584932184983'); fbq('track', 'PageView');
    }
  }
  /* Count every WhatsApp and Call click (analytics.js already counts WhatsApp for Google Analytics) */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href*="wa.me"]'); if (!a) return;
    var call = a.getAttribute('href').indexOf('tel:') === 0;
    try { window.fbq && fbq('track', 'Contact', { content_name: call ? 'call' : 'whatsapp', content_category: location.pathname }); } catch (x) {}
    if (!call) return;
    try { window.gtag && gtag('event', 'call_click', { page: location.pathname }); } catch (x) {}
    try { window.clarity && clarity('event', 'call_click'); } catch (x) {}
  }, true);

  /* The "type" box moves between the product pages */
  var type = $('#fType');
  if (type) type.addEventListener('change', function () { if (type.value) location.href = type.value; });

  var grid = $('.grid'); if (!grid) return;
  var cards = all('.card'), filters = all('select[data-k]'), use = $('#fUse');
  var count = $('.filter .n'), more = $('.all-btn:not(.keep)'), pick = $('.pick'), none = $('.none');
  var WA = 'https://wa.me/201270455444?text=';
  var links = all('a[data-wa]').map(function (a) { return { a: a, t: new URL(a.href).searchParams.get('text') }; });

  function withUse(t) {
    var u = use && use.value ? use.options[use.selectedIndex].text : '';
    return u ? t + '\n' + (EN ? 'Use: ' : 'الاستخدام: ') + u : t;
  }
  function many(n) {
    if (EN) return n + (n === 1 ? ' colour' : ' colours');
    return n === 1 ? 'لون واحد' : n === 2 ? 'لونين' : n <= 10 ? n + ' ألوان' : n + ' لون';
  }
  function chosen() { return cards.filter(function (c) { var b = c.querySelector('button.pic'); return b && b.getAttribute('aria-pressed') === 'true'; }); }

  function paintPick() {
    if (!pick) return;
    var c = chosen(); pick.hidden = !c.length; if (!c.length) return;
    pick.querySelector('b').textContent = many(c.length);
    var t = (EN ? 'Hello LUVINA 👋\nI would like to order corsage tulle.\nColours:\n' : 'أهلاً لوفينا 👋\nعايز أطلب تل كورساجات.\nالألوان:\n') +
      c.map(function (x) { return '- ' + x.dataset.name; }).join('\n') + (EN ? '\nWidth:\nRolls of each:' : '\nالعرض:\nعدد الأتواب من كل لون:');
    pick.querySelector('a').href = WA + encodeURIComponent(withUse(t));
  }
  function apply() {
    var wide = use && use.value === 'wide', on = wide, n = 0;
    cards.forEach(function (c) {
      var ok = !wide || (c.dataset.w || '').indexOf('3') > -1;
      filters.forEach(function (f) { if (f.value) { on = true; if ((' ' + (c.dataset[f.dataset.k] || '') + ' ').indexOf(' ' + f.value + ' ') < 0) ok = false; } });
      c.hidden = !ok; if (ok) n++;
    });
    if (on) grid.classList.add('all'); else if (!grid.dataset.open) grid.classList.remove('all');
    if (more) more.hidden = grid.classList.contains('all');
    if (count) count.textContent = many(n);
    if (none) none.hidden = n > 0;
    if (use) links.forEach(function (l) { l.a.href = WA + encodeURIComponent(withUse(l.t)); });
    paintPick();
  }

  filters.forEach(function (f) { f.addEventListener('change', apply); });
  if (use) use.addEventListener('change', apply);
  var moreBtn = more && more.querySelector('button');
  if (moreBtn) moreBtn.addEventListener('click', function () { grid.dataset.open = '1'; grid.classList.add('all'); more.hidden = true; });
  if (pick) {
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('button.pic'); if (!b) return;
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); paintPick();
    });
    pick.querySelector('.clr').addEventListener('click', function () {
      chosen().forEach(function (c) { c.querySelector('button.pic').setAttribute('aria-pressed', 'false'); }); paintPick();
    });
  }
  /* A link such as /corsage-tulle/#f=red or #use=wide opens the page already filtered */
  function fromHash() {
    var m = /^#(\w+)=([\w-]+)$/.exec(location.hash); if (!m) return;
    var el = m[1] === 'use' ? use : filters.filter(function (f) { return f.dataset.k === m[1]; })[0];
    if (el && [].some.call(el.options, function (o) { return o.value === m[2]; })) el.value = m[2];
  }
  /* Coming back with the browser's back button can restore old choices: start clean */
  window.addEventListener('pageshow', function () {
    if (type) { var k = 0; [].forEach.call(type.options, function (o, i) { if (o.defaultSelected) k = i; }); type.selectedIndex = k; }
    fromHash(); apply();
  });
  fromHash(); apply();
})();
