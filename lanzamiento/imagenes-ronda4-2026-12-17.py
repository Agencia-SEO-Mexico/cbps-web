"""Ronda 4 (17-dic, «Auditoria imagenes SEO.pdf» de CBPS, bloqueos del §58): fuera foto familiar, fuera variadores ABB,
fuera diagramas e infografías IA, fuera equipos/marcas inventados o equivocados; donde hay foto oficial (biblioteca
de cbps.com.mx o fichas Invermexa del Drive de CBPS) se sustituye. Sin IA y sin ampliar nada.
Salida: public/img/*.webp nuevas, src/data/imagenes.json, src/data/imagenes-auditoria.json (lo aplica paginas.js)."""
import json, os
from PIL import Image, ImageChops
O = '/root/clients/cbps-web-2026-11-09/auditoria-3-cbps-2026-12-16/imagenes-3/originales/'
WP = 'https://www.cbps.com.mx/wp-content/uploads/'
DRV = 'Drive CBPS «Baterías Invermexa - Finalizada», ficha '
# nuevo webp -> (original, alt, modo, ancho máx., fuente para el informe)
NUEVAS = {
 '2026_02_planta-cbps-instalada.webp': ('2026_02_planta-cbps.jpg', 'Planta de emergencia CBPS en una instalación industrial', 'natural', 1100, WP + '2026/02/planta-cbps.jpg'),
 '2026_10_ups-abb-megaflex.webp': ('2026_10_abb-megaflex.png', 'UPS trifásico ABB MegaFlex', 'natural', 800, WP + '2026/10/abb-megaflex.png'),
 '2026_10_vertiv-aire-precision.webp': ('2026_10_Vertiv-sala-cw.jpg', 'Unidad de aire acondicionado de precisión Vertiv', 'natural', 447, WP + '2026/10/Vertiv-sala-cw.jpg'),
 '2024_08_planta-generac-abierta.webp': ('2024_08_Planta-Generac.png', 'Planta de emergencia Generac abierta', 'natural', 1080, WP + '2024/08/Planta-Generac.png'),
 '2024_08_planta-generac-caseta.webp': ('2024_08_Planta-con-castea-generac.png', 'Planta de emergencia Generac con caseta', 'natural', 1080, WP + '2024/08/Planta-con-castea-generac.png'),
 '2026_10_ups-powest-torre-rack.webp': ('2026_10_Powest-UPS.jpg', 'UPS Powest en torre y en rack', 'natural', 380, WP + '2026/10/Powest-UPS.jpg'),
 '2026_10_ups-industronic-rack.webp': ('2026_10_industronic-rack.jpg', 'UPS Industronic para rack', 'natural', 554, WP + '2026/10/industronic-rack.jpg'),
 '2026_10_ups-vertiv-liebert-gxt5.webp': ('2026_10_Liebert-GXT5-5000MVRT4UXLN.png', 'UPS Vertiv Liebert GXT5', 'natural', 500, WP + '2026/10/Liebert®-GXT5-5000MVRT4UXLN.png'),
 '2026_10_ups-eaton-9px.webp': ('2026_10_eaton-9px.png', 'UPS Eaton 9PX', 'natural', 500, WP + '2026/10/eaton-9px.png'),
 '2026_05_baterias-invermexa-linea.webp': ('2026_05_BATERIAS-IVVERMEXA-e1727461221285.png', 'Baterías Invermexa selladas de plomo-ácido', 'natural', 440, WP + '2026/05/BATERIAS-IVVERMEXA-e1727461221285.png'),
 '2026_12_invermexa-inv12-7s.webp': ('ficha-INV12-7S.png', 'Batería Invermexa INV12-7S de 12 V y 7 Ah', 'recorte', 420, DRV + 'INV12-7S-12_7.pdf'),
 '2026_12_invermexa-inv12-9.webp': ('ficha-INV12-9.0.png', 'Batería Invermexa INV12-9.0 de 12 V y 9 Ah', 'natural', 242, DRV + 'INV12-9.0-12_9.pdf'),
 '2026_12_invermexa-inv12-18.webp': ('ficha-INV12-18.png', 'Batería Invermexa INV12-18 de 12 V y 18 Ah', 'recorte', 600, DRV + 'INV12-18-12_18.pdf'),
 '2026_12_invermexa-inv12-26.webp': ('ficha-INV12-26.png', 'Batería Invermexa INV12-26 de 12 V y 26 Ah', 'natural', 219, DRV + 'INV12-26-12_26.pdf'),
}
YA = {'2026_04_csb-baterias-ups.webp': 'Baterías CSB para UPS (ronda 3, de ' + WP + '2026/04/CSB-eq.png)'}
P = '/productos/'
# (IMG, fichero actual, acción, nuevo o None, ruta o None = todas, motivo)
A = [
 ('IMG-042', '2025_06_ingeniero-y-familia.webp', 'quitar', None, None, '§3: foto familiar del Ing. Javier Galindo; fuera de la página y del servidor'),
 ('IMG-084', '2026_05_instalacion-electrtica-correcta.webp', 'quitar', None, None, 'Diagrama eléctrico IA con textos sin sentido; uno nuevo requiere validación de ingeniería CBPS (§56)'),
 ('IMG-083', '2026_05_imagen-para-seccion-proteccion-de-cc.webp', 'quitar', None, None, 'Infografía IA ilegible'),
 ('IMG-095', '2026_05_recursos-estrella--300x300.webp', 'quitar', None, None, 'Icono genérico sin producto'),
 ('IMG-094', '2026_05_planta-de-emergencia-300x300.webp', 'cambiar', '2026_02_planta-cbps-instalada.webp', None, 'Icono de generador portátil → planta CBPS real'),
 ('IMG-097', '2026_05_ups-300x300.webp', 'cambiar', '2026_10_ups-abb-megaflex.webp', None, 'Icono de tablero → UPS trifásico real'),
 ('—', '2026_05_baterias-icon-300x300.webp', 'cambiar', '2026_04_csb-baterias-ups.webp', None, 'Icono de batería → baterías CSB reales (mismo criterio que el resto de iconos)'),
 ('IMG-074', '2026_05_aap-300x300.webp', 'cambiar', '2026_10_vertiv-aire-precision.webp', None, 'Minisplit residencial → aire de precisión real'),
 ('IMG-082', '2026_05_factor-humano-300x300.webp', 'quitar', None, None, 'Icono genérico sin producto'),
 ('IMG-211', '2026_10_centros-de-datos-y-automatizacion.webp', 'quitar', None, None, 'Collage IA de centros de datos (HiRef, Power All, RPSM, Vogar, supresores Industronic)'),
 ('IMG-208', '2026_10_calcula-tu-consumo.webp', 'quitar', None, None, 'Planos residenciales genéricos (HiRef, Vertiv, Magic Battery)'),
 ('IMG-250', '2026_10_soluciones-de-climatizacion-industrial.webp', 'cambiar', '2026_10_vertiv-aire-precision.webp', None, 'Infografía IA → equipo Vertiv real'),
 ('IMG-080', '2026_05_cbps-8-may-2026-11_30_55-a-m.webp', 'quitar', None, None, 'Esquema IA no validable; uno nuevo requiere validación de ingeniería (§56)'),
 ('IMG-133', '2026_08_baterias-de-arranque-como-funcionan.webp', 'quitar', None, None, 'Infografía IA de funcionamiento'),
 ('IMG-132', '2026_08_baterias-de-arranque.webp', 'quitar', None, None, 'Infografía IA'),
 ('IMG-137', '2026_08_diferencias-de-baterias-arranque-y-respaldo.webp', 'quitar', None, None, 'Comparativa IA con baterías inventadas'),
 ('IMG-138', '2026_08_diferentes-baterias-1.webp', 'quitar', None, None, 'Comparativa artificial; la tabla técnica requiere datos de CBPS'),
 ('IMG-071', '2026_04_recursos-estrella--e1776485227801.webp', 'quitar', None, None, 'Icono de batería de 70 px'),
 ('IMG-060', '2026_04_cbps-22-abr-2026-14_08_23.webp', 'quitar', None, None, 'Infografía IA'),
 ('IMG-073', '2026_04_ups-eaton.webp', 'quitar', None, None, 'Logo Eaton de 200 px ilegible'),
 ('IMG-128', '2026_08_baterias-america-aplicaciones-1-e1786560532557.webp', 'quitar', None, None, 'Banner con texto diminuto y vehículos artificiales'),
 ('IMG-129', '2026_08_baterias-america-aplicaciones-2-e1786662254201.webp', 'quitar', None, None, 'Banner con texto diminuto'),
 ('IMG-130', '2026_08_baterias-america-aplicaciones-e1786558182985.webp', 'quitar', None, None, 'Banner con texto diminuto'),
 ('IMG-034', '2024_10_robotics-01.webp', 'quitar', None, None, 'Ilustración de robot, ajena a baterías Crown'),
 ('IMG-035', '2024_10_robotics-06-1.webp', 'quitar', None, None, 'Brazo robótico ilustrado'),
 ('IMG-046', '2026_02_9.webp', 'quitar', None, None, 'Icono genérico'),
 ('IMG-047', '2026_03_condiciones-reales.webp', 'quitar', None, None, 'Icono genérico'),
 ('IMG-050', '2026_03_soliciones-optimas.webp', 'quitar', None, None, 'Icono genérico'),
 ('IMG-051', '2026_03_tu-operacion-png.webp', 'quitar', None, None, 'Icono genérico'),
 ('IMG-052', '2026_03_validacion.webp', 'quitar', None, None, 'Icono genérico'),
 ('IMG-072', '2026_04_suminitro-garantizado.webp', 'quitar', None, None, 'Icono genérico'),
 ('IMG-063', '2026_04_inegi-288x300.webp', 'quitar', None, None, 'Logo INEGI sin referencia comercial autorizada'),
 ('IMG-098', '2026_07_aplicaciones-baterias-eaton.webp', 'quitar', None, None, 'Ilustración IA de centro de datos'),
 ('IMG-114', '2026_07_miniseccion.webp', 'quitar', None, None, 'Banda de iconos ilegible (Eaton, EnerSys)'),
 ('IMG-076', '2026_05_cbps-22-may-2026-01_47_17-p-m-e1779744586282-300x194.webp', 'quitar', None, None, 'Etiquetas «Forzaplus»: no es Invermexa'),
 ('IMG-085', '2026_05_inv-12-100-e1779744531135-300x270.webp', 'quitar', None, None, 'Batería Forza en página Invermexa'),
 ('IMG-087', '2026_05_inv12-12-e1779744163667-300x208.webp', 'quitar', None, None, 'Render dudoso; la ficha oficial INV12-12 del Drive también trae etiqueta Forzaplus'),
 ('IMG-088', '2026_05_inv12-18-768x768-1-e1779744886916-300x244.webp', 'cambiar', '2026_12_invermexa-inv12-18.webp', None, 'Render dudoso → foto de la ficha oficial'),
 ('IMG-089', '2026_05_inv12-26-e1779744835143-300x199.webp', 'cambiar', '2026_12_invermexa-inv12-26.webp', None, 'Render dudoso → foto de la ficha oficial'),
 ('IMG-090', '2026_05_inv12-5-0-e1779744230107-300x214.webp', 'quitar', None, None, 'Render dudoso; la ficha oficial INV12-5.0 del Drive trae etiqueta Forzaplus'),
 ('IMG-092', '2026_05_inv12-7s-e1779737182230-300x195.webp', 'cambiar', '2026_12_invermexa-inv12-7s.webp', None, 'Render dudoso → foto de la ficha oficial'),
 ('IMG-093', '2026_05_inv12-9-0-e1779745123380-300x213.webp', 'cambiar', '2026_12_invermexa-inv12-9.webp', None, 'Render dudoso → foto de la ficha oficial'),
 ('— (no listada)', '2026_05_inv12-75-e1779747443946-300x256.webp', 'quitar', None, None, 'Hallada en la revisión: etiqueta «Forzaplus» en el modelo INV12-75; marca equivocada (§58.5)'),
 ('IMG-096', '2026_05_soluciones-invermexa.webp', 'cambiar', '2026_05_baterias-invermexa-linea.webp', None, 'Banner ilegible → foto real de la línea Invermexa'),
 ('IMG-136', '2026_08_cbps-18-ago-2026-04_19_44-p-m.webp', 'quitar', None, None, 'Banner IA con texto diminuto'),
 ('IMG-157', '2026_09_convertidor-de-frecuencia.webp', 'quitar', None, None, 'Gabinete sin marca: no se puede acreditar que sea convertidor estático (§24)'),
 ('IMG-193', '2026_10_abb-acs180---convertidores-para-maquinaria.webp', 'quitar', None, None, 'Variador ABB (drive de motor), no convertidor 50/60 Hz'),
 ('IMG-198', '2026_10_acs580---convertidores-de-proposito-general-abb.webp', 'quitar', None, None, 'Variador ABB, no convertidor 50/60 Hz'),
 ('IMG-199', '2026_10_acs880---convertidores-industriales-abb.webp', 'quitar', None, None, 'Variador ABB, no convertidor 50/60 Hz'),
 ('IMG-196', '2026_10_ach580---convertidores-para-hvac-abb.webp', 'quitar', None, None, 'Variador ABB, no convertidor 50/60 Hz'),
 ('IMG-197', '2026_10_acq580---convertidores-para-agua-y-aguas-residuales-abb.webp', 'quitar', None, None, 'Variador ABB, no convertidor 50/60 Hz'),
 ('IMG-203', '2026_10_aplicaciones-de-un-convertidor-de-frecuencia.webp', 'quitar', None, None, 'Collage IA de bombas y compresores'),
 ('IMG-216', '2026_10_energia-inteligente-para-tu-hogar.webp', 'quitar', None, None, 'Infografía IA'),
 ('IMG-228', '2026_10_inversor-powest-png.webp', 'quitar', None, None, 'Inversor Powest sin confirmar que sea parte de Magic Battery'),
 ('IMG-151', '2026_09_accidente-de-produccion-e1790787614315.webp', 'quitar', None, None, 'Laboratorio farmacéutico genérico'),
 ('IMG-187', '2026_09_una-planta-cbps-protege.webp', 'quitar', None, None, 'Mosaico artificial'),
 ('IMG-159', '2026_09_data.webp', 'cambiar', '2024_08_planta-generac-abierta.webp', '/productos/plantas-de-emergencia/generac/', 'Data center stock → planta Generac real'),
 ('IMG-159', '2026_09_data.webp', 'quitar', None, None, 'Data center stock en supresores'),
 ('IMG-162', '2026_09_edificios.webp', 'cambiar', '2024_08_planta-generac-caseta.webp', None, 'Hotel stock → planta Generac real'),
 ('IMG-154', '2026_09_aplicaciones-de-planta-planelec-1-e1790744452698.webp', 'quitar', None, None, 'Banner IA de edificios'),
 ('IMG-167', '2026_09_infografia-seleccion-dereguladores.webp', 'quitar', None, None, 'Procedimiento de dimensionamiento sin validar (§32, §56)'),
 ('IMG-226', '2026_10_industria.webp', 'quitar', None, None, 'Escena IA'),
 ('IMG-210', '2026_10_centro-de-datos.webp', 'quitar', None, None, 'Escena IA'),
 ('IMG-217', '2026_10_equipo-medico-y-laboratorios-e1793119150388.webp', 'quitar', None, None, 'Escena IA'),
 ('IMG-232', '2026_10_oficinas-y-espacios-comerciales.webp', 'quitar', None, None, 'Escena IA'),
 ('IMG-160', '2026_09_data-center.webp', 'quitar', None, None, 'Racks stock sin supresores'),
 ('IMG-175', '2026_09_oficinas-y-edificios.webp', 'quitar', None, None, 'Oficina IA'),
 ('IMG-164', '2026_09_hospitales.webp', 'quitar', None, None, 'Ilustración IA'),
 ('IMG-185', '2026_09_seccion-ups-diferentes-tecnologias-1-e1789694616339.webp', 'quitar', None, None, 'Pasillo de racks stock'),
 ('IMG-186', '2026_09_tipos-de-ups-e1788307614866.webp', 'quitar', None, None, 'Banda IA de UPS sin marca'),
 ('IMG-155', '2026_09_aplicaciones-p-ups.webp', 'quitar', None, None, 'Infografía IA'),
 ('IMG-204', '2026_10_aplicaciones-queprotege-un-ups.webp', 'cambiar', '2026_10_ups-abb-megaflex.webp', '/productos/ups/abb/', 'Infografía IA → UPS ABB real'),
 ('IMG-204', '2026_10_aplicaciones-queprotege-un-ups.webp', 'cambiar', '2026_10_ups-powest-torre-rack.webp', '/productos/ups/powest/', 'Infografía IA → UPS Powest reales'),
 ('IMG-204', '2026_10_aplicaciones-queprotege-un-ups.webp', 'cambiar', '2026_10_ups-industronic-rack.webp', '/productos/ups/industronic/', 'Infografía IA → UPS Industronic real'),
 ('IMG-204', '2026_10_aplicaciones-queprotege-un-ups.webp', 'cambiar', '2026_10_ups-vertiv-liebert-gxt5.webp', '/productos/ups/vertiv/', 'Infografía IA → UPS Liebert real'),
 ('IMG-204', '2026_10_aplicaciones-queprotege-un-ups.webp', 'quitar', None, None, 'Infografía IA (CyberPower)'),
 ('IMG-192', '2026_10_9px8ksp.webp', 'cambiar', '2026_10_ups-eaton-9px.webp', None, 'Recorte sobre negro → original de la biblioteca CBPS sobre fondo neutro'),
 ('IMG-237', '2026_10_proyectos-industriales-industronic.webp', 'quitar', None, None, 'Tableros genéricos sin marca'),
 ('IMG-020', '2024_08_industria.webp', 'cambiar', '2026_02_planta-cbps-instalada.webp', '/servicios/renta-de-plantas-de-emergencia/', 'Mujer con laptop → planta CBPS real'),
 ('IMG-020', '2024_08_industria.webp', 'quitar', None, None, 'Stock de mujer con laptop'),
 ('IMG-021', '2024_08_industria-e1726269486876.webp', 'quitar', None, None, 'Stock de mujer con laptop'),
 ('IMG-028', '2024_08_screenshot-www-sistemaups-mx-2024-08-22-18_37_35.webp', 'quitar', None, None, 'Captura ilegible que incluye UPS monofásicos'),
 ('IMG-015', '2024_04_thumbnails-cbps-modelo-ups-1080x675.webp', 'quitar', None, None, 'Diagrama con texto deformado; esquema nuevo requiere validación (§56)'),
 ('IMG-029', '2024_08_thumbnails-cbps-formulas-electricas-para-instalaciones-1080x675.webp', 'quitar', None, None, 'Fórmulas deformadas'),
 ('IMG-040', '2024_11_pasos-a-seguir.webp', 'quitar', None, None, 'Icono pixelado; la tabla NEMA debe ir en HTML con datos verificados'),
]
ij = json.load(open('src/data/imagenes.json'))
def preparar(nuevo, orig, modo, wmax):
    im = Image.open(O + orig)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); fondo = Image.new('RGBA', im.size, (255, 255, 255, 255)); fondo.alpha_composite(im); im = fondo
    im = im.convert('RGB')
    if modo == 'recorte':  # ficha PDF: quitar margen claro alrededor del producto, con 4 % de aire
        bb = ImageChops.difference(im, Image.new('RGB', im.size, im.getpixel((2, 2)))).point(lambda v: 255 if v > 28 else 0).getbbox()
        m = int(max(bb[2] - bb[0], bb[3] - bb[1]) * .04)
        im = im.crop((max(bb[0] - m, 0), max(bb[1] - m, 0), min(bb[2] + m, im.width), min(bb[3] + m, im.height)))
    if im.width > wmax: im = im.resize((wmax, round(im.height * wmax / im.width)), Image.LANCZOS)
    im.save('public/img/' + nuevo, 'WEBP', quality=82)
    ij[nuevo] = {'w': im.width, 'h': im.height}
    return im.size
