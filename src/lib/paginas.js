import fuenteRescatada from '../data/fuente.json';
import { corregirFuente, ajustesFinales, completarListas } from '../data/correcciones.js';
import { ESCRITAS } from '../data/escritas.js';
import SEO_R2 from '../data/seo-r2.json';
import AUDITORIA3 from '../data/auditoria3.json';
import IMG_AUDITORIA from '../data/imagenes-auditoria.json';
import BLOG_TEXTO from '../data/blog-texto.json';
import { ARBOL, MARCAS_NUEVAS, LINEAS } from './nav.js';
import { aplicarEditorial } from '../data/editorial.js';

// contenido rescatado + correcciones de la revisión del 12-nov (src/data/correcciones.js)
const fuente = corregirFuente(fuenteRescatada);

const titulo = (t) => t.replace(/\s*\|\s*CBPS.*$/i, '').replace(/\s*-\s*CBPS$/i, '').trim();

function desdeFuente(ruta, f) {
  const secciones = JSON.parse(JSON.stringify(f.sections));
  let lead = '';
  let media = null;
  // la primera sección sin H2 aporta la entradilla y la imagen del héroe
  if (secciones.length && !secciones[0].h) {
    const s0 = secciones[0];
    const i = s0.body.findIndex((b) => b.t === 'p' && b.x.length > 60);
    if (i >= 0) lead = s0.body.splice(i, 1)[0].x;
  }
  for (const s of secciones) {
    const j = s.body.findIndex((b) => b.t === 'img' && b.w >= 240);
    if (j >= 0) { media = s.body.splice(j, 1)[0]; break; }
  }
  const limpias = secciones.filter((s) => s.body.length || (s.h && s.body.length));
  return {
    ruta, canon: f.old, olds: f.olds, title: titulo(f.title), desc: f.desc, h1: f.h1, lead, media,
    sections: limpias, faqs: f.faqs, published: f.published, modified: f.modified, words: f.words, wa: f.wa,
  };
}

