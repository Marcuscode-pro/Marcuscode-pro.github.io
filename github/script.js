/* =========================================================
   Portafolio · Marcos López
   1. Menú móvil   2. Scrollspy   3. Filtro de proyectos
   4. Tema claro/oscuro   5. Año del footer
   ========================================================= */
(function () {
  'use strict';

  var sidebar = document.getElementById('sidebar');
  var toggle = document.querySelector('.menu-toggle');
  var overlay = document.querySelector('.overlay');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var mobileQuery = window.matchMedia('(max-width: 960px)');

  /* ---------- 1. Menú móvil ---------- */
  function setMenu(open) {
    sidebar.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    overlay.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      var first = sidebar.querySelector('.nav-link');
      if (first) first.focus();
    }
  }

  toggle.addEventListener('click', function () {
    setMenu(!sidebar.classList.contains('is-open'));
  });
  overlay.addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (mobileQuery.matches) setMenu(false);
    });
  });
  // Si se agranda la ventana con el menú abierto, se cierra
  mobileQuery.addEventListener('change', function (e) {
    if (!e.matches) setMenu(false);
  });

  /* ---------- 2. Scrollspy ---------- */
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function onScroll() {
    // La sección activa es la última cuyo borde superior pasó el 35% de la ventana
    var line = window.innerHeight * 0.35;
    var current = sections[0].id;
    sections.forEach(function (sec) {
      if (sec.getBoundingClientRect().top <= line) current = sec.id;
    });
    // Al llegar al final de la página, se marca la última sección
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- 3. Filtro de proyectos ---------- */
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var projects = Array.prototype.slice.call(document.querySelectorAll('.projects .project'));
  var status = document.getElementById('filter-status');

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-filter');
      var shown = 0;

      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });

      projects.forEach(function (card) {
        var cats = (card.getAttribute('data-category') || '').split(/\s+/);
        var match = value === 'all' || cats.indexOf(value) !== -1;
        card.classList.toggle('is-hidden', !match);
        card.classList.remove('is-entering');
        if (match) {
          shown++;
          void card.offsetWidth; // reinicia la animación
          card.classList.add('is-entering');
        }
      });

      if (status) {
        status.textContent = shown + (shown === 1 ? ' proyecto mostrado' : ' proyectos mostrados');
      }
    });
  });

  /* ---------- 4. Tema claro / oscuro ---------- */
  var themeBtn = document.querySelector('.theme-toggle');
  themeBtn.addEventListener('click', function () {
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  /* ---------- 5. Año del footer ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