for n, (orig, alt, modo, wmax, _) in NUEVAS.items(): print(n, preparar(n, orig, modo, wmax))
alts = {n: v[1] for n, v in NUEVAS.items()}
alts['2026_04_csb-baterias-ups.webp'] = 'Baterías CSB para sistemas UPS'
quitar, cambiar = {}, []
for img, src, acc, nuevo, ruta, motivo in A:
    if acc == 'quitar': quitar[src] = img
    else: cambiar.append({'img': img, 'src': src, 'ruta': ruta, 'nuevo': nuevo, 'w': ij[nuevo]['w'], 'h': ij[nuevo]['h'], 'alt': alts[nuevo]})
salida = {
 'nota': 'Ronda 4 de imágenes (17-dic, «Auditoria imagenes SEO.pdf» de CBPS). Lo aplica src/lib/paginas.js al final: '
         'cambiar (por ruta o en todas) va antes que quitar. Reversible: borrar este fichero.',
 'quitar': quitar, 'cambiar': cambiar,
 'noindex': ['/productos/convertidores-de-frecuencia/abb/'],
 'fueraMenu': ['/productos/convertidores-de-frecuencia/abb/'],
}
json.dump(salida, open('src/data/imagenes-auditoria.json', 'w'), ensure_ascii=False, indent=1)
# §3: la foto familiar tampoco debe quedar como recurso público
fam = 'public/img/2025_06_ingeniero-y-familia.webp'
if os.path.exists(fam): os.remove(fam)
ij.pop('2025_06_ingeniero-y-familia.webp', None)
json.dump(ij, open('src/data/imagenes.json', 'w'), ensure_ascii=False, indent=1)
json.dump({'acciones': A, 'nuevas': {k: list(v) + [ij[k]['w'], ij[k]['h']] for k, v in NUEVAS.items()}, 'ya': YA},
          open('lanzamiento/imagenes-ronda4-acciones.json', 'w'), ensure_ascii=False, indent=1)
print('quitar', len(quitar), 'cambiar', len(cambiar))
