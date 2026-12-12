import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { packs, modelBase, glossaLink, runtimeBase } from './lexicon-translate.mjs';

// Six independent routes. Changing a pair should not need a third language.
const directions=['en-fr','en-es','fr-en','fr-es','es-en','es-fr'];
assert.deepEqual(Object.keys(packs).sort(),directions.sort());
for(const direction of directions){
  const [revision,mb]=packs[direction];
  assert.match(revision,/^[a-f0-9]{40}$/);
  assert(mb>=110 && mb<140);
  assert.equal(modelBase(direction),'https://huggingface.co/Xenova/opus-mt-'+direction+'/resolve/'+revision+'/');
}
assert.match(runtimeBase,/^https:\/\/cdn\.jsdelivr\.net\/npm\/@huggingface\/transformers@\d+\.\d+\.\d+\/dist\/$/);
const sample='¿Cómo estás? C’est l’été.\nA+B & #foo?to=fr';
const link=new URL(glossaLink(' '+sample+' ','es'));
assert.equal(link.protocol,'glossa:');
assert.equal(link.host,'translate');
assert.deepEqual(Array.from(link.searchParams),[['text',sample],['to','es']]);
for(const [passage,target] of [['','en'],['  ','es'],['hello','invalid'],['hello','__proto__'],['a'.repeat(501),'fr'],['bad\uD800','en']]){
  assert.equal(glossaLink(passage,target),'');
}
assert(glossaLink('a'.repeat(500),'fr'));
// Model payloads must not be in the shell or page, even as speculative preloads.
for(const file of ['sw.js','index.html']){
  const code=readFileSync(new URL(file,import.meta.url),'utf8');
  assert.doesNotMatch(code,/huggingface\.co|cdn\.jsdelivr\.net|\.onnx\b/);
}
console.log('Translate packs, optional Mac handoff and light shell passed');
