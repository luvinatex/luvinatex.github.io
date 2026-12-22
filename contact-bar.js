/* Luvina top contact strip: counts call and WhatsApp taps (the strip itself is static HTML).
   The WhatsApp button opens WhatsApp directly. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('#lvt a[data-lvt]') : null;
    if (!a) return;
    var k = a.getAttribute('data-lvt') === 'call' ? 'call' : 'whatsapp';
    try { if (k === 'call' || /wa\.me/.test(a.href)) window.fbq && fbq('track', 'Contact', { content_name: k, content_category: 'top_strip' }); } catch (x) {}
    try { window.gtag && gtag('event', 'top_strip_' + k, { page: location.pathname }); } catch (x) {}
    try { window.clarity && clarity('event', 'top_strip_' + k); } catch (x) {}
  }, true);
})();
