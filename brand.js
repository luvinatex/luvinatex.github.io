/* LUVINA: the one motion on the site. A sheer tulle net over the first picture drifts gently on scroll.
   Off for people who ask for reduced motion. */
(function(){
  function run(){
    var m=document.querySelector('main>section.mod:first-child .hero-media');
    if(!m)return;
    var v=document.createElement('div');v.className='lv-veil';v.setAttribute('aria-hidden','true');m.appendChild(v);
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var t=false;
    function f(){t=false;var y=Math.min(window.scrollY||0,900);v.style.transform='translate3d(0,'+(-y*.14).toFixed(1)+'px,0) scale('+(1+y/6000).toFixed(4)+')';v.style.opacity=(.32-Math.min(y/2400,.2)).toFixed(3);}
    window.addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(f);}},{passive:true});f();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* Tap ripple on buttons: soft feedback where the finger lands; off for reduced motion */
(function(){
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var sel='.pill,.btn,.cta';
  document.addEventListener('pointerdown',function(e){
    var b=e.target.closest&&e.target.closest(sel); if(!b) return;
    b.classList.add('lv-rip');
    var r=b.getBoundingClientRect(), d=Math.max(r.width,r.height)*2.2, s=document.createElement('span');
    s.className='lv-rip-dot'; s.setAttribute('aria-hidden','true');
    s.style.width=s.style.height=d+'px'; s.style.left=(e.clientX-r.left-d/2)+'px'; s.style.top=(e.clientY-r.top-d/2)+'px';
    b.appendChild(s); setTimeout(function(){s.remove();},700);
  },{passive:true});
})();
