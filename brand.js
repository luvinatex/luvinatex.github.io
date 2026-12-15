/* LUVINA motion (rules in .github/DESIGN.md). Everything here stops for prefers-reduced-motion. */
(function(){
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var AR = (document.documentElement.lang||'ar').indexOf('ar')===0;

  /* 1. First picture: a sheer tulle net drawn over it that ripples with the scroll,
        and the picture opens from a framed card to full width. Plus three blueprint labels. */
  function hero(){
    var m=document.querySelector('main>section.mod:first-child .hero-media');
    if(!m)return;
    var labels=AR?['تل سويسري · Since 2001','عرض ١٦٠ سم و٣ متر','١٠٠ لون']:['Swiss tulle · Since 2001','160 cm & 3 m wide','100 colours'];
    ['a','b','c'].forEach(function(k,i){var s=document.createElement('span');s.className='lv-bp '+k;s.setAttribute('aria-hidden','true');var it=document.createElement('i');it.textContent=labels[i];s.appendChild(it);m.appendChild(s);});
    var c=document.createElement('canvas');c.className='lv-veil';c.setAttribute('aria-hidden','true');c.style.inset='0 0 auto';c.style.height='62%';c.style.width='100%';m.appendChild(c);
    var x=c.getContext('2d'),W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2);
    function size(){W=m.clientWidth;H=Math.round(m.clientHeight*.62);c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
    function draw(ph){
      x.clearRect(0,0,W,H);x.beginPath();
      var tw=10,th=17,A=2.4;
      function P(px,py){var dx=A*Math.sin(py*.035+ph),dy=A*.7*Math.sin(px*.022+ph*.8);return[px+dx,py+dy];}
      for(var ty=-th;ty<H+th;ty+=th){for(var tx=-tw;tx<W+tw;tx+=tw){
        var o=[[5,0],[10,2.83],[10,8.5],[5,11.33],[0,8.5],[0,2.83]],q=P(tx+o[0][0],ty+o[0][1]);x.moveTo(q[0],q[1]);
        for(var i=1;i<=6;i++){var r=o[i%6];q=P(tx+r[0],ty+r[1]);x.lineTo(q[0],q[1]);}
        q=P(tx+5,ty+11.33);x.moveTo(q[0],q[1]);q=P(tx+5,ty+17);x.lineTo(q[0],q[1]);
      }}
      x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=.6;x.stroke();
    }
    size();
    var vh=window.innerHeight||800,t=false;
    function f(){t=false;var y=window.scrollY||0,p=Math.min(Math.max(y/(vh*.55),0),1);
      m.style.setProperty('--p',p.toFixed(3));
      c.style.transform='translate3d(0,'+(-Math.min(y,900)*.12).toFixed(1)+'px,0)';
      c.style.opacity=(.34-Math.min(y/2400,.22)).toFixed(3);
      if(y<1400)draw(y*.012);}
    /* Real tulle film over the still: only with motion allowed and a decent connection */
    var v=m.querySelector('video.hero-film');
    if(v&&!RM){var cn=navigator.connection||{};
      if(!(cn.saveData||/(^|-)2g$|3g/.test(cn.effectiveType||''))){
        v.muted=true;v.src=(window.matchMedia&&matchMedia('(max-width:700px)').matches&&v.dataset.srcM)||v.dataset.src;
        v.addEventListener('playing',function(){m.classList.add('film-on');},{once:true});
        var pl=function(){var q=v.play();if(q&&q.catch)q.catch(function(){});};pl();
        if('IntersectionObserver' in window)new IntersectionObserver(function(es){es[0].isIntersecting?pl():v.pause();}).observe(m);
      }}
    if(RM){draw(0);return;}
    window.addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(f);}},{passive:true});
    window.addEventListener('resize',function(){vh=window.innerHeight||800;size();f();});
    f();
  }

  /* 2. Product pictures open like a curtain as they scroll into view */
  function curtains(){
    if(RM||!('IntersectionObserver' in window))return;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -10% 0px'});
    var vh=window.innerHeight||800;
    document.querySelectorAll('.kind .ph').forEach(function(el){if(el.getBoundingClientRect().top<vh)return;el.classList.add('lv-cur');io.observe(el);});
    setTimeout(function(){document.querySelectorAll('.lv-cur').forEach(function(el){el.classList.add('in');});},4000);
  }

  function run(){hero();curtains();}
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
