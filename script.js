document.documentElement.classList.add('js-enabled');
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));}
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#contact-form')?.addEventListener('submit',event=>{event.preventDefault();const form=new FormData(event.currentTarget);const name=String(form.get('name')||'').trim();const need=String(form.get('need')||'').trim();const message=String(form.get('message')||'').trim();const body=[`Bonjour Sylviane, je m’appelle ${name}.`,need?`Je souhaite échanger au sujet de : ${need}.`:'',message].filter(Boolean).join('\n\n');window.open(`https://wa.me/32497240242?text=${encodeURIComponent(body)}`,'_blank','noopener,noreferrer');});

/* Subtle depth and scroll movement */
(() => {
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fine=window.matchMedia('(pointer: fine)').matches;
 if(reduce) return;
 const hero=document.querySelector('.hero'),portrait=document.querySelector('.hero-portrait-frame'),halo=document.querySelector('.hero-halo'),stamp=document.querySelector('.hero-stamp');
 let ticking=false;
 const update=()=>{
  const y=window.scrollY||0;
  if(hero&&y<hero.offsetHeight){
   if(portrait) portrait.style.setProperty('--portrait-shift',Math.min(y*.075,48)+'px');
   if(halo) halo.style.translate='-50% calc(-50% + '+Math.min(y*.035,24)+'px)';
   if(stamp) stamp.style.translate='0 '+Math.min(y*-.035,-20)+'px';
  }
  ticking=false;
 };
 window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});
 if(fine) document.querySelectorAll('.need-card,.service-row').forEach(card=>{
  card.addEventListener('pointermove',e=>{
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   card.style.transform='perspective(900px) rotateX('+(y*-2.2)+'deg) rotateY('+(x*2.2)+'deg) translateY(-4px)';
  });
  card.addEventListener('pointerleave',()=>{card.style.transform='';});
 });
})();


/* Final interaction polish — accessible, quiet and mobile-first */
(()=>{
 const menuButton=document.querySelector('.menu-toggle');
 const menu=document.querySelector('.nav');
 const closeMenu=()=>{menu?.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');menuButton?.setAttribute('aria-label','Ouvrir le menu');};
 menuButton?.addEventListener('click',()=>{const expanded=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!expanded));menuButton.setAttribute('aria-label',expanded?'Ouvrir le menu':'Fermer le menu');});
 menu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
 document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
 const year=document.querySelector('#year');if(year)year.textContent=String(new Date().getFullYear());
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduceMotion&&'IntersectionObserver' in window){[...document.querySelectorAll('.need-card,.service-row,.faq-item')].forEach((item,index)=>item.style.setProperty('--reveal-delay',String((index%5)*65)+'ms'));}
 document.documentElement.classList.add('experience-ready');
})();
