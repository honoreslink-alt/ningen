#!/usr/bin/env python3
"""Una sola consulta Top50 por ejecución, sin claves privadas y sin UID publicados."""
import datetime as dt
import json
import pathlib
import re
import sys
import urllib.request
FIELDS = ['number','nick','faction','liga','division','ladder','puntos','victorias','derrotas','camino']
ORDER = ['ladder','puntos','__name__']
FACTIONS = {'alfa','beta','gamma','delta','omega','sigma'}
def query():
    return {"structuredQuery":{
        "from":[{"collectionId":"competitive_players"}],
        "orderBy":[{"field":{"fieldPath":f},"direction":"DESCENDING"} for f in ORDER],
        "limit":50,"select":{"fields":[{"fieldPath":f} for f in FIELDS]}
    }}
def decode(item):
    doc=item.get('document')
    if not doc:
        if item.get('error'): raise ValueError('Firestore no permitió consultar el ranking')
        return None
    f=doc['fields']; result={}
    for key in FIELDS:
        if key=='camino' and key not in f: continue
        if key not in f and key=='number': continue
        if key not in f: raise ValueError('Falta un campo de clasificación; no se altera el ranking')
        value=f[key]
        if key in ['nick','faction','camino']:
            result[key]=value['stringValue']
        else:
            result[key]=int(value['integerValue'])
    n=result.get('number')
    if n is not None and not 0<=n<=9999999: raise ValueError('Número inválido')
    if not(2<=len(result['nick'])<=20 and result['faction'] in FACTIONS): raise ValueError('Identidad inválida')
    if result.get('camino','') not in ['','celestial','infernal']: raise ValueError('Camino inválido')
    l,d,p=result['liga'],result['division'],result['puntos']
    if not(0<=l<=5 and 0<=d<=3 and result['ladder']==l*4+d and 0<=p<=10**9 and (result['ladder']==23 or p<100)): raise ValueError('Rango inválido')
    if not all(0<=result[k]<=10**9 for k in ['victorias','derrotas']): raise ValueError('Resultados inválidos')
    return result
def snapshot(response, now):
    if not isinstance(response,list): raise ValueError('Respuesta inesperada')
    rows=[p for item in response if (p:=decode(item)) is not None]
    if len(rows)>50: raise ValueError('Más de 50 resultados')
    if any((a['ladder'],a['puntos'])<(b['ladder'],b['puntos']) for a,b in zip(rows,rows[1:])): raise ValueError('Orden inválido')
    return {'schema':1,'generatedAt':now.isoformat().replace('+00:00','Z'),'players':rows}
def main(target):
    config=pathlib.Path('ranking-config.mjs').read_text()
    project=re.search(r"projectId\s*:\s*['\"]([^'\"]+)['\"]",config).group(1)
    key=re.search(r"apiKey\s*:\s*['\"]([^'\"]+)['\"]",config).group(1)
    if project!='ningen-bf7da' or not re.fullmatch(r'[A-Za-z0-9_-]+',key): raise ValueError('Configuración pública inesperada')
    url=f'https://firestore.googleapis.com/v1/projects/{project}/databases/(default)/documents:runQuery?key={key}'
    req=urllib.request.Request(url,data=json.dumps(query()).encode(),headers={'Content-Type':'application/json'},method='POST')
    try:
        with urllib.request.urlopen(req,timeout=25) as r: body=json.load(r)
    except Exception:
        # No imprimir URLs, identificadores de documentos ni respuestas completas.
        raise RuntimeError('Consulta falló. Comprueba índice compuesto, reglas y disponibilidad de Firebase.') from None
    output=snapshot(body,dt.datetime.now(dt.timezone.utc))
    path=pathlib.Path(target);path.write_text(json.dumps(output,ensure_ascii=False,indent=2)+'\n')
    print(f"Snapshot válido: {len(output['players'])} filas.")
if __name__=='__main__':
    if len(sys.argv)!=2: sys.exit('Uso: publicar_ranking.py ARCHIVO_SALIDA')
    try: main(sys.argv[1])
    except Exception as err: sys.exit(str(err))
