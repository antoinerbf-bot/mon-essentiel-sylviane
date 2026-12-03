document.documentElement.classList.add('js-enabled');
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav');
  const closeMenu = () => {
    menu?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Ouvrir le menu');
  };
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menu?.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const revealItems = [...document.querySelectorAll('.reveal')];
  revealItems.forEach((item, index) => item.style.setProperty('--reveal-delay', `${(index % 4) * 85}ms`));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  document.querySelector('#contact-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const need = String(form.get('need') || '').trim();
    const message = String(form.get('message') || '').trim();
    const body = [`Bonjour Sylviane, je m’appelle ${name}.`, need ? `Je souhaite échanger au sujet de : ${need}.` : '', message].filter(Boolean).join('\n\n');
    window.open(`https://wa.me/32497240242?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
  });

  if (reduce) return;
  const hero = document.querySelector('.hero');
  const portrait = document.querySelector('.hero-portrait-frame');
  const halo = document.querySelector('.hero-halo');
  const stamp = document.querySelector('.hero-stamp');
  const sprig = document.querySelector('.hero-sprig');
  const approachImage = document.querySelector('.approach-image img');
  const profileImage = document.querySelector('.profile-photo img');
  let scheduled = false;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const updateDepth = () => {
    const y = window.scrollY || 0;
    if (hero) {
      const heroTop = hero.getBoundingClientRect().top + y;
      const progress = clamp((y - heroTop) / Math.max(hero.offsetHeight, 1), 0, 1.2);
      if (portrait) portrait.style.transform = `translate3d(0,${progress * 62}px,30px)`;
      if (halo) halo.style.transform = `translate3d(-50%,calc(-50% + ${progress * 30}px),0) scale(${1 + progress * .025})`;
      if (stamp) stamp.style.transform = `translate3d(0,${-progress * 34}px,0) rotate(-9deg)`;
      if (sprig) sprig.style.transform = `translate3d(0,${progress * 75}px,0) rotate(${progress * 7}deg)`;
    }
    if (approachImage) {
      const rect = approachImage.parentElement.getBoundingClientRect();
      const drift = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
      approachImage.style.transform = `scale(1.12) translate3d(0,${(drift - .5) * -54}px,0)`;
    }
    if (profileImage) {
      const rect = profileImage.parentElement.getBoundingClientRect();
      const drift = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
      profileImage.style.transform = `scale(1.05) translate3d(0,${(drift - .5) * -24}px,0)`;
    }
    scheduled = false;
  };
  const onScroll = () => {
    if (!scheduled) { requestAnimationFrame(updateDepth); scheduled = true; }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  if (finePointer) {
    document.querySelectorAll('.service-card,.need-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.setProperty('--pointer-x', `${(x + .5) * 100}%`);
        card.style.setProperty('--pointer-y', `${(y + .5) * 100}%`);
        if (card.classList.contains('service-card')) card.style.transform = `perspective(1100px) rotateX(${-y * 1.4}deg) rotateY(${x * 1.4}deg) translateY(-5px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
})();
