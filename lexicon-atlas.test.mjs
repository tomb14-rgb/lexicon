import assert from 'node:assert/strict';
import { REGIONS,STAGES,FINAL_INDEX,atlasQuestions,atlasStatus,mergeAtlas,plusDays,submitAtlas } from './lexicon-atlas.mjs';
const date='2026-12-04';
const answer=(i,leg)=>atlasQuestions(i,leg).map(q=>q.answer);
let log={};
const run=(day,i,leg,xp=500)=>submitAtlas(log,xp,day,i,leg,answer(i,leg));
assert.equal(STAGES.length,12);
assert.equal(REGIONS.length,4);
assert.equal(new Set(STAGES.flatMap(s=>s.questions.map(q=>q.prompt))).size,48);
assert.equal(atlasQuestions(FINAL_INDEX,0).length,6);
const clues=[...STAGES.flatMap(s=>s.questions),...atlasQuestions(FINAL_INDEX,0)];
assert.equal(clues.length,54);
assert.deepEqual([...new Set(clues.map(q=>q.lang))].sort(),['es','fr']);
for (const q of clues) {
  assert.equal(new Set(q.options).size,3);
  assert(q.options.includes(q.answer));
  assert(q.note.length>12 && q.note.length<135);
  if(q.kind==='Fill the gap')assert.equal(q.prompt.split('___').length,2);
}
assert.match(atlasQuestions(0,0)[0].prompt,/Embarquement à 14 h 10/);
assert.match(STAGES[4].questions[0].prompt,/Parada fuera de servicio/);

assert.equal(atlasStatus(log,0,date).ready,true);
assert.equal(run(date,1,0),null);
assert.equal(run(date,0,1),null);
assert.equal(submitAtlas(log,0,date,0,0,['bad','bad']),null);
for(let i=0;i<FINAL_INDEX;i++){
  const first=plusDays(date,i*7), second=plusDays(first,1);
  if(i && i%3===0)assert.equal(run(first,i,0,REGIONS[i/3].xp-1),null);
  const a=run(first,i,0);
  assert.equal(a.reward,5);
  log=a.records;
  assert.equal(run(first,i,0),null);
  assert.equal(run(first,i,1),null);
  assert.equal(atlasStatus(log,500,first).opens,second);
  assert.equal(atlasStatus(log,500,first).leg,1);
  const b=run(second,i,1);
  assert.equal(b.reward,25);
  log=b.records;
  assert.equal(run(second,i,1),null);
  assert.equal(atlasStatus(log,500,second).seals,i+1);
  assert.equal(atlasStatus(log,500,plusDays(first,6)).ready,false);
}
assert.equal(atlasStatus(log,500,plusDays(date,83)).ready,false);
const final=run(plusDays(date,84),FINAL_INDEX,0);
assert.equal(final.reward,80);
log=final.records;
assert.equal(atlasStatus(log,500,plusDays(date,85)).finished,true);
assert.equal(run(plusDays(date,85),FINAL_INDEX,0),null);
assert.deepEqual(mergeAtlas({'0:0':date,'0:1':'2026-02-31'},{'0:0':'2026-12-05','0:1':'2026-12-06','extra':date}),{'0:0':date,'0:1':'2026-12-06'});
const late={'0:0':date,'0:1':plusDays(date,17)};
assert.equal(atlasStatus(late,500,plusDays(date,17)).i,1);
assert.equal(atlasStatus(late,500,plusDays(date,17)).ready,true);
assert.equal(atlasStatus(late,500,plusDays(date,16)).seals,0);
console.log('Atlas: 12 seals, 84-day earliest expedition, XP and daily gates, perfect answers, retries, sync and no-expiry verified.');