export const PAGINAS = {};
for (const [ruta, f] of Object.entries(fuente)) PAGINAS[ruta] = desdeFuente(ruta, f);
for (const [ruta, e] of Object.entries(ESCRITAS)) {
  const sections = e.sections.map((s) => ({ ...s, body: [...s.body] }));
  if (e.faqs?.length) sections.push({ h: 'Preguntas frecuentes', body: e.faqs });
  PAGINAS[ruta] = { ruta, canon: e.canon, olds: PAGINAS[ruta]?.olds || [], title: e.title, desc: e.desc, h1: e.h1, lead: e.lead, media: e.media || null,
    sections, faqs: e.faqs, related: e.related || [], nueva: true, ...(e.noindex ? { noindex: true } : {}) };
}
// 2.ª auditoría de CBPS (30-nov), 4.11: página propia para cada marca que pidió CBPS. Sin modelos ni cifras inventadas:
// lo que CBPS ofrece en la línea, qué datos pedimos para cotizar, fichas bajo pedido, servicios de la matriz y formulario.
// noindex hasta que lleguen los folletos de CBPS (contenido propio de cada marca); así no compiten páginas casi iguales.
const DATOS_COTIZAR = {
  plantas: ['Capacidad en kW o kVA, o la lista de equipos que debe respaldar.', 'Voltaje y número de fases.', 'Uso: emergencia, respaldo continuo o renta.', 'Si ya cuentas con tablero de transferencia.', 'Espacio disponible y ubicación del proyecto.'],
  ups: ['Capacidad en kVA o la carga que necesitas proteger.', 'Monofásico o trifásico, y voltaje.', 'Autonomía requerida.', 'Tipo de equipos conectados.', 'Ubicación del proyecto.'],
  baterias: ['Modelo de batería o equipo donde se instalará.', 'Voltaje y capacidad (Ah).', 'Cantidad de baterías del banco.', 'Aplicación: UPS, arranque, solar o ciclo profundo.', 'Ubicación para el envío.'],
  aire: ['Superficie del site o cuarto de equipos.', 'Carga térmica de los equipos (kW).', 'Tipo de instalación: centro de datos, telecomunicaciones o industria.', 'Ubicación del proyecto.'],
  tableros: ['Capacidad en amperes.', 'Voltaje y número de fases.', 'Planta de emergencia a la que se conectará.', 'Ubicación del proyecto.'],
  convertidores: ['Frecuencia de entrada y de salida (50 Hz o 60 Hz).', 'Voltaje y número de fases.', 'Capacidad en kVA.', 'Tipo de equipo que se alimentará.', 'Ubicación del proyecto.'],
  transformadores: ['Capacidad en kVA.', 'Voltaje de entrada y de salida.', 'Número de fases.', 'Instalación interior o a la intemperie.', 'Ubicación del proyecto.'],
  tableros_dist: ['Capacidad en amperes del interruptor principal.', 'Voltaje y número de fases.', 'Número de circuitos que necesitas.', 'Ubicación del proyecto.'],
  tierra: ['Tipo de instalación: industria, telecomunicaciones, comercio o vivienda.', 'Equipos que necesitas proteger.', 'Si ya cuentas con un sistema de tierra o de pararrayos.', 'Ubicación del proyecto.'],
};
const minus = (s) => s.charAt(0).toLowerCase() + s.slice(1);
for (const { ruta, marca, linea, grupo } of MARCAS_NUEVAS) {
  if (PAGINAS[ruta]) continue;
  // `grupo.sub`: sublínea con marcas propias (transformadores, tableros eléctricos), no un grupo de baterías
  const prod = grupo?.sub ? `${grupo.nombre} ${marca}` : grupo ? `Baterías ${marca}` : `${linea.nombre} ${marca}`;
  const P = (x) => ({ t: 'p', x }), F = (q, a) => ({ t: 'faq', q, a: [P(a)] });
  const faqs = [
    F(`¿CBPS vende ${minus(prod)}?`, `Sí. ${marca} es una de las marcas que maneja CBPS en ${minus(grupo ? grupo.nombre : linea.nombre)}. Te ayudamos a elegir el modelo y la capacidad para tu operación.`),
    F(`¿Instalan y dan mantenimiento a equipos ${marca}?`, 'Sí. Los servicios disponibles para esta línea están en esta misma página; elige el que necesitas en el formulario.'),
    F('¿Cómo pido la ficha técnica o el catálogo?', `Escríbenos el modelo ${marca} que te interesa en el formulario o por WhatsApp y te enviamos su ficha técnica.`),
  ];
  PAGINAS[ruta] = {
    ruta, canon: ruta, olds: [], nueva: true, noindex: true, media: null, related: [],
    title: prod, h1: prod,
    desc: `${prod} con CBPS: suministro, instalación y mantenimiento. Te ayudamos a elegir el modelo y la capacidad adecuados para tus cargas críticas.`,
    lead: `Cotiza ${minus(prod)} con CBPS. Te ayudamos a elegir el modelo adecuado para tu operación y nos encargamos de la instalación y el mantenimiento.`,
    sections: [
      { h: `${prod} con CBPS`, body: [
        P(`${marca} forma parte de las marcas que CBPS maneja en ${minus(grupo ? grupo.nombre : linea.nombre)}. ${linea.resumen}`),
        P('Antes de cotizar revisamos la carga que necesitas proteger y las condiciones de tu instalación, para proponerte el modelo correcto: ni sobrado ni insuficiente.'),
      ] },
      { h: 'Qué necesitamos para cotizarte', body: [{ t: 'ul', items: DATOS_COTIZAR[grupo?.datos || linea.matriz] ||['Equipo o capacidad que necesitas.', 'Aplicación.', 'Ubicación del proyecto.'] }] },
      { h: 'Fichas técnicas y catálogos', body: [P(`Pide la ficha técnica o el catálogo ${marca} del modelo que te interesa y te lo enviamos.`)] },
      { h: `Preguntas frecuentes sobre ${minus(prod)}`, body: faqs },
    ],
    faqs,
  };
}

