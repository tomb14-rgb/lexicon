export const BOOKMARKS = Object.freeze([
  { id: 'margins', name: 'Margin Notes', xp: 40, swatch: 'green', mark: '✦' },
  { id: 'field', name: 'Field Guide', xp: 120, swatch: 'ochre', mark: '↗' },
  { id: 'night', name: 'Night Reader', xp: 300, swatch: 'blue', mark: '◐' },
  { id: 'atlas', name: 'Pocket Atlas', xp: 650, swatch: 'brick', mark: '✺' },
  { id: 'gilt', name: 'Gilt Edition', xp: 1200, swatch: 'gold', mark: '❖' }
]);
export const RELAY_UNLOCK = 120;
export const RELAY_XP = 20;
export const LANGS = Object.freeze(['fr','es']);
export const languageName={ fr: 'French', es: 'Spanish' };
export const RELAY_BANK = Object.freeze({
  fr: [
    ['un détour','a detour'], ['une écharpe','a scarf'], ['une hirondelle','a swallow (bird)'],
    ['emprunter','to borrow'], ['pourtant','nevertheless'], ['une étincelle','a spark'],
    ['à peine','barely'], ['une serrure','a lock'], ['trembler','to tremble']
  ],
  es: [
    ['un atajo','a shortcut'], ['una huella','a footprint'], ['una golondrina','a swallow (bird)'],
    ['prestar','to lend'], ['sin embargo','nevertheless'], ['una chispa','a spark'],
    ['apenas','barely'], ['un candado','a padlock'], ['temblar','to tremble']
  ]
});
export function normalXP(value) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
}
export function bookmarkStatus(value) {
  const xp=normalXP(value);
  const next=BOOKMARKS.find(mark=>mark.xp>xp);
  const unlocked=BOOKMARKS.filter(mark=>mark.xp<=xp);
  return {xp, next, unlocked, previous:unlocked.at(-1)?.xp ?? 0, relay:xp>=RELAY_UNLOCK};
}
export function practiceCredit(previous,lang,cards) {
  const seen=Array.isArray(previous) ? [...new Set(previous.filter(id=>typeof id==='string'))].slice(0,12) : [];
  if(!LANGS.includes(lang) || !Array.isArray(cards))return { ids:seen, xp:0 };
  const earned=[...new Set(cards.filter(id=>typeof id==='string'&&id.length>0&&id.length<160))]
    .filter(id=>!seen.includes(id)).slice(0,Math.max(0,12-seen.length));
  return {ids:[...seen,...earned],xp:earned.length*3};
}
export function mergePracticeIds(left,right) {
  return Object.fromEntries(LANGS.map(lang=>[lang,practiceCredit(left?.[lang],lang,right?.[lang]??[]).ids])
    .filter(([,ids])=>ids.length));
}
export function mergeRelay(left,right) {
  return LANGS.filter(lang=>[left,right].some(value=>Array.isArray(value)&&value.includes(lang)));
}
function shuffle(values,rng) {
  const result=[...values];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
export function relayQuestions(lang,rng=Math.random) {
  if(!LANGS.includes(lang))return [];
  const bank=RELAY_BANK[lang];
  return shuffle(bank,rng).slice(0,3).map(([word,answer])=>({
    word,answer, options:shuffle([answer,...shuffle(bank.filter(([,a])=>a!==answer),rng).slice(0,2).map(([,a])=>a)],rng)
  }));
}
