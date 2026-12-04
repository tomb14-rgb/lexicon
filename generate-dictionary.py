from collections import defaultdict
import gzip,json,re,sys,tarfile,unicodedata
from pathlib import Path
src,out=map(Path,sys.argv[1:]); out.mkdir(exist_ok=True,parents=True)
def normal(w): return ' '.join(unicodedata.normalize("NFC",w).lower().translate(str.maketrans("’‘ʼ＇","''''")).replace('_',' ').split())
def fold(w): return ''.join(c for c in unicodedata.normalize('NFD', normal(w)) if not unicodedata.combining(c))
def shard(k): return k[0] if k[0] in 'abcdefghijklmnopqrstuvwxyz' else '_'
def lemmas(file,lang):
 d=defaultdict(list)
 for ln in file.read_text().splitlines():
  b=ln.split('\t',2)
  if len(b)==3 and b[1]==lang+':lemma':
   w=' '.join(b[2].replace('_',' ').split())
   if w and w not in d[b[0]]: d[b[0]].append(w)
 return d
fr,es=lemmas(src/'fr.tab','fra'),lemmas(src/'es.tab','spa')
lookup=defaultdict(lambda:defaultdict(set)); senses={}; exceptions=defaultdict(list); frequency=defaultdict(int)
with tarfile.open(src/'wn.tgz') as ar:
 for ln in ar.extractfile('WordNet-3.0/dict/index.sense'):
  name,offset,_,freq=ln.decode().split(); kind=name.split('%',1)[1][0]
  frequency[offset+'-'+{'1':'n','2':'v','3':'a','4':'r','5':'a'}[kind]]+=int(freq)
 for pos, short in zip(('noun','verb','adj','adv'),'nvar'):
  for ln in ar.extractfile('WordNet-3.0/dict/data.'+pos):
   ln=ln.decode()
   if not re.match(r'^\d{8} ',ln): continue
   meta,_,gloss=ln.partition('|')
   offset,_,_,n,*rest=meta.split(); sid=offset+'-'+short
   if not (fr[sid] or es[sid]): continue
   en=[w.replace('_',' ') for w in rest[:2*int(n,16):2]]
   row=[en,fr[sid],es[sid],gloss.strip().split('; "',1)[0].removesuffix(';'),frequency[sid]]
   senses[sid]=row
   for ws in row[:3]:
    for w in ws:
     k=fold(w)
     if k:lookup[shard(k)][k].add(sid)
  for ln in ar.extractfile('WordNet-3.0/dict/'+pos+'.exc'):
   alias,*words=ln.decode().strip().split()
   exceptions[fold(alias)].extend((short,fold(w),normal(w)) for w in words)
 (out/'PRINCETON-LICENSE.txt').write_bytes(ar.extractfile('WordNet-3.0/LICENSE').read())
for alias, ls in exceptions.items():
 for pos,k,word in ls:
  for sid in lookup[shard(k)].get(k,set()).copy():
   if sid.endswith('-'+pos) and any(normal(w)==word for w in senses[sid][0]):lookup[shard(alias)][alias].add(sid)
for l in 'abcdefghijklmnopqrstuvwxyz_':
 keys=lookup[l]; ids=sorted(set().union(*keys.values()) if keys else set()); points={sid:i for i,sid in enumerate(ids)}
 p={'v':1,'r':[[sid,*senses[sid]] for sid in ids], 'i':{k:[points[s] for s in sorted(v)] for k,v in sorted(keys.items())},'e':{k:sorted({v[2] for v in rows}) for k,rows in exceptions.items() if shard(k)==l and k in keys}}
 (out/(l+'.dict')).write_bytes(gzip.compress(json.dumps(p,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
for s,d in [('fr-license','WOLF-LICENSE.txt'),('es-license','MCR-LICENSE.txt')]: (out/d).write_bytes((src/s).read_bytes())
print(len(senses),'senses;',sum(map(len,lookup.values())),'lookup keys')