// ajustes de contenido sobre lo rescatado
const fix = (x) => x.replace(/\s*\|\s*CBPS\s*$/i, '').replace(/\s*\|\s*/g, ': ').replace(/\.$/, '');
for (const p of Object.values(PAGINAS)) p.h1 = fix(p.h1);
ajustesFinales(PAGINAS);
if (PAGINAS['/contacto/']) {
  const c = PAGINAS['/contacto/'];
  c.h1 = 'Habla con un ingeniero especialista en protección de cargas críticas';
  c.lead = 'Cuéntanos tu proyecto, falla o necesidad de respaldo eléctrico. Un ingeniero de CBPS analizará tu operación y te orientará con una solución real, no con un catálogo genérico.';
  const q = (t, a) => ({ t: 'faq', q: t, a: [{ t: 'p', x: a }] });
  c.faqs = [
    q('¿Qué productos ofrecen para la protección de cargas críticas?', 'Plantas de emergencia, sistemas UPS, baterías industriales, aire acondicionado de precisión, reguladores de voltaje, supresores de picos y convertidores de frecuencia, además de servicios de instalación, mantenimiento y renta.'),
    q('¿Cómo puedo saber qué producto es el adecuado para mi empresa?', 'Nuestro equipo te asesora en la selección según las necesidades específicas de tu operación. Escríbenos por WhatsApp o llena el formulario con el equipo, la capacidad o la falla.'),
    q('¿Ofrecen servicios de instalación y mantenimiento?', 'Sí. CBPS ofrece instalación y mantenimiento para que tus sistemas de protección de energía funcionen correctamente.'),
    q('¿Qué garantías tienen sus productos?', 'La garantía varía según el tipo de equipo y el fabricante. Te la indicamos por escrito en cada cotización.'),
    q('¿Cómo puedo contactar al equipo de soporte técnico?', 'Por WhatsApp al 55 2171 0020 o con el formulario de esta página.'),
  ];
  c.sections = [
    { h: 'Dónde estamos', body: [ { t: 'p', x: 'Av. Churubusco 303, interior 8, Ciudad de México, C. P. 03340.' }, { t: 'p', x: 'WhatsApp y teléfono: 55 2171 0020.' } ] },
    { h: 'Qué puedes esperar', body: [ { t: 'h3', x: 'Soluciones personalizadas' }, { t: 'p', x: 'Ofrecemos soluciones adaptadas a las necesidades específicas de tu industria.' }, { t: 'h3', x: 'Soporte técnico' }, { t: 'p', x: 'Contamos con un equipo de especialistas técnicos para brindarte soporte técnico.' } ] },
    { h: 'Preguntas frecuentes sobre CBPS', body: c.faqs },
  ];
}
// Blog (fase 2, 12-nov): 8 artículos que eran solo un iframe (Drive o designrr) pasan a HTML real con el texto
// del documento de CBPS (extraído tal cual; solo ortografía obvia). El iframe sale y queda un enlace al original,
// que conserva los diagramas e imágenes. Los artículos cuyo contenido es una imagen siguen con su iframe.
for (const [ruta, doc] of Object.entries(BLOG_TEXTO)) {
  const p = PAGINAS[ruta]; if (!p) continue;
  const propias = (p.sections || []).map((s) => ({ ...s, body: s.body.filter((b) => b.t !== 'embed' && !/^Te invitamos a que revises el siguiente art/i.test(b.x || '')) })).filter((s) => s.body.length);
  if (/^Te invitamos a que revises el siguiente art/i.test(p.lead || '')) p.lead = '';
  const delDoc = doc.sections.map((s) => ({ h: s.h, body: s.body.map((b) => b.t === 'table' ? { ...b, head: true } : b) }));
  const enlace = { h: '', body: [{ t: 'enlace', href: doc.original, x: doc.fuente === 'designrr' ? 'Ver el documento original con sus imágenes' : 'Ver el documento original (PDF) con sus diagramas e imágenes' }] };
  p.sections = [...propias, ...delDoc, enlace];
  p.words = doc.sections.flatMap((s) => s.body).reduce((n, b) => n + [b.x || '', ...(b.items || []), ...(b.rows || []).flat()].join(' ').split(/\s+/).filter(Boolean).length, 0);
}
// 2.ª auditoría de CBPS (30-nov), 10.2: «99 %» con espacio también en el texto de los documentos del blog
const pct = (s) => (typeof s === 'string' ? s.replace(/(\d) ?%/g, '$1 %') : s);
const conPct = (b) => {
  if (!b || typeof b !== 'object') return;
  for (const k of ['x', 'q']) b[k] = pct(b[k]);
  // 10.3: encabezados con «Sistema UPS trifásico»
  if (/^h[23]$/.test(b.t) && typeof b.x === 'string') b.x = b.x.replace(/^Alimentación del UPS trifásico \(Entrada del equipo\)$/, 'Alimentación del sistema UPS trifásico (entrada del equipo)');
  if (Array.isArray(b.items)) b.items = b.items.map(pct);
  if (Array.isArray(b.rows)) b.rows = b.rows.map((r) => r.map(pct));
  (b.a || []).forEach(conPct); (b.body || []).forEach(conPct);
};
for (const ruta of Object.keys(BLOG_TEXTO)) { const p = PAGINAS[ruta]; if (p) (p.sections || []).forEach(conPct); }
// revisión editorial de la auditoría de CBPS (src/data/editorial.json)
aplicarEditorial(PAGINAS);
completarListas(PAGINAS);
// árbol de arquitectura de CBPS (17-dic): UPS Powest sale del sitio; su ruta y la del sitio actual van a /productos/ups/
const FUERA = { '/productos/ups/powest/': '/productos/ups/' };
for (const r of Object.keys(FUERA)) delete PAGINAS[r];

