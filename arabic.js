const intro=document.getElementById('intro');
window.addEventListener('load',()=>setTimeout(()=>intro?.classList.add('done'),1100));
let soundOn=false,audio;
function playSound(freq=520){if(!soundOn)return;audio??=new(window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();const osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.022,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.09);osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.09)}
const soundButton=document.getElementById('soundToggle');
soundButton?.addEventListener('click',()=>{soundOn=!soundOn;soundButton.textContent=soundOn?'الصوت يعمل':'الصوت مغلق';playSound(720)});
document.querySelectorAll('a,button').forEach(el=>el.addEventListener('click',()=>playSound(480)));
const nav=document.getElementById('nav');
document.getElementById('menu')?.addEventListener('click',()=>nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.section,.statement,.hero-copy,.project,.service').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}
document.querySelectorAll('[data-package]').forEach(link=>link.addEventListener('click',()=>{const subject='طلب '+link.dataset.package+' - LEOZONA+';document.getElementById('contactButton').href='mailto:Leozonaplus@gmail.com?subject='+encodeURIComponent(subject)}));
window.addEventListener('pointermove',e=>{if(innerWidth<750)return;const orb=document.querySelector('.orb');if(!orb)return;const x=(e.clientX/innerWidth-.5)*8,y=(e.clientY/innerHeight-.5)*8;orb.style.marginLeft=x+'px';orb.style.marginTop=y+'px'});
