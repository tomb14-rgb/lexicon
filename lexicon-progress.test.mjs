import assert from 'node:assert/strict';
import { mergeLegacyRecords, BOOKMARKS, RELAY_UNLOCK, bookmarkStatus, practiceCredit, mergePracticeIds, mergeRelay, relayQuestions } from './lexicon-progress.mjs';
assert.equal(bookmarkStatus(undefined).xp,0);
assert.deepEqual(bookmarkStatus(119.99).unlocked.map(x=>x.id),['margins']);
assert.equal(bookmarkStatus(RELAY_UNLOCK).relay,true);
assert.equal(bookmarkStatus(1200).unlocked.length,BOOKMARKS.length);
assert.equal(bookmarkStatus(1200).next,undefined);
assert.deepEqual(practiceCredit(['a'],'fr',['a','b','b',42]),{ids:['a','b'],xp:3});
assert.deepEqual(practiceCredit(null,'en',['c']),{ids:[],xp:0});
assert.equal(practiceCredit(null,'fr',Array.from({length:20},(_,i)=>'id-'+i)).xp,36);
assert.deepEqual(mergePracticeIds({fr:['a']},{fr:['a','b'],es:['c']}),{fr:['a','b'],es:['c']});
assert.deepEqual(mergeRelay(['fr','en'],['es','fr']),['fr','es']);
for(const lang of ['fr','es']){
 const questions=relayQuestions(lang,()=>.83);
 assert.equal(questions.length,3);
 assert.equal(new Set(questions.map(x=>x.word)).size,3);
 for(const q of questions){assert.equal(new Set(q.options).size,3);assert.ok(q.options.includes(q.answer));}
}
console.log('Bookmark milestones, practice limits, sync merge and both relay pools pass.');

assert.deepEqual(mergeLegacyRecords({'0:0':'2026-12-03','2:0':'2026-11-31'},{'0:0':'2026-12-05','12:0':'2026-12-10'}),{'0:0':'2026-12-03','12:0':'2026-12-10'});
