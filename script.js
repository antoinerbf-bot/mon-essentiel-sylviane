const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#contact-form')?.addEventListener('submit',event=>{event.preventDefault();const form=new FormData(event.currentTarget);const name=String(form.get('name')||'').trim();const need=String(form.get('need')||'').trim();const message=String(form.get('message')||'').trim();const body=[`Bonjour Sylviane, je m’appelle ${name}.`,need?`Je souhaite échanger au sujet de : ${need}.`:'',message].filter(Boolean).join('\n\n');window.open(`https://wa.me/32497240242?text=${encodeURIComponent(body)}`,'_blank','noopener,noreferrer');});
