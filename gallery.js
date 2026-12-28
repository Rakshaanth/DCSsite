(function(){
var app=document.getElementById('app'),BY={};D.forEach(function(e,i){e.i=i;BY[e.slug]=e;});
var TOTAL=D.reduce(function(a,e){return a+e.imgs.length},0);
function src(e,n){return 'img/a/'+e.slug+'/'+n+'.jpg';}
function label(e){return e.name;}
function sub(e){return e.sub;}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}
function trail(){try{return JSON.parse(sessionStorage.getItem('dcs-trail')||'[]')}catch(e){return []}}
function setTrail(t){try{sessionStorage.setItem('dcs-trail',JSON.stringify(t.slice(-6)))}catch(e){}}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -6% 0px'}):null;
function reveal(root){[].forEach.call(root.querySelectorAll('.t'),function(t,i){t.style.transitionDelay=((i%6)*60)+'ms';io?io.observe(t):t.classList.add('in');});}
function tile(e,im,ev,k){return '<a class="t" href="#/e/'+e.slug+'" data-k="'+k+'"'+(ev?' data-ev="1"':'')+'><img src="'+src(e,im[0],1)+'" width="'+im[1]+'" height="'+im[2]+'" alt="'+esc(label(e))+(e.year?', '+e.year:'')+'" loading="lazy" decoding="async">'+(ev?'':'<span class="lab"><b>'+esc(label(e))+'</b></span>')+'</a>';}
var homeN=0;
function cols(){var w=window.innerWidth;return w<=760?3:Math.max(2,Math.min(6,Math.floor((w-6)/206)));}
var rt=null;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(!cur&&cols()!==homeN)home(true);},200);});
function home(instant){
  setTrail([]);
  var list=[],mx=Math.max.apply(null,D.map(function(e){return e.imgs.length}));
  var TOP=['bgr-taj-coromandel','munoth-wedding-itc','saravana-itc-hall','super-saravana-2026','munoth-reception-itc','saravana-itc','kpk-2017','srmcc-white','saravana-itc-outdoor','sunland-2021','leela-reception-2020','rani-meyyammai-2021','saravana-itc-props','nalli-2017','leela-wedding-2020','srmcc-2022','srmcc-family-2021'];
  var ord=TOP.map(function(s){return BY[s]}).filter(Boolean).concat(D.filter(function(e){return TOP.indexOf(e.slug)<0}));
  function weave(evs){var q=evs.map(function(e){return e.imgs.slice()}),out=[],more=true;while(more){more=false;evs.forEach(function(e,i){var t=q[i].splice(0,1);if(t.length)more=true;t.forEach(function(im){out.push([e,im])});});}return out;}
  var t1=ord.slice(0,6),t2=ord.slice(6,TOP.length),t3=ord.slice(TOP.length);
  list=weave(t1).concat(weave(t2),weave(t3));
  var n=cols();homeN=n;var cs=[],hs=[];for(var j=0;j<n;j++){cs.push([]);hs.push(0);}
  var cl=[];for(var c=0;c<n;c++)cl.push(null);
  list.forEach(function(x,k){var e=x[0],lo=Math.min.apply(null,hs),idx=hs.map(function(h,i){return i}).filter(function(i){return hs[i]-lo<1.3}).sort(function(a,b){return hs[a]-hs[b]});
    var m=null;idx.some(function(i){if(cl[i]!==e&&cl[i-1]!==e&&cl[i+1]!==e){m=i;return true}});
    if(m===null)idx.some(function(i){if(cl[i]!==e){m=i;return true}});
    if(m===null)m=idx[0];
    cs[m].push(tile(e,x[1],0,k));hs[m]+=x[1][2]/x[1][1];cl[m]=e;});
  app.innerHTML='<div class="view"><section class="hero"><h1 class="disp">The Archive</h1></section><div class="wall cols" id="w">'+cs.map(function(c){return '<div class="col">'+c.join('')+'</div>'}).join('')+'</div></div>';
  if(instant){[].forEach.call(app.querySelectorAll('.t'),function(t){t.classList.add('in');});}else reveal(app);document.title='The Archive · DCS Decorations';
}
function related(e){
  return D.filter(function(o){return o!==e}).map(function(o){var s=0;o.tags.forEach(function(t){if(e.tags.indexOf(t)>=0)s+=2});if(o.venue&&o.venue===e.venue)s+=3;if(o.year&&o.year===e.year)s+=1;return [s+o.imgs.length/100,o];}).sort(function(a,b){return b[0]-a[0]}).slice(0,6).map(function(x){return x[1]});
}
var cur=null;
function event(slug){
  var e=BY[slug];if(!e){location.hash='#/';return;}cur=e;
  var t=trail();if(t[t.length-1]!==slug){t.push(slug);}setTrail(t);t=trail();
  var tr='<a href="#/">Archive</a>'+t.slice(0,-1).map(function(s){return BY[s]?'<a href="#/e/'+s+'">'+esc(label(BY[s]))+'</a>':''}).join('')+'<span>'+esc(label(e))+'</span>';
  var rel=related(e),N=rel.length,W=1100,H=756,cx=W/2,cy=H/2-20,R=[300,235];
  var pos=rel.map(function(o,i){var a=-Math.PI/3+i*2*Math.PI/N;return [cx+Math.cos(a)*R[0]*1.45,cy+Math.sin(a)*R[1]];});
  var svg='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+pos.map(function(p){return '<line x1="'+cx+'" y1="'+cy+'" x2="'+p[0]+'" y2="'+p[1]+'"/>'}).join('')+'</svg>';
  var nodes='<div class="node me" style="left:50%;top:50%"><div class="c"><img src="'+src(e,e.imgs[0][0],1)+'" alt=""></div><b>'+esc(label(e))+'</b></div>'+rel.map(function(o,i){return '<a class="node" href="#/e/'+o.slug+'" style="left:'+(pos[i][0]/W*100)+'%;top:'+(pos[i][1]/H*100)+'%"><div class="c"><img src="'+src(o,o.imgs[0][0],1)+'" alt="" loading="lazy"></div><b>'+esc(label(o))+'</b></a>'}).join('');
    app.innerHTML='<div class="view"><nav class="trail" aria-label="Your path">'+tr+'</nav><section class="ehead"><h1 class="disp">'+esc(label(e))+'</h1><div class="meta"><span class="cap mut">'+esc(sub(e))+'</span></div></section><div class="wall ev">'+e.imgs.map(function(im,k){return tile(e,im,1,k)}).join('')+'</div><section class="deeper"><span class="cap mut">Go deeper</span><div class="web">'+svg+nodes+'</div></section></div>';
  reveal(app);document.title=label(e)+' · The Archive · DCS Decorations';
}
function route(){var h=location.hash.replace(/^#\/?/,'');var m=h.match(/^e\/([\w-]+)/);window.scrollTo(0,0);if(m)event(m[1]);else{cur=null;home();}}
window.addEventListener('hashchange',route);route();
var lb=document.getElementById('lb'),li=document.getElementById('lbI'),lc=document.getElementById('lbC'),k=0,last=null;
function show(i){k=(i+cur.imgs.length)%cur.imgs.length;li.src=src(cur,cur.imgs[k][0]);li.alt=label(cur);lc.textContent=(k+1)+' / '+cur.imgs.length;}
function open(i){last=document.activeElement;show(i);lb.hidden=false;document.documentElement.style.overflow='hidden';document.getElementById('lbX').focus();}
function close(){lb.hidden=true;li.removeAttribute('src');document.documentElement.style.overflow='';if(last)last.focus();}
app.addEventListener('click',function(ev){var a=ev.target.closest('.t');if(!a||!a.dataset.ev)return;ev.preventDefault();open(+a.dataset.k);});
document.getElementById('lbX').onclick=close;document.getElementById('lbP').onclick=function(){show(k-1)};document.getElementById('lbN').onclick=function(){show(k+1)};
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(k-1);else if(e.key==='ArrowRight')show(k+1);});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)show(k+(d<0?1:-1));sx=null;});
})();
