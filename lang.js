/* LUVINA: the AR | EN switch moves between the Arabic page and its English URL */
(function () {
  function alt(l) { var e = document.querySelector('link[rel="alternate"][hreflang="' + l + '"]'); return e && e.href; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.lang button[data-lang]'); if (!b) return;
    var l = b.getAttribute('data-lang'), cur = document.documentElement.lang === 'en' ? 'en' : 'ar', u = alt(l);
    if (!u || l === cur) return;
    e.preventDefault(); e.stopImmediatePropagation();
    try { localStorage.setItem('lv-lang', l); } catch (x) {}
    location.href = u + location.hash;
  }, true);
})();
