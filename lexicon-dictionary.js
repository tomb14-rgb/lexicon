/* Lexicon learner dictionary. See dictionary/SOURCES.md. */
(()=>{
"use strict";
const normal=x=>String(x??"").normalize("NFC").toLowerCase().replace(/[’‘ʼ＇]/gu,"'").replace(/[_\s]+/gu," ").trim();
const fold=x=>normal(x).normalize("NFD").replace(/\p{M}/gu,"");
const strip=x=>x.replace(/^(the|an?|to|le|la|les|un|une|des|du|el|los|las|uno|una|unos|unas) |^l'/u,"");
const hash=x=>[...x].reduce((n,c)=>Math.imul(n^c.codePointAt(0),16777619)>>>0,2166136261).toString(36);
const labels={en:"English",fr:"French",es:"Spanish"};
const poses={n:"noun",v:"verb",a:"adjective",r:"adverb"};
const core=[];
const make=([word,article,gender,ipa,text,en,etymology,...aliases],category)=>({word,article,gender,ipa,examples:text?[{text,en}]:[],etymology,aliases,category});
function add(id,en,pos,definition,category,fr,es,...aliases){
 core.push({id,en,pos,definition,fr:make(fr,category),es:make(es,category),aliases,source:"reviewed"});
}
add("07739125-n","apple","noun","A round fruit with firm, crisp flesh.","Food",
 ["pomme","la","f","/pɔm/","Elle coupe la pomme en deux.","She cuts the apple in half.","From Latin pōma, the plural of pōmum (“fruit”).","pommes"],
 ["manzana","la","f","/manˈθana/","Me comí una manzana después de comer.","I ate an apple after lunch.","From a Latin name for a variety of apple.","manzanas"],"apples");
add("01346003-v","open","verb","To move or change something so that it is no longer shut.","Verbs",
 ["ouvrir","","","/u.vʁiʁ/","Peux-tu ouvrir la fenêtre ?","Can you open the window?","From Latin aperīre (“to open”).","ouvre","ouvres","ouvrons","ouvrez","ouvrent"],
 ["abrir","","","/aˈbɾiɾ/","Voy a abrir la ventana.","I’m going to open the window.","From Latin aperīre (“to open”).","abro","abres","abre","abrimos","abren"],"opens","opening","opened");
add("01652380-a","open","adjective","Not shut; allowing access.","Adjectives",
 ["ouvert","","","/u.vɛʁ/","La porte est ouverte.","The door is open.","Past participle of ouvrir.","ouverte","ouverts","ouvertes"],
 ["abierto","","","/aˈβjeɾto/","La puerta está abierta.","The door is open.","Past participle of abrir.","abierta","abiertos","abiertas"]);
add("03544360-n","house","noun","A building that someone lives in.","Home",
 ["maison","la","f","/mɛ.zɔ̃/","Leur maison est près de la gare.","Their house is near the station.","From Latin mānsiō (“a stay” or “dwelling”).","maisons"],
 ["casa","la","f","/ˈkasa/","Buscamos una casa con jardín.","We’re looking for a house with a garden.","From Latin casa (“hut” or “cottage”).","casas"],"houses");
add("08276720-n","school","noun","A place where children go to learn.","Work & School",
 ["école","l’","f","/e.kɔl/","Les enfants vont à l’école à pied.","The children walk to school.","From Latin schola, from Greek scholḗ.","écoles"],
 ["escuela","la","f","/esˈkwela/","La escuela está cerca del parque.","The school is near the park.","From Latin schola, from Greek scholḗ.","escuelas"],"schools");
add("reviewed-rating-n","rating","noun","A numerical assessment or score.","",
 ["cote","la","f","/kɔt/","Sa cote de popularité a augmenté.","His popularity rating went up.",null,"cotes"],
 ["valoración","la","f","/baloɾaˈθjon/","La película recibió una buena valoración.","The film received a good rating.",null,"valoraciones"]);
add("09428293-n","coast","noun","Land along the edge of the sea.","Travel",
 ["côte","la","f","/kot/","Nous avons roulé le long de la côte.","We drove along the coast.",null,"côtes"],
 ["costa","la","f","/ˈkosta/","Pasamos una semana en la costa.","We spent a week on the coast.",null,"costas"]);
add("04213626-n","side","noun","A position to the left or right of something.","",
 ["côté","le","m","/ko.te/","Attends de l’autre côté de la rue.","Wait on the other side of the street.",null,"côtés"],
 ["lado","el","m","/ˈlado/","Espérame al otro lado de la calle.","Wait for me on the other side of the street.",null,"lados"]);

function rank(w,q,alias=false){
 if(!w) return 0;
 w=normal(w);
 if(w===q) return alias?93:100;
 if(strip(q)!==q&&w===strip(q))return alias?89:97;
 if(fold(w)===fold(q))return alias?75:80;
 if(strip(q)!==q&&fold(w)===fold(strip(q)))return alias?72:77;
 return 0;
}
const shards=new Map(), requests=new Map();
async function shard(k){
 const l=/^[a-z]/u.test(k)?k[0]:"_";
 if(!shards.has(l)){
  if(shards.size>=6)shards.delete(shards.keys().next().value);
  let p=fetch("./dictionary/"+l+".dict").then(r=>{
    if(!r.ok)throw Error("Unavailable");
    return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json();
  }).then(d=>{if(d.v!==1)throw Error("Unexpected index revision");return d;})
   .catch(err=>{shards.delete(l);throw err;});
  shards.set(l,p);
 }
 return shards.get(l);
}
const sanity={fr:{ouvrir:"verb",fermer:"verb",ouvert:"adjective",école:"noun",maison:"noun",pomme:"noun"},es:{abrir:"verb",abierto:"adjective",casa:"noun",manzana:"noun"}};
function archive(row,q,exception){
 const [id,en,fr,es,gloss,frequency=0]=row;
 const pos=poses[id.at(-1)];
 const clean=(ws,l)=>ws.filter(w=>!sanity[l]?.[normal(w)]||sanity[l][normal(w)]===pos);
 let choices={en,fr:clean(fr,"fr"),es:clean(es,"es")};
 if(id==="12633994-n"){
  choices.fr=choices.fr.filter(w=>normal(w)!=="pomme");choices.es=choices.es.filter(w=>normal(w)!=="manzana");
 }
 const picked={};
 for(const [lang,ws] of Object.entries(choices)){
  let best=0, head=ws[0];
  for(const w of ws){
   const s=rank(w,q)||(lang==="en"&&exception.includes(normal(w))?90:0);
   if(s>best){head=w;best=s;}
  }
  picked[lang]={best,head,syn:ws.filter(w=>w!==head).slice(0,5),first:head===ws[0]};
 }
 let score=Math.max(...Object.values(picked).map(x=>x.best));
 if(!score||(!picked.fr.head&&!picked.es.head))return null;
 const langs=Object.keys(picked).filter(l=>picked[l].best===score);
 const card=l=>picked[l].head?{word:picked[l].head,synonyms:picked[l].syn,examples:[]}:null;
 return {id,en:picked.en.head,fr:card("fr"),es:card("es"),pos,
  definition:gloss&&gloss[0].toUpperCase()+gloss.slice(1).replace(/([^.!?])$/u,"$1."),
  taxonomic:/^(?:type genus|a genus of|genus)\b/iu.test(gloss),frequency,score,langs,
  first:langs.some(l=>picked[l].first),source:"Open Multilingual WordNet"};
}
async function local(input,preferred){
 const q=normal(input);
 if(!q||!/[\p{L}\p{N}]/u.test(q))return {matches:[],suggestions:[],available:true};
 const reviewed=core.map(s=>{
  const parts={en:[s.en,s.aliases],fr:[s.fr.word,s.fr.aliases],es:[s.es.word,s.es.aliases]};
  const ranks=Object.entries(parts).map(([l,[w,as]])=>[l,Math.max(rank(w,q),...as.map(a=>rank(a,q,true)))]);
  const score=Math.max(...ranks.map(r=>r[1]));
  return {...s,score,langs:ranks.filter(r=>r[1]===score).map(r=>r[0])};
 }).filter(x=>x.score);
 const map=new Map(reviewed.map(r=>[r.id,r])), curated=new Set(map.keys()), prefix=new Set();
 let available=true;
 await Promise.all([...new Set([fold(q),fold(strip(q))])].filter(Boolean).map(async k=>{
  try{
   const d=await shard(k);
   for(const i of d.i[k]??[]){
    const s=archive(d.r[i],q,d.e[k]??[]);
    if(s&&!curated.has(s.id)&&(!map.has(s.id)||s.score>map.get(s.id).score))map.set(s.id,s);
   }
   if(k.length>=3&&!d.i[k]){
    const keys=Object.keys(d.i); let lo=0,hi=keys.length;
    while(lo<hi){let mid=(lo+hi)>>1;if(keys[mid]<k)lo=mid+1;else hi=mid;}
    for(let i=lo;i<keys.length&&keys[i].startsWith(k)&&prefix.size<5;i++){
     const item=d.r[d.i[keys[i]][0]];
     const w=item.slice(1,4).flat().find(w=>fold(w)===keys[i]);if(w)prefix.add(w);
    }
   }
  }catch{available=false;}
 }));
 const matches=[...map.values()].sort((a,b)=>b.score-a.score||
  Number(b.source==="reviewed")-Number(a.source==="reviewed")||Number(!!b.fr&&!!b.es)-Number(!!a.fr&&!!a.es)||
  Number(!!a.taxonomic)-Number(!!b.taxonomic)||(b.frequency??0)-(a.frequency??0)||
  Number(!!b.first)-Number(!!a.first)||Number(b.langs.includes(preferred))-Number(a.langs.includes(preferred))).slice(0,20);
 return {matches,suggestions:[...prefix],available};
}
function db(){
 return new Promise((ok,fail)=>{
  const req=indexedDB.open("lexicon-dictionary-cache",1);
  req.onupgradeneeded=()=>req.result.createObjectStore("entries");
  req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error);req.onblocked=()=>fail(Error("Blocked"));
 });
}
const key=q=>"lexicon_dict_cache_v1:"+normal(q);
async function cached(q){
 let c;
 try{c=await db();return await new Promise((ok,fail)=>{
  const r=c.transaction("entries").objectStore("entries").get(key(q));
  r.onsuccess=()=>ok(r.result?.records??[]);r.onerror=()=>fail(r.error);
 });}catch{return [];}finally{c?.close();}
}
async function persist(q,records){
 if(!records.length)return;
 let c;
 try{c=await db();await new Promise((ok,fail)=>{
  const t=c.transaction("entries","readwrite"),s=t.objectStore("entries");
  for(const k of new Set([key(q),...records.map(r=>key(r.pageTitle))]))s.put({records,fetchedAt:Date.now(),version:1},k);
  t.oncomplete=ok;t.onerror=()=>fail(t.error);t.onabort=()=>fail(t.error);
 });}catch{}finally{c?.close();}
}
const sourceURL=word=>"https://en.wiktionary.org/wiki/"+encodeURIComponent(word);
const plain=x=>new DOMParser().parseFromString(String(x??""),"text/html").body.textContent.replace(/\s+/gu," ").trim().slice(0,500);
async function remote(input){
 const q=normal(input);
 if(!q||q.length>85||!/[\p{L}\p{N}]/u.test(q))return [];
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6500);
 try{
  let pageTitle,r;
  for(const word of new Set([String(input).normalize("NFC").trim(),q])){
   r=await fetch("https://en.wiktionary.org/api/rest_v1/page/definition/"+encodeURIComponent(word),
    {signal:ctrl.signal,headers:{Accept:"application/json"}});
   if(r.status===404)continue;
   if(!r.ok)throw Error("Dictionary provider unavailable");
   pageTitle=word;break;
  }
  if(!pageTitle)return [];
  const data=await r.json(), out=[];
  for(const l of Object.keys(labels)){
   for(const group of (Array.isArray(data[l])?data[l]:[]).slice(0,3)){
    const pos=normal(group.partOfSpeech)||"word";
    for(const entry of (group.definitions??[]).slice(0,3)){
     const definition=plain(entry.definition);
     if(!definition||/^(?:\([^)]+\)\s*)?(?:plural|inflection|alternative spelling|feminine singular|masculine singular|first-person|second-person|third-person) (?:form )?of\b/iu.test(definition))continue;
     const examples=(entry.parsedExamples??[]).map(x=>({text:plain(x.example),en:plain(x.translation)})).filter(e=>e.text&&e.en).slice(0,1);
     out.push({id:"wikt-"+l+"-"+hash(q+pos+definition),en:l==="en"?pageTitle:"English meaning",pos,definition,langs:[l],
      [l==="en"?"english":l]:{word:pageTitle,examples},source:"Wiktionary",pageTitle,score:90});
    }
   }
  }
  await persist(q,out);
  return out;
 }finally{clearTimeout(timer);}
}
function online(q){
 const k=normal(q);
 if(!requests.has(k))requests.set(k,remote(q).finally(()=>requests.delete(k)));
 return requests.get(k);
}
function snapshot(s,l){
 const e=s[l];if(!e)return null;
 const category=e.category||({verb:"Verbs",adjective:"Adjectives"}[s.pos]);
 return {...e,id:"dict-"+l+"-"+s.id+"-"+hash(normal(e.word)),senseId:s.id,lang:l,
  en:s.en==="English meaning"?s.definition:s.en,definition:s.definition,pos:s.pos,category,tags:category?[category]:[],
  source:s.source==="Wiktionary"?"online":"lexicon",lexicalSource:s.source,lexicalSourceUrl:s.source==="Wiktionary"?sourceURL(s.pageTitle):undefined};
}
globalThis.LexiconDictionary={normal,fold,strip,local,cached,online,snapshot,sourceURL,language:labels};
})();
