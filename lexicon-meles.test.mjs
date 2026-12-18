import assert from 'node:assert/strict';
import { SIZE, ROWS, LAYOUT_VERSION, buildMeles, lineBetween, adjacent, spans, extendsPath, availableHint } from './lexicon-meles.mjs';
function random(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);}
const wallets={
  fr:['JUPE','ROBE','SOIE','GANT','PULL','TENUE','VESTE','CACHE','BERET','GILET','MANTEAU','CHEMISE','ETOLES','CHAPEAU','TISSUS','TOILES'],
  es:['BOTA','ROPA','SEDA','CAPA','SACO','GORRA','FALDA','TELAS','TRAJE','SAYAS','BLUSAS','CAMISA','VESTIR','ABRIGO','SUETER','PAÑUELO','TEJIDO'],
};
for(const [lang,pool] of Object.entries(wallets)){
  const boards=new Set();let bent=0;
  for(let seed=1;seed<401;seed++){
    const items=pool.map(key=>({key,display:key,en:`clue for ${key}`}));
    const spanningWord={key:lang==='fr'?'VETEMENTS':'VESTUARIO',en:'Clothing'};
    const board=buildMeles([...items,...items],random(seed),spanningWord);
    assert.deepEqual(board,buildMeles([...items,...items],random(seed),spanningWord));
    assert.equal(board.layoutVersion,LAYOUT_VERSION);
    assert.equal(board.size,6);assert.equal(board.rows,8);
    assert.equal(board.grid.length,SIZE*ROWS);
    assert.equal(new Set(board.words.map(w=>w.key)).size,board.words.length);
    assert.deepEqual(board.words.flatMap(w=>w.cells).sort((a,b)=>a-b),Array.from({length:SIZE*ROWS},(_,i)=>i));
    const spanning=board.words.filter(w=>w.spangram);
    assert.equal(spanning.length,1);assert(spans(spanning[0].cells));
    if(board.words.some(w=>!lineBetween(w.cells[0],w.cells.at(-1))?.every((c,i)=>c===w.cells[i])||lineBetween(w.cells[0],w.cells.at(-1))?.length!==w.cells.length))bent++;
    for(const word of board.words){
      assert(word.cells.slice(1).every((cell,i)=>adjacent(word.cells[i],cell)));
      assert.equal(word.cells.map(cell=>board.grid[cell]).join(''),word.key);
      const blocked=new Set(board.words.filter(w=>w!==word).flatMap(w=>w.cells));
      for(const path of [word.cells,[...word.cells].reverse()]){
        assert.deepEqual(path.reduce((current,cell)=>extendsPath(current,cell,blocked),[]),path);
      }
    }
    const found=[board.words[0].key], hinted=[];
    while(availableHint(board.words,found,hinted))hinted.push(availableHint(board.words,found,hinted).cells[0]);
    assert.equal(hinted.length,board.words.length-1);
    boards.add(board.grid.join(''));
  }
  assert(bent>390,lang);assert(boards.size>350,lang);
}
assert.equal(buildMeles([],random(0),{key:'VETEMENTS'}),null);
assert.equal(lineBetween(0,null),null);
assert.deepEqual(lineBetween(0,21,6,6),[0,7,14,21]);
assert.deepEqual(extendsPath([40],47,new Set()),[40,47]);
assert(!adjacent(35,42,6,6));
assert(spans([0,6,12,18,24,30,36,42]));
assert.deepEqual(extendsPath([0,1],0,new Set()),[0]);
assert.deepEqual(extendsPath([0],7,new Set([7])),[0]);
assert.deepEqual(extendsPath([0],5,new Set()),[0]);
console.log('800 complete bilingual boards with spanning answers, winding paths, and exhausted hints passed.');
