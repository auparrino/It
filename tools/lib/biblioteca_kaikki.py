# -*- coding: utf-8 -*-
"""Resume el Wikcionario (en inglés, extraído por kaikki.org, CC BY-SA) para
la Biblioteca en alemán y griego: de qué lema viene cada forma, qué grafías
son viejas y el género de los sustantivos.  Lo usa build_biblioteca.js
(tools/lib/biblioteca_lexico.js): solo para armar los datos, a la app no va.

  curl -sS <kaikki .jsonl> | python3 -I biblioteca_kaikki.py salida.jsonl

Una línea por palabra: [palabra, clase, [significados en inglés], [lemas de
los que es forma], [[grafía actual, 1 si esta es vieja, nota]], género,
plantilla, [formas]].
"""
import sys,json
out=open(sys.argv[1],'w',encoding='utf8')
SKIP={'table-tags','inflection-template','romanization','class'}
for line in sys.stdin.buffer:
    try: d=json.loads(line)
    except Exception: continue
    w=d.get('word'); pos=d.get('pos')
    if not w or ' ' in w: continue
    g=[];fo=[];alt=[];tg=set(d.get('tags',[]))
    for s in d.get('senses',[]):
        gl=(s.get('glosses') or [''])[-1]
        if s.get('form_of'): fo+=[x['word'] for x in s['form_of'] if x.get('word')]
        elif s.get('alt_of'):
            old = any(k in gl.lower() for k in ('obsolete','deprecated','dated','archaic','superseded','switzerland','former','pre-','eye dialect','nonstandard','misspell','polytonic','katharevousa'))
            alt+=[[x['word'],1 if old else 0,gl[:60]] for x in s['alt_of'] if x.get('word')]
        elif gl: g.append(gl[:80])
        for t in s.get('tags',[]): tg.add(t)
    gen=[x[0] for x in ('masculine','feminine','neuter') if x in tg]
    h=' '.join(str(x.get('args',{}).get('1','')) +'|'+x.get('name','') for x in d.get('head_templates',[]))[:60]
    forms=set()
    for f in d.get('forms',[]):
        t=set(f.get('tags',[]))
        if t&SKIP: continue
        x=f.get('form','')
        if x and x not in('-','—') and len(x)<40: forms.add(x)
    out.write(json.dumps([w,pos,g[:4],fo[:4],alt[:3],''.join(gen),h,sorted(forms)],ensure_ascii=False)+'\n')
