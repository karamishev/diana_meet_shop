// Месарница „Данина“ – menu, language switch, active section highlight
(function () {
  'use strict';

  // ----- Mobile menu -----
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  // ----- Language switch (Bulgarian is the default, text lives in the HTML;
  //       English text is in each element's data-en attribute) -----
  const btn = document.getElementById('lang-switch');
  const items = document.querySelectorAll('[data-en]');
  const titles = {
    bg: document.title,
    en: 'Butcher\'s shop „Danina“ – fresh Bulgarian meat in Kostenets'
  };

  function setLang(lang) {
    items.forEach(el => {
      if (el.dataset.bg === undefined) el.dataset.bg = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.bg;
    });
    document.documentElement.lang = lang;
    document.title = titles[lang];
    btn.textContent = lang === 'en' ? 'BG' : 'EN';
    btn.setAttribute('aria-label', lang === 'en' ? 'Превключи на български' : 'Switch to English');
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
  }

  btn.addEventListener('click', () => {
    setLang(document.documentElement.lang === 'en' ? 'bg' : 'en');
  });

  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* ignore */ }
  if (saved === 'en') setLang('en');

  // ----- Highlight the menu item of the section on screen -----
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
  }

  // ----- Footer year -----
  document.getElementById('year').textContent = new Date().getFullYear();
})();
