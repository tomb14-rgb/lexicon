const assert=require("node:assert/strict");
const fs=require("node:fs/promises");
const path=require("node:path");
require("./lexicon-dictionary.js");
global.fetch=async p=>new Response(await fs.readFile(path.join(__dirname,p)));
(async()=>{
 const D=LexiconDictionary;
 const fixtures=[["apple","apple","pomme","manzana"],["pomme","apple","pomme","manzana"],
  ["manzana","apple","pomme","manzana"],["la pomme","apple","pomme","manzana"],["pommes","apple","pomme","manzana"],
  ["open","open","ouvrir","abrir"],["ouvrir","open","ouvrir","abrir"],["abrir","open","ouvrir","abrir"],["house","house","maison","casa"],
  ["ecole","school","école","escuela"],["l’école","school","école","escuela"],["côte","coast","côte","costa"],["cote","rating","cote","valoración"],
  ["côté","side","côté","lado"]];
 for(const [q,en,fr,es] of fixtures){
  const [x]=(await D.local(q,"fr")).matches; assert.deepEqual([x?.en,x?.fr?.word,x?.es?.word],[en,fr,es],q);
 }
 const opens=(await D.local("open","es")).matches;
 assert.ok(opens.some(x=>x.en==="open"&&x.pos==="adjective"&&x.fr.word==="ouvert"&&x.es.word==="abierto"));
 const [apple]=(await D.local("apple","fr")).matches;
 const fr=D.snapshot(apple,"fr"),es=D.snapshot(apple,"es");
 assert.notEqual(fr.id,es.id);assert.equal(fr.article,"la");assert.equal(fr.senseId,es.senseId);
 assert.ok((await D.local("watermelon","fr")).matches.some(x=>x.en==="watermelon"&&x.fr&&x.es));
 assert.equal((await D.local("zzxfnothere","fr")).matches.length,0);
 assert.equal((await D.local("watermelo","fr")).suggestions[0],"watermelon");
 const forms=[
  ["went","go","go","base"],["ate","eat","eat","base"],["running","run","run","base"],
  ["mangeais","eat","manger","base"],["pommes","apple","pomme","base"],["suis","be","être","base"],
  ["hicieron","do","hacer","base"],["comiendo","eat","comer","base"],["hablando","speak","hablar","base"],
  ["niños","child","niño","base"],["escuelas","school","escuela","base"],["años","year","año","base"],
  ["ecole","school","école","accent"],["hablé","speak","hablar","possible"]
 ];
 for(const [input,english,word,type] of forms){
  const [x]=(await D.local(input,"fr")).matches;
  assert.deepEqual([x?.en,x?.match?.word,x?.match?.type],[english,word,type],input);
 }
 assert.equal((await D.local("comiendo","es")).matches[0].match.source,"UD");
 for(const [input,english] of [["¿Cómo estás?","how are you"],["darse cuenta de","realise"],["avoir besoin de","need"],
   ["train station","train station"],["tengo ganas de","I feel like"],["j'ai besoin de","I need"],["lunes","Monday"]]){
  const [x]=(await D.local(input,"es")).matches;
  assert.equal(x.en,english,input);assert.equal(x.match,undefined,input);
 }
 for(const input of ["station train","cuenta de darse","unknown phrase with unrelated words"]){
  assert.equal((await D.local(input,"es")).matches.length,0,input);
 }
 for(const [input,expected] of [["appple","apple"],["aplpe","apple"],["enviroment","environment"],["bonjor","bonjour"],["perrro","perro"]]){
  const r=await D.local(input,"fr");assert.equal(r.matches.length,0,input);assert.equal(r.suggestions[0],expected,input);
 }
 assert.equal(D.canLookup("A very long sentence that must not leave the device"),false);
 assert.equal(D.canLookup("person@example.org"),false);
 assert.equal(D.canLookup("secret-123"),false);
 assert.equal(D.canLookup("école"),true);
 const original=global.fetch;
 global.fetch=async input=>{
  if(String(input).startsWith("https://en.wiktionary.org/w/api.php?"))
   return Response.json(["appple",["apple","unrelated","appple","appplex"],[],[]]);
  if(String(input).startsWith("https://en.wiktionary.org/"))return Response.json({de:[{definitions:[{}]}]});
  return original(input);
 };
 assert.deepEqual(await D.nearby("appple"),["apple"]);
 global.fetch=original;
 console.log("Dictionary corpus, form, phrase, suggestion and privacy regressions passed.");
})().catch(err=>{console.error(err);process.exitCode=1;});
