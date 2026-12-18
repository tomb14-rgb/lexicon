// Full-cover themed paths. A spanning answer and every other word own
// exactly one disjoint section of a seeded, continuous grid traversal.
export const SIZE = 6;
export const ROWS = 8;
export const LAYOUT_VERSION = 4;
function shuffle(list, random) {
  const values = [...list];
  for (let i=values.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1));
    [values[i],values[j]]=[values[j],values[i]];
  }
  return values;
}
function transform(index, flipVertical, mirror) {
  let r=Math.floor(index/SIZE),c=index%SIZE;
  if(mirror)c=SIZE-1-c;
  if(flipVertical)r=ROWS-1-r;
  return r*SIZE+c;
}
export function lineBetween(start,end,size=SIZE, rows=size===SIZE?ROWS:size) {
  if(![start,end].every(cell=>Number.isInteger(cell)&&cell>=0&&cell<size*rows))return null;
  const r=Math.floor(start/size),c=start%size;
  const y=Math.floor(end/size)-r,x=end%size-c;
  if(y!==0&&x!==0&&Math.abs(y)!==Math.abs(x))return null;
  return Array.from({length:Math.max(Math.abs(x),Math.abs(y))+1},(_,i)=>
    (r+Math.sign(y)*i)*size+c+Math.sign(x)*i);
}
export function adjacent(a,b,size=SIZE, rows=size===SIZE?ROWS:size) {
  return Number.isInteger(a)&&Number.isInteger(b)&&a!==b&&a>=0&&b>=0&&a<size*rows&&b<size*rows&&Math.abs(Math.floor(a/size)-Math.floor(b/size))<=1&&Math.abs(a%size-b%size)<=1;
}
export function extendsPath(path,cell,blocked,size=SIZE, rows=size===SIZE?ROWS:size) {
  if(blocked.has(cell)||!Number.isInteger(cell)||cell<0||cell>=size*rows)return path;
  if(!path.length)return [cell];
  if(path.at(-1)===cell)return path;
  if(path.at(-2)===cell)return path.slice(0,-1);
  if(path.includes(cell)||!adjacent(path.at(-1),cell,size,rows))return path;
  return [...path,cell];
}
export function spans(cells,size=SIZE, rows=size===SIZE?ROWS:size) {
  const occupiedRows=cells.map(i=>Math.floor(i/size)), cols=cells.map(i=>i%size);
  return (occupiedRows.includes(0)&&occupiedRows.includes(rows-1))||(cols.includes(0)&&cols.includes(size-1));
}
function exactSubset(items,total) {
  const sums=new Map([[0,[]]]);
  for(const item of items) {
    for(const [sum,words] of [...sums]) {
      const next=sum+item.key.length;
      if(next<=total&&!sums.has(next))sums.set(next,[...words,item]);
    }
  }
  return sums.get(total);
}
function snake() {
  return Array.from({length:SIZE*ROWS},(_,i)=>{
    const row=Math.floor(i/SIZE),col=i%SIZE;
    return row*SIZE+(row%2?SIZE-1-col:col);
  });
}
// Endpoint reversals preserve the complete path and create bends without
// crossing diagonals. Keep the span as a distinct uninterrupted answer.
function vary(path,random) {
  for(let i=0;i<75;i++) {
    if(random()<.5)path.reverse();
    const end=path.at(-1);
    const options=path.slice(0,-2).filter(cell=>adjacent(cell,end)&&lineBetween(cell,end)?.length===2&& (Math.floor(cell/SIZE)===Math.floor(end/SIZE)||cell%SIZE===end%SIZE));
    if(options.length) {
      const k=path.indexOf(options[Math.floor(random()*options.length)]);
      path.splice(k+1,path.length,...path.slice(k+1).reverse());
    }
  }
  return path;
}
export function buildMeles(candidates, random, spanningWord) {
  if(!spanningWord||!/^[A-ZÑ]{6,16}$/u.test(spanningWord.key))return null;
  const seen=new Set([spanningWord.key]), items=[];
  for(const entry of shuffle(candidates,random)) {
    if(typeof entry.key!=='string'||!/^[A-ZÑ]{4,10}$/u.test(entry.key)||seen.has(entry.key))continue;
    seen.add(entry.key);items.push(entry);
  }
  const chosen=exactSubset(items,SIZE*ROWS-spanningWord.key.length);
  if(!chosen)return null;
  let path, ordered;
  for(let attempt=0;attempt<80&&!ordered;attempt++) {
    const traversal=vary(snake(),random), words=shuffle(chosen,random);
    for(let i=0,offset=0;i<=words.length;i++) {
      if(spans(traversal.slice(offset,offset+spanningWord.key.length))) {
        path=traversal;ordered=[...words.slice(0,i),{...spanningWord,spangram:true},...words.slice(i)];break;
      }
      offset+=words[i]?.key.length??0;
    }
  }
  if(!ordered){path=snake();ordered=[{...spanningWord,spangram:true},...shuffle(chosen,random)];}
  const flipVertical=random()<.5,mirror=random()<.5,grid=Array(SIZE*ROWS).fill(null);
  let offset=0;
  const words=ordered.map(entry=>{
    const cells=path.slice(offset,offset+entry.key.length).map(i=>transform(i,flipVertical,mirror));
    offset+=entry.key.length;
    if(random()<.5)cells.reverse();
    cells.forEach((cell,j)=>{grid[cell]=entry.key[j];});
    return {...entry,cells};
  }).sort((a,b)=>a.key.length-b.key.length||a.key.localeCompare(b.key));
  return {size:SIZE,rows:ROWS,grid,words,layoutVersion:LAYOUT_VERSION};
}
export function availableHint(words, found, hinted) {
  return words.find(word=>!found.includes(word.key)&&!hinted.includes(word.cells[0]));
}
