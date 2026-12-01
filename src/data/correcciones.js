// Correcciones sobre el contenido rescatado del WordPress (fuente.json), revisión del 12-nov-2026.
// Se aplican en cada build antes de armar las páginas, así no reaparecen si fuente.json se regenera.
// Regla: no se inventa nada. Lo que depende de CBPS se oculta y queda en la lista de pendientes.

// 1) Erratas y siglas: se aplican a todo el texto visible (title, desc, H1, encabezados, párrafos, listas, FAQ y tablas).
export const REEMPLAZOS = [
  [/[\uE000-\uF8FF]/g, ''], // glifos de la fuente de iconos de Divi que quedaron en el texto
  [/finaciamiento/g, 'financiamiento'],
  [/POWESTE/g, 'POWEST'],
  [/Telecomuni-caciones/g, 'Telecomunicaciones'],
  [/sistemas crítico(?!s)/g, 'sistemas críticos'],
  [/Una generador/g, 'Un generador'],
  [/Generadores Stanford/g, 'Generadores Stamford'],
  [/(^|[^¿])Por qué adquirir tu planta/g, '$1¿Por qué adquirir tu planta'],
  [/Tranferencias asco/gi, 'Transferencias ASCO'],
  [/RSPM/g, 'RPSM'], // la marca es RPSM (logo, title y 7 menciones en la misma página)
  [/C&D de Dinasty/g, 'C&D Dynasty'], // la misma página dice «Dynasty High Rate Max»
  [/Enersys/g, 'EnerSys'],
  [/infromación/g, 'información'],
  [/explicamos porque/g, 'explicamos por qué'],
  [/emergecia/g, 'emergencia'],
  [/emiciones/g, 'emisiones'],
  [/técnical/g, 'técnica'],
  [/líneal/g, 'lineal'],
  [/(\d) ?mtrs\b/g, '$1 m'],
  [/(\d)hrs\b/g, '$1 h'],
  [/(^|[^¡])Sin más pretextos!/g, '$1¡Sin más pretextos!'],
  [/(^|[^¡])No lo compres!/g, '$1¡No lo compres!'],
  [/Nosostros/g, 'Nosotros'],
  [/el quipo es/g, 'el equipo es'],
  [/diltro/g, 'filtro'],
  [/baerías/g, 'baterías'],
  [/sitema/g, 'sistema'],
  [/fotovoltáicos/g, 'fotovoltaicos'],
  [/equipos \./g, 'equipos.'],
  [/enrgía/g, 'energía'],
  [/eléctric(?![a-záéíóúñ])/g, 'eléctrica'],
  [/porfesional/g, 'profesional'],
  [/eleccielección ý/g, 'elección y'],
  [/todo méxico/g, 'todo México'],
  [/ciégamente/g, 'ciegamente'],
  [/protegamos/g, 'protejamos'],
  [/ ,/g, ','],
  [/Memebresía/g, 'Membresía'],
  [/paoyo/g, 'apoyo'],
  [/ténico/g, 'técnico'],
  [/routeadores/g, 'enrutadores'],
  [/ són\b/g, ' son'],
  [/¿Éste negocio/g, '¿Este negocio'],
  [/soluciones,desarrollar/g, 'soluciones, desarrollar'],
  [/alaración/g, 'aclaración'],
  [/comaprtir/g, 'compartir'],
  [/podido lograra/g, 'podido lograr'],
  [/dando click aquí/g, 'dando clic aquí'],
  [/recopilamosestos/g, 'recopilamos estos'],
  [/Através/g, 'A través'],
  [/en laces/g, 'enlaces'],
  [/La presentes Políticas/g, 'Las presentes Políticas'],
  [/El NEMA contribuyen/g, 'Las normas NEMA contribuyen'],
  [/^La configuración de cuchilla\. Las normas NEMA/g, 'Configuración de clavija de vuelta: las normas NEMA'],
  [/^¿Baterías es mejor en serie o paralelo\?$/g, '¿Baterías en serie o en paralelo?'],
  [/(\d)años/g, '$1 años'],
  [/(?<![\w.@/-])cbps(?![\w.@-])/g, 'CBPS'],
  [/(\d) ?%/g, '$1\u00a0%'], // auditoría CBPS (reporte 05): «99 %» // la marca en minúscula (fuera de correos y dominios)
];

// 2) Bloques que se quitan en todo el sitio (texto de plantilla Divi, cifras de experiencia que se contradicen, restos sueltos).
export const BLOQUES_FUERA = [
  /^Your content goes here/i,
  /^Más de 15 años en soluciones de energía/i, // 15 / 10 / 17 años: la home actual no da cifra → pendiente de CBPS
  /^\.$/,
  /^(Solicitar asesoría para mi planta[\s\S]*?)?Ver plantas disponibles/i, // etiquetas de botones sueltas de la promo caducada
];

// 3) Por página: secciones o bloques fuera, y H1/title/desc completos (keyword del pen de Diego, sección 3).
const tituloSeccion = (re) => (s) => re.test(s.h || '');
const bloque = (re) => (b) => re.test(b.x || b.q || '');

