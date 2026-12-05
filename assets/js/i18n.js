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
    'dc.footer.date': 'Diciembre 2026',

    /* ---------- SOCPA: home card ---------- */
    'cat.thesis': 'Proyecto de grado · Control predictivo',
    'p.socpa.title': 'SOCPA – Control predictivo de pozos de agua',
    'p.socpa.view': 'Ver el proyecto SOCPA',
    'p.socpa.alt': 'Ilustración de tres pozos que bombean desde un acuífero hacia un tanque, con nodos de campo conectados a un nodo de control y una pantalla SCADA',
    'p.socpa.summary': 'Control predictivo basado en modelo que decide qué bombas encender en un sistema de varios pozos, según la demanda, el costo de la energía y el cuidado del acuífero. Modelo físico, campaña de 480 simulaciones y SCADA web.',

    /* ---------- SOCPA: project page ---------- */
    'sp.meta.title': 'SOCPA, control predictivo de pozos de agua — Juan Francisco Pirez',
    'sp.meta.description': 'Proyecto de grado de Ingeniería en Electrónica: un controlador predictivo que coordina las bombas de varios pozos de agua subterránea, validado con una campaña de 480 simulaciones, un SCADA web y un prototipo a escala.',
    'sp.nav.results': 'Resultados',
    'sp.eyebrow': 'Proyecto de grado · Control y automatización',
    'sp.status': 'Ingeniería en Electrónica · ORT 2026',
    'sp.acronym': 'SISTEMA DE OPTIMIZACIÓN Y CONTROL DE POZOS DE AGUA',
    'sp.intro': 'En la zona del acuífero Raigón, nueve de cada diez personas toman agua que sale de un pozo. Las bombas de esos pozos se suelen prender y apagar con reglas simples, que no tienen en cuenta cuánto cuesta la energía a esa hora ni cuánto aguanta el acuífero. En nuestra tesis quisimos medir cuánto se gana si el sistema planifica con unas horas de anticipación.',
    'sp.hero.svgTitle': 'El sistema SOCPA: tres pozos bombean desde el acuífero hacia un tanque; un nodo de campo en cada pozo se comunica por MQTT con el nodo de control que ejecuta el MPC, y un SCADA web muestra el estado.',
    'sp.hero.aqLevel': 'nivel del acuífero',
    'sp.hero.aquifer': 'Acuífero Raigón (caso de referencia)',
    'sp.hero.well1': 'Pozo 1',
    'sp.hero.well2': 'Pozo 2',
    'sp.hero.well3': 'Pozo 3',
    'sp.hero.pump': 'bomba',
    'sp.hero.tank': 'Tanque',
    'sp.hero.demand': 'Demanda',
    'sp.hero.mqtt': 'MQTT · WiFi',
    'sp.hero.control': 'Nodo de control · MPC',
    'sp.hero.log': 'registro · CSV',
    'sp.hero.scada': 'SCADA web',
    'sp.hero.cap1': 'Esquema del sistema: pozos, acuífero, tanque, nodos de campo, nodo de control y SCADA',
    'sp.hero.cap2': 'Ilustración propia, sin escala',
    'sp.nav.problem': 'El problema',
    'sp.nav.solution': 'La solución',
    'sp.why.kicker': 'POR QUÉ IMPORTA',
    'sp.why.kicker2': 'Agua subterránea en Uruguay',
    'sp.why.title': 'Un acuífero no avisa cuando se lo está sobreexplotando',
    'sp.why.p1': 'El Sistema Acuífero Raigón, en San José, es el recurso subterráneo más usado del país, y la mayoría de la gente de la zona depende de él para tomar agua. Cuando se bombea de más, el nivel baja despacio y nadie lo nota hasta que un pozo empieza a rendir menos. Por eso DINAGUA limita cuántas horas por día puede bombear cada pozo.',
    'sp.why.p2': 'Al mismo tiempo, la energía es uno de los costos principales de operar un campo de pozos, y la tarifa de UTE para grandes clientes cambia según la hora. Correr el bombeo unas horas puede ahorrar bastante plata sin sacar un litro de más.',
    'sp.why.p3': 'La pregunta del proyecto fue si se podían cuidar las dos cosas a la vez: gastar menos en energía sin exigirle más al acuífero ni a las bombas.',
    'sp.sol.kicker': 'LA SOLUCIÓN',
    'sp.sol.title': 'Un controlador que mira seis horas hacia adelante',
    'sp.sol.p1': 'SOCPA decide qué bombas prender, cada seis minutos. Con un modelo físico de los pozos y del tanque, el pronóstico de demanda y la tarifa eléctrica, simula las próximas seis horas, busca el plan de bombeo más barato que respete todos los límites y aplica solo el primer paso. Seis minutos después vuelve a medir y empieza de nuevo.',
    'sp.sol.p2': 'A diferencia de una regla por niveles, se puede anticipar: como sabe que la punta empieza a las seis de la tarde, llena el tanque antes y deja descansar las bombas en las horas caras.',
    'sp.sol.p3': 'Para que no quedara en algo teórico, armamos el caso de estudio con datos públicos reales: una industria sobre el Raigón con derecho a extraer unos 2 millones de m³ por año, sus pozos tal como figuran en el visualizador de DINAGUA, la transmisividad del informe de monitoreo de 2024 y la tarifa horaria de UTE.',
    'sp.facts.team': 'Equipo',
    'sp.facts.tools': 'Herramientas',

    'sp.prob.kicker': 'EL PROBLEMA',
    'sp.prob.kicker2': 'Cómo se operan hoy los pozos',
    'sp.prob.title': 'Hoy una bomba arranca cuando el tanque baja',
    'sp.prob.p1': 'En un campo de pozos típico, cada bomba tiene un nivel de arranque y otro de parada en el tanque, o es el operador quien decide cuál prender. Funciona: el agua llega. Pero tiene costos que no se ven a simple vista.',
    'sp.prob.p2': 'Si el tanque baja a las siete de la tarde, se bombea a las siete de la tarde, en plena hora punta, cuando la energía cuesta unas cinco veces más que de noche. Algunos pozos terminan trabajando mucho más que otros, y a su alrededor el nivel del agua baja más de lo que debería. Y las bombas que arrancan y paran todo el tiempo se gastan antes.',
    'sp.prob.statsLabel': 'Datos del caso de estudio',
    'sp.prob.s1': 'de superficie del Sistema Acuífero Raigón',
    'sp.prob.s2': 'de la población de la zona se abastece de agua subterránea',
    'sp.prob.s3': 'de bombeo diario como máximo por pozo (DINAGUA)',
    'sp.prob.s4': 'el precio de la energía en hora punta frente al de hora valle',
    'sp.goals.title': 'Lo que tiene que equilibrar',
    'sp.goals.g1t': 'Demanda',
    'sp.goals.g1': 'Que nunca falte agua en el tanque.',
    'sp.goals.g2t': 'Costo energético',
    'sp.goals.g2': 'Bombear en las horas baratas siempre que haya lugar en el tanque para hacerlo.',
    'sp.goals.g3t': 'Acuífero',
    'sp.goals.g3': 'Que ningún pozo baje de su nivel de referencia.',
    'sp.goals.g4t': 'Equipos',
    'sp.goals.g4': 'Repartir las horas entre bombas, sin marchas eternas ni arranques seguidos.',

    'sp.arch.kicker': 'ARQUITECTURA',
    'sp.arch.kicker2': 'Prototipo a escala',
    'sp.arch.title': 'Cómo está armado',
    'sp.arch.p1': 'Cada pozo tiene un nodo de campo: un ESP8266 que lee el nivel de agua con un sensor de presión y prende o apaga la bomba con un relé. Todos los nodos mandan su nivel por MQTT a una Raspberry Pi 4, que corre el controlador y devuelve la orden. Seis minutos alcanzan de sobra, porque un pozo o un tanque no cambian tanto en ese tiempo.',
    'sp.arch.p2': 'El SCADA quedó afuera del lazo a propósito. El nodo de control escribe un CSV y la interfaz lo lee, así que si uno de los dos se cae, el otro sigue andando. El prototipo es a escala, con bombas chicas de 12 V.',
    'sp.arch.svgTitle': 'Lazo de control: el sensor de presión es leído por un ADS1115 y un ESP8266, que publica el nivel por MQTT hacia la Raspberry Pi. El MPC calcula la orden, que vuelve por MQTT al ESP8266 y al relé que acciona la bomba. La Raspberry Pi también escribe un CSV que lee el SCADA.',
    'sp.arch.field': 'NODO DE CAMPO · UNO POR POZO',
    'sp.arch.ctrl': 'NODO DE CONTROL · RASPBERRY PI 4',
    'sp.arch.sensor': 'Sensor de presión',
    'sp.arch.adc': 'ADC de 16 bits',
    'sp.arch.espRole': 'lee · publica · acciona',
    'sp.arch.relay': 'Relé',
    'sp.arch.relayVal': 'bobina 5 V · aislado',
    'sp.arch.pump': 'Bomba',
    'sp.arch.pumpVal': 'diafragma 12 V',
    'sp.arch.levelChanges': 'cambia el nivel',
    'sp.arch.up': 'nivel de agua →',
    'sp.arch.down': '← orden ON / OFF',
    'sp.arch.every': 'cada 6 min',
    'sp.arch.broker': 'Broker MQTT',
    'sp.arch.topics': 'tópicos',
    'sp.arch.horizon': 'horizonte de 6 h',
    'sp.arch.csv': 'Registro CSV',
    'sp.arch.csvVal': 'nivel · estado · hora',
    'sp.arch.ctrlNote1': 'Sin cableado a sensores ni bombas:',
    'sp.arch.ctrlNote2': 'solo cálculo y supervisión.',
    'sp.arch.cap': 'El lazo tal como se armó en el prototipo. Las flechas verdes llevan mediciones; la bordó lleva la decisión.',

    'sp.model.kicker': 'MODELO FÍSICO',
    'sp.model.kicker2': 'Scilab → OpenModelica → Python',
    'sp.model.title': 'Cada pozo como un balance de caudal',
    'sp.model.p1': 'Cada pozo se puede pensar como un recipiente: el acuífero lo llena y la bomba lo vacía. El aporte sigue la ley de Darcy, con un coeficiente que sale de la ecuación de Thiem, y el caudal de la bomba cae fuerte cuando el nivel se acerca a su punto de succión. El tanque suma el caudal de cada bomba encendida y resta la demanda.',
    'sp.model.p2': 'Lo verificamos primero en Scilab/Xcos y después lo armamos en OpenModelica con componentes de Modelica.Fluid. Esa versión funciona como gemelo digital, con interferencia entre pozos y recarga por lluvia. Para el controlador hacía falta algo más liviano, así que usa una versión simplificada de las mismas ecuaciones, escrita en Python.',
    'sp.model.svgTitle': 'Corte de un pozo: el acuífero a nivel h_a alimenta el pozo a nivel h_i con caudal Q_in; la bomba, accionada por u_i, extrae Q_out por encima del nivel de succión h_s y lo envía al tanque de nivel h_T, que abastece la demanda Q_dem.',
    'sp.model.aquifer': 'Acuífero',
    'sp.model.well': 'Pozo i',
    'sp.model.tank': 'Tanque',

    'sp.ctrl.kicker': 'CONTROL',
    'sp.ctrl.kicker2': 'MPC económico',
    'sp.ctrl.title': 'Cómo decide',
    'sp.ctrl.p1': 'Técnicamente es un control predictivo económico, implementado con do-mpc y resuelto con CasADi e IPOPT. El costo que minimiza pondera los cuatro objetivos de arriba mediante siete pesos, y encontrar una buena combinación nos llevó buena parte del trabajo.',
    'sp.ctrl.p2': 'De cada plan de seis horas se usa solo la primera acción. El resto se descarta y se recalcula con mediciones nuevas, así que si la demanda real se aparta del pronóstico, el controlador se corrige en el paso siguiente.',
    'sp.ctrl.svgTitle': 'Horizonte deslizante: el nivel del tanque medido hasta ahora, el nivel que el MPC predice para las próximas seis horas y el plan de bombeo. El plan llena el tanque antes de la tarifa punta y se detiene durante ella; solo se aplica el primer paso.',
    'sp.ctrl.flat': 'Tarifa llano',
    'sp.ctrl.peak': 'Tarifa punta 18–22 h',
    'sp.ctrl.horizon': 'horizonte de predicción N = 6 h',
    'sp.ctrl.crit': 'banda crítica: 30 % del tanque',
    'sp.ctrl.measured': 'nivel del tanque medido',
    'sp.ctrl.predicted': 'nivel predicho',
    'sp.ctrl.now': 'ahora (k)',
    'sp.ctrl.plan': 'PLAN DE BOMBEO',
    'sp.ctrl.applied': 'se aplica',
    'sp.ctrl.on': 'ON (planificado)',
    'sp.ctrl.off': 'OFF (planificado)',
    'sp.ctrl.discarded': 'el resto del plan se descarta y se recalcula en k + 1',
    'sp.ctrl.cap': 'Esquema de una decisión. Los pasos reales duran 6 minutos (60 por horizonte); aquí los bloques son de 30 minutos para que se lea mejor.',
    'sp.ctrl.s1t': 'Medir',
    'sp.ctrl.s1': 'Niveles de cada pozo y del tanque, y cuánto tiempo lleva encendida cada bomba.',
    'sp.ctrl.s2t': 'Predecir y optimizar',
    'sp.ctrl.s2': 'Simular 6 h con el pronóstico de demanda y la tarifa, y minimizar el costo respetando los límites de nivel.',
    'sp.ctrl.s3t': 'Aplicar el primer paso',
    'sp.ctrl.s3': 'Enviar ON/OFF para los próximos 6 minutos y repetir con mediciones nuevas.',

    'sp.sim.kicker': 'SIMULACIONES',
    'sp.sim.kicker2': 'Ajuste de los pesos',
    'sp.sim.title': '480 configuraciones para quedarnos con una',
    'sp.sim.p1': 'Ajustar siete pesos a mano no era realista, así que lo encaramos como una campaña. Muestreamos 480 combinaciones con Latin Hypercube Sampling y corrimos cada una 48 horas en lazo cerrado, siempre contra un controlador de referencia que prende las bombas según el nivel del tanque y no mira la tarifa, como se hace hoy. Nos quedamos con las diez mejores, las volvimos a correr con diez perfiles de demanda distintos y probamos la ganadora durante un mes simulado. Los números de abajo salen de esas simulaciones.',
    'sp.sim.funnelLabel': 'Proceso de selección',
    'sp.sim.f1': 'configuraciones de pesos, 48 h cada una (3 pozos, 1 tanque)',
    'sp.sim.f2': 'mejores configuraciones según todas las métricas',
    'sp.sim.f3': 'corridas nuevas: cada una de las 10 con las mismas 10 semillas de demanda',
    'sp.sim.f4': 'un mes de operación con la configuración elegida',
    'sp.kpi.k1': 'menos costo energético que la referencia en un mes, 3 pozos',
    'sp.kpi.k2': 'menos costo energético en un mes, 6 pozos',
    'sp.kpi.k3': 'de error en el pronóstico de demanda cambió el ahorro mensual menos de 0,1 puntos (3 pozos)',
    'sp.comp.title': '¿Le da el tiempo a una Raspberry Pi?',
    'sp.comp.lead': 'Tiempo de cálculo de un paso con 6 pozos en una Raspberry Pi 4 (4 GB), en cuatro corridas de 24 h. Cada paso tiene seis minutos disponibles.',
    'sp.comp.aria': 'Promedio de 6,6 s y peor caso de 47 s por paso, sobre un presupuesto de 360 s',
    'sp.comp.budget': 'presupuesto de 360 s',
    'sp.comp.avg': '6,6 s de promedio por paso',
    'sp.comp.worst': '47 s el paso más lento observado',
    'sp.run.title': 'La configuración elegida, en 48 horas',
    'sp.run.p1': 'El tanque se mantiene fuera de la banda crítica y las bombas trabajan en tramos largos, se turnan y paran durante la punta. En esas 48 horas gastó en energía el 66 % de lo que gastó el controlador de referencia.',
    'sp.run.alt1': 'Gráficas de simulación de 48 horas: nivel de los tres pozos, nivel del tanque, acciones de control de las tres bombas y demanda',
    'sp.run.alt2': 'Gráficas de simulación de 48 horas: tiempo de encendido continuo por bomba, tiempo acumulado y tarifa eléctrica',
    'sp.run.cap': 'Resultados de la tesis. Arriba: niveles de pozos y tanque, órdenes de las bombas y demanda. Abajo: tiempo de marcha continuo y acumulado, y la tarifa.',

    'sp.scada.kicker2': 'Python · Flask · WebSockets',
    'sp.scada.title': 'Supervisión desde el navegador',
    'sp.scada.p1': 'Hicimos nuestro propio SCADA web en vez de pagar una licencia. Un servidor Flask manda cada cambio a los navegadores abiertos mediante Socket.IO; hay un mapa Leaflet con los pozos, gráficas en Chart.js y Bootstrap para que también se pueda usar desde el celular. El operador ve la columna de agua de cada pozo, el caudal, las horas de marcha y el estado de la bomba, y puede editar el pronóstico de demanda que va a usar el MPC.',
    'sp.scada.p2': 'Cualquier bomba se puede pasar a manual, y en ese caso el controlador no la toca. Si un nodo de campo deja de reportar, su bomba se apaga y la estación aparece como inactiva. Probamos la interfaz con actualizaciones de más de 10 Hz, archivos corruptos y varios clientes a la vez.',
    'sp.scada.alt': 'Pantalla del SCADA: mapa con los pozos a la izquierda, gráfica del pronóstico de demanda a la derecha y una tarjeta por pozo con nivel, caudal, horas y estado de la bomba',
    'sp.scada.cap': 'Pantalla principal: mapa de pozos, pronóstico de demanda y una tarjeta por estación con selector automático/manual.',


    'sp.footer.left': 'SOCPA · Proyecto de grado de Ingeniería en Electrónica, Universidad ORT Uruguay',
    'sp.footer.date': 'Marzo 2026'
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
