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
 console.log("Dictionary corpus regressions passed.");
})().catch(err=>{console.error(err);process.exitCode=1;});