export const POR_PAGINA = {
  '/productos/plantas-de-emergencia/': {
    // promo «últimas 3 plantas premium» (landing del 28-jul-2026, existencias, bonos y vino sin confirmar para noviembre)
    seccionesFuera: [/^Nos quedan pocas Unidades/i, /^TODAS LAS CONFIGURACIONES/i, /^DISPONIBLE EN TRES CAPACIDADES/i, /^Venta de planta de \d+ kW/i,
      /^Conoce el precio especial de lanzamiento/i, /^Inventario limitado/i, /^ASEGURA LA CONTINUIDAD DE TU OPERACIÓN$/, /^¡SEGURO TE CONVIENE/i,
      /^¿TODAVÍA TE QUEDAN DUDAS/i, /^¡NO HAY MÁS PRETEXTOS/i, /^¡QUIERO COMPRAR/i],
    desc: 'Plantas de emergencia y plantas eléctricas diésel para empresas e industria. Te ayudamos a elegir la capacidad correcta ante cortes de energía.',

    reemplazos: [[/^Controles DeepSea$/, 'Accesorios: controladores DeepSea']], // reporte de observaciones 2: DeepSea como accesorio de plantas
  },
  '/politica-privacidad/': {
    // texto por defecto de WordPress (comentarios, Gravatar, cuentas, spam): en un sitio estático no aplica
    seccionesFuera: [/^Tus comentarios$/, /^Medios$/, /^Con quién compartimos tus datos$/, /^Cuánto tiempo conservamos tus datos$/, /^Dónde enviamos tus datos$/],
    bloquesFuera: [/^ENLACES DE INTERÉS$/, /^Si tienes una cuenta o has dejado comentarios/],
    reemplazos: [[/SuprePicos/g, 'CBPS']],
    // responsable = CBPS; razón social y domicilio fiscal: pendientes de CBPS (no se muestran para no dejar un hueco)
    agregar: { seccion: /^Quiénes somos$/, alInicio: true, bloques: [{ t: 'p', x: 'El responsable del tratamiento de tus datos personales es CBPS.' }] },
    agregar2: { seccion: /^Qué derechos tienes sobre tus datos$/, alInicio: true, bloques: [{ t: 'p', x: 'Puedes solicitar a CBPS el acceso, la rectificación o la cancelación de tus datos personales, u oponerte a su uso, por los medios de contacto de este sitio.' }] },
    desc: 'Aviso de privacidad de CBPS: qué datos personales recogemos en este sitio, para qué los usamos, cómo los protegemos y cómo ejercer tus derechos.',
  },
  '/blog/formulas-electricas-para-instalaciones/': { seccionesFuera: [/Comments?$/i] },
  '/servicios/renta-de-plantas-de-emergencia/': {
    seccionesFuera: [/^Testimonios de Clientes$/i], // testimonios genéricos sin respaldo → a confirmar con CBPS
    bloquesFuera: [/^Soporte Técnico 24\/7$/i, /^Disponibilidad de soporte técnico especializado las 24 horas/i],
    desc: 'Renta de plantas de emergencia IGSA y Generac por 10 h: incluye operador, atención de los equipos rentados y cableado lineal de hasta 30 m.',
  },
  '/servicios/renta-y-financiamiento-de-ups-trifasico/': {
    // restos del módulo de blog de Divi y bloque de contacto con otra dirección (CP 03040)
    seccionesFuera: [/^Testimonios de Clientes$/i, /^Últimas Publicaciones del Blog$/i, /^¿Por qué una planta de emergencia emite humo\?$/, /^Tabla de la NEMA$/],
    bloquesFuera: [/^Apoyo técnico 24\/7/i, /^Soporte Técnico 24\/7$/i, /^Monitoreo Remoto$/i, /^Garantía Extendida$/i,
      /^Ago 27, 2024/, /^CONSEJOS TÉCNICOS$/, /^Phone$/, /^\(55\) 2171-0020$/, /^Email$/, /^javier\.galindo@cbps\.com\.mx$/, /^Dirección$/, /^Av\. Río churubusco/],
    seccionHAnula: [/^Cuidado de plantas eléctricas$/],
    reemplazos: [[/24\/70/g, '24/7']],
    h1: 'No compres tu UPS: renta y financiamiento de sistemas UPS trifásicos', // 2.ª auditoría 10.3
  },
  '/promociones/': {
    bloquesFuera: [/^“Gracias a CBPS, hemos podido mantener/, /^“La renta de UPS con CBPS ha sido/, /^Monitoreo Continuo$/, /^Con tecnología de monitoreo en tiempo real/],
    seccionHAnula: [/^Testimonios de Clientes$/],
    desc: 'Renta y financiamiento de sistemas UPS, pólizas anuales de mantenimiento y consultoría para proteger las cargas eléctricas críticas de tu empresa.',

    h1: 'Promociones: renta y financiamiento de UPS y pólizas de mantenimiento', // la página solo trae esas ofertas (revisión editorial 25-nov)
  },
  '/libro-gratis/': {
    reemplazos: [[/Con más de diez años de experiencia, he podido lograra? dejar/g, 'A lo largo de mi experiencia he podido dejar'], [/^Con 49 años de edad y más de 17 años de experiencia en el sector, Javier/g, 'Javier']],
  },
  '/nosotros/': { seccionHAnula: [/^n conttarnos$/] },
  '/productos/': {
    h1: 'Protección de cargas críticas: sistema integral eléctrico', seccionHAnula: [/^SISTEMA INTEGRAL ELÉCTRICO\|CBPS$/],
  },
  '/productos/aire-de-precision/': {
    h1: 'Aires acondicionados de precisión para infraestructura crítica', seccionHAnula: [/^Infraestructura Crítica$/],
  },
  '/productos/aire-de-precision/stulz/': {
    desc: 'Aires acondicionados STULZ para data centers, cuartos de servidores e infraestructura crítica. CBPS te asesora para elegir la climatización adecuada.',
  },
  '/productos/baterias-industriales/baterias-de-ciclo-profundo/': {
    h1: 'Baterías de ciclo profundo: qué son, cómo funcionan y dónde se utilizan', seccionHAnula: [/^Qué son, cómo funcionan y dónde se utilizan\.$/],
  },
  '/productos/baterias-industriales/enersys/': { h1: 'Baterías EnerSys para UPS y sistemas de respaldo', title: 'Baterías EnerSys para UPS' },
  '/productos/baterias-industriales/trojan/': { h1: 'Baterías Trojan de ciclo profundo' },
  '/productos/baterias-industriales/invermexa/': {
    h1: 'Baterías Invermexa Forza para UPS y telecomunicaciones', title: 'Baterías Invermexa para UPS',
    desc: 'Baterías Invermexa para UPS, telecomunicaciones, centros de datos y aplicaciones donde la continuidad operativa es crítica. Asesoría de CBPS.',
  },
  '/productos/baterias-industriales/csb/': {
    h1: 'Baterías CSB para UPS: evita fallas por una batería mal seleccionada', title: 'Baterías CSB para UPS',
  },
  '/productos/baterias-industriales/powest/': {
    h1: 'Baterías Powest para UPS, energía solar y sistemas de respaldo',
    desc: 'Powest tiene series de baterías para aplicaciones específicas: UPS, energía solar y respaldo. Te ayudamos a elegir la serie y el modelo adecuados.',
  },
  '/productos/baterias-industriales/baterias-para-ups/': {
    desc: 'Las baterías de respaldo se parecen por fuera; lo que importa está adentro: química, ciclo de vida y compatibilidad con tu UPS. Guía para elegirla.',
  },
  '/productos/ups/eaton/': {
    desc: 'Sistemas UPS Eaton para respaldo y protección de energía en infraestructura de TI y aplicaciones críticas. CBPS te ayuda a elegir el modelo.',
  },
  '/productos/baterias-industriales/lth/': {
    // B2B: el pen deja fuera el mercado residencial y de consumo; se usa lo que ya dice la fuente (vehículos comerciales, servicio pesado)
    h1: 'Baterías LTH de arranque para vehículos comerciales y servicio pesado', title: 'Baterías LTH de arranque',
    desc: 'Baterías LTH de arranque para vehículos comerciales, equipos y servicio pesado. En CBPS te ayudamos a elegir el modelo compatible con tu aplicación.',
    reemplazos: [[/^Encuentra la batería LTH ideal para tu vehículo o equipo/g, 'Encuentra la batería LTH adecuada para tus vehículos o equipos'], [/^¿No sabes qué batería necesita tu vehículo\?$/g, '¿No sabes qué batería necesita tu equipo?']],
  },
  '/productos/magic-battery/': {
    // la fuente dice «proyectos residenciales y pequeñas instalaciones»: se enfoca en pequeñas instalaciones, sin datos nuevos
    h1: 'Magic Battery: respaldo de energía sin combustible para pequeñas instalaciones', title: 'Magic Battery | Respaldo de energía sin combustible',
    desc: 'Magic Battery de CBPS: inversor POWEST con baterías de ciclo profundo para respaldar cargas esenciales de pequeñas instalaciones, sin combustible.',
    reemplazos: [[/tu hogar no tiene por qué quedarse/g, 'tu instalación no tiene por qué quedarse'], [/Respaldo eléctrico para tu hogar,/g, 'Respaldo eléctrico para pequeñas instalaciones,'],
      [/respaldar todo tu hogar/g, 'respaldar toda tu instalación'], [/^Iluminación residencial$/g, 'Iluminación'], [/áreas prioritarias de tu hogar/g, 'áreas prioritarias de tu instalación'],
      [/respaldar tu hogar/g, 'respaldar tu instalación'], [/^!MÁS QUE UN EQUIPO/g, '¡MÁS QUE UN EQUIPO'], [/TU HOGAR/g, 'TU INSTALACIÓN'], [/tu hogar o instalación/g, 'tu instalación'], [/tu hogar/g, 'tu instalación'], [/toda mi casa/g, 'toda mi instalación']],
  },
  '/productos/baterias-industriales/america/': { h1: 'Baterías América: venta y asesoría especializada' },
  '/blog/': { h1: 'Blog de plantas de emergencia, UPS y baterías industriales' },
  '/productos/ups/cyberpower/': { h1: 'UPS CyberPower: sistemas de respaldo y protección' },
  '/blog/como-hacer-la-instalacion-de-un-ups/': {
    h1: 'Cómo hacer la instalación de un UPS según sus características', title: 'Cómo hacer la instalación de un UPS según sus características',
  },
  '/blog/configuracion-de-clavija-de-vuelta/': {},
  // ---- auditoría de CBPS (reportes del 21 y 24-nov), aplicada el 25-nov ----
  '/productos/ups/': {
    reemplazos: [
      [/^La tecnologías como doble conversión, proporciona una alimentación controlada y estable\.$/, 'La tecnología de doble conversión proporciona una alimentación controlada y estable.'],
      [/ Los mejores ups\.$/, ' Soluciones UPS para aplicaciones profesionales.'],
      [/^Diseñadas para asegurar la continuidad de tus operaciones críticas\. Amplio rango de voltaje de entrada$/, 'Diseñadas para asegurar la continuidad de tus operaciones críticas, con un amplio rango de voltaje de entrada.'],
    ],
    // reporte 01, observación 02: «UPS Online» y «UPS Online de doble conversión» eran la misma tecnología con dos nombres
    fn: (p) => {
      const qp = p.sections.find((s) => /^¿Qué protege realmente un sistema UPS\?$/.test(s.h || ''));
      if (qp) { let prev = null; for (const b of qp.body) { if (b.t === 'h3' && prev?.t === 'h3') b.t = 'p'; prev = b; } }
      const tec = p.sections.find((s) => /^Conoce las principales tecnologías UPS$/.test(s.h || ''));
      if (!tec) return;
      const body = [];
      for (let i = 0; i < tec.body.length; i++) {
        const b = tec.body[i];
        if (b.t === 'h3' && b.x === '¿No sabes cuál necesitas?') continue;
        if (b.t === 'h3' && b.x === 'UPS' && tec.body[i + 1]?.x === 'Online') { i++; body.push({ t: 'h3', x: 'UPS online de doble conversión para aplicaciones profesionales' }); continue; }
        if (b.t === 'h3' && b.x === 'UPS Interactivo') { body.push({ t: 'h3', x: 'UPS interactivo' }); continue; }
        if (b.t === 'h3' && b.x === 'UPS Online de doble conversión') { body.push({ t: 'h3', x: 'UPS online de doble conversión para cargas críticas de mayor capacidad' }); continue; }
        if (b.t === 'p' && /^Para aplicaciones donde se requiere respaldo y regulación/.test(b.x)) { body.push({ t: 'p', x: b.x + ' Ante un corte, transfiere la carga a baterías en unos milisegundos.' }); continue; }
        if (b.t === 'p' && /^Para cargas críticas que requieren un nivel superior/.test(b.x)) { body.push({ t: 'p', x: 'Para cargas críticas que requieren un nivel superior de protección: equipos de mayor capacidad, con opciones de redundancia y arquitectura modular.' }); continue; }
        body.push(b);
      }
      tec.body = [{ t: 'p', x: 'Hay dos tecnologías principales. En un UPS interactivo la carga se alimenta de la red y el equipo regula el voltaje; si la red falla, transfiere a baterías. En un UPS online de doble conversión la energía pasa siempre por el rectificador y el inversor, así que la carga no percibe el paso a baterías. Dentro de la doble conversión, la diferencia está en la capacidad, la redundancia y el tipo de instalación.' }, ...body];
    },
  },
  '/productos/baterias-industriales/': {
    reemplazos: [
      [/^Las baterías son el componente mas critico —y el mas frecuentemente fallido— en cualquier sistema de continuidad eléctrica\. Elegir el tipo correcto no es opcional: determina si su operación sobrevive un corte\.$/, 'Las baterías son el componente más crítico de cualquier sistema de continuidad eléctrica y el que falla con mayor frecuencia. Elegir el tipo correcto determina si tu operación puede continuar durante un corte.'],
      [/^Estas baterías son las utilizadas en UPS, No break, sistemas de potencia ininterrumpible\.$/, 'Son las baterías que se utilizan en UPS o sistemas de alimentación ininterrumpida (también llamados no break).'],
      [/^En esta guía aprenderá los tipos de baterías, su funcionamiento y cómo seleccionar la adecuada para su sistema\.?$/, 'En esta guía conocerás los tipos de baterías, cómo funcionan y cómo seleccionar la adecuada para tu sistema.'],
    ],
  },
  // ---- segunda auditoría de CBPS (30-nov) ----
  // 3.5 y mensajes del Ing. del 26 y 30-nov: la línea mostraba un VARIADOR (VFD, control de velocidad de motores) y no
  // el CONVERTIDOR de frecuencia que vende CBPS (convertidor estático 50 ↔ 60 Hz). Se reescribe solo con datos que ya
  // están en el sitio (ficha Industronic CFR-IND 13000); el texto definitivo sale de los folletos que enviará CBPS.
  '/productos/convertidores-de-frecuencia/': {
    h1: 'Convertidores de frecuencia de 60 a 50 Hz y de 50 a 60 Hz',
    title: 'Convertidores de frecuencia de 50 a 60 Hz y de 60 a 50 Hz',
    desc: 'Convertidores de frecuencia estáticos para alimentar equipos de 50 Hz con la red de 60 Hz, o al revés. CBPS te ayuda a elegir la capacidad en kVA.',
    fn: (p) => {
      const P = (x) => ({ t: 'p', x }), H = (x) => ({ t: 'h3', x }), F = (q, a) => ({ t: 'faq', q, a: [P(a)] });
      p.sections = [
        { h: null, body: [P('Alimenta equipos fabricados para otra frecuencia eléctrica. Un convertidor de frecuencia toma la energía de la red y entrega a la carga 50 Hz o 60 Hz, según lo que necesite el equipo.')] },
        { h: '¿Qué es un convertidor de frecuencia?', body: [
          { t: 'img', src: '2026_09_convertidor-de-frecuencia.webp', alt: 'Convertidor de frecuencia estático trifásico', w: 855, h: 1100 },
          P('Es un equipo de electrónica de potencia que cambia la frecuencia de la alimentación eléctrica: por ejemplo, de 60 Hz (la frecuencia de la red en México) a 50 Hz, o de 50 Hz a 60 Hz. Convierte la corriente alterna de entrada en corriente continua y la vuelve a generar con la frecuencia y el voltaje que requiere la carga.'),
          H('No es lo mismo que un variador de frecuencia'),
          P('Un variador de frecuencia (también llamado VFD o variador de velocidad) alimenta un motor y cambia su frecuencia para regular la velocidad. El convertidor de frecuencia alimenta equipos o instalaciones completas con una frecuencia fija distinta a la de la red.'),
        ] },
        { h: '¿Dónde se utilizan los convertidores de frecuencia?', body: [
          P('Donde hay equipos diseñados para operar a una frecuencia distinta a la de la red disponible, por ejemplo maquinaria fabricada para redes de 50 Hz que se instala en México.'),
          H('Maquinaria CNC'), P('Equipos de control numérico que requieren condiciones eléctricas compatibles con sus especificaciones de fabricación.'),
          H('Robótica industrial'), P('Sistemas automatizados que necesitan una alimentación eléctrica adecuada para sus componentes.'),
          H('Equipo médico'), P('Equipamiento especializado diseñado para operar con una frecuencia determinada.'),
          H('Telecomunicaciones e instrumentación'), P('Infraestructura y equipos de medición que requieren compatibilidad con las características de alimentación de sus equipos.'),
          H('Edificios, centros comerciales y sistemas de seguridad'), P('Equipamiento especializado que puede requerir adaptación de frecuencia.'),
        ] },
        { h: 'Qué revisamos para elegir tu convertidor', body: [
          P('La selección no se hace solo con la potencia nominal de los equipos conectados. En CBPS revisamos:'),
          { t: 'ul', items: ['Frecuencia de entrada: 50 Hz o 60 Hz.', 'Frecuencia de salida: la que necesita tu equipo.', 'Voltaje y número de fases de la instalación.', 'Capacidad requerida, en kVA.', 'Tipo de carga y su corriente de arranque.', 'Condiciones de operación: funcionamiento continuo, simultaneidad de cargas y crecimiento.'] },
        ] },
        { h: 'Marcas de convertidores de frecuencia', body: [
          P('Trabajamos con Industronic, fabricante mexicano del convertidor estático CFR-IND 13000 (de 50 a 60 Hz o de 60 a 50 Hz, de 40 a 1,200 kVA según versión y configuración), y con Powest.'),
          { t: 'img', src: '2026_09_logo-indutronic-e1789410878615.webp', alt: 'Industronic', w: 500, h: 141 },
          P('ABB ofrece variadores de frecuencia para control de motores. Si lo que necesitas es regular la velocidad de un motor, consulta la página de ABB.'),
        ] },
        { h: '¿Necesitas un convertidor de frecuencia?', body: [
          H('Cuéntanos qué equipo necesitas alimentar'),
          P('No necesitas tener todos los datos técnicos. Puedes compartirnos:'),
          { t: 'ul', items: ['Frecuencia de la red disponible (50 Hz o 60 Hz).', 'Frecuencia que necesita tu equipo.', 'Voltaje y número de fases.', 'Capacidad estimada en kVA o la placa de datos del equipo.', 'Tipo de equipo o maquinaria.', 'Ciudad o ubicación.'] },
        ] },
      ];
      p.faqs = [
        F('¿Qué es un convertidor de frecuencia?', 'Es un equipo que cambia la frecuencia de la alimentación eléctrica (por ejemplo, de 60 Hz a 50 Hz) para que funcionen equipos diseñados para una red distinta.'),
        F('¿Un convertidor de frecuencia es lo mismo que un variador de frecuencia?', 'No. El variador de frecuencia regula la velocidad de un motor cambiando la frecuencia que le entrega. El convertidor de frecuencia cambia la frecuencia de la alimentación para equipos completos. Algunos fabricantes llaman «convertidores» a sus variadores; por eso conviene confirmar qué necesitas antes de cotizar.'),
        F('¿Cuándo necesito un convertidor de frecuencia?', 'Cuando un equipo está fabricado para una frecuencia distinta a la de tu red; por ejemplo, una máquina de 50 Hz instalada en México, donde la red es de 60 Hz.'),
        F('¿Qué capacidades hay?', 'El convertidor Industronic CFR-IND 13000 se fabrica de 40 a 1,200 kVA, según versión y configuración.'),
        F('¿Cómo sé qué convertidor necesito?', 'Se revisan la frecuencia de entrada y de salida, el voltaje, las fases, la capacidad en kVA, el tipo de carga y su corriente de arranque.'),
        F('¿CBPS me puede ayudar a seleccionar el convertidor?', 'Sí. Compártenos la placa de datos de tus equipos y la frecuencia de tu red y te orientamos.'),
      ];
      p.sections.push({ h: 'Preguntas frecuentes sobre convertidores de frecuencia', body: p.faqs });
    },
  },
  // ABB: los ACS180/580/880, ACH580 y ACQ580 son variadores (drives) para motores; ABB los llama «convertidores».
  '/productos/convertidores-de-frecuencia/abb/': {
    h1: 'Variadores de frecuencia ABB para control de motores',
    title: 'Variadores de frecuencia ABB para control de motores',
    desc: 'Variadores de frecuencia ABB (ACS180, ACS580, ACS880, ACH580 y ACQ580) para regular la velocidad de motores. CBPS te ayuda a elegir la familia.',
    reemplazos: [
      [/convertidores de frecuencia de baja tensión/g, 'variadores de frecuencia de baja tensión'],
      [/\bConvertidores de frecuencia ABB\b/g, 'Variadores de frecuencia ABB'], [/\bconvertidores de frecuencia ABB\b/g, 'variadores de frecuencia ABB'],
      [/\bconvertidor de frecuencia ABB\b/g, 'variador de frecuencia ABB'], [/\bConvertidores para\b/g, 'Variadores para'], [/\bConvertidores (industriales|de propósito)/g, 'Variadores $1'],
      [/\bconvertidores ABB\b/g, 'variadores ABB'], [/\bconvertidor ABB\b/g, 'variador ABB'], [/\bconvertidores de propósito general\b/g, 'variadores de propósito general'],
      [/\bmi convertidor\b/g, 'mi variador'], [/\bdel convertidor\b/g, 'del variador'], [/\bel convertidor\b/g, 'el variador'], [/\bde convertidor\b/g, 'de variador'],
    ],
    fn: (p) => {
      const s = p.sections.find((x) => /soluciones para diferentes aplicaciones$/i.test(x.h || ''));
      if (s) s.body.push({ t: 'p', x: 'ABB llama a estos equipos «convertidores de frecuencia»; técnicamente son variadores: regulan la velocidad de un motor. Si lo que necesitas es cambiar la frecuencia de la red (de 60 a 50 Hz o al revés) para alimentar un equipo, consulta el convertidor Industronic CFR-IND 13000.' });
    },
  },
  '/productos/convertidores-de-frecuencia/industronic/': {
    // FAQ: el término correcto es «variador de frecuencia» (o de velocidad), igual que en la línea
    reemplazos: [[/^¿Es lo mismo que un variador de velocidad\?$/, '¿Es lo mismo que un variador de frecuencia?'], [/^No\. Un variador de velocidad regula/, 'No. Un variador de frecuencia (o de velocidad) regula']],
  },
  // 10.3: «UPS trifásico» en encabezados → «Sistema UPS trifásico»
  '/productos/ups/abb/': { reemplazos: [[/^UPS trifásico compacto/, 'Sistema UPS trifásico compacto'], [/^UPS trifásico para cargas críticas/, 'Sistema UPS trifásico para cargas críticas']] },
  '/productos/ups/eaton/': { reemplazos: [[/^UPS trifásico para infraestructura crítica$/, 'Sistema UPS trifásico para infraestructura crítica']] },};

