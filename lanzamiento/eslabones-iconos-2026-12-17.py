"""17-dic: en /productos/ («6 eslabones») cada icono quedó una sección antes de la suya (al pasar el sitio de WordPress):
bajo «01. Instalación» salía la planta, bajo «04. Baterías» el aire, etc. Cada icono vuelve a su sección, con alt."""
import json
f = json.load(open('src/data/fuente.json')); S = f['/productos/']['sections']
i0 = next(i for i, s in enumerate(S) if s['h'].startswith('CONOCE LOS 6 ESLABONES'))
ALT = ['Instalación eléctrica', 'Planta de emergencia', 'UPS', 'Baterías', 'Aire acondicionado de precisión', 'Factor humano']
imgs = []
for s in S[i0:i0 + 6]:
    b = [x for x in s['body'] if x.get('t') == 'img']; assert len(b) == 1, s['h']; imgs.append(b[0]); s['body'].remove(b[0])
assert S[i0 + 6]['h'].startswith('06.') and not [x for x in S[i0 + 6]['body'] if x.get('t') == 'img']
for k, (s, im) in enumerate(zip(S[i0 + 1:i0 + 7], imgs)):
    im['alt'] = ALT[k]; s['body'].append(im); print(s['h'], '←', im['src'])
json.dump(f, open('src/data/fuente.json', 'w'), ensure_ascii=False)
