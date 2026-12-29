document.documentElement.classList.add('js-enabled');

(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ========================================================================
     1. HEADER, MOBILE MENU & ACTIVE NAV
     ======================================================================== */
  const header = document.querySelector('.header');
  const menuButton = document.querySelector('.menu-button');
  const nav = document.querySelector('.nav');

  const closeMenu = () => {
    nav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Ouvrir le menu');
  };

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    nav?.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ========================================================================
     2. SCROLL REVEAL (INTERSECTION OBSERVER)
     ======================================================================== */
  const revealItems = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  /* Active section nav highlight */
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]:not(.nav-cta)')];
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ========================================================================
     3. SMOOTH MULTI-LAYER SCROLL PARALLAX + FLOATING CTA VISIBILITY
     ======================================================================== */
  const root = document.documentElement;
  const floatingBooking = document.querySelector('.floating-booking');
  const parallaxBg = [...document.querySelectorAll('[data-parallax]')];
  const parallaxCards = [...document.querySelectorAll('[data-parallax-card]')];
  const parallaxBadges = [...document.querySelectorAll('[data-parallax-badge]')];

  let ticking = false;

  const updateScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    root.style.setProperty('--page-progress', String(Math.min(1, Math.max(0, scrollY / maxScroll))));

    header?.classList.toggle('is-scrolled', scrollY > 24);
    document.body.classList.toggle('has-scrolled', scrollY > 60);
    floatingBooking?.classList.toggle('is-visible', scrollY > 460);

    if (!reducedMotion.matches) {
      const vh = window.innerHeight;
      const isCompact = window.innerWidth < 768;

      /* Full-bleed banners & hero floating card (disabled on mobile portrait to prevent jitter) */
      parallaxBg.forEach((el) => {
        if (isCompact && el.closest('.hero')) {
          el.style.transform = '';
          return;
        }
        const speed = parseFloat(el.dataset.parallax || '0.18');
        const container = el.closest('section') || el.parentElement;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const factor = isCompact ? speed * 0.35 : speed;
        const shift = -centerOffset * factor;
        if (el.tagName === 'IMG' || el.tagName === 'VIDEO') {
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.12)`;
        } else {
          el.style.transform = `translate3d(0, ${(shift * 0.45).toFixed(1)}px, 0)`;
        }
      });

      /* Service, Atelier, Portrait & Location cards */
      const cardAmplitude = isCompact ? 22 : 56;
      parallaxCards.forEach((img) => {
        const frame = img.parentElement;
        if (!frame) return;
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        const progress = (vh - rect.top) / (vh + rect.height);
        const shift = (progress - 0.5) * cardAmplitude;
        img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.16)`;
      });

      /* Counter-parallax floating numerals (01..06) */
      const badgeAmplitude = isCompact ? 10 : 24;
      parallaxBadges.forEach((badge) => {
        const parent = badge.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        const progress = (vh - rect.top) / (vh + rect.height);
        const shift = (0.5 - progress) * badgeAmplitude;
        badge.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    }

    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScroll();

  /* ========================================================================
     4. PLAYFUL CARE COMPASS ("LA BOUSSOLE DES SOINS")
     ======================================================================== */
  const compassApp = document.querySelector('#compass-app');
  if (compassApp) {
    const panes = [...compassApp.querySelectorAll('.compass-pane')];
    const indicators = [...compassApp.querySelectorAll('[data-step-indicator]')];
    const imgEl = document.querySelector('#compass-img');
    const titleEl = document.querySelector('#compass-care-title');
    const metaEl = document.querySelector('#compass-care-meta');
    const reasonEl = document.querySelector('#compass-care-reason');
    const bookBtn = document.querySelector('#compass-book-btn');
    const anchorBtn = document.querySelector('#compass-anchor-btn');

    const catalog = {
      accompagnement: {
        name: 'Accompagnement énergétique',
        meta: '75 min · 60 € · Séance individuelle',
        img: '/assets/service-accompagnement.webp',
        anchor: '#accompagnement',
        reason: 'Idéal lorsque la tête est pleine ou que vous avez besoin de déposer ce que vous traversez. Nous prenons le temps d’échanger puis d’harmoniser votre énergie en douceur.'
      },
      enelph: {
        name: 'Soin Enelph',
        meta: 'Séance individuelle · Tarif à confirmer',
        img: '/assets/service-enelph.webp',
        anchor: '#enelph',
        reason: 'Une approche énergétique toute en finesse pour relâcher les tensions profondes, retrouver de la légèreté et apaiser le mental en toute sérénité.'
      },
      metamorphique: {
        name: 'Soin métamorphique',
        meta: 'Accompagnement doux · Tarif à confirmer',
        img: '/assets/service-metamorphique.webp',
        anchor: '#metamorphique',
        reason: 'Parfait pour traverser une période de changement avec douceur. Un toucher d’une extrême légèreté qui accompagne votre propre élan de transformation.'
      },
      essenien: {
        name: 'Soin essénien',
        meta: 'Soin énergétique · Tarif à confirmer',
        img: '/assets/service-essenien.webp',
        anchor: '#essenien',
        reason: 'Une parenthèse lumineuse et profondément apaisante pour rééquilibrer vos énergies subtiles et retrouver un calme intérieur durable.'
      },
      chineitsang: {
        name: 'Chi Nei Tsang',
        meta: '60 min · 60 € · Massage bien-être',
        img: '/assets/service-chi-nei-tsang.webp',
        anchor: '#chi-nei-tsang',
        reason: 'Recommandé lorsque le corps et le ventre accumulent les tensions. Ce massage doux de l’abdomen aide à libérer la respiration et à retrouver du confort.'
      },
      ateliers: {
        name: 'Ateliers',
        meta: 'En petit groupe · 30 € / personne',
        img: '/assets/atelier-cercle.webp',
        anchor: '#ateliers',
        reason: 'Un moment convivial et ressourçant pour découvrir, respirer et partager ensemble autour d’une tisane dans une atmosphère bienveillante.'
      }
    };

    let q1 = '';

    const goToStep = (stepNum) => {
      panes.forEach((pane) => {
        const match = Number(pane.dataset.step) === stepNum;
        pane.hidden = !match;
        pane.classList.toggle('is-active', match);
      });
      indicators.forEach((ind) => {
        const n = Number(ind.dataset.stepIndicator);
        ind.classList.toggle('is-active', n === stepNum);
        ind.classList.toggle('is-done', n < stepNum);
      });
    };

    const pickCare = (feeling, style) => {
      if (style === 'groupe') return catalog.ateliers;
      if (feeling === 'corps') return style === 'toucher' ? catalog.chineitsang : catalog.enelph;
      if (feeling === 'transition') return catalog.metamorphique;
      if (feeling === 'harmonie') return style === 'toucher' ? catalog.enelph : catalog.essenien;
      return style === 'toucher' ? catalog.chineitsang : catalog.accompagnement;
    };

    compassApp.querySelectorAll('[data-q1]').forEach((btn) => {
      btn.addEventListener('click', () => {
        q1 = btn.dataset.q1 || 'mental';
        goToStep(2);
      });
    });

    compassApp.querySelectorAll('[data-q2]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = pickCare(q1, btn.dataset.q2 || 'individuel');
        if (imgEl) {
          imgEl.src = choice.img;
          imgEl.alt = choice.name;
        }
        if (titleEl) titleEl.textContent = choice.name;
        if (metaEl) metaEl.textContent = choice.meta;
        if (reasonEl) reasonEl.textContent = choice.reason;
        if (bookBtn) bookBtn.dataset.care = choice.name;
        if (anchorBtn) anchorBtn.setAttribute('href', choice.anchor);
        goToStep(3);
      });
    });

    compassApp.querySelector('[data-compass-back]')?.addEventListener('click', () => goToStep(1));
    compassApp.querySelector('[data-compass-reset]')?.addEventListener('click', () => {
      q1 = '';
      goToStep(1);
    });
  }

  /* ========================================================================
     5. INTERACTIVE CALMING BREATHING GUIDE ("1 MIN DE CALME")
     ======================================================================== */
  const breatheToggle = document.querySelector('#breathe-toggle');
  const breatheOrb = document.querySelector('#breathe-orb');
  const breathePhase = document.querySelector('#breathe-phase');
  const breatheHint = document.querySelector('#breathe-hint');
  const breatheTimer = document.querySelector('#breathe-timer');

  document.querySelectorAll('[data-open-breathe]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelector('#respiration')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        if (breatheToggle?.getAttribute('aria-pressed') !== 'true') breatheToggle?.click();
      }, 550);
    });
  });

  if (breatheToggle && breatheOrb && breathePhase && breatheHint && breatheTimer) {
    let running = false;
    let remaining = 60;
    let clockId = null;
    let phaseTimeouts = [];

    const formatTime = (sec) => `0${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

    const clearPhases = () => {
      phaseTimeouts.forEach((id) => clearTimeout(id));
      phaseTimeouts = [];
    };

    const stopBreathing = (completed = false) => {
      running = false;
      clearInterval(clockId);
      clearPhases();
      breatheOrb.classList.remove('phase-inhale', 'phase-hold', 'phase-exhale');
      breatheToggle.setAttribute('aria-pressed', 'false');
      breatheToggle.textContent = completed ? 'Refaire une minute' : 'Commencer la pause (1 min)';
      breathePhase.textContent = completed ? 'Bravo' : 'Prêt(e)';
      breatheHint.textContent = completed ? 'Prenez ce calme avec vous' : 'Appuyez pour démarrer';
      remaining = 60;
      breatheTimer.textContent = formatTime(remaining);
    };

    const runCycle = () => {
      if (!running) return;
      breatheOrb.classList.remove('phase-hold', 'phase-exhale');
      breatheOrb.classList.add('phase-inhale');
      breathePhase.textContent = 'Inspirez';
      breatheHint.textContent = 'Doucement par le nez · 4 s';

      phaseTimeouts.push(setTimeout(() => {
        if (!running) return;
        breatheOrb.classList.remove('phase-inhale');
        breatheOrb.classList.add('phase-hold');
        breathePhase.textContent = 'Retenez';
        breatheHint.textContent = 'En douceur · 2 s';
      }, 4000));

      phaseTimeouts.push(setTimeout(() => {
        if (!running) return;
        breatheOrb.classList.remove('phase-hold');
        breatheOrb.classList.add('phase-exhale');
        breathePhase.textContent = 'Expirez';
        breatheHint.textContent = 'Relâchez les épaules · 6 s';
      }, 6000));

      phaseTimeouts.push(setTimeout(() => {
        if (running) runCycle();
      }, 12000));
    };

    breatheToggle.addEventListener('click', () => {
      if (running) {
        stopBreathing(false);
        return;
      }
      running = true;
      remaining = 60;
      breatheTimer.textContent = formatTime(remaining);
      breatheToggle.setAttribute('aria-pressed', 'true');
      breatheToggle.textContent = 'Arrêter la pause';
      runCycle();
      clockId = setInterval(() => {
        remaining -= 1;
        breatheTimer.textContent = formatTime(Math.max(0, remaining));
        if (remaining <= 0) stopBreathing(true);
      }, 1000);
    });
  }

  /* ========================================================================
     6. BOOKING & CONTACT FORMS (PRE-FILL + WHATSAPP)
     ======================================================================== */
  const bookingForm = document.querySelector('#booking-form');
  const bookingShell = document.querySelector('.booking-shell');
  const bookingDate = document.querySelector('#booking-date');
  const bookingCare = document.querySelector('#booking-care');

  if (bookingDate) {
    bookingDate.min = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Brussels',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
  }

  document.querySelectorAll('.care-book').forEach((link) => {
    link.addEventListener('click', () => {
      const careName = link.dataset.care || link.closest('article')?.querySelector('h3')?.textContent?.trim();
      if (careName && bookingCare) {
        const option = [...bookingCare.options].find((o) => o.value === careName);
        if (option) bookingCare.value = careName;
      }
      if (bookingShell) {
        bookingShell.classList.add('is-highlighted');
        setTimeout(() => bookingShell.classList.remove('is-highlighted'), 1800);
      }
    });
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const name = document.querySelector('#booking-name')?.value.trim() || '';
    const care = bookingCare?.value || '';
    const dateVal = bookingDate?.value || '';
    const timeVal = document.querySelector('#booking-time')?.value || '';
    const dt = dateVal ? dateVal.split('-').reverse().join('/') : '';
    const msg = `Bonjour Sylviane, je m’appelle ${name}. Je souhaite demander un rendez-vous pour : ${care}. Date souhaitée : ${dt} à ${timeVal} (heure belge). Pourriez-vous me confirmer vos disponibilités ? Merci.`;
    window.open(`https://wa.me/32497240242?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });

  document.querySelector('#contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') || '').trim();
    const need = String(form.get('need') || '').trim();
    const message = String(form.get('message') || '').trim();
    const body = [
      `Bonjour Sylviane, je m’appelle ${name}.`,
      need ? `Je souhaite échanger au sujet de : ${need}.` : '',
      message
    ]
      .filter(Boolean)
      .join('\n\n');
    window.open(`https://wa.me/32497240242?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
  });

  /* ========================================================================
     7. GENTLE AMBIENT SOUNDSCAPE (HTML5 MP3 — WORKS ON iOS, ANDROID & DESKTOP)
     ======================================================================== */
  const soundButton = document.querySelector('.sound-button');
  let ambientAudio = null;

  const setSoundUI = (on) => {
    soundButton?.setAttribute('aria-pressed', String(on));
    soundButton?.setAttribute('aria-label', on ? 'Couper l’ambiance sonore' : 'Activer l’ambiance sonore douce');
    const b = soundButton?.querySelector('b');
    if (b) b.textContent = on ? 'Couper le son' : 'Ambiance douce';
  };

  const ensureAudio = () => {
    if (ambientAudio) return ambientAudio;
    ambientAudio = new Audio('/assets/ambiance-douce.mp3');
    ambientAudio.loop = true;
    ambientAudio.preload = 'auto';
    ambientAudio.volume = 0.7;
    ambientAudio.setAttribute('playsinline', '');
    ambientAudio.addEventListener('play', () => setSoundUI(true));
    ambientAudio.addEventListener('pause', () => setSoundUI(false));
    ambientAudio.addEventListener('error', () => setSoundUI(false));
    return ambientAudio;
  };

  soundButton?.addEventListener('click', () => {
    const audio = ensureAudio();
    if (!audio.paused) {
      audio.pause();
      setSoundUI(false);
    } else {
      // Synchronous play() inside user gesture for iOS Safari & Android Chrome
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setSoundUI(true)).catch(() => setSoundUI(false));
      } else {
        setSoundUI(true);
      }
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && ambientAudio && !ambientAudio.paused) {
      ambientAudio.pause();
    }
  });
})();

/* Ambient Hero Video Controller */
(() => {
  const video = document.querySelector('.hero-video');
  const toggle = document.querySelector('.hero-video-toggle');
  if (!video) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pausedByUser = false;

  const updateToggle = () => {
    if (!toggle) return;
    const playing = !video.paused;
    toggle.setAttribute('aria-pressed', String(!playing));
    toggle.textContent = playing ? '❚❚ Pause ambiance' : '▶ Lecture ambiance';
  };

  video.addEventListener('playing', () => {
    video.classList.add('is-ready');
    updateToggle();
  });
  video.addEventListener('pause', updateToggle);

  if (reduced.matches || window.innerWidth <= 768) {
    video.pause();
    updateToggle();
  } else {
    video.play().catch(() => {});
  }

  toggle?.addEventListener('click', () => {
    pausedByUser = !video.paused;
    if (pausedByUser) video.pause();
    else video.play().catch(() => {});
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (pausedByUser || reduced.matches) return;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.1 }).observe(video.closest('.hero') || video);
  }
})();

/* Reliable scroll-to-top when clicking the logo on the current page */
(() => {
  document.querySelectorAll('.logo, .footer-logo').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      const isHome = location.pathname === '/' || location.pathname.endsWith('/index.html');
      if (href === '#top' || (href === '/' && isHome)) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (location.hash) history.replaceState(null, '', location.pathname);
      }
    });
  });
})();

/* Dynamic Full-Screen Hero Service Slideshow */
(() => {
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.hero-dot')];
  const label = document.querySelector('#hero-slide-label');
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;

  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
    if (label) label.textContent = slides[current].dataset.label || '';
  };

  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), 4800);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      show(Number(dot.dataset.slide || 0));
      start();
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(timer);
    else start();
  });

  start();
})();
