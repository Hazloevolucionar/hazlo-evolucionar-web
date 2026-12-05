/* ==========================================================================
   Hazlo Evolucionar — main.js
   Vanilla JavaScript, no dependencies.
   - Mobile navigation
   - Language switch (EN default / ES)
   - Header state + active section in the menu
   - Reveal-on-scroll animations
   ========================================================================== */
(function () {
  'use strict';

  var EMAIL = 'jesusbalderramam18@gmail.com';
  var STORAGE_KEY = 'he-lang';

  /* ---------- Spanish copy (English lives in index.html) ---------- */
  var ES = {
    'meta.title': 'Hazlo Evolucionar | Agencia de Marketing Digital',
    'meta.description': 'Hazlo Evolucionar es una agencia de marketing digital que crea sitios web profesionales y fortalece la presencia en Google para que los negocios abran nuevas oportunidades de crecimiento.',
    'mail.subject': 'Hablemos de mi negocio',

    'skip': 'Saltar al contenido principal',
    'menu.open': 'Abrir menú',
    'menu.close': 'Cerrar menú',
    'nav.home': 'Inicio',
    'nav.services': 'Servicios',
    'nav.process': 'Nuestro proceso',
    'nav.about': 'Nosotros',
    'nav.faq': 'Preguntas frecuentes',
    'nav.contact': 'Contacto',
    'nav.cta': 'Contáctanos',

    'hero.eyebrow': 'Agencia de marketing digital',
    'hero.title': 'Tu negocio tiene potencial. <span class="text-grad">Hagámoslo evolucionar.</span>',
    'hero.subtitle': 'Construimos tu presencia digital para abrir nuevas oportunidades de crecimiento.',
    'hero.desc': 'Ayudamos a negocios a fortalecer su presencia en internet, conectar con más clientes potenciales y desarrollar herramientas digitales que impulsen su crecimiento.',
    'hero.cta1': 'Conoce nuestros servicios',
    'hero.cta2': 'Hablemos de tu negocio',
    'hero.chipLabel': 'Comenzamos con',
    'hero.chipText': 'Sitios web y presencia en Google',

    'problems.eyebrow': 'En qué podemos ayudarte',
    'problems.title': '¿Tu negocio está aprovechando todo su potencial digital?',
    'problems.lead1': 'Muchos negocios tienen buenos productos y servicios, pero su presencia digital no refleja la calidad de lo que ofrecen.',
    'problems.lead2': 'Nosotros trabajamos para cerrar esa brecha.',
    'problems.c1.t': 'Poca presencia digital',
    'problems.c1.d': 'Tu negocio necesita una página web profesional que transmita confianza y comunique el valor de tus servicios.',
    'problems.c2.t': 'Difícil de encontrar',
    'problems.c2.d': 'Tus clientes potenciales pueden tener dificultades para encontrarte en Google.',
    'problems.c3.t': 'Poca visibilidad',
    'problems.c3.d': 'Tu negocio necesita fortalecer su comunicación y alcance digital.',
    'problems.c4.t': 'Procesos manuales',
    'problems.c4.d': 'El seguimiento de prospectos y la atención pueden consumir demasiado tiempo.',

    'services.eyebrow': 'Nuestros servicios',
    'services.title': 'Soluciones digitales para hacer evolucionar tu negocio.',
    'services.lead': 'Ofrecemos soluciones digitales diseñadas para ayudar a los negocios a fortalecer su presencia en internet y desarrollar nuevas oportunidades de crecimiento.',
    'services.s1.kicker': 'Etapa 1',
    'services.s1.title': 'Presencia digital',
    'services.s1.status': 'Oferta inicial',
    'services.s2.kicker': 'Etapa 2',
    'services.s2.title': 'Crecimiento y automatización',
    'services.s2.status': 'En preparación',
    'services.s2.note': 'Servicios en preparación. Su disponibilidad dependerá de nuestra preparación y capacidad de implementación.',
    'services.soonTag': 'Aún no disponible',
    'services.c1.t': 'Diseño de sitios web profesionales',
    'services.c1.d': 'Creamos sitios web y landing pages modernos, adaptables a dispositivos móviles y diseñados para comunicar el valor de tu negocio y facilitar el contacto.',
    'services.c2.t': 'Presencia en Google y SEO local',
    'services.c2.d': 'Ayudamos a los negocios a fortalecer su presencia en Google mediante la configuración y optimización básica de su Perfil de Empresa y SEO local.',
    'services.c3.t': 'Publicidad en Google Ads',
    'services.c3.d': 'Campañas publicitarias orientadas a conectar negocios con personas que buscan sus productos o servicios.',
    'services.c4.t': 'Facebook e Instagram Ads',
    'services.c4.d': 'Estrategias de publicidad en redes sociales para aumentar la visibilidad y generar oportunidades de contacto.',
    'services.c5.t': 'Automatizaciones e inteligencia artificial',
    'services.c5.d': 'Herramientas para facilitar el seguimiento de prospectos, recordatorios, respuestas y asistencia comercial.',

    'about.eyebrow': 'Por qué Hazlo Evolucionar',
    'about.title': 'No se trata solamente de implementar tecnología. <span class="text-grad">Se trata de hacer evolucionar tu negocio.</span>',
    'about.lead': 'En Hazlo Evolucionar creemos que las herramientas digitales deben tener un propósito claro: ayudar a los negocios a mejorar su presencia, organizar sus procesos y encontrar nuevas oportunidades de crecimiento.',
    'about.label': 'Nuestra filosofía de trabajo',
    'about.p1': 'Enfoque en las necesidades de cada negocio',
    'about.p2': 'Acompañamiento cercano',
    'about.p3': 'Soluciones prácticas y personalizadas',
    'about.p4': 'Implementación organizada',
    'about.p5': 'Evolución y mejora continua',
    'about.imgAlt': 'Laptop sobre un escritorio limpio mostrando el logotipo de Hazlo Evolucionar',

    'process.eyebrow': 'Nuestro proceso',
    'process.title': 'De la idea al crecimiento en cuatro pasos.',
    'process.lead': 'Un proceso claro y organizado para identificar necesidades y desarrollar soluciones digitales adecuadas para tu negocio.',
    'process.s1.t': 'Analizamos',
    'process.s1.d': 'Conocemos tu negocio, tus objetivos y tus necesidades.',
    'process.s2.t': 'Diseñamos',
    'process.s2.d': 'Definimos una propuesta y una solución acorde con tu situación.',
    'process.s3.t': 'Implementamos',
    'process.s3.d': 'Desarrollamos y ponemos en marcha los servicios acordados.',
    'process.s4.t': 'Evaluamos y mejoramos',
    'process.s4.d': 'Revisamos el trabajo realizado e identificamos oportunidades de mejora.',

    'commit.eyebrow': 'Nuestro compromiso',
    'commit.title': 'Nuestro compromiso con tu negocio.',
    'commit.lead': 'Cada negocio tiene necesidades y objetivos diferentes. Nuestro compromiso es trabajar con claridad, dedicación y soluciones digitales pensadas para acompañar su evolución.',
    'commit.c1': 'Comunicación transparente',
    'commit.c2': 'Soluciones adaptadas a las necesidades del negocio',
    'commit.c3': 'Compromiso con el trabajo y la mejora continua',

    'faq.eyebrow': 'Preguntas frecuentes',
    'faq.title': 'Preguntas frecuentes.',
    'faq.lead': 'Respuestas claras sobre cómo trabajamos. Si tienes otra pregunta, escríbenos.',
    'faq.link': 'Pregúntanos directamente',
    'faq.q1': '¿Qué tipo de negocios pueden trabajar con ustedes?',
    'faq.a1': 'Trabajamos con negocios y empresas de distintos sectores que buscan fortalecer su presencia digital y desarrollar nuevas oportunidades de crecimiento.',
    'faq.q2': '¿Trabajan únicamente con empresas de Estados Unidos?',
    'faq.a2': 'Nuestro mercado principal es Estados Unidos. Podemos evaluar proyectos según sus necesidades y alcance.',
    'faq.q3': '¿Qué servicio necesito para comenzar?',
    'faq.a3': 'Depende de la situación de tu negocio. Podemos comenzar fortaleciendo tu sitio web y tu presencia en Google.',
    'faq.q4': '¿Ofrecen publicidad digital y automatizaciones?',
    'faq.a4': 'Son parte de nuestra oferta de servicios en desarrollo. Su disponibilidad dependerá de la etapa de implementación y preparación correspondiente.',
    'faq.q5': '¿Cuánto cuesta contratar sus servicios?',
    'faq.a5': 'Cada proyecto tiene necesidades diferentes. Primero conocemos tu negocio y después presentamos una propuesta acorde con el trabajo requerido.',
    'faq.q6': '¿Garantizan resultados de ventas?',
    'faq.a6': 'No garantizamos ventas específicas. Nuestro trabajo se enfoca en construir y mejorar herramientas y estrategias de presencia digital que generen oportunidades para los negocios.',

    'cta.title': '¿Listo para hacer evolucionar tu negocio?',
    'cta.text': 'Cuéntanos sobre tu proyecto y descubre cómo podemos ayudarte a fortalecer tu presencia digital.',
    'cta.btn': 'Hablemos de tu negocio',

    'contact.eyebrow': 'Contacto',
    'contact.title': 'Empecemos una conversación.',
    'contact.lead': 'Cuéntanos sobre tu negocio, tus objetivos y lo que buscas mejorar. Nos encantará conocer tu proyecto.',
    'contact.hintTitle': 'Para entender mejor tu proyecto, cuéntanos:',
    'contact.h1': 'A qué se dedica tu negocio y dónde opera',
    'contact.h2': 'Los objetivos que quieres alcanzar',
    'contact.h3': 'Qué te gustaría mejorar en tu presencia digital',
    'contact.cardTitle': 'Escríbenos por correo',
    'contact.cardText': 'Envíanos un mensaje y revisaremos tu proyecto para conversar sobre los siguientes pasos.',
    'contact.btn': 'Enviar un correo',

    'footer.desc': 'Agencia de marketing digital que ayuda a los negocios a fortalecer su presencia en internet y abrir nuevas oportunidades de crecimiento.',
    'footer.navTitle': 'Navegación',
    'footer.servicesTitle': 'Servicios',
    'footer.soon': '(en preparación)',
    'footer.contactTitle': 'Contacto',
    'footer.contactLink': 'Empecemos una conversación',
    'footer.lang': 'Idioma',
    'footer.copy': '© 2026 Hazlo Evolucionar. Todos los derechos reservados.'
  };

  var EN_EXTRA = {
    'menu.close': 'Close menu',
    'mail.subject': 'Let’s talk about my business'
  };

  var root = document.documentElement;
  var metaDesc = document.querySelector('meta[name="description"]');
  var EN = {};               // captured from the HTML so English is written only once
  var currentLang = 'en';

  /* ---------- i18n ---------- */
  function captureEnglish() {
    EN['meta.title'] = document.title;
    EN['meta.description'] = metaDesc ? metaDesc.getAttribute('content') : '';
    Object.keys(EN_EXTRA).forEach(function (k) { EN[k] = EN_EXTRA[k]; });

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!(key in EN)) EN[key] = el.textContent;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (!(key in EN)) EN[key] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      parseAttrMap(el).forEach(function (pair) {
        if (!(pair.key in EN)) EN[pair.key] = el.getAttribute(pair.attr) || '';
      });
    });
  }

  function parseAttrMap(el) {
    return el.getAttribute('data-i18n-attr').split(';').map(function (part) {
      var bits = part.split(':');
      return { attr: bits[0].trim(), key: (bits[1] || '').trim() };
    }).filter(function (p) { return p.attr && p.key; });
  }

  function t(key) {
    var dict = currentLang === 'es' ? ES : EN;
    return (key in dict) ? dict[key] : EN[key];
  }

  function applyLanguage(lang) {
    currentLang = lang === 'es' ? 'es' : 'en';
    root.setAttribute('lang', currentLang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html')); // trusted, static strings only
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      parseAttrMap(el).forEach(function (pair) { el.setAttribute(pair.attr, t(pair.key)); });
    });

    document.title = t('meta.title');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    var mailHref = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(t('mail.subject'));
    document.querySelectorAll('#contact-email, #contact-email-btn').forEach(function (a) {
      a.setAttribute('href', mailHref);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });

    updateToggleLabel();
  }

  function setLanguage(lang) {
    applyLanguage(lang);
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* storage unavailable */ }

    // Keep the URL shareable without reloading the page.
    try {
      var url = new URL(window.location.href);
      if (currentLang === 'es') url.searchParams.set('lang', 'es');
      else url.searchParams.delete('lang');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* ignore */ }
  }

  function initialLanguage() {
    try {
      var param = new URLSearchParams(window.location.search).get('lang');
      if (param === 'es' || param === 'en') return param;
    } catch (e) { /* ignore */ }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) { /* ignore */ }
    return 'en'; // English is the default language (main market: United States)
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('primary-nav');
  var desktopMQ = window.matchMedia('(min-width: 1280px)');

  function isOpen() { return toggle && toggle.getAttribute('aria-expanded') === 'true'; }

  function updateToggleLabel() {
    if (!toggle) return;
    var label = toggle.querySelector('.visually-hidden');
    if (label) label.textContent = t(isOpen() ? 'menu.close' : 'menu.open');
  }

  function setMenu(open, returnFocus) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    updateToggleLabel();
    if (open) {
      var first = nav.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    } else if (returnFocus) {
      toggle.focus({ preventScroll: true });
    }
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(!isOpen(), false); });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && !desktopMQ.matches) setMenu(false, false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) setMenu(false, true);
    });

    document.addEventListener('click', function (e) {
      if (isOpen() && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false, false);
    });

    var onMQ = function () { if (desktopMQ.matches && isOpen()) setMenu(false, false); };
    if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', onMQ);
    else if (desktopMQ.addListener) desktopMQ.addListener(onMQ);
  }

  /* ---------- Language buttons ---------- */
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { setLanguage(btn.getAttribute('data-lang')); });
  });

  /* ---------- Header shadow on scroll ---------- */
  var header = document.getElementById('site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Active section in the menu ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sectionIds = ['top', 'services', 'process', 'about', 'faq', 'contact'];
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);

  function markActive(id) {
    navLinks.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var visible = {};
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      var current = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { current = sections[i].id; break; }
      }
      if (current) markActive(current);
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // gentle stagger for siblings in the same group
        var siblings = el.parentElement ? el.parentElement.querySelectorAll(':scope > .reveal') : [];
        var index = Array.prototype.indexOf.call(siblings, el);
        el.style.transitionDelay = Math.min(Math.max(index, 0) * 80, 320) + 'ms';
        el.classList.add('is-visible');
        obs.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Init ---------- */
  captureEnglish();
  applyLanguage(initialLanguage());
})();
