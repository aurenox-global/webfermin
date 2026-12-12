/* Fermín Barrera — interacciones */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Idioma ---------------------------------------------------------------- */
  if (window.FerminI18N) window.FerminI18N.init();
  function tr(key, fallback) {
    return window.FerminI18N ? window.FerminI18N.t(key, window.FerminI18N.lang) : fallback;
  }

  /* Año en el pie ---------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Cabecera con borde al hacer scroll ------------------------------------ */
  var head = document.querySelector('.site-head');
  function onScroll() {
    if (head) head.classList.toggle('is-scrolled', window.scrollY > 12);
    highlightNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menú móvil ------------------------------------------------------------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Nav activo según sección ---------------------------------------------- */
  var sections = ['serie', 'obra', 'taller', 'bio', 'contacto']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navLinks = {};
  Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) {
    navLinks[a.getAttribute('href').replace('#', '')] = a;
  });
  function highlightNav() {
    var y = window.scrollY + window.innerHeight * 0.32;
    var current = null;
    sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
    Object.keys(navLinks).forEach(function (id) {
      navLinks[id].classList.toggle('is-active', id === current);
    });
  }

  /* Reveal al entrar en pantalla ------------------------------------------ */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('is-in'); });
  }

  /* Filtros de obra -------------------------------------------------------- */
  var filters = document.querySelectorAll('.filter');
  var works = Array.prototype.slice.call(document.querySelectorAll('.work'));
  Array.prototype.forEach.call(filters, function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      Array.prototype.forEach.call(filters, function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      works.forEach(function (w) {
        var show = cat === 'all' || w.getAttribute('data-cat') === cat;
        w.classList.toggle('is-hidden', !show);
        if (show) {
          w.style.animation = 'none';
          void w.offsetWidth;
          w.style.animation = '';
        }
      });
      /* Reordena el flujo de columnas y vuelve a observar */
      works.forEach(function (w) { if (!w.classList.contains('is-hidden')) w.classList.add('is-in'); });
    });
  });

  /* Lightbox --------------------------------------------------------------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbTitle = document.getElementById('lb-title');
  var lbMeta = document.getElementById('lb-meta');
  var lbClose = document.getElementById('lb-close');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  var list = [];
  var index = 0;
  var lastFocus = null;

  function visibleButtons() {
    return Array.prototype.filter.call(document.querySelectorAll('.work-btn'), function (b) {
      return !b.closest('.work').classList.contains('is-hidden');
    });
  }
  function openAt(i) {
    list = visibleButtons();
    if (!list.length) return;
    index = (i + list.length) % list.length;
    var btn = list[index];
    lbImg.src = btn.getAttribute('data-full');
    lbImg.alt = btn.querySelector('img').alt;
    lbTitle.textContent = btn.getAttribute('data-title');
    lbMeta.textContent = btn.getAttribute('data-meta');
    lb.hidden = false;
    document.body.classList.add('lb-open');
    if (lbClose) lbClose.focus();
  }
  function close() {
    lb.hidden = true;
    document.body.classList.remove('lb-open');
    if (lastFocus) lastFocus.focus();
  }
  Array.prototype.forEach.call(document.querySelectorAll('.work-btn'), function (btn) {
    btn.addEventListener('click', function () {
      lastFocus = btn;
      list = visibleButtons();
      openAt(list.indexOf(btn));
    });
  });
  if (lbClose) lbClose.addEventListener('click', close);
  if (lbPrev) lbPrev.addEventListener('click', function () { openAt(index - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { openAt(index + 1); });
  if (lb) {
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  }
  document.addEventListener('keydown', function (e) {
    if (!lb || lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') openAt(index - 1);
    if (e.key === 'ArrowRight') openAt(index + 1);
  });

  /* Formulario → WhatsApp -------------------------------------------------- */
  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  var WA_NUMBER = '5355554588';
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var interes = form.interes.value;
      var mensaje = form.mensaje.value.trim();
      if (!nombre || !mensaje) {
        note.textContent = tr('form.errMissing', 'Faltan datos: nombre y mensaje.');
        return;
      }
      var texto = 'Hola Fermín, soy ' + nombre + '.\n' +
        'Me interesa: ' + interes + '.\n\n' + mensaje;
      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(texto);
      window.open(url, '_blank', 'noopener');
      note.textContent = tr('form.opening', 'Abriendo WhatsApp…');
    });
  }

  /* Enlaces pendientes (Instagram) ---------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-placeholder]'), function (a) {
    a.addEventListener('click', function (e) {
      if (a.getAttribute('href') === '#') {
        e.preventDefault();
        a.title = 'Enlace pendiente de confirmar con el artista';
      }
    });
  });

  onScroll();
})();
