(() => {
  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.menu-toggle');
  const langButton = document.querySelector('.lang-toggle');
  let language = 'ko';

  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '×' : '☰';
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    if (menu) menu.textContent = '☰';
  }));

  langButton?.addEventListener('click', () => {
    language = language === 'ko' ? 'en' : 'ko';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ko][data-en]').forEach(node => {
      node.innerHTML = node.dataset[language];
    });
    const active = langButton.querySelector('.lang-active');
    if (active) active.textContent = language.toUpperCase();
    langButton.setAttribute('aria-label', language === 'ko' ? 'Switch to English' : '한국어로 전환');
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section-kicker,.skill-card,.project-card,.timeline-item,.intro-grid,.approach-grid').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();