// 2.ª auditoría de CBPS (30-nov), tabla 10.2: la redacción que propuso CBPS, tal cual (va al final para que nada la pise)
const TEXTO_CBPS = [
  [/, bajo tu propio control\./g, ', disponible bajo demanda.'],
  [/^Soluciones UPS para oficinas, redes, estaciones de trabajo, servidores y aplicaciones de TI\.$/, 'Soluciones UPS para oficinas, redes, estaciones de trabajo, servidores y aplicaciones de TI. Los mejores sistemas UPS.'],
  [/^Las baterías son el componente más crítico de cualquier sistema de continuidad eléctrica y el que falla con mayor frecuencia\. Elegir el tipo correcto determina si tu operación puede continuar durante un corte\.$/,
    'Las baterías son el componente más crítico de cualquier sistema de continuidad eléctrica y el que presenta fallas con mayor frecuencia. Elegir el tipo correcto determina si tu operación sobrevive a un corte.'],
  [/^Son las baterías que se utilizan en los UPS \(no break\) o sistemas de alimentación ininterrumpida\.$/, 'Son las baterías que se utilizan en UPS, no-break o sistemas de alimentación ininterrumpida.'],
  [/^La tecnología de doble conversión proporciona una alimentación controlada y estable\.$/, 'Las tecnologías de doble conversión proporcionan una alimentación controlada y estable.'],
];
const conCbps = (s) => (typeof s === 'string' ? TEXTO_CBPS.reduce((a, [re, to]) => a.replace(re, to), s) : s);
const recorreCbps = (b) => {
  if (!b || typeof b !== 'object') return;
  for (const k of ['x', 'q', 'h']) b[k] = conCbps(b[k]);
  if (Array.isArray(b.items)) b.items = b.items.map(conCbps);
  (b.a || []).forEach(recorreCbps); (b.body || []).forEach(recorreCbps);
};
for (const p of Object.values(PAGINAS)) { p.lead = conCbps(p.lead); p.desc = conCbps(p.desc); (p.sections || []).forEach(recorreCbps); (p.faqs || []).forEach(recorreCbps); }
// «Auditoria imagenes SEO.pdf» de CBPS (17-dic, ronda 4, src/data/imagenes-auditoria.json): primero las sustituciones
// por foto real (por ruta o en todas), luego se retira lo demás. Va aquí para cubrir también correcciones y editorial.
const usadas = new Set();
const ajustarImg = (ruta, b) => {
  const c = IMG_AUDITORIA.cambiar.find((x) => x.src === b.src && (!x.ruta || x.ruta === ruta));
  if (c) { usadas.add(c); return { ...b, src: c.nuevo, w: c.w, h: c.h, alt: c.alt }; }
  return IMG_AUDITORIA.quitar[b.src] ? null : b;
};
const limpiarBloques = (ruta, lista) => lista.flatMap((b) => {
  if (!b || typeof b !== 'object') return [b];
  if (b.t === 'img') { const n = ajustarImg(ruta, b); return n ? [n] : []; }
  const n = { ...b };
  for (const k of ['body', 'a']) if (Array.isArray(n[k])) n[k] = limpiarBloques(ruta, n[k]);
  return [n];
});
for (const p of Object.values(PAGINAS)) {
  if (p.media) p.media = ajustarImg(p.ruta, p.media);
  p.sections = (p.sections || []).map((s) => ({ ...s, body: limpiarBloques(p.ruta, s.body || []) }));
  if (IMG_AUDITORIA.noindex.includes(p.ruta)) p.noindex = true;
}
for (const c of IMG_AUDITORIA.cambiar) if (!usadas.has(c)) console.warn(`imágenes ronda 4: sin uso ${c.img} ${c.ruta || ''}`);
// §25: convertidores ABB (variadores de motor) fuera de menús y listados hasta que CBPS corrija el enfoque; la página
// sigue servida con noindex. No enumerable en ARBOL: sale de hijos() y hermanos(), pero migas() la sigue encontrando.
for (const r of IMG_AUDITORIA.fueraMenu) {
  for (const l of LINEAS) for (const h of [l, ...l.hijos]) if (Array.isArray(h.hijos)) h.hijos = h.hijos.filter((k) => k.ruta !== r);
  if (ARBOL[r]) Object.defineProperty(ARBOL, r, { value: ARBOL[r], enumerable: false, configurable: true, writable: true });
}

