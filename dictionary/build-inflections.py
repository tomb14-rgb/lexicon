"""Rebuild independent UD inflection data. See SOURCES.md for attribution.
Run with Python 3.10+ and a directory of original .conllu files from the
pinned revisions or leave that argument off to use a temporary download.
No sentence text, examples or dictionary glosses go into the compact index.
"""
import collections, gzip, json, pathlib, re, sys, tempfile, unicodedata, urllib.request
HERE=pathlib.Path(__file__).parent
SOURCES={
 'fr':('UD_French-GSD','7110d4660ba088b630eb5928a6a1d35523898e05','fr_gsd'),
 'es':('UD_Spanish-AnCora','3ea1f747220979d91787a6d04b85734a42bf22a4','es_ancora')
}
POS={'VERB':'v','AUX':'v','NOUN':'n','ADJ':'a'}
def norm(s):return unicodedata.normalize("NFC",s.lower().replace("’","'"))
def generate(root):
    data={}
    for lang,(repo,rev,prefix) in SOURCES.items():
        seen=collections.defaultdict(collections.Counter)
        for part in ('train','dev','test'):
            name=f'{prefix}-ud-{part}.conllu'
            local=root/name
            if not local.exists():
                url=f'https://raw.githubusercontent.com/UniversalDependencies/{repo}/{rev}/{name}'
                urllib.request.urlretrieve(url,local)
            for raw in local.open(encoding='utf-8'):
                fields=raw.rstrip().split('\t')
                if len(fields)!=10 or not fields[0].isdigit() or fields[3] not in POS:continue
                form,lemma=map(norm,fields[1:3])
                if not all(2<=len(s)<=36 and s.isalpha() for s in (form,lemma)):continue
                seen[form][(lemma,POS[fields[3]])]+=1
        index={}
        for form,counts in sorted(seen.items()):
            # Reject ambiguous, unchanged and inconsistent forms. The app
            # verifies base forms against the requested language + POS at runtime.
            if len(counts)!=1:continue
            lemma,pos=next(iter(counts))
            if form==lemma:continue
            if pos=='v' and not lemma.endswith(('er','ir','re','ar','oir')):continue
            if pos!='v' and (not form.endswith(('s','x','a','e')) or form[:2]!=lemma[:2]):continue
            index[form]=pos+lemma
        data[lang]=index
        print(lang,len(index),collections.Counter(x[0] for x in index.values()))
    out=HERE/'forms.dat'
    encoded=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()
    out.write_bytes(gzip.compress(encoded,compresslevel=9,mtime=0))
    print(len(out.read_bytes()),'bytes')
if __name__=='__main__':
    with tempfile.TemporaryDirectory() as tmp:generate(pathlib.Path(sys.argv[1] if len(sys.argv)>1 else tmp))
