// Páginas nuevas de la arquitectura SEO (no existen hoy en cbps.com.mx).
// Redactadas solo con afirmaciones que CBPS ya publica en su sitio; nada de cifras,
// certificaciones ni clientes nuevos. Validar con Javier antes de lanzar.
const p = (x) => ({ t: 'p', x });
const ul = (...items) => ({ t: 'ul', items });
const faq = (q, ...a) => ({ t: 'faq', q, a: a.map(p) });

export const ESCRITAS = {
  '/servicios/': {
    canon: '/servicios-electricos-para-cargas-criticas-cbps/',
    title: 'Servicios para cargas críticas: mantenimiento, reparación e instalación',
    desc: 'Servicios de CBPS para plantas de emergencia, UPS y baterías: mantenimiento, reparación, dimensionamiento, instalación, sustitución de bancos y renta.',
    h1: 'Servicios para que tu respaldo eléctrico funcione cuando lo necesitas',
    lead: 'En CBPS no solo te ayudamos a elegir tus equipos. También contamos con servicios técnicos para mantener tus sistemas de respaldo, protección y continuidad eléctrica en condiciones adecuadas de operación.',
    sections: [
      { h: 'Qué servicios ofrece CBPS', body: [
        p('CBPS atiende plantas de emergencia, sistemas UPS y bancos de baterías durante todo su ciclo: estudio y dimensionamiento, instalación y puesta en marcha, mantenimiento preventivo y correctivo, reparación, modernización, sustitución de baterías y renta de equipos.'),
        p('El punto de partida siempre es un diagnóstico técnico. Antes de recomendar un equipo o una reparación, revisamos la carga que se quiere proteger, la instalación eléctrica y el estado de los equipos que ya tienes.'),
      ] },
      { h: 'Cómo trabajamos', body: [
        ul('Ingeniería propia: el proceso comienza con un diagnóstico técnico, no con un catálogo.',
           'Diagnóstico antes de vender: no recomendamos un equipo sin entender el sistema completo.',
           'Acompañamiento real: desde el diseño hasta la operación, el mantenimiento y la capacitación.'),
      ] },
    ],
    faqs: [
      faq('¿CBPS ofrece instalación y mantenimiento?', 'Sí. CBPS ofrece servicios de instalación y mantenimiento para que los sistemas de protección de energía funcionen correctamente, además de reparación, modernización y sustitución de baterías.'),
      faq('¿Atienden equipos que no compré con CBPS?', 'Cuéntanos marca, modelo y capacidad del equipo. Revisamos el caso y te decimos qué alcance de servicio aplica.'),
    ],
  },
  '/servicios/mantenimiento/': {
    canon: '/servicios-electricos-para-cargas-criticas-cbps/',
    title: 'Mantenimiento preventivo y correctivo de plantas de emergencia y UPS',
    desc: 'Mantenimiento preventivo y correctivo de plantas de emergencia y UPS en sitio: pruebas de funcionamiento, atención de emergencias y pólizas.',
    h1: 'Mantenimiento de plantas de emergencia y UPS',
    lead: 'Un equipo de respaldo sin mantenimiento puede fallar justo el día que la red se cae. El mantenimiento preventivo permite revisar componentes, detectar condiciones anormales y mantener el equipo preparado para cuando realmente sea necesario.',
    sections: [
      { h: 'Qué incluye el mantenimiento', body: [
        p('CBPS da mantenimiento en sitio a plantas de emergencia y sistemas UPS. El alcance se define para cada instalación e incluye:'),
        ul('Mantenimiento preventivo', 'Mantenimiento correctivo', 'Revisión de componentes', 'Pruebas de funcionamiento', 'Atención de emergencias', 'Pólizas de mantenimiento'),
      ] },
      { h: 'Por qué fallan los sistemas de respaldo', body: [
        p('Las causas más comunes de que una planta no arranque están relacionadas con falta de mantenimiento preventivo, problemas en baterías o en el sistema de arranque, fallas en el control o en la transferencia automática, o falta de capacitación del personal que opera el sistema.'),
        p('En los UPS, las baterías son el punto más sensible: cuando ocurre una interrupción, todo depende de ellas. Por eso el mantenimiento incluye revisar su estado y sustituirlas a tiempo.'),
      ] },
      { h: 'Equipos que atendemos', body: [
        p('Plantas de emergencia de las marcas que maneja CBPS (Generac, IGSA, PLANELEC y plantas CBPS), sistemas UPS (Eaton, Vertiv, CyberPower, ABB e Industronic) y bancos de baterías para UPS.'),
      ] },
    ],
    faqs: [
      faq('¿Cada cuánto se debe dar mantenimiento a una planta de emergencia?', 'Al menos una vez al año. En instalaciones con operación crítica o uso frecuente se recomienda hacerlo de forma semestral o conforme a las horas de operación del equipo.'),
      faq('¿Una planta de emergencia necesita mantenimiento aunque casi no se use?', 'Sí. El mantenimiento preventivo conserva sus componentes en condiciones adecuadas y aumenta la confiabilidad del sistema para el momento en que se necesite.'),
      faq('¿Ofrecen pólizas de mantenimiento?', 'Sí. CBPS ofrece pólizas de mantenimiento para plantas de emergencia y UPS. El alcance y la frecuencia se definen según el equipo y la criticidad de la operación.'),
    ],
  },
  '/servicios/mantenimiento/plantas-de-emergencia/': {
    canon: '/home/electricas/plantas-de-emergencia/',
    title: 'Mantenimiento de plantas de emergencia preventivo y correctivo',
    desc: 'Mantenimiento preventivo y correctivo de plantas de emergencia: revisión de componentes, pruebas de funcionamiento, transferencia y pólizas.',
    h1: 'Mantenimiento de plantas de emergencia',
    lead: 'Una planta de emergencia debe recibir mantenimiento al menos una vez al año; en operación crítica o uso frecuente, cada seis meses o según sus horas de trabajo. CBPS lo realiza en sitio, con pruebas de funcionamiento y revisión del sistema de transferencia.',
    sections: [
      { h: 'Qué revisamos en una planta de emergencia', body: [
        ul('Mantenimiento preventivo de componentes', 'Mantenimiento correctivo cuando hay una falla', 'Baterías y sistema de arranque', 'Sistema de control y transferencia automática', 'Pruebas de funcionamiento', 'Atención de emergencias'),
        p('El mantenimiento también es el momento de capacitar al personal que opera la planta: la falta de capacitación es una de las causas comunes de que el sistema no responda.'),
      ] },
      { h: 'Plantas que no arrancan: las causas más comunes', body: [
        p('Cuando una planta no arranca, casi siempre la causa está en la falta de mantenimiento preventivo, en las baterías o el sistema de arranque, en el control o la transferencia automática, o en la operación del sistema por personal sin capacitación.'),
        p('Si tu planta emite humo, revisa nuestra guía sobre las causas más frecuentes antes de que el problema crezca.'),
      ] },
      { h: 'Pólizas de mantenimiento', body: [
        p('Con una póliza, el mantenimiento queda programado y la planta llega lista a cada contingencia. CBPS ofrece pólizas para plantas de emergencia; la frecuencia se define según la criticidad de tu operación y las horas de uso del equipo.'),
      ] },
    ],
    related: ['/blog/problemas-plantas-de-emergencia/', '/blog/cuidado-de-plantas-electricas/'],
    faqs: [
      faq('¿Cada cuánto se da mantenimiento a una planta de emergencia?', 'Al menos una vez al año. En instalaciones críticas o con uso frecuente, de forma semestral o conforme a las horas de operación.'),
      faq('¿Dan mantenimiento a plantas Generac, IGSA y PLANELEC?', 'Sí. CBPS atiende las marcas de plantas que comercializa. Para otras marcas, envíanos el modelo y la capacidad y revisamos el alcance.'),
    ],
  },
  '/servicios/mantenimiento/ups/': {
    canon: '/home/electricas/sistemas-ups/',
    title: 'Mantenimiento de UPS preventivo y correctivo en sitio',
    desc: 'Mantenimiento de UPS monofásicos y trifásicos: revisión en sitio, baterías, pruebas y pólizas de mantenimiento para mantener protegidas tus cargas críticas.',
    h1: 'Mantenimiento de UPS',
    lead: 'El mantenimiento de un UPS revisa el equipo, sus baterías y su integración con la instalación para que el respaldo funcione en el momento de una interrupción. CBPS lo realiza en sitio, en UPS monofásicos y trifásicos.',
    sections: [
      { h: 'Qué incluye el mantenimiento de un UPS', body: [
        ul('Mantenimiento preventivo y correctivo', 'Revisión del estado de las baterías y pruebas de capacidad', 'Pruebas de funcionamiento', 'Revisión de bypass, comunicaciones y monitoreo', 'Reemplazo de baterías cuando corresponde', 'Soporte técnico'),
      ] },
      { h: 'Las baterías, el punto más sensible', body: [
        p('Las baterías VRLA selladas tienen una vida útil de diseño de 3 a 5 años en uso flotante; el calor y las descargas frecuentes la reducen. Se recomienda realizar pruebas de capacidad cada año y sustituirlas antes de que fallen.'),
        p('Si tu UPS tiene más de 3 años sin reemplazo de baterías, conviene revisarlo.'),
      ] },
      { h: 'Marcas que atendemos', body: [
        p('Eaton, Vertiv, CyberPower, ABB e Industronic, además de los bancos de baterías CSB, C&D, Eaton, Kaise, Invermexa, EnerSys y Powest.'),
      ] },
    ],
    related: ['/blog/por-que-fallan-los-ups/', '/blog/cuando-reemplazar-baterias-de-un-ups/'],
    faqs: [
      faq('¿Cada cuánto se reemplazan las baterías de un UPS?', 'Las baterías VRLA tienen una vida útil de diseño de 3 a 5 años en uso flotante. Se recomienda una prueba de capacidad anual y sustituirlas antes de que fallen.'),
      faq('¿Ofrecen pólizas de mantenimiento para UPS?', 'Sí. CBPS ofrece pólizas de mantenimiento para UPS; el alcance depende de la capacidad del equipo y de la criticidad de la carga.'),
    ],
  },
  '/servicios/reparacion-y-modernizacion/': {
    canon: '/servicios-electricos-para-cargas-criticas-cbps/',
    title: 'Reparación y modernización de equipos de respaldo eléctrico',
    desc: 'Reparación y modernización de UPS y sistemas de respaldo: diagnóstico de la falla y decisión técnica entre reparar, modernizar o sustituir el equipo.',
    h1: 'Reparación y modernización',
    lead: 'Cuando un equipo de respaldo falla, la primera decisión es técnica: reparar, modernizar o sustituir. CBPS diagnostica la falla y la condición del equipo antes de recomendar cualquiera de las tres.',
    sections: [
      { h: 'Reparar, modernizar o sustituir', body: [
        p('La respuesta depende del estado del equipo, de la carga que protege hoy y de la que protegerá mañana, de la disponibilidad de refacciones y de la criticidad de la operación. Un UPS elegido solo por capacidad puede quedar sobredimensionado, insuficiente o técnicamente inadecuado cuando la instalación cambia.'),
        p('Por eso revisamos tipo de carga, capacidad requerida, tecnología del UPS, autonomía, crecimiento futuro, condiciones de instalación, redundancia, bypass, comunicaciones y monitoreo.'),
      ] },
    ],
    faqs: [
      faq('¿Conviene reparar o cambiar un UPS?', 'Depende del diagnóstico: estado del equipo, refacciones, capacidad frente a la carga actual y criticidad de la operación. CBPS revisa el caso y te presenta la opción técnica adecuada.'),
    ],
  },
  '/servicios/reparacion-y-modernizacion/ups/': {
    canon: '/home/electricas/sistemas-ups/',
    title: 'Reparación y modernización de UPS',
    desc: 'Reparación de UPS con diagnóstico técnico y modernización del sistema de respaldo cuando la carga o la tecnología del equipo ya no corresponden.',
    h1: 'Reparación y modernización de UPS',
    lead: 'Antes de la reparación de UPS, CBPS diagnostica el equipo, sus baterías y su instalación para decidir si conviene repararlo, modernizarlo o sustituirlo. La decisión parte de la carga real que necesitas proteger.',
    sections: [
      { h: 'Por qué fallan los UPS', body: [
        p('La mayoría de las fallas de un UPS se relacionan con las baterías: bancos subdimensionados para la carga real, baterías que pasaron su vida útil o mezcla de baterías nuevas con viejas en el mismo banco. También influyen la temperatura del cuarto y la calidad de la instalación eléctrica.'),
      ] },
      { h: 'Cuándo modernizar', body: [
        p('Conviene modernizar cuando la carga creció, cuando el equipo ya no ofrece la autonomía o la redundancia que la operación necesita, o cuando la tecnología del UPS ya no corresponde a la carga. En esos casos revisamos capacidad, tecnología (por ejemplo, doble conversión), autonomía, bypass y monitoreo.'),
        ul('Diagnóstico del equipo y de sus baterías', 'Reparación o reemplazo de baterías', 'Propuesta de modernización o sustitución', 'Instalación y puesta en marcha'),
      ] },
    ],
    related: ['/blog/por-que-fallan-los-ups/', '/productos/ups/'],
    faqs: [
      faq('¿Puedo mezclar baterías nuevas con las viejas del UPS?', 'No es recomendable. Mezclar baterías de diferente antigüedad o capacidad reduce el desempeño del banco al nivel de la batería más débil y acelera su degradación. Lo correcto es reemplazar el banco completo.'),
    ],
  },
  '/servicios/instalacion-y-dimensionamiento/': {
    canon: '/servicios-electricos-para-cargas-criticas-cbps/',
    title: 'Dimensionamiento e instalación de sistemas de respaldo eléctrico',
    desc: 'Dimensionamiento, instalación y puesta en marcha de plantas de emergencia, UPS y bancos de baterías con base en un levantamiento técnico de la instalación.',
    h1: 'Instalación y dimensionamiento',
    lead: 'El dimensionamiento debe basarse en un levantamiento técnico y un análisis eléctrico de la instalación. Así se define la capacidad necesaria y se evita una planta o un UPS sobredimensionado, o uno insuficiente que falle en la transferencia.',
    sections: [
      { h: 'Qué se analiza al dimensionar', body: [
        ul('Capacidad y tipo de carga', 'Arranque de motores', 'Autonomía requerida', 'Transferencia de carga', 'Integración entre planta de emergencia y UPS', 'Condiciones de instalación y crecimiento futuro'),
      ] },
      { h: 'Instalación bajo norma', body: [
        p('El primer eslabón para garantizar la seguridad de un sitio es la instalación eléctrica: desde la acometida hasta el último contacto, la continuidad y la seguridad deben ser confiables. CBPS instala y pone en marcha los equipos y coordina protecciones y pruebas controladas para que la transferencia sea estable.'),
      ] },
    ],
    related: ['/blog/norma-oficial-mexicana-nom-001-sede-2012-instalaciones-electricas-utilizacion/', '/blog/formulas-electricas-para-instalaciones/'],
    faqs: [
      faq('¿Qué pasa si la planta queda subdimensionada?', 'Puede provocar caídas de voltaje, disparos de protección o incluso un colapso durante la transferencia de carga cuando falla el suministro.'),
    ],
  },
  '/servicios/instalacion-y-dimensionamiento/plantas-de-emergencia/': {
    canon: '/home/electricas/plantas-de-emergencia/',
    title: 'Dimensionamiento e instalación de plantas de emergencia',
    desc: 'Cómo se dimensiona una planta de emergencia: cargas, arranque de motores, autonomía y transferencia. Instalación, integración con UPS y puesta en marcha con CBPS.',
    h1: 'Dimensionamiento e instalación de plantas de emergencia',
    lead: 'La capacidad de una planta de emergencia se define a partir de las cargas que realmente necesitas mantener funcionando. No hace falta comprar una planta sobredimensionada ni arriesgarse con un equipo insuficiente.',
    sections: [
      { h: 'Cómo se dimensiona una planta de emergencia', body: [
        p('La capacidad, la configuración, el tipo de carga, el arranque de motores, la autonomía, la transferencia y las condiciones de instalación deben analizarse para determinar la solución adecuada. Cuando estos elementos no se consideran, la planta puede quedar subdimensionada y provocar caídas de voltaje, disparos de protección o un colapso durante la transferencia.'),
      ] },
      { h: 'Arquitectura del sistema de respaldo', body: [
        p('Definimos la arquitectura completa del sistema: capacidades, protecciones, integración con UPS y transferencias automáticas. El UPS da respaldo inmediato mientras arranca la planta, siempre que el sistema esté correctamente dimensionado y coordinado.'),
        p('Trabajamos con tableros de transferencia ASCO y ABB para pasar de una fuente a otra de forma rápida y confiable, y con controladores DeepSea como accesorio de la planta de emergencia.'),
      ] },
    ],
    related: ['/productos/plantas-de-emergencia/', '/productos/tableros-de-transferencia/', '/blog/adquirir-una-planta-de-emergencia/'],
    faqs: [
      faq('¿Una planta de emergencia puede respaldar toda una empresa?', 'Sí, siempre que su capacidad y configuración se hayan dimensionado correctamente para las cargas que se desean mantener operativas.'),
      faq('¿Se puede integrar la planta con un UPS?', 'Sí. La integración entre UPS y planta debe hacerse con ingeniería adecuada, coordinación de protecciones y pruebas controladas, para que la transferencia de carga sea estable.'),
    ],
  },
  '/servicios/sustitucion-de-bancos-de-baterias/': {
    canon: '/home/electricas/baterias-industriales/respaldo/',
    title: 'Sustitución de bancos de baterías para UPS',
    desc: 'Sustitución de bancos de baterías para UPS: identificación del modelo correcto, reemplazo del banco completo y envío a toda la República Mexicana.',
    h1: 'Sustitución de bancos de baterías para UPS',
    lead: 'Un banco de baterías se sustituye completo, con el modelo correcto para la carga real del UPS. Mezclar baterías nuevas con viejas reduce el desempeño del banco al nivel de la batería más débil.',
    sections: [
      { h: 'Cuándo sustituir el banco', body: [
        p('Las baterías VRLA selladas tienen una vida útil de diseño de 3 a 5 años en uso flotante, en condiciones estándar de 25 °C. Su mayor enemigo es el calor: a 35 °C su vida útil se reduce aproximadamente a la mitad. Se recomienda una prueba de capacidad anual y sustituirlas antes de que fallen.'),
        ul('El UPS tiene más de 3 años sin reemplazo de baterías', 'La autonomía real ya no corresponde a la esperada', 'El banco está subdimensionado para la carga actual'),
      ] },
      { h: 'Cómo lo hacemos', body: [
        p('Te ayudamos a identificar el modelo correcto, suministramos baterías originales y compatibles, y coordinamos contigo el reemplazo para reducir al mínimo el tiempo en que la carga queda sin respaldo de baterías. Enviamos baterías a toda la República Mexicana.'),
        // 2.ª auditoría de CBPS (30-nov), 3.4: decir en qué condiciones la carga sigue protegida durante el cambio
        p('Que la carga siga protegida durante el cambio depende de tu infraestructura. Con un UPS redundante (N+1), un bypass de mantenimiento con la red y la planta de emergencia disponibles, o un UPS de respaldo temporal, el banco se sustituye sin apagar los equipos. Sin esas condiciones, la carga queda alimentada directo de la red mientras dura el cambio, o el reemplazo se programa en una ventana de paro acordada contigo. Lo definimos en la visita técnica, antes de tocar el equipo.'),
        p('Trabajamos con CSB, C&D, Eaton, Kaise, Invermexa, EnerSys, Powest, Power Sonic, Yuasa, Yuvolt y baterías CBPS, entre otras.'),
      ] },
    ],
    related: ['/productos/baterias-industriales/baterias-para-ups/', '/blog/debo-cambiar-todo-el-banco-de-baterias/', '/blog/baterias-es-mejor-en-serie-o-paralelo/'],
    faqs: [
      faq('¿Debo cambiar todo el banco de baterías?', 'Sí. Mezclar baterías de diferente antigüedad o capacidad reduce el desempeño general al nivel de la batería más débil y acelera la degradación del banco completo.'),
      faq('¿Envían baterías fuera de la Ciudad de México?', 'Sí. CBPS envía baterías a toda la República Mexicana.'),
    ],
  },
  '/productos/tableros-de-transferencia/': {
    canon: '/home/electricas/plantas-de-emergencia/',
    title: 'Tableros de transferencia para plantas de emergencia',
    desc: 'Tableros de transferencia ASCO y ABB para pasar la carga de la red a la planta de emergencia de forma automática, rápida y confiable.',
    h1: 'Tableros de transferencia',
    lead: 'El tablero de transferencia pasa la carga de la red eléctrica a la planta de emergencia, y de regreso, cuando falla el suministro. CBPS integra tableros de transferencia ASCO y ABB para que esa transferencia sea rápida y confiable.',
    sections: [
      { h: 'Tableros de transferencia ASCO y ABB', body: [
        p('Los tableros ASCO y ABB permiten una transferencia rápida y confiable entre fuentes de energía para proteger cargas críticas. El controlador de la planta de emergencia (por ejemplo, DeepSea) se suministra como accesorio de la planta y se configura junto con el tablero para cada instalación.'),
      ] },
      { h: 'Por qué importa la transferencia', body: [
        p('Las fallas en el control o en la transferencia automática están entre las causas más comunes de que una planta no responda. Si la planta quedó subdimensionada, el momento crítico es justamente la transferencia de carga: ahí aparecen caídas de voltaje o disparos de protección.'),
        p('Por eso la transferencia se dimensiona junto con la planta y, cuando hay UPS, se coordina con él mediante pruebas controladas.'),
      ] },
    ],
    related: ['/productos/plantas-de-emergencia/', '/servicios/instalacion-y-dimensionamiento/plantas-de-emergencia/'],
    faqs: [
      faq('¿Las plantas CBPS funcionan automáticamente?', 'Podemos integrar soluciones de operación automática según las características del proyecto y el sistema de transferencia requerido. La configuración se define para cada instalación.'),
    ],
  },
  // ── Árbol de arquitectura de CBPS (17-dic) ──────────────────────────────────────────────────────────────────────
  // Sistemas de tierra, pararrayos y Yuvolt: datos tomados solo de las fichas oficiales del Drive de CBPS (Total Ground
  // A2021-A2026 y Yuvolt NPY7-12). Las fotos salen de esas mismas fichas. Lo que no tiene ficha va con noindex.
  '/productos/sistemas-de-tierra/': {
    canon: null,
    title: 'Sistemas de tierra física para instalaciones eléctricas y telecomunicaciones',
    desc: 'Sistemas de puesta a tierra Total Ground con CBPS: electrodos, acopladores de impedancias y barras de unión para proteger a las personas y a tus equipos.',
    h1: 'Sistemas de tierra física',
    lead: 'Un sistema de puesta a tierra le da a las corrientes de falla y a las descargas un camino de baja impedancia hacia tierra. Así protege a las personas y a los equipos conectados a tu instalación.',
    media: { src: '2026_12_total-ground-electrodo-tg45k.webp', alt: 'Electrodo de puesta a tierra Total Ground TG45K', w: 293, h: 264 },
    sections: [
      { h: 'Qué compone un sistema de tierra', body: [
        ul('Electrodo de puesta a tierra: el elemento enterrado que disipa la corriente.',
           'Acoplador de impedancias: dirige las descargas de corriente hacia el camino de menor impedancia.',
           'Compuesto para el terreno, como el H2Ohm de Total Ground, que retiene la humedad alrededor del electrodo.',
           'Barras de unión: distribuyen los hilos de tierra hacia los equipos que se protegen.'),
      ] },
      { h: 'Dónde se usa', body: [
        p('Las fichas de Total Ground indican su uso en telecomunicaciones (según los estándares EIA/TIA J-STD-607-A y BICSI), distribución eléctrica, telefonía, circuito cerrado de televisión, edificios comerciales e industria en general. Para viviendas o instalaciones de baja actividad eléctrica existe un kit propio, el TG-45AB.'),
      ] },
      { h: 'Con qué marca trabajamos', body: [
        p('CBPS maneja sistemas de tierra Total Ground. En su página están los kits y las barras de unión con sus datos técnicos.'),
      ] },
    ],
    related: ['/productos/sistemas-de-pararrayos/', '/productos/supresores-de-picos/'],
    faqs: [
      faq('¿Para qué sirve un sistema de tierra física?', 'Para llevar a tierra las corrientes de falla y las descargas por un camino de baja impedancia. Así se evitan daños a las personas y a los circuitos eléctricos.'),
      faq('¿Un sistema de tierra necesita mantenimiento?', 'Según las fichas de Total Ground, sus electrodos no requieren mantenimiento preventivo. Las barras de unión están pensadas para que puedas revisar sus conexiones con facilidad.'),
      faq('¿Cómo cotizo un sistema de tierra?', 'Cuéntanos el tipo de instalación, los equipos que quieres proteger y si ya tienes un sistema de tierra. Un ingeniero de CBPS revisa tu caso y te propone el kit.'),
    ],
  },
  '/productos/sistemas-de-tierra/total-ground/': {
    canon: null,
    title: 'Sistemas de tierra Total Ground: kits TG-45K, TG-45AB y Master TG-SITE',
    desc: 'Kits de tierra física Total Ground con CBPS: electrodos TG45K y TG45AB de 45 A, acoplador TGC45 de 900 A y barras de unión TGBUERACK y TGBUSG10-30.',
    h1: 'Sistemas de tierra Total Ground',
    lead: 'Total Ground fabrica electrodos de puesta a tierra de cobre electrolítico, acopladores de impedancias y barras de unión. CBPS te ayuda a elegir el kit para tu instalación.',
    media: { src: '2026_12_total-ground-electrodo-tg45k.webp', alt: 'Electrodo Total Ground TG45K', w: 293, h: 264 },
    sections: [
      { h: 'Electrodos y kits de puesta a tierra', body: [
        p('Los electrodos TG45K y TG45AB tienen capacidad de 45 A. Son de cobre electrolítico altamente conductivo, con diseño delta tubular, e incluyen un dispositivo de filtración de baja frecuencia LCR con borne de conexión de 1/2 pulgada. No requieren mantenimiento preventivo.'),
        { t: 'table', head: true, rows: [
          ['Kit', 'Para qué instalación', 'Qué incluye'],
          ['KIT TG-45K', 'Telecomunicaciones, según EIA/TIA J-STD-607-A y BICSI. Certificado ANCE bajo la NMX-J-549-ANCE-2005', 'Electrodo TG45K, acoplador TGC45, H2Ohm (11 kg), brújula y nivel'],
          ['KIT TG-45AB', 'Viviendas e instalaciones de baja actividad eléctrica; telecomunicaciones según EIA/TIA J-STD-607-A y BICSI', 'Electrodo TG45AB con el acoplador de impedancias en la misma bobina, H2Ohm (11 kg), brújula y nivel'],
          ['KIT MASTER TG-SITE', 'Solución completa para todas las aplicaciones', 'Electrodo TG45K, acoplador TGC45, Antiox, H2Ohm (11 kg), registro S610, barra TGBUERACK, 5 TGCR11, 2 TGAB18, tapete aislador, Suprack, brújula y nivel'],
        ] },
        { t: 'imgs', items: [{ src: '2026_12_total-ground-electrodo-tg45ab.webp', alt: 'Electrodo Total Ground TG45AB', w: 268, h: 295 }] },
      ] },
      { h: 'Acoplador de impedancias TGC45', body: [
        p('Gabinete de marco rígido con placa desmontable, sello de poliuretano y pernos para continuidad de tierras, con capacidad de 900 A. Dirige las descargas de corriente hacia el camino de menor impedancia, conforme a lo que indican la NOM-001-SEDE-2012 y la NMX-J-549-ANCE-2005.'),
      ] },
      { h: 'Compuesto H2Ohm', body: [
        p('Compuesto de base orgánica con material higroscópico que retiene la humedad alrededor del electrodo. Tiene certificado de pruebas de LAPEM y certificado de un laboratorio acreditado, con valores dentro de la norma CRE-TIB de no toxicidad ni daño al medio ambiente. Viene en presentación de 11 kg.'),
      ] },
      { h: 'Barras de unión', body: [
        { t: 'table', head: true, rows: [
          ['Modelo', 'Medida', 'Capacidad de corriente', 'Montaje'],
          ['TGBUERACK', '490 × 25.4 × 6.4 mm', '490 A', 'En rack'],
          ['TGBUSG10-30', '300 × 50.8 × 6.4 mm', '940 A', 'En muro, en interior o exterior'],
        ] },
        p('Las dos son de solera de cobre pulido (la TGBUSG10-30 también se fabrica en cobre estañado), con aisladores rojos y tornillería de acero inoxidable. Vienen barrenadas para los conectores más usados, de uno o dos ojillos, mecánicos o de compresión, y evitan empalmes con cinta aislante, capuchones o termocontráctil.'),
        { t: 'imgs', items: [
          { src: '2026_12_total-ground-barra-tgbuerack.webp', alt: 'Barra de unión Total Ground TGBUERACK para rack', w: 802, h: 405 },
          { src: '2026_12_total-ground-barra-tgbusg10-30.webp', alt: 'Barra de unión Total Ground TGBUSG10-30', w: 544, h: 506 },
        ] },
      ] },
      { h: 'Garantía', body: [
        p('Los kits tienen 20 años de garantía, siempre que se instalen todos sus componentes conforme al sistema Total Ground. Las barras de unión también tienen 20 años de garantía.'),
      ] },
      { h: 'Fichas técnicas', body: [p('Pide la ficha técnica del modelo que te interesa y te la enviamos.')] },
    ],
    related: ['/productos/sistemas-de-pararrayos/total-ground/', '/productos/sistemas-de-tierra/'],
    faqs: [
      faq('¿Qué diferencia hay entre el kit TG-45K y el TG-45AB?', 'El TG-45AB trae el acoplador de impedancias en la misma bobina del electrodo y está indicado para viviendas o instalaciones de baja actividad eléctrica. El TG-45K usa aparte el acoplador TGC45, de 900 A, y tiene certificado ANCE bajo la NMX-J-549-ANCE-2005.'),
      faq('¿Qué garantía tienen los sistemas de tierra Total Ground?', '20 años, siempre que se instalen todos los componentes del kit conforme al sistema Total Ground.'),
      faq('¿Los electrodos necesitan mantenimiento?', 'No. Según la ficha de Total Ground, los electrodos TG45K y TG45AB no requieren mantenimiento preventivo.'),
    ],
  },
  '/productos/sistemas-de-pararrayos/': {
    canon: null,
    title: 'Sistemas de pararrayos para industria, comercio y telecomunicaciones',
    desc: 'Puntas pararrayos Total Ground con CBPS: punta dipolo TG-TDPC y punta piezoeléctrica TGPE para captar la descarga atmosférica y conducirla a tierra.',
    h1: 'Sistemas de pararrayos',
    lead: 'Un pararrayos capta la descarga atmosférica y la conduce a tierra por un conductor de cobre y un sistema de tierra física. Así evita daños a las personas y a los circuitos eléctricos.',
    media: { src: '2026_12_total-ground-punta-piezoelectrica-tgpe.webp', alt: 'Punta pararrayos piezoeléctrica Total Ground TGPE', w: 304, h: 567 },
    sections: [
      { h: 'Tipos de punta que manejamos', body: [
        ul('Punta dipolo: forma una red de puntas que captan la descarga; está pensada para proyectos integrales de puntas tradicionales.',
           'Punta piezoeléctrica: pararrayos de cebado que emite un trazador ascendente continuo para adelantarse a la captura del rayo.'),
      ] },
      { h: 'Dónde se instalan', body: [
        ul('Centros de trabajo e industria en general', 'Naves industriales, ingenios y minería', 'Torres de telecomunicaciones y postes de CCTV',
           'Oficinas, plazas, hoteles y residencias', 'Lugares con sustancias inflamables o explosivas, como cuartos de pintura, tanques de gas o de gasolina'),
      ] },
      { h: 'El pararrayos termina en el sistema de tierra', body: [
        p('La descarga llega a tierra por el conductor y el sistema de tierra física. Por eso revisamos las dos partes juntas: la punta, el conductor y la tierra.'),
      ] },
    ],
    related: ['/productos/sistemas-de-tierra/', '/productos/supresores-de-picos/'],
    faqs: [
      faq('¿Qué hace un pararrayos?', 'Capta la descarga atmosférica y la dirige a tierra por un conductor de cobre y un sistema de tierra física, para evitar daños a las personas y a los circuitos eléctricos.'),
      faq('¿Cómo cotizo un pararrayos?', 'Cuéntanos el tipo de instalación, su ubicación y si ya tienes un sistema de tierra. Un ingeniero de CBPS revisa tu caso y te propone el tipo de punta.'),
    ],
  },
  '/productos/sistemas-de-pararrayos/total-ground/': {
    canon: null,
    title: 'Pararrayos Total Ground: punta dipolo TG-TDPC y piezoeléctrica TGPE',
    desc: 'Puntas pararrayos Total Ground con CBPS: dipolo TG-TDPC de aluminio con 72° de protección y piezoeléctrica TGPE conforme a NOM-001-SEDE-2012 y NMX-J-549.',
    h1: 'Pararrayos Total Ground',
    lead: 'Total Ground fabrica dos tipos de punta pararrayos: la dipolo TG-TDPC y la piezoeléctrica TGPE. CBPS te ayuda a elegir la que corresponde a tu instalación.',
    sections: [
      { h: 'Punta dipolo TG-TDPC', body: [
        p('Consta de 4 piezas: una punta, un anillo equipotencial, una extensión y un disco dieléctrico con excitador toroidal, con un diámetro de protección de 72°. La extensión une el anillo equipotencial con el disco dieléctrico y genera el efecto corona; la punta superior concentra la energía.'),
        ul('Fabricada en aluminio.', 'Armada mide 333 × 600 × 1230 mm y pesa 1.63 kg aproximadamente.', 'No requiere mantenimiento preventivo ni mano de obra especializada para instalarse.',
           '20 años de garantía, siempre que se instalen todos los componentes del kit conforme al sistema Total Ground.'),
        { t: 'imgs', items: [{ src: '2026_12_total-ground-punta-dipolo-tg-tdpc.webp', alt: 'Punta pararrayos dipolo Total Ground TG-TDPC', w: 182, h: 900 }] },
      ] },
      { h: 'Punta piezoeléctrica TGPE (modelos 06, 09, 12 y 15)', body: [
        p('Es un pararrayos de cebado con dispositivo piezoeléctrico: emite un trazador ascendente continuo que se adelanta a la captura del rayo y le da un camino seguro a tierra. Ese avance de cebado, junto con la altura de la punta, determina el radio de protección.'),
        ul('Punta de aluminio en forma de gota, con perforaciones que generan un efecto venturi para expulsar el aire ionizado.', 'Mástil de aluminio de 156 cm × 1", sistema piezoeléctrico de 172 × 60 mm y aislador de hule dieléctrico.',
           'Cumple las normas NMX-J-549-ANCE-2005, NOM-001-SEDE-2012 y UNE 21186:2011.', 'El mástil y la punta no se venden por separado.',
           '5 años de garantía, siempre que se instalen todos los componentes del kit conforme al sistema Total Ground.'),
        { t: 'imgs', items: [{ src: '2026_12_total-ground-punta-piezoelectrica-tgpe.webp', alt: 'Punta pararrayos piezoeléctrica Total Ground TGPE', w: 304, h: 567 }] },
      ] },
      { h: 'Qué punta conviene', body: [
        p('La piezoeléctrica también está indicada para centros de trabajo con sustancias inflamables o explosivas, como cuartos de pintura o de químicos y tanques de gas o gasolina. La dipolo está pensada para proyectos integrales de puntas tradicionales. Un ingeniero de CBPS revisa tu instalación antes de recomendarte una.'),
      ] },
      { h: 'Fichas técnicas', body: [p('Pide la ficha técnica del modelo que te interesa y te la enviamos.')] },
    ],
    related: ['/productos/sistemas-de-tierra/total-ground/', '/productos/sistemas-de-pararrayos/'],
    faqs: [
      faq('¿Qué diferencia hay entre la punta dipolo y la piezoeléctrica?', 'La dipolo forma una red de puntas que captan la descarga y da un diámetro de protección de 72°. La piezoeléctrica es un pararrayos de cebado: emite un trazador ascendente para adelantarse a la captura del rayo.'),
      faq('¿Qué garantía tienen?', 'La punta dipolo TG-TDPC tiene 20 años y la piezoeléctrica TGPE 5 años, en los dos casos siempre que se instalen todos los componentes del kit conforme al sistema Total Ground.'),
    ],
  },
  '/productos/baterias-industriales/yuvolt/': {
    canon: null,
    title: 'Batería Yuvolt NPY7-12 de 12 V y 7 Ah para UPS',
    desc: 'Batería Yuvolt NPY7-12 con CBPS: 12 V y 7.0 Ah, 151 × 65 × 100 mm y 1.95 kg, con terminal Faston, para UPS y equipos de respaldo en flotación.',
    h1: 'Baterías Yuvolt',
    lead: 'La Yuvolt NPY7-12 es una batería de 12 V y 7.0 Ah para UPS y equipos de respaldo. Antes de cotizar te ayudamos a confirmar que sea compatible con tu equipo.',
    media: { src: '2026_12_yuvolt-npy7-12.webp', alt: 'Batería Yuvolt NPY7-12 de 12 V y 7.0 Ah', w: 624, h: 406 },
    sections: [
      { h: 'Datos técnicos de la NPY7-12', body: [
        { t: 'table', head: true, rows: [
          ['Dato', 'Valor'],
          ['Voltaje nominal', '12 V'],
          ['Capacidad a 20 horas (hasta 10.5 V, 25 °C)', '7.0 Ah'],
          ['Capacidad a 10 horas (hasta 10.5 V, 25 °C)', '6.54 Ah'],
          ['Medidas (largo × ancho × alto con terminales)', '151 × 65 × 100 mm'],
          ['Peso', '1.95 kg'],
          ['Terminales', 'Faston .187 (F1) o .250 (F2)'],
          ['Voltaje de flotación a 25 °C', '13.8 V (±1 %)'],
          ['Voltaje de carga cíclica a 25 °C', '14.7 V (±1 %)'],
          ['Corriente máxima de carga', '2.1 A'],
          ['Corriente máxima de descarga (5 s)', '70 A'],
          ['Impedancia a 1 kHz', '32 mΩ'],
          ['Autodescarga en almacén a 25 °C', 'Aprox. 3 % al mes'],
          ['Temperatura de descarga / de carga', '−15 a 45 °C / 0 a 40 °C'],
          ['Vida de diseño a 25 °C', 'Hasta 3 años'],
        ] },
      ] },
      { h: 'Dónde se usa', body: [
        p('La ficha indica una vida esperada de 3 años en respaldo en flotación, que es como trabaja una batería dentro de un UPS. Esa vida baja cuando la batería opera a más temperatura, por eso conviene que el UPS esté en un lugar fresco.'),
      ] },
      { h: 'Antes de cambiar tus baterías', body: [
        p('Revisa el modelo, el voltaje y la capacidad de las baterías que trae hoy tu UPS. Si no los tienes a la mano, mándanos la marca y el modelo del equipo y lo revisamos contigo.'),
      ] },
    ],
    related: ['/servicios/sustitucion-de-bancos-de-baterias/', '/productos/baterias-industriales/baterias-para-ups/'],
    faqs: [
      faq('¿La Yuvolt NPY7-12 sirve para mi UPS?', 'Si tu UPS usa baterías de 12 V y 7 Ah con terminal Faston .187 o .250, es probable que sí. Confírmalo con nosotros: mándanos la marca y el modelo del equipo.'),
      faq('¿Cuánto dura una batería Yuvolt NPY7-12?', 'La ficha de Yuvolt indica hasta 3 años de vida de diseño a 25 °C en respaldo en flotación. A más temperatura, dura menos.'),
    ],
  },
  // Sin ficha en el Drive de CBPS: texto general y noindex hasta que CBPS mande folletos (Zetrak, Atom, Square D)
  '/productos/transformadores-y-tableros-electricos/': {
    canon: null, noindex: true,
    title: 'Transformadores y tableros eléctricos',
    desc: 'Transformadores eléctricos y tableros de distribución con CBPS: suministro, instalación y mantenimiento para la infraestructura eléctrica de tu operación.',
    h1: 'Transformadores y tableros eléctricos',
    lead: 'Transformadores para adecuar el voltaje de tu instalación y tableros eléctricos para distribuir y proteger sus circuitos. Te ayudamos a definir la capacidad antes de cotizar.',
    sections: [
      { h: 'Qué incluye esta línea', body: [ul('Transformadores eléctricos: Zetrak y Atom.', 'Tableros eléctricos: Square D.')] },
      { h: 'Cómo cotizamos', body: [p('Antes de proponerte un equipo revisamos la carga, el voltaje de la red y las condiciones de tu instalación, para que no quede ni sobrado ni insuficiente.')] },
    ],
    related: ['/servicios/instalacion-y-dimensionamiento/transformadores-electricos/', '/servicios/instalacion-y-dimensionamiento/tableros-electricos/'],
    faqs: [faq('¿CBPS instala transformadores y tableros eléctricos?', 'Sí. Ofrecemos la instalación de transformadores y tableros eléctricos; elige el servicio que necesitas en el formulario.')],
  },
  '/productos/transformadores-y-tableros-electricos/transformadores-electricos/': {
    canon: null, noindex: true,
    title: 'Transformadores eléctricos',
    desc: 'Transformadores eléctricos Zetrak y Atom con CBPS: te ayudamos a definir capacidad y voltaje, y nos encargamos de la instalación y el mantenimiento.',
    h1: 'Transformadores eléctricos',
    lead: 'Cotiza transformadores eléctricos Zetrak y Atom con CBPS. Te ayudamos a definir la capacidad y el voltaje que necesitas y nos encargamos de la instalación.',
    sections: [
      { h: 'Qué necesitamos para cotizarte', body: [ul('Capacidad en kVA.', 'Voltaje de entrada y de salida.', 'Número de fases.', 'Instalación interior o a la intemperie.', 'Ubicación del proyecto.')] },
      { h: 'Fichas técnicas y catálogos', body: [p('Pide la ficha técnica del modelo que te interesa y te la enviamos.')] },
    ],
    related: ['/servicios/instalacion-y-dimensionamiento/transformadores-electricos/'],
  },
  '/productos/transformadores-y-tableros-electricos/tableros-electricos/': {
    canon: null, noindex: true,
    title: 'Tableros eléctricos',
    desc: 'Tableros eléctricos Square D con CBPS: te ayudamos a definir capacidad y circuitos, y nos encargamos de la instalación y el mantenimiento.',
    h1: 'Tableros eléctricos',
    lead: 'Cotiza tableros eléctricos Square D con CBPS. Te ayudamos a definir la capacidad y los circuitos que necesitas y nos encargamos de la instalación.',
    sections: [
      { h: 'Qué necesitamos para cotizarte', body: [ul('Capacidad en amperes del interruptor principal.', 'Voltaje y número de fases.', 'Número de circuitos que necesitas.', 'Ubicación del proyecto.')] },
      { h: 'Fichas técnicas y catálogos', body: [p('Pide la ficha técnica del modelo que te interesa y te la enviamos.')] },
    ],
    related: ['/servicios/instalacion-y-dimensionamiento/tableros-electricos/', '/productos/tableros-de-transferencia/'],
  },
  // Servicios nuevos del árbol: texto general sin cifras, noindex hasta que CBPS valide el alcance
  '/servicios/reparacion-y-modernizacion/plantas-de-emergencia/': {
    canon: '/home/electricas/plantas-de-emergencia/', noindex: true,
    title: 'Reparación y modernización de plantas de emergencia',
    desc: 'Reparación y modernización de plantas de emergencia con CBPS: diagnóstico de la falla y decisión técnica entre reparar, modernizar o sustituir el equipo.',
    h1: 'Reparación y modernización de plantas de emergencia',
    lead: 'Si tu planta no arranca, no transfiere o falla con carga, empezamos por un diagnóstico. Con él decidimos contigo si conviene repararla, modernizarla o sustituirla.',
    sections: [
      { h: 'Causas comunes de falla', body: [
        p('Las causas más comunes de que una planta no arranque están relacionadas con falta de mantenimiento preventivo, problemas en baterías o en el sistema de arranque, fallas en el control o en la transferencia automática, o falta de capacitación del personal que opera el sistema.'),
      ] },
      { h: 'Cómo trabajamos', body: [
        p('Revisamos la planta, su transferencia y la carga que respalda. Con ese diagnóstico te proponemos la reparación o la modernización que corresponde, o te decimos si conviene sustituir el equipo.'),
      ] },
    ],
    related: ['/servicios/mantenimiento/plantas-de-emergencia/', '/productos/plantas-de-emergencia/'],
  },
  '/servicios/instalacion-y-dimensionamiento/sistemas-ups/': {
    canon: '/home/electricas/sistemas-ups/', noindex: true,
    title: 'Dimensionamiento e instalación de sistemas UPS',
    desc: 'Dimensionamiento e instalación de sistemas UPS con CBPS: cálculo de capacidad y autonomía, instalación y puesta en marcha conforme a la normativa aplicable.',
    h1: 'Dimensionamiento e instalación de sistemas UPS',
    lead: 'Un UPS mal dimensionado se queda corto en el corte o se compra sobrado. Calculamos la capacidad y la autonomía según la carga que necesitas proteger, y lo instalamos y ponemos en marcha.',
    sections: [
      { h: 'Qué revisamos antes de instalar', body: [ul('La carga que necesitas proteger.', 'Si la instalación es monofásica o trifásica, y su voltaje.', 'La autonomía que requieres.', 'El espacio y las condiciones del lugar.')] },
    ],
    related: ['/productos/ups/', '/servicios/mantenimiento/ups/'],
  },
  '/servicios/instalacion-y-dimensionamiento/transformadores-electricos/': {
    canon: null, noindex: true,
    title: 'Instalación de transformadores eléctricos',
    desc: 'Instalación de transformadores eléctricos con CBPS: revisamos la carga y el voltaje de tu instalación, confirmamos la capacidad y dejamos el equipo listo para operar.',
    h1: 'Instalación de transformadores eléctricos',
    lead: 'Instalamos transformadores eléctricos y los dejamos listos para operar. Antes revisamos la carga y el voltaje de tu instalación para confirmar la capacidad.',
    sections: [
      { h: 'Qué necesitamos para cotizarte', body: [ul('Capacidad en kVA o la carga que se alimentará.', 'Voltaje de entrada y de salida.', 'Número de fases.', 'Ubicación del proyecto.')] },
    ],
    related: ['/productos/transformadores-y-tableros-electricos/transformadores-electricos/'],
  },
  '/servicios/instalacion-y-dimensionamiento/tableros-electricos/': {
    canon: null, noindex: true,
    title: 'Instalación de tableros eléctricos',
    desc: 'Instalación de tableros eléctricos con CBPS: revisamos capacidad, voltaje y circuitos de tu instalación y dejamos el tablero listo para operar.',
    h1: 'Instalación de tableros eléctricos',
    lead: 'Instalamos tableros eléctricos y los dejamos listos para operar. Antes revisamos la capacidad, el voltaje y los circuitos que necesitas.',
    sections: [
      { h: 'Qué necesitamos para cotizarte', body: [ul('Capacidad en amperes del interruptor principal.', 'Voltaje y número de fases.', 'Número de circuitos.', 'Ubicación del proyecto.')] },
    ],
    related: ['/productos/transformadores-y-tableros-electricos/tableros-electricos/'],
  },
};
