import json
s=open('game.html').read()
phys=open('phys.js').read().replace("if(typeof module!=='undefined')module.exports={PHYS,simulate,goalPos,orbitPos,planetGM,Flight};","")
lv=json.load(open('levels.json'))
for L in lv:
    for k in ('gap',):L.pop(k,None)
def rnd(o):
    if isinstance(o,float):return round(o,3)
    if isinstance(o,list):return [rnd(x) for x in o]
    if isinstance(o,dict):return {k:rnd(v) for k,v in o.items()}
    return o
s=s.replace('/*@PHYS@*/',phys).replace('/*@LEVELS@*/',json.dumps(lv,ensure_ascii=False,separators=(',',':')))
open('../index.html','w').write(s)
print(len(s))