// nombre corto para menús y migas
for (const r of Object.keys(PAGINAS)) if (!ARBOL[r] && !r.startsWith('/blog/')) ARBOL[r] = { nombre: PAGINAS[r].h1, padre: '/' };

// artículo sin documento ni texto (roto también en el sitio actual): noindex y fuera del sitemap hasta que CBPS mande el contenido
for (const p of Object.values(PAGINAS)) {
  if (!p.ruta.startsWith('/blog/') || p.ruta === '/blog/') continue;
  const bloques = (p.sections || []).flatMap((s) => s.body || []);
  const palabras = bloques.reduce((n, b) => n + (b.x || '').split(/\s+/).filter(Boolean).length, 0);
  if (!bloques.some((b) => b.t === 'embed') && palabras < 60) p.noindex = true;
}

const hoyR2 = process.env.SEO_R2_HOY ?? new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date());
for (const { ruta, desde, title, desc, enlaces } of SEO_R2) {
  if (desde > hoyR2) continue;
  const p = PAGINAS[ruta];
  if (!p) {
    console.warn(`SEO r2: no existe la ruta ${ruta}`);
    continue;
  }
  Object.assign(p, { title, desc, enlacesR2: enlaces });
}

// 3.ª auditoría de CBPS (orden de trabajo del 16-dic, src/data/auditoria3.json): texto exacto en la página indicada y en
// las descripciones de sus subpáginas, que son las que se ven en sus tarjetas. Va al final para que nada lo pise.
for (const { ruta, buscar, reemplazo } of AUDITORIA3) {
  const tocadas = [ruta, ...Object.keys(PAGINAS).filter((r) => r !== ruta && r.startsWith(ruta) && r.slice(ruta.length).split('/').filter(Boolean).length === 1)];
  const cambia = (s) => (typeof s === 'string' ? s.split(buscar).join(reemplazo) : s);
  const anda = (b) => {
    if (!b || typeof b !== 'object') return;
    for (const k of ['x', 'q', 'h', 'alt']) b[k] = cambia(b[k]);
    if (Array.isArray(b.items)) b.items = b.items.map(cambia);
    (b.a || []).forEach(anda); (b.body || []).forEach(anda);
  };
  for (const r of tocadas) {
    const p = PAGINAS[r]; if (!p) continue;
    for (const k of ['title', 'desc', 'h1', 'lead']) p[k] = cambia(p[k]);
    if (r === ruta) { (p.sections || []).forEach(anda); (p.faqs || []).forEach(anda); }
  }
}
// los artículos noindex (sin texto todavía) no se listan ni se enlazan hasta que llegue su contenido
export const POSTS = Object.values(PAGINAS).filter((p) => p.ruta.startsWith('/blog/') && p.ruta !== '/blog/' && !p.noindex)
  .sort((a, b) => (b.published || '').localeCompare(a.published || ''));

// rutas viejas -> nuevas (para las páginas puente de la vista previa)
export const VIEJAS = {};
for (const [ruta, f] of Object.entries(fuente)) for (const o of f.olds) if (o !== ruta) VIEJAS[o] = FUERA[ruta] || ruta;
Object.assign(VIEJAS, FUERA);
// 2.ª auditoría de CBPS (30-nov), 9.2: rutas de plantas de emergencia que existieron en esta vista previa (10 al 25-nov)
// antes de volver a Productos; responden con puente en vez de 404
for (const m of ['', 'cbps/', 'igsa/', 'planelec/', 'generac/']) VIEJAS[`/servicios/plantas-de-emergencia/${m}`] = `/productos/plantas-de-emergencia/${m}`;