// los títulos rescatados en MAYÚSCULAS pasan a tipo frase después (tc): también se corrigen en mayúsculas
for (const [re, to] of [...REEMPLAZOS]) {
  if (!re.source.includes('\\') && !re.source.includes('(') && re.source !== re.source.toUpperCase()) REEMPLAZOS.push([new RegExp(re.source.toUpperCase(), re.flags), to.toUpperCase()]);
}
// fase 2: signos de admiración de la garantía de Invermexa (van al final: antes se corrige «ELECCIELECCIÓN Ý»)
REEMPLAZOS.push([/y ¡? ?un año (de )?garantía !/gi, (m) => (m === m.toUpperCase() ? 'Y ¡UN AÑO DE GARANTÍA!' : 'y ¡un año de garantía!')]);

// ---- aplicación ----
const textoDe = (b) => b.x || b.q || '';
function cambiaTexto(obj, reglas) {
  const r = (s) => reglas.reduce((acc, [re, to]) => acc.replace(re, to), s);
  if (typeof obj.x === 'string') obj.x = r(obj.x);
  if (typeof obj.q === 'string') obj.q = r(obj.q);
  if (Array.isArray(obj.items)) obj.items = obj.items.map((i) => (typeof i === 'string' ? r(i) : i));
  if (Array.isArray(obj.rows)) obj.rows = obj.rows.map((row) => row.map((c) => (typeof c === 'string' ? r(c) : c)));
  if (Array.isArray(obj.a)) obj.a.forEach((a) => cambiaTexto(a, reglas));
}
function limpiaBloques(body, fuera) {
  return body.filter((b) => {
    if (fuera.some((re) => re.test(textoDe(b).trim()))) return false;
    // FAQ cuya respuesta es texto de plantilla: fuera la pregunta entera
    if (b.t === 'faq' && b.a?.some((a) => fuera.some((re) => re.test((a.x || '').trim())))) return false;
    return true;
  });
}

