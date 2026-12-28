(function(){
  var THEMES={light:{'--bg':'#f7f5f1','--fg':'#1a1a1a','--mut':'#5c5a56','--line':'#d8d4cc'},
              dark:{'--bg':'#141210','--fg':'#f2eee6','--mut':'#9d978c','--line':'#34302b'},
              stone:{'--bg':'#e6e1d8','--fg':'#1a1a1a','--mut':'#5c5a56','--line':'#cbc4b8'}};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var home=document.getElementById('view-home'), wed=document.getElementById('view-wedding'); if(!wed){wed=document.createElement('main');wed.hidden=true;}
  var loader=document.getElementById('loader');
  var view='home', ctx=null, lenis=null;


  // film: pause control, and play only while on screen
  (function(){var v=document.getElementById('buildFilm'),b=document.getElementById('filmBtn');if(!v||!b)return;var user=false;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();user=true;b.textContent='Play';b.setAttribute('aria-pressed','true');}
    b.addEventListener('click',function(){if(v.paused){v.play();user=false;b.textContent='Pause';b.setAttribute('aria-pressed','false');}else{v.pause();user=true;b.textContent='Play';b.setAttribute('aria-pressed','true');}});
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(user)return;if(e.isIntersecting){var p=v.play();p&&p.catch&&p.catch(function(){});}else v.pause();});},{threshold:.25}).observe(v);}
  })();
  (function(){var v=document.getElementById('seasonFilm'),b=document.getElementById('seasonBtn');if(!v||!b)return;var user=false;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();user=true;b.textContent='Play';b.setAttribute('aria-pressed','true');}
    b.addEventListener('click',function(){if(v.paused){v.play();user=false;b.textContent='Pause';b.setAttribute('aria-pressed','false');}else{v.pause();user=true;b.textContent='Play';b.setAttribute('aria-pressed','true');}});
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(user)return;if(e.isIntersecting){var p=v.play();p&&p.catch&&p.catch(function(){});}else v.pause();});},{threshold:.25}).observe(v);}
  })();
  (function(){var g=document.getElementById('gGrid');if(!g)return;var items=[].slice.call(g.querySelectorAll('.g-item'));
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
      items.forEach(function(a,i){a.style.transitionDelay=((i%4)*90)+'ms';io.observe(a);});}else items.forEach(function(a){a.classList.add('in');});
    var lb=document.getElementById('lb'),img=document.getElementById('lbImg'),cnt=document.getElementById('lbC'),cur=0,last=null;
    function show(i){cur=(i+items.length)%items.length;img.src=items[cur].getAttribute('href');if(cnt)cnt.textContent=(cur+1)+' / '+items.length;}
    function open(i){last=document.activeElement;show(i);lb.hidden=false;document.documentElement.style.overflow='hidden';if(window.__lenis)window.__lenis.stop();document.getElementById('lbX').focus();}
    function close(){lb.hidden=true;img.removeAttribute('src');document.documentElement.style.overflow='';if(window.__lenis)window.__lenis.start();if(last)last.focus();}
    items.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();open(i);});});
    document.getElementById('lbX').addEventListener('click',close);
    document.getElementById('lbP').addEventListener('click',function(){show(cur-1);});
    document.getElementById('lbN').addEventListener('click',function(){show(cur+1);});
    lb.addEventListener('click',function(e){if(e.target===lb)close();});
    document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);});
    var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
    lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1));sx=null;});
  })();
  document.getElementById('meetForm').addEventListener('submit',function(e){e.preventDefault();
    var g=function(id){return document.getElementById(id).value.trim()};
    var lines=['Hello, I would like to arrange a meeting with DCS Decorations.','','Name: '+g('n'),'Phone: '+g('p')];
    if(g('d'))lines.push('Wedding date: '+g('d')); if(g('c'))lines.push('City: '+g('c'));
    var url='https://wa.me/918976561061?text='+encodeURIComponent(lines.join('\n'));
    document.getElementById('waAgain').href=url;
    window.open(url,'_blank','noopener');
    this.hidden=true;document.getElementById('thanks').hidden=false;});

  function staticMode(){
    loader.style.display='none';
    document.querySelectorAll('.curtain').forEach(function(c){c.style.display='none'});
    var iris=document.getElementById('iris'); if(iris) iris.style.clipPath='none';
    function route(){var h=(location.hash||'').slice(1);var w=h==='wedding';home.hidden=w;wed.hidden=!w;if(w)window.scrollTo(0,0);}
    window.addEventListener('hashchange',route);route();
  }
  if(!window.gsap||!window.ScrollTrigger||reduce){ staticMode(); return; }
  gsap.registerPlugin(ScrollTrigger);

  var touch=window.matchMedia('(pointer: coarse)').matches;
  ScrollTrigger.config({ignoreMobileResize:true});
  if(window.Lenis&&!touch){
    lenis=new Lenis({lerp:.1});window.__lenis=lenis;
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000)});
    gsap.ticker.lagSmoothing(0);
  }
  function scrollTo(target,immediate){
    if(lenis){lenis.scrollTo(target,{immediate:!!immediate,duration:1.4});}
    else if(typeof target==='number'){window.scrollTo(0,target);}
    else{var el=document.querySelector(target);el&&el.scrollIntoView({behavior:immediate?'auto':'smooth'});}
  }

  function splitWords(el){
    if(el.dataset.split)return el.querySelectorAll('.word');
    var text=el.textContent; el.setAttribute('aria-label',text); el.textContent='';
    text.split(' ').forEach(function(w,i,a){var s=document.createElement('span');s.className='word';s.setAttribute('aria-hidden','true');s.textContent=w;el.appendChild(s);if(i<a.length-1)el.appendChild(document.createTextNode(' '));});
    el.dataset.split='1'; return el.querySelectorAll('.word');
  }

  function setTheme(name){gsap.to(document.documentElement,Object.assign({duration:1,ease:'power2.out',overwrite:'auto'},THEMES[name]));}

  function shared(scope){
    var themed=Array.prototype.slice.call(scope.querySelectorAll('[data-theme]'));
    if(scope.dataset&&scope.dataset.theme)themed.unshift(scope);
    themed.forEach(function(s){
      ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onEnter:function(){setTheme(s.dataset.theme)},onEnterBack:function(){setTheme(s.dataset.theme)}});
    });
    // headings and text: a quiet rise
    scope.querySelectorAll('.rise,.fade').forEach(function(el){
      gsap.from(el,{y:36,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}});
    });
    // images: curtain lifts, then a slow settle
    scope.querySelectorAll('.reveal').forEach(function(el){
      var tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 75%'}});
      tl.to(el.querySelector('.curtain'),{scaleY:0,duration:1.4,ease:'expo.inOut'})
        .from(el.querySelector('.in'),{scale:1.25,duration:2.2,ease:'expo.out'},'-=1');
    });
  }

  function buildHome(){
    return gsap.context(function(){
      var mm=gsap.matchMedia();

      gsap.set('#heroBox',{xPercent:-50,yPercent:-50,x:0,y:0});
      // hero: photo opens to full screen, the name quietly fades
      gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'+=110%',scrub:1,pin:true}})
        .to('#heroBox',{width:'100vw',height:'100vh',top:'50%',ease:'power2.inOut'},0)
        .to('#heroScrim',{opacity:1,duration:.5,ease:'power1.out'},0)
        .to('.hero-copy',{color:'#f7f5f1',duration:.06,ease:'none'},.42)
        .to('#giant',{opacity:0,y:-40,duration:.18,ease:'power1.out'},0)
        .to('.scrollcue',{opacity:0,duration:.15},0);

      // founder line fills in as you read it
      var words=splitWords(document.getElementById('houseText'));
      gsap.to(words,{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#houseText',start:'top 80%',end:'bottom 40%',scrub:true}});

      // 1979 counting to today
      var num=document.getElementById('yearsNum'), cap=document.getElementById('yearsCap'), o={v:1979};
      gsap.timeline({scrollTrigger:{trigger:'#years',start:'top top',end:'+=90%',scrub:.6,pin:true,
        onUpdate:function(s){cap.textContent=s.progress>.97?'Today':(s.progress>.02?'Every year since':'Chennai');}}})
        .to(o,{v:2026,ease:'none',onUpdate:function(){num.textContent=Math.round(o.v)}});

      // weddings: sideways on desktop, a plain swipe row on phones
      var track=document.getElementById('track'), cnt=document.getElementById('hzCount');
      mm.add('(min-width: 900px)',function(){
        gsap.to(track,{x:function(){return -(track.scrollWidth-window.innerWidth)},ease:'none',
          scrollTrigger:{trigger:'#weddings',start:'top top',end:function(){return '+='+(track.scrollWidth-window.innerWidth)},scrub:1,pin:true,invalidateOnRefresh:true,
            onUpdate:function(s){var n=track.querySelectorAll('.card').length;var p2=function(x){return (x<10?'0':'')+x};if(cnt)cnt.textContent=p2(Math.min(n,1+Math.floor(s.progress*n)))+' / '+p2(n);}}});
      });

      // register lines written in
      gsap.from('#rows .row',{y:20,opacity:0,stagger:.1,duration:1,ease:'expo.out',scrollTrigger:{trigger:'#rows',start:'top 78%'}});

      // founder portrait opens like a watch dial
      gsap.to('#iris',{clipPath:'circle(75% at 50% 50%)',ease:'none',scrollTrigger:{trigger:'#iris',start:'top 85%',end:'center 45%',scrub:true}});

      shared(home);
      shared(document.getElementById('meet'));
      shared(document.querySelector('footer'));
    });
  }

  function buildWedding(){
    return gsap.context(function(){
      gsap.from('#wTitle',{y:50,opacity:0,duration:1.5,ease:'expo.out',delay:.3});
      gsap.from('#wSub',{y:24,opacity:0,duration:1.3,ease:'expo.out',delay:.6});
      gsap.fromTo('#wHero',{clipPath:'inset(12% 14% 0% 14%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:'#wHero',start:'top 95%',end:'top 15%',scrub:true}});
      gsap.from('#facts div',{y:20,opacity:0,stagger:.08,duration:1,ease:'expo.out',scrollTrigger:{trigger:'#facts',start:'top 82%'}});
      shared(wed);
      shared(document.getElementById('meet'));
      shared(document.querySelector('footer'));
    });
  }

  // the curtain between pages
  var wipe=document.getElementById('wipe'), wipeText=document.getElementById('wipeText'), busy=false;
  function show(next,anchor){
    if(ctx){ctx.revert();ctx=null;}
    home.hidden=next!=='home'; wed.hidden=next!=='wedding'; view=next;
    setTheme('light');
    if(lenis)lenis.scrollTo(0,{immediate:true});else window.scrollTo(0,0);
    ctx=next==='home'?buildHome():buildWedding();
    ScrollTrigger.refresh();
    if(anchor&&anchor!=='top'){requestAnimationFrame(function(){scrollTo('#'+anchor,true)});}
  }
  function go(target){
    var next=target==='wedding'?'wedding':'home';
    if(next===view){ if(target&&target!=='wedding'){scrollTo(target==='top'?0:'#'+target);} return; }
    if(busy)return; busy=true;
    wipeText.textContent=next==='wedding'?'Bride & Groom':'DCS DECORATIONS';
    gsap.timeline({onComplete:function(){busy=false}})
      .set(wipe,{transformOrigin:'50% 100%'})
      .to(wipe,{scaleY:1,duration:.85,ease:'expo.inOut'})
      .fromTo(wipeText,{opacity:0,y:20},{opacity:1,y:0,duration:.5,ease:'expo.out'},'-=.3')
      .add(function(){show(next,target)})
      .to(wipeText,{opacity:0,duration:.35},'+=.2')
      .set(wipe,{transformOrigin:'50% 0%'})
      .to(wipe,{scaleY:0,duration:.95,ease:'expo.inOut'});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="#"]'); if(!a)return;
    e.preventDefault(); go(a.getAttribute('href').slice(1)||'top');
  });

  // first load: the year counter plays once per visit and can be skipped
  var seen=false; try{seen=sessionStorage.getItem('dcs-intro')==='1';}catch(e){}
  var startHash=(location.hash||'').slice(1);
  if(startHash==='wedding'){ loader.style.display='none'; show('wedding'); return; }
  show('home');
  if(seen){ loader.style.display='none'; gsap.from('#heroBox',{scale:.85,opacity:0,duration:1.4,ease:'expo.out'}); return; }
  try{sessionStorage.setItem('dcs-intro','1');}catch(e){}
  if(lenis)lenis.stop();
  var yr=document.getElementById('yr'), o={v:1979};
  gsap.set(loader,{clipPath:'inset(0% 0% 0% 0%)'});
  gsap.set('#heroBox',{scale:.6,opacity:0});
  gsap.set('#giant',{opacity:0,y:30});
  var intro=gsap.timeline({onComplete:done})
    .from(yr,{yPercent:30,opacity:0,duration:.6,ease:'expo.out'})
    .to(o,{v:2026,duration:1.3,ease:'power3.inOut',onUpdate:function(){yr.textContent=Math.round(o.v)}},'-=.2')
    .to('#bar2',{width:'100%',duration:1.3,ease:'power3.inOut'},'<')
    .from('#wm',{opacity:0,duration:.6},'<.3')
    .to([yr,'#wm'],{opacity:0,duration:.35},'+=.15')
    .to(loader,{clipPath:'inset(0% 0% 100% 0%)',duration:1,ease:'expo.inOut'})
    .to('#giant',{opacity:1,y:0,duration:1.4,ease:'expo.out'},'-=.5')
    .to('#heroBox',{scale:1,opacity:1,duration:1.4,ease:'expo.out'},'<');
  function done(){loader.style.display='none';if(lenis)lenis.start();ScrollTrigger.refresh();}
  loader.addEventListener('click',function(){intro.progress(1);});
})();
