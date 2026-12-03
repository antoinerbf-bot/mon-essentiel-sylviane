document.documentElement.classList.add('js-enabled');
(() => {
 const button=document.querySelector('.menu-toggle'),nav=document.querySelector('.navigation');
 const close=()=>{nav?.classList.remove('open');button?.setAttribute('aria-expanded','false');button?.setAttribute('aria-label','Ouvrir le menu')};
 button?.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';nav?.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
 const items=[...document.querySelectorAll('.intro-kicker,.intro-grid>*,.section-heading,.treatment-card,.quote-band>*,.about-photo,.about-copy>*,.atelier-image,.atelier-copy>*,.review-band>*,.visit-copy>*,.visit-image,.faq-intro,.faq-list details,.contact-inner>*')];
 items.forEach((el,i)=>{el.classList.add('reveal');if(el.classList.contains('treatment-card'))el.style.setProperty('--reveal-delay',(i%2)*110+'ms')});
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});items.forEach(el=>io.observe(el))}else items.forEach(el=>el.classList.add('is-visible'));
 // Scroll-linked parallax with reduced-motion and small-screen safeguards.
 const parallax=[...document.querySelectorAll('.hero-gold-image img,.image-interlude img,.atelier-image img,.visit-image img')];
 let scrollRaf=false;
 const updateParallax=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const mobile=innerWidth<700;parallax.forEach((img,i)=>{if(mobile&&i!==0)return;const box=img.parentElement.getBoundingClientRect();if(box.bottom<0||box.top>innerHeight)return;const progress=(innerHeight-box.top)/(innerHeight+box.height);const offset=(progress-.5)*(i===0?22:44);img.style.transform='translate3d(0,'+offset+'px,0) scale('+(i===0?1.06:1.1)+')'})}scrollRaf=false};
 const requestParallax=()=>{if(!scrollRaf){requestAnimationFrame(updateParallax);scrollRaf=true}};
 addEventListener('scroll',requestParallax,{passive:true});addEventListener('resize',requestParallax);updateParallax();
 // Gentle pointer depth on treatment cards (desktop only).
 if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('.treatment-card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(900px) rotateX('+(-y*2.2)+'deg) rotateY('+(x*2.6)+'deg) translateY(-5px)' });card.addEventListener('pointerleave',()=>{card.style.transform=''})});
 }
 // Original, generated-in-browser ambient soundscape. It starts only after an explicit click.
 const soundButton=document.querySelector('.sound-toggle');let audio=null,playing=false;
 const startSound=()=>{
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
  audio=new Ctx();const master=audio.createGain();master.gain.value=.0001;master.connect(audio.destination);
  const tones=[110,164.81,220,329.63];tones.forEach((hz,i)=>{const osc=audio.createOscillator(),gain=audio.createGain(),pan=audio.createStereoPanner();osc.type='sine';osc.frequency.value=hz;gain.gain.value=[.22,.12,.07,.035][i];pan.pan.value=[-.45,.25,.5,-.2][i];osc.connect(gain);gain.connect(pan);pan.connect(master);osc.start()});
  const lfo=audio.createOscillator(),lfoGain=audio.createGain();lfo.frequency.value=.075;lfoGain.gain.value=.0008;lfo.connect(lfoGain);lfoGain.connect(master.gain);lfo.start();
  master.gain.setTargetAtTime(.012,audio.currentTime,.9);audio.master=master;
 };
 const stopSound=()=>{if(audio){audio.master.gain.setTargetAtTime(.0001,audio.currentTime,.25);const old=audio;setTimeout(()=>old.close().catch(()=>{}),1400);audio=null}};
 soundButton?.addEventListener('click',async()=>{if(!playing){try{if(!audio)startSound();await audio?.resume();playing=true;soundButton.setAttribute('aria-pressed','true');soundButton.setAttribute('aria-label','Désactiver l’ambiance sonore');soundButton.querySelector('.sound-label').textContent='AMBIANCE ACTIVÉE'}catch(e){soundButton.querySelector('.sound-label').textContent='SON INDISPONIBLE'}}else{stopSound();playing=false;soundButton.setAttribute('aria-pressed','false');soundButton.setAttribute('aria-label','Activer l’ambiance sonore');soundButton.querySelector('.sound-label').textContent='AMBIANCE SONORE'}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){stopSound();playing=false;soundButton?.setAttribute('aria-pressed','false');if(soundButton){soundButton.setAttribute('aria-label','Activer l’ambiance sonore');soundButton.querySelector('.sound-label').textContent='AMBIANCE SONORE'}}});
})();