export function corregirFuente(fuenteOriginal) {
  const fuente = JSON.parse(JSON.stringify(fuenteOriginal));
  for (const [ruta, p] of Object.entries(fuente)) {
    const c = POR_PAGINA[ruta] || {};
    const reglas = [...(c.reemplazos || []), ...REEMPLAZOS];
    const fuera = [...BLOQUES_FUERA, ...(c.bloquesFuera || [])];
    const r = (s) => reglas.reduce((acc, [re, to]) => acc.replace(re, to), s || '');
    p.title = r(p.title); p.desc = r(p.desc); p.h1 = r(p.h1);
    p.sections = p.sections.filter((s) => !(c.seccionesFuera || []).some((re) => re.test(s.h || '')));
    for (const s of p.sections) {
      if ((c.seccionHAnula || []).some((re) => re.test(s.h || ''))) s.h = null;
      if (s.h) s.h = r(s.h);
      s.body = limpiaBloques(s.body, fuera);
      s.body.forEach((b) => cambiaTexto(b, reglas));
    }
    for (const k of ['agregar', 'agregar2']) {
      const a = c[k]; if (!a) continue;
      const s = p.sections.find((x) => a.seccion.test(x.h || ''));
      if (s) s.body = a.alInicio ? [...a.bloques, ...s.body] : [...s.body, ...a.bloques];
    }
    p.faqs = limpiaBloques(p.faqs || [], fuera);
    p.faqs.forEach((f) => cambiaTexto(f, reglas));
    if (c.fn) c.fn(p);
  }
  return fuente;
}

