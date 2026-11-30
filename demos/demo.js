// LEOZONA+ demo interactions: reveal, 3D tilt and floating brand detail
(() => {
 const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-scroll]').forEach(b=>b.addEventListener('click',()=>document.querySelector(b.dataset.scroll)?.scrollIntoView({behavior:reduce?'auto':'smooth'})));
 const revealItems=[...document.querySelectorAll('.hero .copy,.visual,.stat,.heading,.card,.feature')];
 revealItems.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%4)*70+'ms';});
 if('IntersectionObserver' in window && !reduce){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12});
  revealItems.forEach(el=>io.observe(el));
 }else revealItems.forEach(el=>el.classList.add('is-visible'));
 const visual=document.querySelector('.visual');
 if(visual && !reduce && matchMedia('(pointer:fine)').matches){
  visual.addEventListener('pointermove',e=>{const r=visual.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;visual.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-3px)`;});
  visual.addEventListener('pointerleave',()=>visual.style.transform='');
 }
 if(!reduce && matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.card').forEach(card=>{
   card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(700px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-5px)`;});
   card.addEventListener('pointerleave',()=>card.style.transform='');
  });
 }
 const visualBox=document.querySelector('.visual');
 if(visualBox){const orb=document.createElement('span');orb.className='project-orb';orb.style.top='16%';orb.style.right='13%';visualBox.appendChild(orb);}
})();