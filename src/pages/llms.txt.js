import { PAGINAS } from '../lib/paginas.js';

export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const paginas = Object.values(PAGINAS).filter((p) => !p.noindex);
  const secciones = [['Productos', '/productos/'], ['Servicios', '/servicios/'], ['Blog', '/blog/']];
  const lineas = [
    '# CBPS',
    '',
    '> Suministro, dimensionamiento, instalación y mantenimiento de plantas de emergencia, sistemas UPS y baterías industriales para la protección de cargas críticas.',
  ];

  for (const [titulo, prefijo] of secciones) {
    lineas.push('', `## ${titulo}`, '');
    for (const { ruta, title, desc } of paginas) {
      if (!ruta.startsWith(prefijo)) continue;
      lineas.push(`- [${title.replace(/ \| CBPS$/, '')}](${new URL(base + ruta, site).href}): ${desc}`);
    }
  }

  return new Response(lineas.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