// 4) Fase 2 (12-nov tarde): titles a 25-65 caracteres con « | CBPS», metas de 165 o más recortadas y H1 sin
// mayúsculas sostenidas. Mismas palabras clave que ya tenía cada página; nada de datos nuevos.
export const FASE2 = {
  '/blog/': { title: 'Blog: plantas de emergencia, UPS y baterías' },
  '/blog/como-hacer-la-instalacion-de-un-ups/': { title: 'Cómo instalar un UPS según sus características' },
  '/blog/iec-60320-iec320/': { title: 'Norma IEC 60320 (IEC320)' },
  '/blog/tabla-de-la-nema/': { title: 'Tabla de la NEMA: conectores y receptáculos' },
  '/blog/tierras-fisicas/': { title: 'Tierras físicas en instalaciones eléctricas' },
  '/blog/norma-oficial-mexicana-nom-001-sede-2012-instalaciones-electricas-utilizacion/': { h1: 'Norma Oficial Mexicana NOM-001-SEDE-2012, instalaciones eléctricas (utilización)' },
  '/contacto/': { title: 'Contacto: habla con un ingeniero de cargas críticas' },
  '/libro-gratis/': { title: 'Libro gratis: protección de cargas críticas eléctricas' },
  '/nosotros/': { h1: 'Protección de cargas críticas sensibles' },
  '/promociones/': { title: 'Promociones en protección de cargas críticas' },
  '/productos/baterias-industriales/america/': { title: 'Baterías América: venta y asesoría' },
  '/productos/baterias-industriales/baterias-de-arranque/': { h1: 'Baterías de arranque: características, funcionamiento y aplicaciones' },
  '/productos/baterias-industriales/baterias-de-ciclo-profundo/': { title: 'Baterías de ciclo profundo: qué son y cómo funcionan' },
  '/productos/baterias-industriales/c-and-d/': { title: 'Baterías C&D para UPS y respaldo industrial' },
  '/productos/baterias-industriales/eaton/': { title: 'Baterías Eaton para UPS' },
  '/productos/baterias-industriales/kaise/': { title: 'Baterías Kaise para UPS y sistemas de respaldo' },
  '/productos/baterias-industriales/powest/': { title: 'Baterías Powest para UPS y energía solar' },
  '/productos/aire-de-precision/': { desc: 'Aires acondicionados de precisión para data centers, telecomunicaciones e infraestructura crítica: control de temperatura y humedad.' },
  '/productos/ups/': { title: 'UPS industrial: respaldo y protección de energía', desc: 'UPS industrial (no break industrial) para proteger cargas críticas. Asesoría técnica y marcas como Eaton, Vertiv y ABB para elegir la solución adecuada.' },
  '/servicios/': { title: 'Servicios: mantenimiento, reparación e instalación' },
  '/servicios/instalacion-y-dimensionamiento/': { title: 'Dimensionamiento e instalación de respaldo eléctrico' },
  '/servicios/instalacion-y-dimensionamiento/plantas-de-emergencia/': { desc: 'Cómo se dimensiona una planta de emergencia: cargas, arranque de motores, autonomía y transferencia. Instalación y puesta en marcha con CBPS.' },
  '/servicios/mantenimiento/': { title: 'Mantenimiento de plantas de emergencia y UPS' },
  '/servicios/mantenimiento/plantas-de-emergencia/': { title: 'Mantenimiento de plantas de emergencia' },
  '/servicios/reparacion-y-modernizacion/': { title: 'Reparación y modernización de equipos de respaldo' },
  '/productos/plantas-de-emergencia/igsa/': { title: 'Plantas de emergencia IGSA' },
  '/productos/plantas-de-emergencia/planelec/': { h1: 'Plantas de emergencia PLANELEC para empresas e industria' },
};

