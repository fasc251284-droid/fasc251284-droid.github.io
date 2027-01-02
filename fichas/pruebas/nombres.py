"""Busca funciones globales definidas dos veces: la segunda tapa a la primera y deja pantallas vacías.
Así falló Herramientas en la 4.11.0. Uso: python3 fichas/pruebas/nombres.py"""
import re, glob, os, sys
base = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); D = {}; FU = set()
html = open(os.path.join(base, 'index.html'), encoding='utf-8').read()
F = [('index.html', '\n'.join(re.findall(r'<script>(.*?)</script>', html, re.S)))]
F += [(os.path.basename(f), open(f, encoding='utf-8').read()) for f in sorted(glob.glob(os.path.join(base, '*.js'))) if os.path.basename(f) != 'sw.js' and os.path.basename(f) in html]
# lo que va dentro de una función que se ejecuta sola no es global
IIFE = re.compile(r'^(?:const \w+ = |var \w+ = |window\.\w+ = )?\((?:async )?(?:\(\)\s*=>|function\s*\(\))\s*\{.*?^\}\)?\)?\(\)\)?;?', re.M | re.S)
for n, t in F:
    t = IIFE.sub('', t); k = re.search(r'^(?:const|window\.)\s*\w+ = \(\(\)=>\{', t, re.M)
    if k and n != 'index.html': t = t[:k.start()]  # el archivo entero vive dentro de una función
    for m in re.finditer(r'^(?:async )?function\*? ([\w$]+)\s*\(', t, re.M): D.setdefault(m[1], []).append(n); FU.add(m[1])
    for m in re.finditer(r'^(?:const|let|var) ([\w$]+)\s*=', t, re.M): D.setdefault(m[1], []).append(n)
R = {k: v for k, v in D.items() if len(v) > 1 and k in FU}  # dos const iguales ya fallan solas al abrir la app
for k, v in R.items(): print('REPETIDO', k, v)
print('nombres:', len(D), 'repetidos:', len(R)); sys.exit(bool(R))
