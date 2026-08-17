(() => {
  'use strict';

  // ── Language toggle (es/en), persisted in localStorage ──────────────────
  const root = document.documentElement;
  const langToggle = document.getElementById('lang-toggle');
  const TITLES = {
    es: 'Santiago Pérez — Desarrollador Web Frontend',
    en: 'Santiago Pérez — Frontend Web Developer',
  };

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = TITLES[lang] || TITLES.es;
    localStorage.setItem('sp-lang', lang);
  }

  setLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'es');

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-lang') === 'es' ? 'en' : 'es';
      setLang(next);
    });
  }

  // ── Preloader ─────────────────────────────────────────────────────────
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const hide = () => {
      setTimeout(() => {
        preloader.classList.add('is-hidden');
        setTimeout(() => { preloader.style.display = 'none'; }, 600);
      }, 550);
    };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
  }

  // ── Scroll-reveal ─────────────────────────────────────────────────────
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // ── Scroll-spy nav ───────────────────────────────────────────────────
  const navLinks = Array.from(document.querySelectorAll('.navlink'));
  const sections = navLinks
    .map((a) => ({ a, el: document.querySelector(a.getAttribute('href')) }))
    .filter((x) => x.el);

  if (sections.length) {
    let raf = null;
    const update = () => {
      const y = window.scrollY + window.innerHeight * 0.32;
      let current = null;
      sections.forEach((x) => { if (x.el.offsetTop <= y) current = x; });
      sections.forEach((x) => x.a.setAttribute('data-active', x === current ? '1' : '0'));
    };
    window.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = null; update(); });
    }, { passive: true });
    update();
  }
})();
