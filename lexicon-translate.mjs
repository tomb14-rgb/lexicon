// Translation is deliberately separate from dictionary search. Do not send text
// to the remote dictionary, the URL, storage, analytics or a translation server.
const languages = { en:'English', fr:'French', es:'Spanish' };
const limit = 500;

// Pinned Xenova conversions of Helsinki-NLP OPUS-MT, Apache-2.0.
// The ONNX encoder, merged decoder and tokenizer are the large files (decimal MB).
export const packs = {
  'en-fr':['28726206f80896b90035bd99cccd5cc1e151f916',114],
  'fr-en':['6b166a182780e118c997879d0ad5be4b53671644',114],
  'en-es':['4b002a4c7edd54a7ced58877258b87f7efd3f892',120],
  'es-en':['eadfd7c658a9d8929ac3b8e996b68a68e2c7d480',120],
  'fr-es':['962338be51033b548c13dbb6f4da3ddb8c8aba0e',131],
  'es-fr':['3bef5f612825d503f6fb85e0527a1fe30f2578c2',131]
};
export const modelBase = pair => 'https://huggingface.co/Xenova/opus-mt-'+pair+'/resolve/'+packs[pair][0]+'/';
export const runtimeBase = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/';
const required = ['tokenizer.json', 'onnx/encoder_model_quantized.onnx', 'onnx/decoder_model_merged_quantized.onnx'];
const options = pair => {
  const [sourceLanguage,targetLanguage] = pair.split('-');
  return {sourceLanguage,targetLanguage};
};
async function hasPack(pair) {
  try {
    if (!await caches.has('transformers-cache')) return false;
    const cache = await caches.open('transformers-cache');
    const urls = new Set((await cache.keys()).map(request=>request.url));
    return required.every(file=>urls.has(modelBase(pair)+file));
  } catch { return false; }
}
async function inspect(pair) {
  try {
    if (typeof globalThis.Translator?.create === 'function') {
      const status = await Promise.race([
        globalThis.Translator.availability(options(pair)),
        new Promise(resolve=>setTimeout(()=>resolve('unavailable'),2200))
      ]);
      if (['available','downloadable','downloading'].includes(status)) return {pair,engine:'native',ready:status==='available'};
    }
  } catch { /* Unsupported pair, permissions policy or no API. */ }
  return {pair,engine:'pack',ready:await hasPack(pair)};
}
export function glossaLink(text, target) {
  if (!Object.hasOwn(languages,target) || !text.trim() || text.length>limit) return '';
  try { return 'glossa://translate?text='+encodeURIComponent(text.trim())+'&to='+target; }
  catch { return ''; } // An incomplete surrogate cannot be URL encoded.
}
const isMac = () => !/iPhone|iPad|iPod|Mobile\//i.test(navigator.userAgent) && /Mac/i.test(navigator.userAgentData?.platform || navigator.platform) && !navigator.maxTouchPoints;
const engines = {
  native: 'Your browser couldn’t translate this pair. You can try the Lexicon language pack instead.',
  load: 'The language pack couldn’t load. Check your connection and free space, then try again.',
  unsupported: 'This browser can’t run the translator. Try a current version of Safari or Chrome.',
  memory: 'The translator stopped. Close other tabs or try a shorter sentence.',
  tooLong: 'That text is too long to translate reliably. Try a shorter passage.',
  translate: 'I couldn’t translate that passage. Try a shorter sentence.',
  timeout: 'This is taking too long. Check your connection and try again.'
};
export function TranslateScreen({react:R, render:F, initial}) {
  const {jsx:h,jsxs:hs}=F;
  const [pair,setPair] = R.useState(initial?.pair||'en-fr');
  const [source,target] = pair.split('-');
  const [text,setText] = R.useState(initial?.text||'');
  const [out,setOut] = R.useState('');
  const [error,setError] = R.useState('');
  const [progress,setProgress] = R.useState(null);
  const [plan,setPlan] = R.useState(null);
  const [copied,setCopied] = R.useState('');
  const active = R.useRef(null), retained = R.useRef(null), result = R.useRef(null);
  const available = plan?.pair === pair;
  const busy = progress !== null;
  const native = plan?.engine==='native';
  const mac = isMac();

  function dispose() {
    const cached = retained.current;
    retained.current = null;
    if (cached) {
      clearTimeout(cached.timeout);
      cached.worker.terminate();
    }
  }
  function stop() {
    const task = active.current;
    active.current = null;
    if (task) {
      clearTimeout(task.timeout);
      task.controller.abort();
      task.translator?.destroy();
    }
    dispose();
  }
  R.useEffect(()=>{
    let mounted = true;
    inspect(pair).then(p=>{ if(mounted)setPlan(p); });
    return ()=>{mounted=false;stop();};
  },[pair]);
  R.useEffect(()=>{
    if (out) result.current?.parentElement?.scrollIntoView({block:'nearest'});
  },[out]);
  function clear() { setError('');setOut('');setCopied(''); }
  function pick(side, value) {
    if (busy) return;
    if (value===(side==='source'?target:source)) return swap();
    setPair(side==='source'?value+'-'+target:source+'-'+value);
    clear();
  }
  function swap() {
    if (busy) return;
    if(out && out.length>limit){setError('Copy this longer result before swapping.');return;}
    setPair(target+'-'+source);
    if(out)setText(out);
    clear();
  }
  async function copy() {
    try { await navigator.clipboard.writeText(out);setCopied('Copied'); }
    catch {
      const range=document.createRange(),selection=window.getSelection();
      range.selectNodeContents(result.current);
      selection.removeAllRanges();selection.addRange(range);
      setCopied('Select Copy');
    }
  }

  function run() {
    const passage=text.trim();
    if (active.current || !available || !passage || passage.length>limit) return;
    clear();
    const task={controller:new AbortController()};
    active.current=task;
    const current=()=>active.current===task;
    const fail=reason=>{
      if(!current())return;
      stop();
      setProgress(null);
      setError(engines[reason] || engines.translate);
      if (native) {
        // Never start a large fallback download after a native failure.
        setPlan({pair,engine:'pack',ready:false});
      } else if (reason==='load')setPlan({pair,engine:'pack',ready:false});
    };
    const update=(label,fraction)=>{
      if(!current())return;
      clearTimeout(task.timeout);
      task.timeout=setTimeout(()=>fail('timeout'),120000);
      setProgress({label,fraction});
    };
    const finish=value=>{
      if(!current())return;
      if (!value?.trim()) return fail('translate');
      clearTimeout(task.timeout);
      active.current=null;
      task.translator?.destroy();
      setProgress(null);
      setOut(value.trim());
      setPlan({pair,engine:plan.engine,ready:true});
      if(retained.current)retained.current.timeout=setTimeout(()=>{
        dispose();
        hasPack(pair).then(ready=>setPlan(prev=>prev?.pair===pair?{...prev,ready}:prev));
      },90000);
    };
    update('Preparing translator…');
    if(native) {
      // Called in the click gesture; native create() may need user activation.
      const signal=task.controller.signal;
      (async()=>{
        const tool=await globalThis.Translator.create({...options(pair),signal,monitor:monitor=>{
          monitor.addEventListener('downloadprogress',event=>update('Downloading browser language pack…',event.loaded));
        }});
        if(!current()){tool.destroy();return;}
        task.translator=tool;
        update('Translating…');
        finish(await tool.translate(passage,{signal}));
      })().catch(()=>fail('native'));
      return;
    }
    if(typeof Worker==='undefined' || typeof WebAssembly==='undefined')return fail('unsupported');
    try {
      const warm=retained.current?.pair===pair;
      if(!warm) {
        dispose();
        retained.current={pair,worker:new Worker(new URL('./lexicon-translate-worker.mjs',import.meta.url),{type:'module'})};
      }
      const cached=retained.current;
      clearTimeout(cached.timeout);
      const worker=cached.worker;
      const translate=()=>{
        update('Translating…');
        worker.postMessage({type:'text',text:passage});
      };
      worker.onerror=()=>fail('memory');
      worker.onmessage=({data})=>{
        if(!current())return;
        if(data.type==='ready')translate();
        else if(data.type==='loading')update(plan.ready?'Opening language pack…':'Downloading language pack…',data.fraction);
        else if(data.type==='running')update('Translating…',data.fraction);
        else if(data.type==='done')finish(data.text);
        else if(data.type==='error')fail(data.reason);
      };
      if(warm)translate();
      else worker.postMessage({type:'prepare',pair});
    } catch { fail('unsupported'); }
  }
  const input=(side,lang)=>hs('label',{className:'translator-language',children:[
    h('span',{'data-language':lang,children:(side==='source'?'From · ':'To · ')+lang.toUpperCase()}),
    h('select',{value:lang,disabled:busy,'aria-label':side==='source'?'Source language':'Target language',
      onChange:e=>pick(side,e.target.value),
      children:Object.entries(languages).map(([code,language])=>h('option',{value:code,children:language},code))})
  ]});
  const info=!available?'Checking language support…':
    native?(plan.ready?'Uses your browser’s built-in translator.':'Your browser may download a language pack when you translate.'):
    plan.ready?'Language pack ready.':'First use: '+packs[pair][1]+' MB pack + up to 23 MB for the translator.';
  const fraction=Number.isFinite(progress?.fraction)?Math.round(Math.min(1,Math.max(0,progress.fraction))*100):null;
  return hs('section',{className:'lex-today-layout translator','aria-labelledby':'translate-title',children:[
    hs('header',{className:'lex-today-lookup',children:[
      h('h1',{id:'translate-title',className:'serif lex-lookup-title',children:'Translate'})
    ]}),
    hs('form',{onSubmit:e=>{e.preventDefault();run();},children:[
      hs('div',{className:'translator-languages',children:[
        input('source',source),
        h('button',{className:'translator-swap',type:'button','aria-label':'Swap languages',disabled:busy,onClick:swap,
          children:h('svg',{viewBox:'0 0 24 24',width:23,height:23,fill:'none',stroke:'currentColor',strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,children:h('path',{d:'M3 8h17l-4-4M21 16H4l4 4'})})}),
        input('target',target)
      ]}),
      hs('div',{className:'translator-input',children:[
        h('textarea',{lang:source,'aria-label':languages[source]+' text',placeholder:'Type or paste a phrase…',rows:5,value:text,maxLength:limit,readOnly:busy,
          spellCheck:false,autoCorrect:'off',autoComplete:'off',onChange:e=>{setText(e.target.value);clear();}}),
        hs('div',{className:'translator-input-foot',children:[
          h('span',{children:text.length+' / '+limit}),
          text&&!busy&&h('button',{type:'button',onClick:()=>{setText('');clear();},children:'Clear'})
        ]})
      ]}),
      hs('div',{className:'translator-action',children:[
        busy?h('button',{type:'button',className:'key',onClick:()=>{stop();setPlan(p=>p?.engine==='pack'?{...p,ready:false}:p);setProgress(null);setError('Cancelled.');},children:'Cancel'},'cancel'):
         h('button',{type:'submit',className:'key-accent',disabled:!available||!text.trim(),children:available&&!native&&!plan.ready?'Download & translate':'Translate'},'translate'),
        h('p',{className:'translator-notice',children:busy?
          hs('span',{role:'status',children:[progress.label,fraction!==null?' '+fraction+'%':'',h('progress',{value:fraction??undefined,max:100,'aria-label':progress.label})]}):
          info+' Your text stays on this device.'})
      ]}),
      error&&h('p',{role:'status',className:'translator-warning',children:error})
    ]}),
    out&&hs('section',{className:'translator-result','aria-label':'Translation',children:[
      hs('header',{children:[
        h('h2',{'data-language':target,children:languages[target]}),
        h('button',{type:'button',onClick:copy,'aria-label':'Copy translation',children:copied||'Copy'})
      ]}),
      h('p',{ref:result,lang:target,role:'status',dir:'auto',children:out})
    ]}),
    mac&&hs('aside',{className:'translator-mac',children:[
      h('button',{type:'button',disabled:!text.trim()||busy,onClick:()=>{
        const url=glossaLink(text,target);
        if(url)window.location.assign(url);
        else setError('Check the last character of the text before sending it to Glossa.');
      },children:'Open in Glossa ↗'}),
      h('p',{children:'Sends your text to Glossa on this Mac for confirmation. Results and history stay in Glossa.'})
    ]})
  ]});
}
