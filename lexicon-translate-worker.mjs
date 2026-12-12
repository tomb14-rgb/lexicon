// Only loaded following an explicit user gesture. Never precache model files.
// This worker receives the passage *after* loading a single pair. Each change
// of language or cancellation terminates the worker and releases its model.
import { packs, modelBase, runtimeBase } from './lexicon-translate.mjs';

let engine, language;
const notify = (type,extra={})=>self.postMessage({type,...extra});
async function prepare(pair) {
  if(!Object.hasOwn(packs,pair) || engine) throw Error('unsupported');
  const [revision,size]=packs[pair];
  const base=modelBase(pair);
  const fetchAsset = globalThis.fetch.bind(globalThis);
  globalThis.fetch = (input,init)=>{
    const url=new URL(typeof input==='string'? input : input.url || input.href);
    const method=init?.method || input.method || 'GET';
    // Restrict downloads to fixed assets. No user text is passed to the worker yet.
    if (method!=='GET'||url.search||url.hash||!(url.href.startsWith(base)||url.href.startsWith(runtimeBase))) throw Error('load');
    return fetchAsset(input,{...init,credentials:'omit',referrerPolicy:'no-referrer'});
  };
  const {pipeline,env}=await import(runtimeBase+'transformers.min.js');
  env.allowLocalModels=false;
  env.useBrowserCache=typeof caches!=='undefined';
  env.backends.onnx.wasm.numThreads=1;
  env.backends.onnx.wasm.proxy=false;
  const bytes=new Map();
  let last=-1;
  const progress_callback=event=>{
    if(event.status!=='progress'||!Number.isFinite(event.loaded)) return;
    bytes.set(event.file,event.loaded);
    const round=Math.min(99,Math.floor([...bytes.values()].reduce((a,b)=>a+b,0)/size/10000));
    if(round>last){last=round;notify('loading',{fraction:round/100});}
  };
  engine=await pipeline('translation','Xenova/opus-mt-'+pair,{device:'wasm',dtype:'q8',revision,progress_callback});
  language=pair.slice(0,2);
  globalThis.fetch=()=>Promise.reject(Error('Network disabled during translation'));
  notify('ready');
}
function segments(text) {
  const split=typeof Intl.Segmenter==='function'?new Intl.Segmenter(language,{granularity:'sentence'}):null;
  return text.split(/\r?\n/).flatMap(line=>{
    if(!line.trim())return [];
    const phrases=split?Array.from(split.segment(line),s=>s.segment.trim()):[line.trim()];
    return phrases.map((phrase,index)=>({phrase,separator:index?' ':'\n'}));
  });
}
async function translate(text) {
  if(!engine||!text.trim()||text.length>500)throw Error('tooLong');
  const list=segments(text);
  if(list.length>16)throw Error('tooLong');
  let result='';
  for (const [index,{phrase,separator}] of list.entries()) {
    if(engine.tokenizer.encode(phrase).length>220)throw Error('tooLong');
    if(list.length>1)notify('running',{fraction:index/list.length});
    const [item]=await engine(phrase,{max_new_tokens:320,num_beams:1,do_sample:false});
    const value=item?.translation_text?.trim();
    if(!value)throw Error('translate');
    result+=separator+value;
  }
  notify('done',{text:result.trim()});
}
self.onmessage=async({data})=>{
  try {
    if (data.type==='prepare')await prepare(data.pair);
    else if (data.type==='text')await translate(data.text);
  } catch(e) {
    const reason=['tooLong','unsupported'].includes(e?.message)?e.message:
      /out of memory|allocation failed/i.test(e?.message)?'memory':engine?'translate':'load';
    notify('error',{reason});
  }
};
