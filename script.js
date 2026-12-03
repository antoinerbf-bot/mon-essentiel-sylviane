document.documentElement.classList.add('js-enabled');
(() => {
 const button=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.navigation');
 const close=()=>{nav?.classList.remove('open');button?.setAttribute('aria-expanded','false');button?.setAttribute('aria-label','Ouvrir le menu')};
 button?.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';nav?.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
 const items=[...document.querySelectorAll('.intro-kicker,.intro-grid>*,.section-heading,.treatment-card,.quote-band>*,.about-photo,.about-copy>*,.atelier-image,.atelier-copy>*,.review-band>*,.visit-copy>*,.visit-image,.faq-intro,.faq-list details,.contact-inner>*')];
 items.forEach(el=>el.classList.add('reveal'));
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});items.forEach(el=>io.observe(el))}else items.forEach(el=>el.classList.add('is-visible'));
 document.querySelector('#contact-form')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const name=String(f.get('name')||'').trim();const need=String(f.get('need')||'').trim();const message=String(f.get('message')||'').trim();const body=[`Bonjour Sylviane, je m’appelle ${name}.`,need?`Je souhaite échanger au sujet de : ${need}.`:'',message].filter(Boolean).join('\n\n');window.open('https://wa.me/32497240242?text='+encodeURIComponent(body),'_blank','noopener,noreferrer')});
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const heroImg=document.querySelector('.hero-image img');let ticking=false;const move=()=>{if(heroImg){const r=heroImg.parentElement.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));heroImg.style.transform=`scale(1.04) translateY(${(p-.5)*-22}px)`;}ticking=false};addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(move);ticking=true}},{passive:true});move()}
})();
/* Subtle page-progress indicator and scroll-linked image depth */
(() => {
 const root=document.documentElement;let raf=false;
 const update=()=>{const max=root.scrollHeight-innerHeight;root.style.setProperty('--page-progress',max>0?String(scrollY/max):'0');raf=false};
 addEventListener('scroll',()=>{if(!raf){requestAnimationFrame(update);raf=true}},{passive:true});update();
})();
