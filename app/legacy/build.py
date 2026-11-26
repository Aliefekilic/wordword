import json
base='content/'
content={}
for lang in ('en','ru'):
    content[lang]={}
    for f in ('A1A2','B1B2','C1C2','G'):
        d=json.load(open(f'{base}{lang}-{f}.json',encoding='utf8'))
        assert not (set(d)&set(content[lang])),(lang,f,'çakışan anahtar')
        content[lang].update(d)
import os
for lang in content:
    for sfx in ('P','R'):
        pf=f'{base}{lang}-{sfx}.json'
        if os.path.exists(pf): content[lang].update(json.load(open(pf,encoding='utf8')))
for lang in content:
    ef=f'{base}{lang}-E.json'
    if os.path.exists(ef):
        for lv,us in json.load(open(ef,encoding='utf8')).items():
            assert lv in content[lang] and isinstance(content[lang][lv],list),(lang,lv)
            content[lang][lv].extend(us)
head=open('src/head.html',encoding='utf8').read()
css=open('src/extra.css',encoding='utf8').read()
app=open('src/app.js',encoding='utf8').read()
assert head.count('</style>')==1
head=head.replace('</style>',css+'\n</style>')
js='(() => {\nconst CONTENT = '+json.dumps(content,ensure_ascii=False,separators=(',',':'))+';\n'+app+'\n})();'
js=js.replace('</script>','<\\/script>')
open('src/bundle.js','w',encoding='utf8').write(js)
out=head+'\n<script>\n'+js+'\n</script>\n'
assert '</script>' not in js
open('cumle-cumle.html','w',encoding='utf8').write(out)
print(len(out))
