/* Luvina gentle reveal: sections below the first screen fade up once as they scroll into view.
   Same timing as the home page. Off for people who ask for reduced motion, and without IntersectionObserver. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var st = document.createElement('style');
  st.textContent = '.lv-rv{opacity:.001;transform:translateY(24px);transition:opacity 1s cubic-bezier(.28,.11,.32,1),transform 1s cubic-bezier(.28,.11,.32,1)}.lv-rv.in{opacity:1;transform:none}@media print{.lv-rv{opacity:1!important;transform:none!important}}';
  document.head.appendChild(st);
  function run() {
    var els = document.querySelectorAll('main > section, main > article > section, main > .wrap > section');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    var vh = window.innerHeight || 800;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.getBoundingClientRect().top < vh) continue; /* already on screen: leave it as it is */
      el.classList.add('lv-rv');
      io.observe(el);
    }
    /* safety net, as on the home page: show everything after 2.5 s even if the observer never fires */
    setTimeout(function () { var r = document.querySelectorAll('.lv-rv'); for (var j = 0; j < r.length; j++) r[j].classList.add('in'); }, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
