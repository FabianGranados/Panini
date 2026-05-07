// Moonkey · interacciones del sitio

(() => {
  'use strict';

  // --- Menú móvil ---
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      links.classList.toggle('is-open', !open);
    });

    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        links.classList.remove('is-open');
      });
    });
  }

  // --- Reveal en scroll ---
  const revealTargets = document.querySelectorAll(
    '.section-head, .service, .work, .process li, .about-grid, .cta-card, .contact-grid'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // --- Formulario de contacto (demo) ---
  const form = document.querySelector('.contact-form');
  if (form) {
    const note = form.querySelector('.form-note');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const nombre = (data.get('nombre') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const servicio = (data.get('servicio') || '').toString().trim();

      if (!nombre || !email || !servicio) {
        note.style.color = '#ff7e9a';
        note.textContent = 'Faltan datos. Llena nombre, correo y servicio para continuar.';
        return;
      }

      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!ok) {
        note.style.color = '#ff7e9a';
        note.textContent = 'Revisa el correo, parece que tiene un error.';
        return;
      }

      note.style.color = '';
      note.textContent = `¡Listo, ${nombre.split(' ')[0]}! Recibí tu mensaje. Te respondo en menos de 24 horas.`;
      form.reset();
    });
  }

  // --- Año dinámico (si en el futuro se reemplaza el texto del footer) ---
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
