import { normalXP } from './lexicon-progress.mjs';

export const REGIONS = [
  {name:'Channel Crossing', route:'London → Calais → Paris', xp:0, colour:'jade', icon:'↗'},
  {name:'Atlantic Route', route:'Bordeaux → Bilbao → Santiago', xp:90, colour:'ochre', icon:'≈'},
  {name:'Mediterranean Line', route:'València → Marseille → Montpellier', xp:210, colour:'coral', icon:'☉'},
  {name:'Mountain Passage', route:'Pau → Jaca → Huesca', xp:360, colour:'violet', icon:'△'},
];
const q = (lang, kind, prompt, answer, wrong1, wrong2, note) => ({lang,kind,prompt,answer,options:[answer,wrong1,wrong2],note});
const fr = (...args) => q('fr',...args), es = (...args) => q('es',...args);
const stages = [
 ['Calais', 'Find your train', [
  fr('Read the sign','Voie 4','Platform 4','Carriage 4','Exit 4','On a French station display, voie is the track or platform.'),
  fr('Fill the gap','Je voudrais un aller ___ Lille.','pour','chez','depuis','Un aller pour Lille is a one-way ticket to Lille.'),
  fr('Choose the reply','« Le train part d’où ? »','Du quai numéro deux.','Il est huit heures.','Mardi prochain.','D’où asks where something is coming or leaving from.'),
  fr('Read the sign','Correspondance à Lille','Change trains in Lille','Arrival in Lille','Lille ticket office','Une correspondance is a connection between services.')]],
 ['Paris', 'Order at the café', [
  fr('Read the sign','Sur place ou à emporter ?','Eat here or take away?','Inside or on the terrace?','Together or separately?','À emporter means to take away.'),
  fr('Choose the reply','« Vous avez choisi ? »','Oui, je vais prendre une soupe.','Merci, gardez la monnaie.','Non, je ne connais pas le quartier.','Je vais prendre is a natural way to order.'),
  fr('Fill the gap','L’___, s’il vous plaît.','addition','entrée','adresse','L’addition is the restaurant bill.'),
  fr('Translate the request','A jug of tap water, please.','Une carafe d’eau, s’il vous plaît.','Une bouteille d’eau gazeuse, s’il vous plaît.','Un verre de vin, s’il vous plaît.','Une carafe d’eau is a request for a jug of tap water.')]],
 ['Paris', 'Take a detour', [
  fr('Translate the request','I’m looking for the town hall.','Je cherche la mairie.','Je quitte la mairie.','Je passe devant la mairie.','La mairie is the town hall.'),
  fr('Fill the gap','Tournez à gauche ___ la pharmacie.','après','depuis','parmi','Après la pharmacie means after you pass the pharmacy.'),
  fr('Read the sign','Rue barrée','Road closed','Pedestrian street','One-way street','Une rue barrée is blocked or closed.'),
  fr('Choose the reply','« C’est encore loin ? »','Non, à cinq minutes à pied.','Oui, il est déjà fermé.','Non, il ne pleut plus.','À pied means on foot.')]],
 ['Bordeaux','Shop at the market',[
  fr('Translate the request','I’d like half a kilo of apples.','Je voudrais un demi-kilo de pommes.','Je voudrais deux kilos de pommes.','Je voudrais un kilo de poires.','Use de before the food after a quantity.'),
  fr('Read the sign','Rupture de stock','Out of stock','Reduced price','Local produce','En rupture de stock means sold out or unavailable.'),
  fr('Choose the reply','« Et avec ceci ? »','Ce sera tout, merci.','Il est en face du marché.','Je suis arrivé hier.','Ce sera tout politely ends an order.'),
  fr('Fill the gap','Vous ___ la carte ?','prenez','jetez','perdez','Vous prenez la carte ? asks if they take card payments.')]],
 ['Bilbao','Get around town',[
  es('Read the sign','Salida de emergencia','Emergency exit','Emergency department','Entrance only','Una salida is an exit.'),
  es('Translate the request','Where is the nearest metro station?','¿Dónde está la estación de metro más cercana?','¿Cuándo cierra la estación de metro?','¿Cuánto cuesta un billete de metro?','Más cercana means nearest; it agrees with estación.'),
  es('Choose the reply','« ¿Este autobús pasa por el centro? »','Sí, para junto al ayuntamiento.','Sí, abre los domingos.','No, no llevo dinero suelto.','Parar means to stop; el ayuntamiento is the town hall.'),
  es('Fill the gap','Bájate en la ___ parada, no aquí.','próxima','misma','anterior','La próxima parada is the next stop.')]],
 ['Santiago','Find somewhere to stay',[
  es('Translate the request','I have a booking in the name of García.','Tengo una reserva a nombre de García.','Quiero cancelar la reserva de García.','¿Tiene una habitación para García?','A nombre de is the phrase for in someone’s name.'),
  es('Read the sign','Se admiten mascotas','Pets allowed','No dogs allowed','Animals must stay outside','Una mascota is a pet.'),
  es('Fill the gap','¿A qué hora hay que ___ la habitación?','dejar','encontrar','limpiar','Dejar la habitación by a certain time means checking out.'),
  es('Choose the reply','« ¿Prefiere una cama doble o dos camas? »','Una doble, por favor.','Mejor en efectivo.','Con vistas al patio.','Una doble is one double bed in this context.')]],
 ['València','Read the menu',[
  es('Read the sign','Menú del día','Set menu of the day','Breakfast menu','Drinks menu','Un menú del día is usually a set meal with several courses.'),
  es('Translate the request','Could you bring us the bill?','¿Nos puede traer la cuenta?','¿Nos puede traer la carta?','¿Nos puede traer otro plato?','La cuenta is the bill; la carta is the menu.'),
  es('Fill the gap','Soy alérgico ___ los frutos secos.','a','de','para','Use alérgico a for what you’re allergic to.'),
  es('Choose the reply','« ¿La tortilla lleva cebolla? »','Sí, lleva un poco.','Sí, la cuenta está pagada.','Sí, son las dos.','Llevar can mean to contain an ingredient.')]],
 ['Marseille','Catch the ferry',[
  fr('Read the sign','Traversée annulée','Crossing cancelled','Crossing delayed','Last crossing','Annulée means cancelled, not just delayed.'),
  fr('Fill the gap','Le bateau est en ___ de vingt minutes.','retard','avance','panne','En retard de vingt minutes means twenty minutes late.'),
  fr('Choose the reply','« Où faut-il embarquer ? »','Au ponton à côté du phare.','Demain à neuf heures.','Il coûte quinze euros.','Embarquer means to board and un ponton is a jetty or landing stage.'),
  fr('Translate the request','Is a return ticket possible?','Est-ce qu’on peut prendre un aller-retour ?','Est-ce qu’on peut prendre un aller simple ?','Est-ce qu’on peut prendre un billet de groupe ?','Un aller-retour is a return ticket.')]],
 ['Montpellier','Explore an exhibition',[
  fr('Read the sign','Entrée libre','Free admission','Exit only','Pre-booking required','Entrée libre signals you can enter without paying.'),
  fr('Choose the reply','« On peut prendre des photos ? »','Oui, mais sans flash.','Oui, il y a un ascenseur.','Oui, les billets sont nominatifs.','Sans flash means without flash.'),
  es('Read the sign','Aforo completo','At full capacity','Accessible entrance','Reserved seating','Aforo is the allowed capacity of a venue.'),
  es('Translate the request','Are there any tickets left?','¿Quedan entradas?','¿Dónde está la entrada?','¿Son entradas numeradas?','Quedan is from quedar, which can mean to be left or remain.')]],
 ['Pau','Plan a walk',[
  fr('Read the sign','Sentier balisé','Marked trail','Closed trail','Steep trail','Balisé means marked or signposted.'),
  fr('Fill the gap','Il risque ___ pleuvoir cet après-midi.','de','à','pour','Risquer de + infinitive expresses that something may happen.'),
  fr('Translate the request','Is the path slippery?','Le chemin est-il glissant ?','Le chemin est-il plat ?','Le chemin est-il enneigé ?','Glissant means slippery.'),
  fr('Choose the reply','« On fait demi-tour ? »','Oui, le brouillard s’épaissit.','Oui, le café est compris.','Non, le train est direct.','Faire demi-tour means to turn back.')]],
 ['Jaca','Solve a travel hiccup',[
  es('Translate the request','I’ve lost my wallet.','He perdido la cartera.','Me he dejado las llaves.','Me han devuelto la cartera.','He perdido is I’ve lost; la cartera can mean a wallet.'),
  es('Choose the reply','« ¿Qué aspecto tiene la mochila? »','Es verde y tiene un bolsillo lateral.','La he comprado esta mañana.','Está cerca de la estación.','¿Qué aspecto tiene? asks what something looks like.'),
  es('Read the sign','Objetos perdidos','Lost property','Luggage storage','Baggage reclaim','Objetos perdidos is where to ask about lost property.'),
  es('Fill the gap','Me ___ el bolso en el taxi.','dejé','puse','probé','Me dejé means I accidentally left something behind.')]],
 ['Huesca','Meet your guide',[
  es('Choose the reply','« Si llegas tarde, ¿me avisas? »','Claro, te mando un mensaje.','Sí, me gustan los mapas.','No, no me queda ninguno.','Avisar means to let someone know.'),
  es('Fill the gap','Hemos quedado ___ las nueve.','a','en','de','Quedar a las nueve is to arrange to meet at nine.'),
  fr('Translate the request','Could you speak a little more slowly?','Vous pourriez parler un peu plus lentement ?','Vous pourriez répéter un peu plus fort ?','Vous pourriez parler un peu plus vite ?','Plus lentement means more slowly.'),
  fr('Read the sign','Rendez-vous au pied de la tour','Meet at the foot of the tower','Meet at the top of the tower','Meet behind the tower','Au pied de means at the foot of.')]],
];
const expedition = [
 fr('Translate the request','Do we have to change at Bordeaux?','Est-ce qu’il faut changer à Bordeaux ?','Est-ce qu’il faut descendre avant Bordeaux ?','Est-ce que ça va jusqu’à Bordeaux ?','Il faut + infinitive expresses an obligation.'),
 es('Read the sign','Desvío provisional','Temporary diversion','Permanent closure','Reserved lane','Un desvío is a diversion or detour.'),
 fr('Choose the reply','« Vous payez ensemble ou séparément ? »','Ensemble, par carte.','Deux, avec du lait.','Aujourd’hui, à midi.','Précisez le mode de paiement si utile: par carte means by card.'),
 es('Fill the gap','¿Me puede ___ dónde está la taquilla?','decir','cobrar','reservar','Me puede decir…? is a polite way to ask for information.'),
 fr('Read the sign','Dernière montée à 17 h','Last ascent at 5 pm','First ascent at 5 pm','Last descent at 5 pm','Une montée goes up; une descente goes down.'),
 es('Choose the reply','« ¿Has encontrado lo que buscabas? »','Sí, lo tenían en objetos perdidos.','Sí, el museo cierra a las seis.','Sí, vamos a tomar el autobús.','Buscar means to look for; encontrar means to find.'),
];
export const STAGES=stages.map(([city,title,questions],i)=>({city,title,questions,region:Math.floor(i/3)}));
export const FINAL_INDEX=STAGES.length;
const DAY=86400000;
function validDay(s) {
  return typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
}
export function plusDays(day,n) {return new Date(Date.parse(day)+n*DAY).toISOString().slice(0,10);}
export function mergeAtlas(...sources) {
  const clean={};
  for(let i=0;i<=FINAL_INDEX;i++) {
    for(let leg=0;leg<(i===FINAL_INDEX?1:2);leg++) {
      const key=`${i}:${leg}`, candidates=sources.map(s=>s?.[key]).filter(validDay).sort();
      if(candidates.length)clean[key]=candidates[0];
    }
  }
  return clean;
}
export function atlasStatus(value,xp,today) {
  const saved=mergeAtlas(value);
  let seals=0, previousStart=null, previousEnd=null;
  for(let i=0;i<FINAL_INDEX;i++){
    const first=saved[`${i}:0`],second=saved[`${i}:1`];
    if(!first||!second||second<=first||second>today||(previousStart&&first<plusDays(previousStart,7))||(previousEnd&&first<previousEnd))break;
    seals++;previousStart=first;previousEnd=second;
  }
  const i=seals, leg=i===FINAL_INDEX?0:saved[`${i}:0`]&&saved[`${i}:0`]<=today&&(!previousStart||saved[`${i}:0`]>=plusDays(previousStart,7))&&(!previousEnd||saved[`${i}:0`]>=previousEnd)?1:0;
  let opens=previousStart?plusDays(previousStart,7):today;
  if(previousEnd&&previousEnd>opens)opens=previousEnd;
  if(leg===1)opens=plusDays(saved[`${i}:0`],1);
  const region=i===FINAL_INDEX?REGIONS.length-1:STAGES[i].region;
  const xpLeft=Math.max(0,REGIONS[region].xp-normalXP(xp));
  const finished=i===FINAL_INDEX&&saved[`${i}:0`]>=opens&&saved[`${i}:0`]<=today;
  return {i,leg,region,seals,opens,xpLeft,finished,ready:!finished&&opens<=today&&!xpLeft};
}
export function atlasQuestions(i,leg) {
  if(i===FINAL_INDEX&&leg===0)return expedition;
  return (leg===0||leg===1)?STAGES[i]?.questions.slice(leg*2,leg*2+2)??[]:[];
}
export function submitAtlas(value,xp,today,i,leg,answers) {
  if(!validDay(today))return null;
  const st=atlasStatus(value,xp,today);
  if(!st.ready||st.i!==i||st.leg!==leg)return null;
  const questions=atlasQuestions(i,leg);
  if(!Array.isArray(answers)||answers.length!==questions.length||!questions.every((q,j)=>q.answer===answers[j]))return null;
  return {records:{...mergeAtlas(value),[`${i}:${leg}`]:today}, reward:i===FINAL_INDEX?80:leg===1?25:5};
}
