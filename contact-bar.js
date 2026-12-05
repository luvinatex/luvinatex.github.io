/* Luvina top contact strip: counts calls and WhatsApp taps as contacts (the strip itself is static HTML).
   Also puts one fixed "order now" button on each Arabic product page, opening the order steps with that product already chosen. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('#lvt a[data-lvt]') : null;
    if (!a) return;
    var k = a.getAttribute('data-lvt');
    try { window.fbq && fbq('track', 'Contact', { content_name: k === 'call' ? 'call' : 'top_strip_' + k, content_category: 'top_strip' }); } catch (x) {}
    try { window.gtag && gtag('event', k === 'call' ? 'click_to_call' : 'top_strip_' + k, { page: location.pathname }); } catch (x) {}
    try { window.clarity && clarity('event', k === 'call' ? 'call_click' : 'top_strip_' + k); } catch (x) {}
  }, true);
})();

(function () {
  if (document.documentElement.lang === 'en') return; // the order steps are Arabic only for now
  var MAP = { '/corsage-tulle/': 'cors', '/stretch-tulle/': 'strc', '/lace/': 'lace', '/ombre/': 'omb' };
  var id = MAP[location.pathname.replace(/index\.html$/, '')];
  if (!id || document.getElementById('lvo')) return;
  function mount() {
    var b = document.createElement('div');
    b.id = 'lvo';
    b.innerHTML = '<a href="/start/?p=' + id + '" data-lvo="1">اطلب الآن</a>';
    document.body.appendChild(b);
    b.addEventListener('click', function () {
      try { window.gtag && gtag('event', 'order_start', { product: id, page: location.pathname }); } catch (x) {}
      try { window.fbq && fbq('track', 'InitiateCheckout', { content_name: id }); } catch (x) {}
    });
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
