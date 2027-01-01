/* Approved Elytra Shield interactions & animations. Loaded after hydration so the
   server-rendered approved markup is present. Identical to the original inline scripts. */
(function(){

(function(){
  var sec=document.querySelector('.hero-shield'); if(!sec) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return; /* leave static, assembled */
  sec.classList.add('anim');
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ sec.classList.add('in'); io.disconnect(); } }); }, {threshold:.3});
  io.observe(sec);
})();

/* sticky nav */
const hdr=document.getElementById('hdr');
const onScroll=()=>hdr.classList.toggle('solid',window.scrollY>30);
onScroll();addEventListener('scroll',onScroll,{passive:true});

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.14,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(el=>{if(!reduce){el.classList.add('pending');io.observe(el)}});

/* animate any scorecard when it enters view: gauge arc + count + factor bars */
function animateScore(card){
  const arc=card.querySelector('.gauge-arc');
  const num=card.querySelector('.gnum');
  const target=+num.dataset.count;
  const full=402, pct=target/100;
  if(arc){ if(reduce){arc.style.strokeDashoffset=full*(1-pct);} else { requestAnimationFrame(()=>{arc.style.transition='stroke-dashoffset 1.4s cubic-bezier(.22,.61,.36,1)';arc.style.strokeDashoffset=full*(1-pct);}); } }
  card.querySelectorAll('.factor .bar i').forEach((b,i)=>{const w=b.dataset.w+'%';if(reduce){b.style.width=w;}else{setTimeout(()=>b.style.width=w,180+i*90);}});
}
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){animateScore(e.target);sio.unobserve(e.target);}}),{threshold:.3});
document.querySelectorAll('.scorecard').forEach(c=>sio.observe(c));

/* subtle nano particles in hero (gentle drift, no constellation lines) */
(function(){
  const c=document.getElementById('nanocanvas'); if(!c||reduce)return;
  const ctx=c.getContext('2d'); let w,h,dots;
  function size(){const r=c.getBoundingClientRect();w=c.width=r.width;h=c.height=r.height;
    dots=Array.from({length:Math.min(46,Math.round(w/26))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.6,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18,a:Math.random()*.4+.18}));}
  size();addEventListener('resize',size);
  let frame; function loop(){ctx.clearRect(0,0,w,h);for(const d of dots){d.x+=d.vx;d.y+=d.vy;if(d.x<0)d.x=w;if(d.x>w)d.x=0;if(d.y<0)d.y=h;if(d.y>h)d.y=0;ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,7);ctx.fillStyle='rgba(132,216,81,'+d.a+')';ctx.fill();}frame=requestAnimationFrame(loop);}
  new IntersectionObserver(([entry])=>{cancelAnimationFrame(frame);if(entry.isIntersecting)loop()}).observe(c);
})();

})();