// H1, title y desc finales (después de normalizar el H1 rescatado)
export function ajustesFinales(paginas) {
  for (const [ruta, c] of [...Object.entries(POR_PAGINA), ...Object.entries(FASE2)]) {
    const p = paginas[ruta]; if (!p) continue;
    if (c.h1) p.h1 = c.h1;
    if (c.title) p.title = c.title;
    if (c.desc) p.desc = c.desc;
  }
}

// 5) Listas que se perdieron al rescatar el contenido (la frase terminaba en «:» y no seguía nada). Se recuperan del
// sitio actual (cbps.com.mx, 25-nov); si allí tampoco existe la lista, se quita la frase colgada.
const L = (...x) => ({ t: 'ul', items: x });
export const LISTAS = {
  '/productos/aire-de-precision/': [[/enfoque orientado a:$/, L('Temperatura estable: reducir variaciones que puedan afectar a los equipos.', 'Control de humedad: mantener condiciones ambientales adecuadas para la operación.', 'Operación continua: sistemas diseñados para aplicaciones donde la climatización no puede simplemente apagarse.', 'Distribución adecuada del aire: favorecer una correcta circulación del aire alrededor de los equipos.', 'Mayor control ambiental: una solución diseñada alrededor de las necesidades específicas de la instalación.')]],
  '/productos/plantas-de-emergencia/igsa/': [[/tres grandes categorías:$/, L('Plantas de emergencia a diésel: generación eléctrica para aplicaciones comerciales, industriales y proyectos que requieren respaldo ante interrupciones del suministro.', 'Plantas de emergencia a gas: alternativas que utilizan gas natural, de acuerdo con las características y la configuración del equipo seleccionado.', 'Plantas para aplicaciones industriales: equipos para proyectos que requieren mayores capacidades de generación y respaldo para procesos de mayor demanda.')]],
  '/productos/reguladores-de-voltaje/': [[/puede ayudar a:$/, L('Estabilizar la alimentación eléctrica, corrigiendo variaciones de tensión antes de que lleguen a los equipos.', 'Proteger equipos sensibles, reduciendo el impacto de condiciones de voltaje inadecuadas.', 'Mejorar la continuidad operativa, manteniendo condiciones eléctricas más adecuadas para la operación.', 'Reducir riesgos asociados a variaciones eléctricas, como parte de un esquema integral de protección.')]],
  '/productos/ups/eaton/': [[/ayudarte a revisar:$/, L('Capacidad requerida: ¿cuánta carga necesitas respaldar?', 'Tipo de carga: ¿qué equipos estarán conectados al UPS?', 'Autonomía: ¿cuánto tiempo necesitas mantener la operación?', 'Configuración eléctrica: ¿qué características tiene tu instalación?', 'Crecimiento futuro: ¿la carga aumentará con el tiempo?', 'Nivel de criticidad: ¿qué impacto tendría una interrupción de energía?')]],
  '/productos/ups/vertiv/': [[/ayudarte a evaluar:$/, L('Capacidad de carga: ¿cuántos equipos necesitas proteger y cuál es su demanda eléctrica?', 'Tipo de aplicación: ¿servidores, telecomunicaciones, automatización, industria o infraestructura crítica?', 'Autonomía: ¿cuánto tiempo necesitas mantener operando tus equipos durante una interrupción?', 'Configuración eléctrica: ¿qué tensión, fases y características tiene tu instalación?', 'Redundancia: ¿necesitas una arquitectura N+1 u otro esquema de disponibilidad?', 'Crecimiento: ¿la capacidad de tu infraestructura aumentará en el futuro?')]],
  '/productos/ups/abb/': [[/^Podemos apoyarte en:$/, null]],
  '/productos/plantas-de-emergencia/cbps/': [[/Podemos ayudarte a analizar necesidades como:$/, null]],
  '/productos/supresores-de-picos/industronic/': [[/te orientamos considerando los siguientes aspectos:$/, null]],
};
export function completarListas(paginas) {
  for (const [ruta, reglas] of Object.entries(LISTAS)) {
    const p = paginas[ruta]; if (!p) continue;
    for (const [re, lista] of reglas) for (const s of p.sections || []) {
      const i = (s.body || []).findIndex((b) => typeof b.x === 'string' && re.test(b.x.trim()));
      if (i < 0) continue;
      if (lista && s.body[i + 1]?.t !== 'ul') s.body.splice(i + 1, 0, lista);
      if (!lista) { const x = s.body[i].x.trim(); const sin = x.replace(re, '').trim(); if (sin && !/[.:]$/.test(sin)) s.body[i].x = sin.replace(/[,;]$/, '') + '.'; else if (sin) s.body[i].x = sin; else s.body.splice(i, 1); }
    }
  }
}
