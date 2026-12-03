document.documentElement.classList.add('js-enabled');
(()=>{
 const menuButton=document.querySelector('.menu-button'),nav=document.querySelector('.nav');
 const closeMenu=()=>{nav?.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');menuButton?.setAttribute('aria-label','Ouvrir le menu')};
 menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';nav?.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')});
 nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
 // Progressive reveals, with a graceful fallback for older browsers.
 const revealItems=[...document.querySelectorAll('.section-index,.intro-layout>*,.intro-note,.services-head>*,.service-card,.quote-section>*,.about-image,.about-content>*,.atelier-picture,.atelier-content>*,.reviews-center>*,.visit-content>*,.visit-image,.faq-title,.faq-list details,.contact-inner>*')];
 revealItems.forEach((el,i)=>{el.classList.add('reveal');if(el.classList.contains('service-card'))el.style.setProperty('--delay',(i%2)*100+'ms')});
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});revealItems.forEach(el=>observer.observe(el))}else revealItems.forEach(el=>el.classList.add('visible'));
 // Scroll progress and subtle parallax; restrained on mobile, disabled for reduced motion.
 const root=document.documentElement,parallaxItems=[...document.querySelectorAll('.hero-video,.hero-still,.manifesto-video video,.atelier-picture img,.visit-image img')];let raf=false;
 const updateScroll=()=>{const max=root.scrollHeight-innerHeight;root.style.setProperty('--page-progress',max>0?String(scrollY/max):'0');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){parallaxItems.forEach((el,i)=>{const rect=el.parentElement.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)return;const progress=(innerHeight-rect.top)/(innerHeight+rect.height);const amplitude=innerWidth<700?10:26;const offset=(progress-.5)*amplitude;el.style.transform='translate3d(0,'+offset+'px,0) scale(1.06)'})}
  raf=false};
 const onScroll=()=>{if(!raf){requestAnimationFrame(updateScroll);raf=true}};addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);updateScroll();
 // Gentle 3D tilt only on pointer devices, never on touch screens.
 if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('.service-card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(1100px) rotateX('+(-y*1.7)+'deg) rotateY('+(x*2)+'deg) translateY(-4px)'});card.addEventListener('pointerleave',()=>{card.style.transform=''})})}
 // Video autoplay fallback: retain the sharp poster if a remote clip is unavailable.
 document.querySelectorAll('video').forEach(video=>{video.addEventListener('error',()=>{video.style.display='none'});const p=video.play();if(p&&typeof p.catch==='function')p.catch(()=>{video.controls=false})});
 // Original ambient tone bed, generated locally with Web Audio. Only starts after an explicit visitor action.
 const soundButton=document.querySelector('.sound-button');let audioContext=null,master=null,active=false;
 const startAudio=async()=>{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return false;audioContext=new Ctx();master=audioContext.createGain();master.gain.value=.0001;master.connect(audioContext.destination);
  [110,164.81,220,329.63].forEach((hz,i)=>{const osc=audioContext.createOscillator(),gain=audioContext.createGain(),pan=audioContext.createStereoPanner();osc.type='sine';osc.frequency.value=hz;gain.gain.value=[.2,.11,.06,.025][i];pan.pan.value=[-.4,.25,.48,-.18][i];osc.connect(gain);gain.connect(pan);pan.connect(master);osc.start()});
  const lfo=audioContext.createOscillator(),depth=audioContext.createGain();lfo.frequency.value=.07;depth.gain.value=.00065;lfo.connect(depth);depth.connect(master.gain);lfo.start();await audioContext.resume();master.gain.setTargetAtTime(.01,audioContext.currentTime,.9);return true};
 const stopAudio=()=>{if(audioContext&&master){master.gain.setTargetAtTime(.0001,audioContext.currentTime,.25);const old=audioContext;audioContext=null;master=null;setTimeout(()=>old.close().catch(()=>{}),1300)}};
 const setSoundState=on=>{active=on;soundButton?.setAttribute('aria-pressed',String(on));soundButton?.setAttribute('aria-label',on?'Désactiver l’ambiance sonore':'Activer l’ambiance sonore');const label=soundButton?.querySelector('b');if(label)label.textContent=on?'AMBIANCE ACTIVÉE':'AMBIANCE SONORE'};
 soundButton?.addEventListener('click',async()=>{if(!active){try{if(await startAudio())setSoundState(true);else soundButton.querySelector('b').textContent='SON INDISPONIBLE'}catch(e){soundButton.querySelector('b').textContent='SON INDISPONIBLE'}}else{stopAudio();setSoundState(false)}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active){stopAudio();setSoundState(false)}});
})();