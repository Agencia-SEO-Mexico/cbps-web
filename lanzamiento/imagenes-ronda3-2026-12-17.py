"""Ronda 3 (17-dic, junta 16-dic: «imágenes de producto real, IA al mínimo»): 8 imágenes IA con equipo o marca inventados
→ fotos reales de producto de la biblioteca de cbps.com.mx, recortadas a la misma proporción para no mover el diseño."""
import json, io, urllib.request
from PIL import Image
B = 'https://www.cbps.com.mx/wp-content/uploads/'
LOCAL = 'public/img/2026_07_whatsapp-image-2026-01-15-at-8-26-48-pm-e1790788687806.webp'
M = {  # img vieja (IMG-n) -> (origen, nombre nuevo, alt)
 '2026_05_cbps-4-may-2026-12_11_15-p-m-300x200.webp': (B + '2026/04/CSB-eq.png', '2026_04_csb-baterias-ups.webp', 'Baterías CSB para UPS'),
 '2026_05_cbps-4-may-2026-12_17_53-p-m-300x200.webp': (B + '2026/08/Hero-Baterias-ciclo-profundo.png', '2026_08_trojan-ciclo-profundo.webp', 'Baterías Trojan de ciclo profundo'),
 '2026_05_cbps-4-may-2026-12_25_20-p-m-300x200.webp': (B + '2026/08/Hero-Baterias-LTH.png', '2026_08_lth-baterias-arranque.webp', 'Baterías de arranque LTH'),
 '2026_08_caracteristicas-de-baterias-de-arranque.webp': (B + '2026/08/Seccion-de-aplicaciones-baterias-Lth.png', '2026_08_lth-aplicaciones.webp', 'Batería de arranque LTH para autos y camionetas'),
 '2026_08_cbps-18-ago-2026-04_19_28-p-m-e1787093913763.webp': (B + '2026/08/Hero-Baterias-LTH.png', '2026_08_lth-linea.webp', 'Línea de baterías LTH'),
 '2026_09_no-todos-los-supresores-de-picos-son-iguales-1.webp': (B + '2026/10/Hero-supresor-de-picos-e1793313798853.png', '2026_10_supresor-industronic.webp', 'Supresor de picos Industronic'),
 '2026_09_regulador-supresor-o-ups.webp': (B + '2026/10/Regulador-industrial.jpg', '2026_10_regulador-industrial-power-all.webp', 'Regulador de voltaje industrial Power All'),
 '2026_01_thumbnails-cbps-caso-de-la-planta-de-emergencia-1080x675.webp': (LOCAL, '2026_07_planta-cbps-real.webp', 'Planta de emergencia CBPS'),
}
AJUSTE = {'2026_10_regulador-industrial-power-all.webp': 'completo', '2026_08_lth-linea.webp': 'abajo', '2026_08_trojan-ciclo-profundo.webp': 'derecha', '2026_08_lth-baterias-arranque.webp': 'derecha'}
ij = json.load(open('src/data/imagenes.json'))
def abrir(u):
    if u.startswith('http'): return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40).read()))
    return Image.open(u)
dims = {}
for viejo, (orig, nuevo, alt) in M.items():
    w0, h0 = ij[viejo]['w'], ij[viejo]['h']; r0 = w0 / h0
    im = abrir(orig).convert('RGB'); w, h = im.size
    modo = AJUSTE.get(nuevo, 'centro')
    if modo == 'completo':  # producto alto: entero sobre fondo blanco, sin recortar
        cw, ch = (int(h * r0), h) if w / h < r0 else (w, int(w / r0)); lienzo = Image.new('RGB', (cw, ch), 'white')
        lienzo.paste(im, ((cw - w) // 2, (ch - h) // 2)); im = lienzo
    elif w / h > r0:
        nw = int(h * r0); x = w - nw if modo == 'derecha' else (w - nw) // 2; im = im.crop((x, 0, x + nw, h))
    else:
        nh = int(w / r0); y = h - nh if modo == 'abajo' else (h - nh) // 2; im = im.crop((0, y, w, y + nh))
    tw = min(im.width, max(w0, 600) if w0 < 600 else w0)
    im = im.resize((tw, round(tw / r0)), Image.LANCZOS)
    im.save('public/img/' + nuevo, 'WEBP', quality=82)
    dims[viejo] = (nuevo, im.width, im.height, alt); ij[nuevo] = {'w': im.width, 'h': im.height}
f = json.load(open('src/data/fuente.json')); n = 0
def walk(o):
    global n
    if isinstance(o, dict):
        if o.get('t') == 'img' and o.get('src') in dims:
            nu, w, h, alt = dims[o['src']]; o.update(src=nu, w=w, h=h, alt=alt); n += 1
        for v in o.values(): walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
    elif isinstance(o, str) and any(k in o for k in dims): print('STRING con ref:', o[:140])
walk(f)
json.dump(f, open('src/data/fuente.json', 'w'), ensure_ascii=False)
json.dump(ij, open('src/data/imagenes.json', 'w'), ensure_ascii=False, indent=1)
print('sustituidas', n); [print(' ', k[:45], '->', v[:3]) for k, v in dims.items()]
