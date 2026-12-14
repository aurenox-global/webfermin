/* Fermín Barrera — ES/EN ----------------------------------------------------
   Todo el texto vive aquí. Para cambiar una frase, edita el par es/en.
   ------------------------------------------------------------------------- */
(function () {
  'use strict';

  var dict = {
    es: {
      'skip': 'Saltar a la obra',
      'meta.title': 'Fermín Barrera Hernández — Cerámica, escultura y dibujo',
      'meta.desc': 'Obra de Fermín Barrera Hernández (Santiago de Cuba, 1990): cerámica, escultura en bronce, dibujo y pintura. Figuras que se apilan, se estiran y multiplican sus piernas.',

      'nav.serie': 'Serie',
      'nav.obra': 'Obra',
      'nav.taller': 'Taller',
      'nav.bio': 'Biografía',
      'nav.contacto': 'Contacto',
      'nav.cta': 'Escribir',

      'hero.title': 'Barro,<br>cuerpo,<br><em>memoria.</em>',
      'hero.lede': 'Cerámica, escultura y dibujo de <strong>Fermín Barrera Hernández</strong>. Figuras que se apilan, se estiran y multiplican sus piernas hasta volverse otra cosa.',
      'hero.btn1': 'Ver la obra',
      'hero.btn2': 'Serie Tortuga',
      'hero.cap2': 'Taller · Matanzas',
      'hero.side': 'CERÁMICA — ESCULTURA — DIBUJO',
      'hero.alt': 'Retrato en blanco y negro de Fermín Barrera Hernández con gafas, dibujando en un cuaderno.',

      'ticker.1': 'Terracota',
      'ticker.2': 'Bronce',
      'ticker.3': 'Papel',
      'ticker.4': 'Técnica mixta',

      'mirada.label': '01 — La mirada',
      'mirada.h2': 'Una figura nunca está sola: siempre lleva <em>otras</em> dentro.',
      'mirada.h3a': 'Materia',
      'mirada.p1': 'El barro se modela a mano, sin molde. Cada pieza conserva la huella de los dedos, las grietas del secado y el color que deja el horno. Nada se pule hasta desaparecer.',
      'mirada.h3b': 'Cuerpo',
      'mirada.p2': 'El punto de partida es siempre el cuerpo humano: cuerpos gruesos, alados, sin brazos, con piernas de más. La figura se deforma hasta que aparece el animal que llevaba dentro.',
      'mirada.h3c': 'Repetición',
      'mirada.p3': 'Una misma forma se dibuja decenas de veces antes de existir en volumen. El dibujo es el cuaderno de campo donde la idea se prueba, se rompe y se vuelve a armar.',

      'serie.label': '02 — Serie · Obra reciente',
      'serie.h2': 'La tortuga de<br><em>demasiadas</em> piernas',
      'serie.p1': 'Un caparazón sostiene un cuerpo que no termina de decidir cuántos son. Las piernas —humanas, nerviosas, de distinto tamaño— empujan hacia todos lados. La tortuga avanza, pero también se dispersa.',
      'serie.p2': 'La serie existe en tres materias: el dibujo a tinta, la terracota cruda y el bronce. En cada una cambia el peso, el brillo y la manera de ocupar el suelo.',
      'serie.cap1': 'Tortuga multípeda',
      'serie.meta1': 'Bronce · pieza única',
      'serie.cap2': 'Estudio para la serie',
      'serie.meta2': 'Tinta sobre papel',
      'serie.cap3': 'Tortuga multípeda',
      'serie.meta3': 'Terracota · en proceso',
      'serie.cap4': 'Sin título',
      'serie.meta4': 'Tinta sobre papel',
      'serie.alt1': 'Escultura en bronce de una tortuga con numerosas piernas humanas sobre una base circular.',
      'serie.alt2': 'Dibujo a tinta de varias tortugas con piernas humanas.',
      'serie.alt3': 'Tortuga de terracota con piernas humanas en el taller.',
      'serie.alt4': 'Dibujo a tinta de una tortuga con piernas humanas irradiando del caparazón.',

      'obra.label': '03 — Obra',
      'obra.h2': 'Selección de <em>piezas</em>',
      'obra.all': 'Todo',
      'obra.ceramica': 'Cerámica',
      'obra.escultura': 'Escultura',
      'obra.dibujo': 'Dibujo',
      'obra.pintura': 'Pintura',
      'obra.note': 'Piezas únicas. Las medidas y la disponibilidad se consultan por WhatsApp.',

      'taller.label': '04 — El taller',
      'taller.h2': 'Del barro al bronce,<br><em>sin atajos</em>',
      'taller.p': 'Todo empieza en la mesa: un bloque de barro, alambre, una idea que todavía no sabe qué forma tiene. El proceso es lento y se ve en la pieza final — el gesto queda, la huella queda, el error también.',
      'taller.s1': 'Modelado',
      'taller.s1p': 'La figura se construye a mano, por dentro y por fuera. Sin molde: cada pieza es irrepetible.',
      'taller.s2': 'Secado',
      'taller.s2p': 'Semanas de espera controlada. El barro se contrae, aparece la grieta y se decide si se queda.',
      'taller.s3': 'Cocción',
      'taller.s3p': 'El horno fija el color y el peso. Lo que sale no siempre es lo que entró: ahí está la parte viva.',
      'taller.s4': 'Bronce',
      'taller.s4p': 'Solo algunas formas merecen durar más que el barro. Entonces se funden y la pieza cambia de temperatura.',
      'taller.cap1': 'El taller',
      'taller.cap2': 'Matanzas',
      'taller.alt1': 'Interior del taller con Fermín trabajando junto a un cartel que dice Tienda de Cerámica.',
      'taller.alt2': 'Fermín trabajando sobre una estructura de alambre en el taller.',
      'taller.alt3': 'Fermín tallando formas de violín en barro junto a la ventana.',

      'horno.label': 'La cocción',
      'horno.h2': 'El fuego decide<br><em>lo que dura</em>',
      'horno.p': 'De madrugada, el taller se vuelve rojo. La pieza que salió del barro se juega su color, su peso y su sonido en una sola noche. Lo que el horno acepta, se queda; lo que no, se rompe y vuelve a empezar.',
      'horno.meta': 'Hornos de leña · Matanzas',
      'horno.alt': 'Fermín junto al horno encendido, iluminado por la luz roja del fuego.',

      'bio.label': '05 — Biografía',
      'bio.p1': 'Nacido en <strong>Santiago de Cuba</strong> el 7 de julio de 1990, Fermín Barrera Hernández trabaja la cerámica, la escultura y el dibujo como un mismo oficio: mirar el cuerpo y devolverlo en materia.',
      'bio.p2': 'Sus piezas parten de la figura humana —cuerpos que se apilan, se estiran, pierden los brazos o multiplican las piernas— y terminan convertidas en animales, columnas y arquitecturas imposibles. El dibujo funciona como cuaderno de campo: cientos de líneas que ensayan la misma idea hasta encontrar su peso.',
      'bio.p3': 'Vive y trabaja en Matanzas, donde está su taller, Taller de Cerámica Varadero 60, abierto a visitas concertadas.',
      'bio.dt1': 'Nacimiento',
      'bio.dd1': '7 de julio de 1990 · Santiago de Cuba',
      'bio.dt2': 'Disciplinas',
      'bio.dd2': 'Cerámica · escultura · dibujo · pintura',
      'bio.dt3': 'Materiales',
      'bio.dd3': 'Terracota · bronce · madera · tinta · técnica mixta',
      'bio.dt4': 'Taller',
      'bio.dd4': 'Taller de Cerámica Varadero 60 · Matanzas',
      'bio.alt1': 'Fermín Barrera en el taller, con delantal, entre esculturas.',
      'bio.alt2': 'Fermín dibujando en su mesa de trabajo, en penumbra.',

      'contacto.label': '06 — Contacto',
      'contacto.h2': 'Hablemos de<br><em>una pieza</em>',
      'contacto.p': 'Consultas sobre obra disponible, encargos, visitas al taller o proyectos de exposición. Escríbeme por WhatsApp o Instagram.',
      'form.name': 'Nombre',
      'form.namePh': 'Tu nombre',
      'form.interest': 'Me interesa',
      'form.opt1': 'Obra disponible',
      'form.opt2': 'Encargo',
      'form.opt3': 'Visita al taller',
      'form.opt4': 'Exposición / prensa',
      'form.opt5': 'Otra cosa',
      'form.message': 'Mensaje',
      'form.messagePh': 'Cuéntame qué tienes en mente…',
      'form.submit': 'Enviar por WhatsApp',
      'info.studio': 'Taller',
      'info.directions': 'Cómo llegar',
      'info.studioValue': 'Taller de Cerámica Varadero 60<br>Matanzas, Cuba',
      'info.visits': 'Visitas',
      'info.visitsValue': 'Con cita previa<br>Lunes a viernes',

      'foot.note': 'Sitio preliminar · textos y datos pendientes de validación con el artista.',
      'foot.top': 'Volver arriba',

      'form.errMissing': 'Faltan datos: nombre y mensaje.',
      'form.opening': 'Abriendo WhatsApp…'
    },

    en: {
      'skip': 'Skip to the work',
      'meta.title': 'Fermín Barrera Hernández — Ceramics, sculpture and drawing',
      'meta.desc': 'Work by Fermín Barrera Hernández (Santiago de Cuba, 1990): ceramics, bronze sculpture, drawing and painting. Figures that stack, stretch and multiply their legs.',

      'nav.serie': 'Series',
      'nav.obra': 'Work',
      'nav.taller': 'Studio',
      'nav.bio': 'Biography',
      'nav.contacto': 'Contact',
      'nav.cta': 'Write',

      'hero.title': 'Clay,<br>body,<br><em>memory.</em>',
      'hero.lede': 'Ceramics, sculpture and drawing by <strong>Fermín Barrera Hernández</strong>. Figures that stack, stretch and multiply their legs until they become something else.',
      'hero.btn1': 'See the work',
      'hero.btn2': 'Turtle series',
      'hero.cap2': 'Studio · Matanzas',
      'hero.side': 'CERAMICS — SCULPTURE — DRAWING',
      'hero.alt': 'Black and white portrait of Fermín Barrera Hernández wearing glasses, drawing in a sketchbook.',

      'ticker.1': 'Terracotta',
      'ticker.2': 'Bronze',
      'ticker.3': 'Paper',
      'ticker.4': 'Mixed media',

      'mirada.label': '01 — The gaze',
      'mirada.h2': 'A figure is never alone: it always carries <em>others</em> inside.',
      'mirada.h3a': 'Matter',
      'mirada.p1': 'Clay is shaped by hand, with no mould. Every piece keeps the imprint of fingers, the cracks of drying and the colour left by the kiln. Nothing is polished away.',
      'mirada.h3b': 'Body',
      'mirada.p2': 'The starting point is always the human body: heavy bodies, winged bodies, bodies without arms, bodies with extra legs. The figure is deformed until the animal inside appears.',
      'mirada.h3c': 'Repetition',
      'mirada.p3': 'The same form is drawn dozens of times before it exists in volume. Drawing is the field notebook where the idea is tested, broken and rebuilt.',

      'serie.label': '02 — Series · Recent work',
      'serie.h2': 'The turtle with<br><em>too many</em> legs',
      'serie.p1': "A shell holds a body that can't decide how many it is. The legs — human, nervous, of different sizes — push in every direction. The turtle moves forward, but it also scatters.",
      'serie.p2': 'The series exists in three materials: ink drawing, raw terracotta and bronze. Each one changes the weight, the shine and the way it occupies the floor.',
      'serie.cap1': 'Many-legged turtle',
      'serie.meta1': 'Bronze · unique piece',
      'serie.cap2': 'Study for the series',
      'serie.meta2': 'Ink on paper',
      'serie.cap3': 'Many-legged turtle',
      'serie.meta3': 'Terracotta · in progress',
      'serie.cap4': 'Untitled',
      'serie.meta4': 'Ink on paper',
      'serie.alt1': 'Bronze sculpture of a turtle with numerous human legs on a circular base.',
      'serie.alt2': 'Ink drawing of several turtles with human legs.',
      'serie.alt3': 'Terracotta turtle with human legs in the studio.',
      'serie.alt4': 'Ink drawing of a turtle with human legs radiating from its shell.',

      'obra.label': '03 — Work',
      'obra.h2': 'Selected <em>pieces</em>',
      'obra.all': 'All',
      'obra.ceramica': 'Ceramics',
      'obra.escultura': 'Sculpture',
      'obra.dibujo': 'Drawing',
      'obra.pintura': 'Painting',
      'obra.note': 'Unique pieces. Dimensions and availability on request via WhatsApp.',

      'taller.label': '04 — The studio',
      'taller.h2': 'From clay to bronze,<br><em>no shortcuts</em>',
      'taller.p': "It all starts at the table: a block of clay, wire, an idea that doesn't yet know its shape. The process is slow and it shows in the final piece — the gesture stays, the imprint stays, the mistake too.",
      'taller.s1': 'Modelling',
      'taller.s1p': 'The figure is built by hand, inside and out. No mould: every piece is unrepeatable.',
      'taller.s2': 'Drying',
      'taller.s2p': 'Weeks of controlled waiting. The clay shrinks, the crack appears and you decide whether it stays.',
      'taller.s3': 'Firing',
      'taller.s3p': "The kiln fixes colour and weight. What comes out isn't always what went in: that's the living part.",
      'taller.s4': 'Bronze',
      'taller.s4p': 'Only some forms deserve to outlast the clay. Then they are cast and the piece changes temperature.',
      'taller.cap1': 'The studio',
      'taller.cap2': 'Matanzas',
      'taller.alt1': 'Interior of the studio with Fermín working next to a sign reading Tienda de Cerámica.',
      'taller.alt2': 'Fermín working on a wire structure in the studio.',
      'taller.alt3': 'Fermín carving violin shapes in clay by the window.',

      'horno.label': 'The firing',
      'horno.h2': 'Fire decides<br><em>what lasts</em>',
      'horno.p': "At dawn, the studio turns red. The piece that came out of the clay gambles its colour, weight and sound in a single night. What the kiln accepts, stays; what it doesn't, breaks and starts again.",
      'horno.meta': 'Wood-fired kilns · Matanzas',
      'horno.alt': 'Fermín beside the lit kiln, illuminated by the red glow of the fire.',

      'bio.label': '05 — Biography',
      'bio.p1': 'Born in <strong>Santiago de Cuba</strong> on 7 July 1990, Fermín Barrera Hernández works in ceramics, sculpture and drawing as a single craft: looking at the body and giving it back in matter.',
      'bio.p2': 'His pieces start from the human figure — bodies that stack, stretch, lose their arms or multiply their legs — and end up as animals, columns and impossible architectures. Drawing works as a field notebook: hundreds of lines rehearsing the same idea until it finds its weight.',
      'bio.p3': 'He lives and works in Matanzas, where his studio, Taller de Cerámica Varadero 60, is open by appointment.',
      'bio.dt1': 'Born',
      'bio.dd1': '7 July 1990 · Santiago de Cuba',
      'bio.dt2': 'Disciplines',
      'bio.dd2': 'Ceramics · sculpture · drawing · painting',
      'bio.dt3': 'Materials',
      'bio.dd3': 'Terracotta · bronze · wood · ink · mixed media',
      'bio.dt4': 'Studio',
      'bio.dd4': 'Taller de Cerámica Varadero 60 · Matanzas',
      'bio.alt1': 'Fermín Barrera in the studio, wearing an apron, among sculptures.',
      'bio.alt2': 'Fermín drawing at his work table in low light.',

      'contacto.label': '06 — Contact',
      'contacto.h2': "Let's talk about<br><em>a piece</em>",
      'contacto.p': 'Enquiries about available work, commissions, studio visits or exhibition projects. Write to me on WhatsApp or Instagram.',
      'form.name': 'Name',
      'form.namePh': 'Your name',
      'form.interest': "I'm interested in",
      'form.opt1': 'Available work',
      'form.opt2': 'Commission',
      'form.opt3': 'Studio visit',
      'form.opt4': 'Exhibition / press',
      'form.opt5': 'Something else',
      'form.message': 'Message',
      'form.messagePh': 'Tell me what you have in mind…',
      'form.submit': 'Send via WhatsApp',
      'info.studio': 'Studio',
      'info.directions': 'Get directions',
      'info.studioValue': 'Taller de Cerámica Varadero 60<br>Matanzas, Cuba',
      'info.visits': 'Visits',
      'info.visitsValue': 'By appointment<br>Monday to Friday',

      'foot.note': 'Preliminary site · texts and details pending validation with the artist.',
      'foot.top': 'Back to top',

      'form.errMissing': 'Missing details: name and message.',
      'form.opening': 'Opening WhatsApp…'
    }
  };

  /* Obra: [título, técnica] */
  var works = {
    'figura-en-pie':         { es: ['Figura en pie', 'Terracota'],                 en: ['Standing figure', 'Terracotta'] },
    'figura-corpuscular':    { es: ['Figura corpuscular', 'Terracota'],            en: ['Corpuscular figure', 'Terracotta'] },
    'columna-rosa':          { es: ['Columna', 'Terracota'],                       en: ['Column', 'Terracotta'] },
    'escultura-ondas':       { es: ['Figuras apiladas', 'Terracota'],              en: ['Stacked figures', 'Terracotta'] },
    'ceramica-color':        { es: ['Conjunto esmaltado', 'Cerámica'],             en: ['Glazed set', 'Ceramics'] },
    'tortugas-mesa':         { es: ['Tortugas', 'Terracota'],                      en: ['Turtles', 'Terracotta'] },
    'tortuga-terracota-02':  { es: ['Tortuga multípeda', 'Terracota'],             en: ['Many-legged turtle', 'Terracotta'] },
    'tortuga-verde':         { es: ['Tortuga vidriada', 'Esmalte'],                en: ['Glazed turtle', 'Glaze'] },
    'conjunto-ceramica-01':  { es: ['Conjunto', 'Esmalte'],                        en: ['Set', 'Glaze'] },
    'conjunto-ceramica-02':  { es: ['Platos', 'Esmalte'],                          en: ['Plates', 'Glaze'] },
    'zapatos-ceramica':      { es: ['Zapatos', 'Esmalte'],                         en: ['Shoes', 'Glaze'] },
    'conjunto-ceramica-03':  { es: ['Conjunto II', 'Esmalte'],                     en: ['Set II', 'Glaze'] },
    'conjunto-ceramica-04':  { es: ['Conjunto III', 'Taller'],                     en: ['Set III', 'Studio'] },
    'tortuga-bronce-02':     { es: ['Tortuga multípeda', 'Bronce'],                en: ['Many-legged turtle', 'Bronze'] },
    'armazon-figuras-01':    { es: ['Armazón de figuras', 'Madera y escayola'],    en: ['Armature of figures', 'Wood and plaster'] },
    'figura-alada':          { es: ['Figura alada', 'Terracota y metal'],          en: ['Winged figure', 'Terracotta and metal'] },
    'dibujo-tortuga-grupo':  { es: ['Estudio para la serie', 'Tinta / papel'],     en: ['Study for the series', 'Ink / paper'] },
    'dibujo-tortuga-02':     { es: ['Sin título', 'Tinta / papel'],                en: ['Untitled', 'Ink / paper'] },
    'dibujo-tortuga-03':     { es: ['Sin título', 'Tinta / paper'],                en: ['Untitled', 'Ink / paper'] },
    'dibujo-tortuga-04':     { es: ['Sin título', 'Tinta / paper'],                en: ['Untitled', 'Ink / paper'] },
    'pintura-alada-amarilla':{ es: ['Figura alada', 'Técnica mixta'],              en: ['Winged figure', 'Mixed media'] },
    'pintura-figura-azul':   { es: ['Figura', 'Técnica mixta'],                    en: ['Figure', 'Mixed media'] }
  };

  var STORAGE = 'fermin-lang';

  function t(key, lang) {
    var table = dict[lang] || dict.es;
    return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : (dict.es[key] || '');
  }

  function applyWorks(lang) {
    Array.prototype.forEach.call(document.querySelectorAll('.work[data-key]'), function (fig) {
      var entry = works[fig.getAttribute('data-key')];
      if (!entry) return;
      var pair = entry[lang] || entry.es;
      var spans = fig.querySelectorAll('figcaption span');
      if (spans[0]) spans[0].textContent = pair[0];
      if (spans[1]) spans[1].textContent = pair[1];
      var btn = fig.querySelector('.work-btn');
      if (btn) {
        btn.setAttribute('data-title', pair[0]);
        btn.setAttribute('data-meta', pair[1]);
      }
      var img = fig.querySelector('img');
      if (img) img.alt = pair[0] + ' — ' + pair[1].toLowerCase();
    });
  }

  function apply(lang) {
    if (!dict[lang]) lang = 'es';
    document.documentElement.lang = lang;

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'), lang);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-html]'), function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'), lang);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-placeholder]'), function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'), lang));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-alt]'), function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'), lang));
    });

    document.title = t('meta.title', lang);
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc', lang));

    // SEO: canonical, Open Graph y Twitter siguen al idioma activo
    var pageUrl = 'https://aurenox-global.github.io/webfermin/' + (lang === 'en' ? '?lang=en' : '');
    function setMeta(sel, val) {
      var el = document.querySelector(sel);
      if (el) el.setAttribute('content', val);
    }
    setMeta('meta[property="og:title"]', t('meta.title', lang));
    setMeta('meta[property="og:description"]', t('meta.desc', lang));
    setMeta('meta[property="og:url"]', pageUrl);
    setMeta('meta[property="og:locale"]', lang === 'en' ? 'en_US' : 'es_ES');
    setMeta('meta[property="og:locale:alternate"]', lang === 'en' ? 'es_ES' : 'en_US');
    setMeta('meta[name="twitter:title"]', t('meta.title', lang));
    setMeta('meta[name="twitter:description"]', t('meta.desc', lang));
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', pageUrl);

    applyWorks(lang);

    Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem(STORAGE, lang); } catch (e) {}
  }

  function init() {
    var lang = null;
    try { lang = localStorage.getItem(STORAGE); } catch (e) {}
    var m = /[?&]lang=(es|en)/.exec(window.location.search);
    if (m) lang = m[1];
    if (lang !== 'es' && lang !== 'en') lang = 'es';

    apply(lang);

    Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) {
      b.addEventListener('click', function () {
        var next = b.getAttribute('data-lang');
        apply(next);
        try {
          var url = new URL(window.location.href);
          if (next === 'es') url.searchParams.delete('lang');
          else url.searchParams.set('lang', next);
          history.replaceState(null, '', url);
        } catch (e) {}
      });
    });
  }

  window.FerminI18N = {
    init: init,
    apply: apply,
    t: t,
    get lang() { return document.documentElement.lang || 'es'; }
  };
})();
