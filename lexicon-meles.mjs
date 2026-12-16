// Disjoint straight-line covers. Rotations, reflection and direction keep
// the same endpoints/drag controls while varying where words start.
export const SIZE = 6;
export const LAYOUT_VERSION = 2;
const layouts = [
  [[0,1,2,3],[4,10,16,22],[5,11,17,23,29],[6,7,8,9],[12,13,14,15],[18,19,20,21],[24,25,26,27,28],[30,31,32,33,34,35]],
  [[0,1,2,3,4,5],[6,7,8,9,10,11],[12,13,14,15,16],[17,23,29,35],[18,19,20,21,22],[24,25,26,27,28],[30,31,32,33,34]],
  [[0,6,12,18],[1,7,13,19],[2,8,14,20],[3,9,15,21],[4,10,16,22,28],[5,11,17,23,29],[24,25,26,27],[30,31,32,33,34,35]],
  [[0,1,2,3,4],[5,11,17,23,29],[6,7,8,9],[10,16,22,28],[12,13,14,15],[18,19,20,21],[24,25,26,27],[30,31,32,33,34,35]],
  [[0,6,12,18,24,30],[1,7,13,19,25,31],[2,8,14,20,26],[3,9,15,21,27],[4,10,16,22,28],[5,11,17,23,29],[32,33,34,35]],
  [[0,6,12,18,24,30],[1,7,13,19,25,31],[2,8,14,20],[3,9,15,21],[4,10,16,22],[5,11,17,23],[26,27,28,29],[32,33,34,35]],
  [[0,6,12,18,24,30],[1,2,3,4,5],[7,8,9,10],[11,17,23,29],[13,14,15,16],[19,20,21,22],[25,26,27,28],[31,32,33,34,35]],
  [[0,1,2,3,4,5],[6,7,8,9,10],[11,17,23,29,35],[12,13,14,15],[16,22,28,34],[18,19,20,21],[24,25,26,27],[30,31,32,33]],
  [[0,1,2,3,4,5],[6,7,8,9,10,11],[12,18,24,30],[13,14,15,16,17],[19,20,21,22,23],[25,26,27,28,29],[31,32,33,34,35]],
  [[0,1,2,3],[4,10,16,22,28],[5,11,17,23,29],[6,12,18,24],[7,13,19,25],[8,14,20,26],[9,15,21,27],[30,31,32,33,34,35]],
  [[0,1,2,3,4],[5,11,17,23],[6,7,8,9,10],[12,13,14,15,16],[18,19,20,21,22],[24,25,26,27,28,29],[30,31,32,33,34,35]],
  [[0,1,2,3,4,5],[6,7,8,9,10,11],[12,13,14,15,16,17],[18,19,20,21,22,23],[24,25,26,27,28,29],[30,31,32,33,34,35]],
];
function shuffle(list, random) {
  const values = [...list];
  for(let i=values.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [values[i],values[j]]=[values[j],values[i]];
  }
  return values;
}
function transform(index, turn, mirror) {
  let r=Math.floor(index/SIZE),c=index%SIZE;
  if(mirror)c=SIZE-1-c;
  for(let i=0;i<turn;i++)[r,c]=[c,SIZE-1-r];
  return r*SIZE+c;
}
export function lineBetween(start,end,size=SIZE) {
  if(![start,end].every(cell=>Number.isInteger(cell)&&cell>=0&&cell<size*size))return null;
  const r=Math.floor(start/size),c=start%size;
  const y=Math.floor(end/size)-r,x=end%size-c;
  if(y!==0&&x!==0&&Math.abs(y)!==Math.abs(x))return null;
  return Array.from({length:Math.max(Math.abs(x),Math.abs(y))+1},(_,i)=>
    (r+Math.sign(y)*i)*size+c+Math.sign(x)*i);
}
export function buildMeles(candidates, random) {
  const groups=new Map(), seen=new Set();
  for(const entry of shuffle(candidates,random)){
    if(typeof entry.key!=='string'||!/^[A-ZÑ]{4,6}$/u.test(entry.key)||seen.has(entry.key))continue;
    seen.add(entry.key);
    const length=entry.key.length;
    if(!groups.has(length))groups.set(length,[]);
    groups.get(length).push(entry);
  }
  for(const layout of shuffle(layouts,random)){
    const take=new Map(), chosen=[];
    for(const cells of layout){
      const size=cells.length,index=take.get(size)??0,entry=groups.get(size)?.[index];
      if(!entry)break;
      chosen.push(entry);take.set(size,index+1);
    }
    if(chosen.length!==layout.length)continue;
    const turn=Math.floor(random()*4), mirror=random()<.5;
    const grid=Array(SIZE*SIZE).fill(null);
    const words=layout.map((shape,i)=>{
      const cells=shape.map(index=>transform(index,turn,mirror));
      if(random()<.5) cells.reverse();
      const entry=chosen[i];
      cells.forEach((cell,j)=>{grid[cell]=entry.key[j];});
      return {...entry,cells};
    }).sort((a,b)=>a.key.length-b.key.length||a.key.localeCompare(b.key));
    return {size:SIZE,grid,words,layoutVersion:LAYOUT_VERSION};
  }
  return null;
}
export function availableHint(words, found, hinted) {
  return words.find(word=>!found.includes(word.key)&&!hinted.includes(word.cells[0]));
}
