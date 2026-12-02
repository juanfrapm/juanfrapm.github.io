'use strict';

/*
 * Simple EN/ES translation for a static site.
 * English lives in the HTML itself. This file only holds the Spanish text.
 *  - data-i18n="key"                 → replaces the element's content
 *  - data-i18n-attr="alt:key;aria-label:key" → replaces attributes
 * To add or change a translation, edit the ES object below.
 */
(() => {
  const ES = {
    /* ---------- Shared ---------- */
    'ui.skip': 'Saltar al contenido',
    'ui.technologies': 'Tecnologías',
    'ui.explore': 'Ver proyecto',
    'ui.viewProject': 'Ver proyecto',
    'ui.overview': 'Resumen del proyecto',
    'ui.close': 'Cerrar',
    'ui.closeProject': 'Cerrar proyecto',
    'ui.openImage': 'Abrir imagen original del proyecto',
    'brand.label': 'Ingeniero<br>Electrónico',

    /* ---------- Home: head & nav ---------- */
    'meta.title': 'Juan Francisco Pirez — Ingeniero Electrónico',
    'meta.description': 'Juan Francisco Pirez es Ingeniero Electrónico y docente universitario en Montevideo, Uruguay. Proyectos de sistemas embebidos, IoT, control y electrónica de potencia.',
    'nav.homeLabel': 'Juan Francisco Pirez, inicio',
    'nav.menu': 'Menú',
    'nav.label': 'Navegación principal',
    'nav.work': 'Proyectos',
    'nav.expertise': 'Especialidad',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Hablemos',

    /* ---------- Hero ---------- */
    'hero.title': 'De circuitos<br>a <span>sistemas</span><br><span>conectados.</span>',
    'hero.description': 'Soy Ingeniero Electrónico, trabajo en instrumentación y control y soy docente universitario. Me muevo en la intersección entre hardware, firmware y control.',
    'hero.cta': 'Ver mis proyectos',
    'hero.contact': 'Contactarme',
    'hero.purpose': 'Ingeniería con propósito.',
    'hero.fields': 'Sistemas embebidos <i>/</i> IoT <i>/</i> Matemática aplicada',

    /* ---------- Projects ---------- */
    'projects.eyebrow': 'Trabajos seleccionados',
    'projects.title': 'Ideas llevadas a la práctica<span>.</span>',
    'projects.lead': 'Hardware, software y todo<br class="desktop-break"> lo que los conecta.',
    'filters.label': 'Filtrar proyectos',
    'filters.all': 'Todos',
    'filters.embedded': 'Embebidos e IoT',
    'filters.control': 'Control',
    'filters.power': 'Potencia y analógica',
    'filters.signal': 'Procesamiento de señales',

    'cat.personal': 'Proyecto personal · En desarrollo',
    'cat.featured': 'Proyecto destacado · Sistemas embebidos e IoT',
    'cat.embeddedIot': 'Sistemas embebidos y aplicaciones IoT',
    'cat.instrumentation': 'Instrumentación, control y adquisición de datos',
    'cat.os': 'Sistemas operativos',
    'cat.embedded': 'Sistemas embebidos',
    'cat.automation': 'Automatización industrial y sistemas de control',
    'cat.dsp': 'Procesamiento digital de señales',
    'cat.power': 'Electrónica de potencia',
    'cat.analog': 'Electrónica analógica',

    'tag.embeddedC': 'C embebido',
    'tag.mechCad': 'CAD mecánico',
    'tag.indoor': 'Posicionamiento en interiores',
    'tag.conditioning': 'Acondicionamiento de señal',
    'tag.motor': 'Control de motores',
    'tag.remote': 'Acceso remoto',
    'tag.ui': 'Interfaces de usuario',
    'tag.fir': 'Filtros FIR',
    'tag.thyristors': 'Tiristores',
    'tag.mcu': 'Microcontroladores',
    'tag.pcb': 'Diseño de PCB',
    'tag.analog': 'Electrónica analógica',

    'p.counter.title': 'Contador digital',
    'p.counter.view': 'Ver el proyecto Contador digital',
    'p.counter.alt': 'Vista 3D de la PCB del Contador digital',
    'p.counter.summary': 'Contador de eventos por contacto seco con historial diario. Esquemático propio, PCB de dos capas, firmware en C y gabinete imprimible.',

    'p.optishop.title': 'OptiShop – Sistema de carrito de compras inteligente',
    'p.optishop.view': 'Ver OptiShop – Sistema de carrito de compras inteligente',
    'p.optishop.alt': 'Ilustración del sistema OptiShop con un carrito conectado, placas ESP y un mapa de calor de la tienda',
    'p.optishop.summary': 'Una conexión más inteligente entre el carrito, la tienda y sus datos.',
    'p.optishop.desc': 'OptiShop es un sistema de carrito de compras inteligente pensado para optimizar la operación de los supermercados y mejorar la experiencia del cliente. El proyecto integra sistemas embebidos, posicionamiento en interiores y tecnologías IoT para generar mapas de calor en tiempo real, mostrar promociones según la ubicación y gestionar colas de atención de forma remota. Los datos se procesan en hardware basado en ESP y se visualizan en dashboards en la nube.',

    'p.ecu.title': 'ECU automotriz simulada',
    'p.ecu.view': 'Ver ECU automotriz simulada',
    'p.ecu.alt': 'Esquema del sistema de la ECU automotriz con ESP32',
    'p.ecu.summary': 'Sensado, actuación y monitoreo en tiempo real en una ECU automotriz simulada.',
    'p.ecu.desc': 'Este proyecto consistió en el diseño de una unidad de control electrónico (ECU) automotriz simulada con un microcontrolador ESP32. Se integraron varios sensores y actuadores, incluidas entradas de temperatura, carga, velocidad y seguridad, con su acondicionamiento de señal, control de motores y monitoreo de datos en tiempo real a través de una plataforma IoT.',

    'p.linux.title': 'Sistema de gestión remota con Linux embebido',
    'p.linux.view': 'Ver Sistema de gestión remota con Linux embebido',
    'p.linux.alt': 'Diagrama del proyecto de gestión remota con Linux embebido',
    'p.linux.summary': 'Monitoreo remoto y gestión de eventos para técnicos de servicio.',
    'p.linux.desc': 'Diseñé un sistema de gestión remota para técnicos de servicio con una Raspberry Pi y Raspbian OS. El sistema monitoreaba entradas GPIO, registraba eventos y gestionaba tareas de alta prioridad. Implementé conectividad remota por SSH, VNC y FTP, con monitoreo de eventos en tiempo real, planificación de tareas y notificaciones automáticas por correo ante fallas críticas.',

    'p.monitoring.title': 'Sistema de monitoreo embebido con interfaz web',
    'p.monitoring.view': 'Ver Sistema de monitoreo embebido con interfaz web',
    'p.monitoring.alt': 'Diagrama del proyecto de sistema de monitoreo embebido',
    'p.monitoring.summary': 'De mediciones de frecuencia y distancia a una interfaz web conectada.',
    'p.monitoring.desc': 'Desarrollé un sistema de monitoreo embebido con un PIC16F628A y una Raspberry Pi que captura mediciones de frecuencia y distancia en tiempo real. Los datos se guardaban en una base de datos MySQL y se visualizaban en una interfaz web. El proyecto incluyó el diseño de la PCB y la integración con sensores, y dio como resultado un sistema compacto y eficiente para gestionar y visualizar datos en tiempo real.',

    'p.drawing.title': 'Sistema de dibujo basado en microcontrolador',
    'p.drawing.view': 'Ver Sistema de dibujo basado en microcontrolador',
    'p.drawing.alt': 'Sistema de dibujo con microcontrolador y pantalla OLED',
    'p.drawing.summary': 'Una interfaz física para dibujar, borrar y crear figuras geométricas.',
    'p.drawing.desc': 'Desarrollé una herramienta de dibujo basada en un microcontrolador PIC y una pantalla SSD1306. El sistema permitía manipular píxeles, con controles para dibujar, borrar y crear figuras geométricas. Tenía una interfaz intuitiva con varios modos de dibujo, y se interactuaba con la pantalla mediante botones físicos.',

    'p.automation.title': 'Automatización industrial de ascensor y cinta transportadora',
    'p.automation.view': 'Ver Automatización industrial de ascensor y cinta transportadora',
    'p.automation.alt': 'Proyecto de automatización industrial de ascensor y cinta transportadora',
    'p.automation.summary': 'Control secuencial para un ascensor y una estación de convergencia de cintas.',
    'p.automation.desc': 'Este proyecto consistió en el diseño e implementación de sistemas de automatización industrial con GRAFCET y lógica Ladder. Se desarrollaron y simularon varios escenarios en Factory I/O, entre ellos un ascensor automatizado y una estación de convergencia de cintas transportadoras. El sistema gestionaba sensores, actuadores, contadores y lógica de emergencia, y mostraba control secuencial, manejo de la seguridad y coordinación de procesos en un entorno industrial.',

    'p.audio.title': 'Encriptación de audio',
    'p.audio.view': 'Ver Encriptación de audio',
    'p.audio.alt': 'Diagrama de procesamiento de señales para la encriptación de audio',
    'p.audio.summary': 'Encriptación y desencriptación de audio mediante filtrado y desplazamiento en frecuencia.',
    'p.audio.desc': 'Este proyecto se centró en el diseño de un sistema de encriptación y desencriptación de audio en tiempo discreto con filtros digitales FIR. La señal de audio se dividía en varias subbandas de frecuencia, que luego se desplazaban en frecuencia y se reordenaban mediante técnicas de modulación. El sistema se implementó y validó en Scilab, y muestra aplicaciones prácticas de las señales en tiempo discreto y del filtrado digital.',

    'p.rectifier.title': 'Rectificador controlado con microcontrolador',
    'p.rectifier.view': 'Ver Rectificador controlado con microcontrolador',
    'p.rectifier.alt': 'Esquema del circuito del rectificador trifásico controlado',
    'p.rectifier.summary': 'Conversión de potencia trifásica con control sincronizado del ángulo de disparo.',
    'p.rectifier.desc': 'Este proyecto consistió en el diseño, montaje y análisis experimental de un rectificador trifásico totalmente controlado con tiristores. Se implementó un sistema de disparo basado en microcontrolador para controlar el ángulo de disparo y sincronizarlo con la red de alterna. Se midieron parámetros eléctricos como tensión, corriente, factor de potencia y rendimiento, y se compararon con los resultados teóricos y simulados bajo distintas condiciones de carga.',

    'p.psu.title': 'Fuente de alimentación lineal regulable con limitación de corriente',
    'p.psu.view': 'Ver Fuente de alimentación lineal regulable con limitación de corriente',
    'p.psu.alt': 'Diagrama del circuito de la fuente de alimentación lineal regulable',
    'p.psu.summary': 'Una fuente de tensión regulable con protección de corriente basada en transistores.',
    'p.psu.desc': 'Este proyecto se centró en el diseño y la construcción de una fuente de alimentación lineal regulable con protección por limitación de corriente. Una etapa de regulación de tensión basada en el LM317 se combinó con un limitador de corriente a transistores, con dispositivos MOSFET y BJT. El sistema se validó mediante simulación, prototipado, diseño de PCB y ensayos experimentales bajo distintas condiciones de carga.',

    /* ---------- Expertise ---------- */
    'expertise.eyebrow': 'Cómo trabajo',
    'expertise.title': 'En todo el sistema<span>.</span>',
    'expertise.lead': 'Desde el esquemático en el banco<br class="desktop-break"> hasta la lógica que le da vida.',
    'expertise.hw.title': 'Hardware y diseño de PCB',
    'expertise.hw.text': 'Captura de esquemáticos, diseño de PCB, prototipado y validación. Conectar los componentes con las necesidades de un sistema real.',
    'expertise.hw.detail': 'ESQUEMÁTICOS / PCB / PROTOTIPOS',
    'expertise.fw.title': 'Firmware embebido',
    'expertise.fw.text': 'Desarrollo en C/C++ para microcontroladores, integración de sensores, procesamiento en tiempo real y aplicaciones IoT conectadas.',
    'expertise.ctrl.title': 'Control y procesamiento de señales',
    'expertise.ctrl.text': 'Algoritmos de control, programación de PLCs, integración de sistemas HMI/SCADA, adquisición de señales y filtrado digital para aplicaciones de ingeniería.',
    'expertise.ctrl.detail': 'PLC / SCADA / DSP / MODELADO',
    'expertise.teach.title': 'Docencia y colaboración',
    'expertise.teach.text': 'Hacer comprensibles las ideas complejas a través de la docencia universitaria, la tutoría de proyectos y una comunicación técnica clara.',
    'expertise.teach.detail': 'MATEMÁTICA / TUTORÍAS',

    /* ---------- About ---------- */
    'about.eyebrow': 'Un poco sobre mí',
    'about.title': 'Ingeniero.<br>Docente.<br><span>Solucionador de problemas.</span>',
    'about.portraitAlt': 'Retrato de Juan Francisco Pirez',
    'about.p1': 'Soy Ingeniero en Electrónica recientemente graduado, con una sólida formación técnica y muchas ganas de seguir aprendiendo. Trabajo con sistemas de control, electrónica embebida, IoT y matemática aplicada, y disfruto conectar la teoría con la práctica.',
    'about.p2': 'Hoy diseño y programo sistemas de control como Asistente de Instrumentación y Control en Stiler, y doy un taller de proyectos de IoT y electrónica en la Universidad ORT Uruguay. Trabajo con iniciativa y de forma ordenada, y creo que una comunicación constante y clara con el equipo es clave para obtener buenos resultados.',
    'about.linkedin': 'Mi perfil de LinkedIn',
    'about.experience': 'Experiencia',
    'about.job0.date': 'Jun. 2026 — Actualidad',
    'about.job0.title': 'Asistente de Instrumentación y Control',
    'about.job0.text': 'Diseño y programación de sistemas de control. Diagnóstico de fallas, calibración y puesta en marcha de equipamiento de control. Elaboración de documentación técnica y funcional.',
    'about.job1.date': 'Ago. 2025 — Actualidad',
    'about.job1.title': 'Docente de taller',
    'about.job1.text': 'Taller de proyectos de IoT y electrónica. Clases teóricas de metodologías ágiles y desarrollo de proyectos.',
    'about.job2.date': 'Mar. 2024 — Jul. 2025',
    'about.job2.title': 'Docente',
    'about.job2.text': 'Clases teóricas y prácticas de Cálculo y Ecuaciones Diferenciales. Diseño de material y evaluaciones.',
    'about.education': 'Formación',
    'about.edu1.title': 'Ingeniería en Electrónica',
    'about.edu2.title': 'Licenciatura en Electrónica',
    'about.edu2.place': 'Universidad ORT Uruguay · Promedio 91/100',
    'about.edu3.title': 'Asistente en Ingeniería Electrónica',
    'about.edu3.place': 'Universidad ORT Uruguay · Título intermedio',

    /* ---------- Contact & footer ---------- */
    'contact.eyebrow': 'Conectemos',
    'contact.title': '¿Un desafío<br>que valga la pena <span>resolver?</span>',
    'contact.text': 'Hablemos de electrónica, sistemas embebidos<br class="desktop-break"> o de una oportunidad para construir algo útil.',
    'footer.top': 'Volver arriba',
    'footer.role': 'Juan Francisco Pirez · Ingeniero Electrónico',
    'footer.email': 'Correo',

    /* ---------- Digital Counter page ---------- */
    'dc.meta.title': 'Contador digital — Juan Francisco Pirez',
    'dc.meta.description': 'Proyecto personal: un contador de eventos diario con esquemático propio y PCB de dos capas en KiCad, firmware en C y un gabinete imprimible en 3D. En desarrollo.',
    'dc.brandLabel': 'Juan Francisco Pirez, portafolio',
    'dc.nav.label': 'Secciones del proyecto',
    'dc.nav.all': 'Proyectos',
    'dc.nav.enclosure': 'Gabinete',
    'dc.eyebrow': 'Proyecto personal · Hardware embebido',
    'dc.status': 'En desarrollo',
    'dc.intro': 'Un contador para una entrada de contacto seco que guarda un historial diario y lo muestra en un LCD de 16 × 2. Diseñé el circuito, la PCB, el firmware y el gabinete.',
    'dc.hero.alt': 'Vista 3D de la PCB de dos capas con el microcontrolador, la FRAM, el reloj de tiempo real, la pila de respaldo, el capacitor de respaldo y las borneras',
    'dc.hero.cap1': 'PCB principal, 120 × 90 mm, dos capas',
    'dc.hero.cap2': 'Render 3D en KiCad de la placa actual',
    'dc.facts.work': 'Mi trabajo',
    'dc.facts.workVal': 'Esquemático, PCB, firmware, gabinete',
    'dc.facts.tools': 'Herramientas',
    'dc.facts.stage': 'Etapa',
    'dc.facts.stageVal': 'Placa lista para fabricar, todavía sin montar',
    'dc.pcb.kicker': 'DISEÑO DE PCB',
    'dc.pcb.kicker2': 'Del esquemático al layout en KiCad',
    'dc.pcb.title': 'La placa',
    'dc.pcb.p1': 'El esquemático tiene cinco hojas: alimentación, entrada de contacto, reloj y memoria, display y botones, y el microcontrolador. Los conteos se guardan en FRAM. Cuando cae la alimentación de 12 V, un supervisor avisa al microcontrolador y un capacitor de 2200 µF mantiene la placa alimentada el tiempo suficiente para terminar la escritura.',
    'dc.pcb.p2': 'Ubiqué los componentes según las restricciones del gabinete y ruteé la placa en dos capas. Freerouting hizo la primera pasada; después ajusté el ancho de las pistas por clase de red, agregué vías de cosido a GND y adapté las reglas de diseño a las capacidades de ensamblado de JLCPCB.',
    'dc.pcb.topAlt': 'Vista superior de la PCB con los designadores de los componentes',
    'dc.pcb.topCap': 'Cara superior. Los dos botones frontales (SW1, SW2) y el conector del LCD (J4) están donde los necesita el gabinete.',
    'dc.pcb.copperAlt': 'Ruteo de la PCB con la capa superior en rojo y la inferior en azul, sin los planos de tierra',
    'dc.pcb.copperCap': 'Ruteo: capa superior en rojo, capa inferior en azul. Los planos de tierra están ocultos para que se vean las pistas.',
    'dc.spec.mcu': 'Microcontrolador',
    'dc.spec.storage': 'Almacenamiento',
    'dc.spec.clock': 'Reloj',
    'dc.spec.clockVal': 'MCP7940N, cristal de 32,768 kHz, respaldo CR2032',
    'dc.spec.power': 'Alimentación',
    'dc.spec.powerVal': 'Entrada de 12 V DC, regulador MCP1799, supervisor TPS3808',
    'dc.spec.checks': 'Verificaciones',
    'dc.spec.checksVal': 'ERC y DRC sin errores, netlist comparada con 42 redes esperadas',
    'dc.spec.routing': 'Ruteo',
    'dc.spec.routingVal': '0,25 mm señal, 0,5 mm potencia, 131 vías',
    'dc.fw.kicker2': 'Parcial',
    'dc.fw.p1': 'Una biblioteca en C con la lógica de conteo, almacenamiento y calendario. Se prueba en la PC y las mismas fuentes compilan para AVR. Un conteo solo se confirma después de haberse escrito, y el almacenamiento usa dos bancos con CRC para poder recuperar una escritura interrumpida.',
    'dc.fw.p2': 'Falta: los drivers del LCD y del ADC, la tarea del reloj y el bucle principal.',
    'dc.enc.kicker': 'GABINETE',
    'dc.enc.kicker2': 'FreeCAD, imprimible en 3D',
    'dc.enc.title': 'El gabinete',
    'dc.enc.p1': 'La caja se monta atravesando la puerta de un tablero y está dimensionada en torno a la PCB: 1 mm de holgura a los lados y un frente de 134 × 105,5 mm. La placa va fijada a la tapa trasera, así que el cableado se hace desde atrás con la puerta abierta. El CAD se genera con un script y se verifica que no interfiera con la PCB exportada.',
    'dc.enc.frontAlt': 'Vista frontal del gabinete con el LCD y dos botones',
    'dc.enc.frontCap': 'Panel frontal. Los datos del display son ilustrativos.',
    'dc.enc.explodedAlt': 'Vista explosionada: carcasa frontal, PCB y tapa trasera',
    'dc.enc.explodedCap': 'Vista explosionada del mismo modelo CAD.',
    'dc.footer.date': 'Diciembre 2026'
  };

  const SWITCH_LABEL = { en: 'Ver en español', es: 'View in English' };
  const root = document.documentElement;
  const originals = new WeakMap();

  const parseAttrs = el => (el.dataset.i18nAttr || '')
    .split(';').map(pair => pair.split(':').map(s => s.trim())).filter(([attr, key]) => attr && key);

  // Remember the English (original) content the first time we touch an element.
  const remember = el => {
    if (!originals.has(el)) {
      const attrs = {};
      parseAttrs(el).forEach(([attr]) => { attrs[attr] = el.getAttribute(attr); });
      originals.set(el, { html: el.innerHTML, attrs });
    }
    return originals.get(el);
  };

  const apply = lang => {
    const es = lang === 'es';
    document.querySelectorAll('[data-i18n], [data-i18n-attr]').forEach(el => {
      const original = remember(el);
      const key = el.dataset.i18n;
      if (key) el.innerHTML = es && key in ES ? ES[key] : original.html;
      parseAttrs(el).forEach(([attr, attrKey]) => {
        el.setAttribute(attr, es && attrKey in ES ? ES[attrKey] : original.attrs[attr]);
      });
    });
    root.lang = lang;
    document.querySelectorAll('.lang-switch').forEach(button => {
      button.setAttribute('aria-label', SWITCH_LABEL[lang]);
      button.setAttribute('lang', es ? 'en' : 'es');
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  };

  const saved = (() => { try { return localStorage.getItem('lang'); } catch { return null; } })();
  const browserPrefersSpanish = (navigator.languages || [navigator.language || '']).some(l => /^es\b/i.test(l));
  let current = saved === 'es' || saved === 'en' ? saved : (browserPrefersSpanish ? 'es' : 'en');

  const setLang = lang => {
    current = lang;
    try { localStorage.setItem('lang', lang); } catch { /* private mode */ }
    apply(lang);
  };

  window.i18n = { get lang() { return current; }, setLang };

  document.querySelectorAll('.lang-switch').forEach(button => {
    button.addEventListener('click', () => setLang(current === 'es' ? 'en' : 'es'));
  });

  apply(current);
})();
