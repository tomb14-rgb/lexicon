import assert from 'node:assert/strict';
import { SIZE, LAYOUT_VERSION, buildMeles, lineBetween, availableHint } from './lexicon-meles.mjs';
function random(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);}
const wallets={
  fr:['JUPE','ROBE','SOIE','GANT','PULL','BOTT','TENUE','VESTE','CACHE','BERET','GILET','MANTEA','CHEMIS','ETOLES','CHAPEA','TISSUS','TOILES','SQUARE'],
  es:['BOTA','ROPA','SEDA','CAPA','SACO','FALD','GORRA','FALDA','TELAS','TRAJE','SAYAS','BLUSAS','CAMISA','VESTIR','ABRIGO','SUETER','PAÑUE','TEJIDO'],
};
for(const [lang,pool] of Object.entries(wallets)){
  const boards=new Set();
  for(let seed=1;seed<401;seed++){
    const items=pool.map(key=>({key,display:key,en:`clue for ${key}`}));
    const board=buildMeles([...items,...items],random(seed));
    assert.deepEqual(board,buildMeles([...items,...items],random(seed)));
    assert.equal(board.layoutVersion,LAYOUT_VERSION);
    assert.equal(board.grid.length,SIZE*SIZE);
    assert.equal(new Set(board.words.map(w=>w.key)).size,board.words.length);
    assert.deepEqual(board.words.flatMap(w=>w.cells).sort((a,b)=>a-b),Array.from({length:SIZE*SIZE},(_,i)=>i));
    for(const word of board.words){
      assert.deepEqual(lineBetween(word.cells[0],word.cells.at(-1)),word.cells);
      assert.deepEqual(lineBetween(word.cells.at(-1),word.cells[0]),[...word.cells].reverse());
      assert.equal(word.cells.map(cell=>board.grid[cell]).join(''),word.key);
    }
    const found=[board.words[0].key], hinted=[];
    while(availableHint(board.words,found,hinted))hinted.push(availableHint(board.words,found,hinted).cells[0]);
    assert.equal(hinted.length,board.words.length-1);
    boards.add(board.grid.join(''));
  }
  assert(boards.size>350,lang);
}
assert.equal(buildMeles([],random(0)),null);
assert.equal(lineBetween(0,null),null);
assert.equal(lineBetween(0,8),null);
assert.deepEqual(lineBetween(0,21),[0,7,14,21]); // archived diagonal rounds
console.log('800 exact-cover boards, both directions, unique starts, and hint exhaustion passed.');
