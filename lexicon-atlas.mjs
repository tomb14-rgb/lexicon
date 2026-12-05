import { normalXP } from './lexicon-progress.mjs';

export const REGIONS = [
  {name:'Channel Crossing', route:'London → Calais → Paris', colour:'jade', icon:'↗'},
  {name:'Atlantic Route', route:'Bordeaux → Bilbao → Santiago', colour:'ochre', icon:'≈'},
  {name:'Mediterranean Line', route:'València → Marseille → Montpellier', colour:'coral', icon:'☉'},
  {name:'Mountain Passage', route:'Pau → Jaca → Huesca', colour:'violet', icon:'△'},
];
const q = (lang, kind, prompt, answer, wrong1, wrong2, note) => ({lang,kind,prompt,answer,options:[answer,wrong1,wrong2],note});
const fr = (...args) => q('fr',...args), es = (...args) => q('es',...args);
const stages = [
 ['Calais', 'Find your train', [
  fr('Read the sign','Train à quai. Embarquement à 14 h 10.','The train is at the platform. Boarding is at 14:10.','The train arrives at 14:10.','The train departs at 14:10.','À quai means the train is already at the platform.'),
  fr('Fill the gap','On change de train à Lille. On a dix minutes pour prendre la ___.','correspondance','destination','réservation','Prendre une correspondance means to catch a connecting service.'),
  fr('Read the sign','Départ reporté à 16 h.','Departure postponed until 4 pm','Departure cancelled','Boarding closes at 4 pm','Reporter means to move something to a later time.'),
  fr('Translate the request','Does this train stop at Lille?','Ce train s’arrête à Lille ?','Ce train part de Lille ?','Il faut changer à Lille ?','S’arrêter à names a stop; partir de names the departure point.')]],
 ['Paris', 'Order at the café', [
  fr('Read the sign','Dessert maison, avec un supplément de 3 €.','Homemade dessert, for an extra €3','Homemade dessert included','Homemade dessert reduced by €3','Un supplément is an extra charge.'),
  fr('Choose the reply','« Je vous débarrasse ? » Vous voulez continuer à manger.','Pas encore, merci.','Oui, je n’ai plus faim.','Oui, on peut passer au dessert.','Débarrasser means to clear the table. Pas encore means “not yet”.'),
  fr('Fill the gap','Pour ne pas la mélanger à la salade, vous mettez la sauce à ___ ?','part','jour','temps','À part means separately.'),
  fr('Translate the request','Could we split the bill in two?','On pourrait partager l’addition en deux ?','On pourrait régler l’addition en espèces ?','On pourrait payer au comptoir ?','Partager l’addition is to split the bill.')]],
 ['Paris', 'Take a detour', [
  fr('Read the sign','Rue barrée. Déviation par la place.','Road closed. Diversion via the square.','Road open as far as the square.','No parking in the square.','Une déviation is a diversion around a closure.'),
  fr('Fill the gap','Pour éviter le chantier, on va faire un ___ par le parc.','détour','retour','départ','Faire un détour is to go a less direct way.'),
  fr('Translate the request','Is there a shortcut through the park?','Il y a un raccourci par le parc ?','Le parc est encore ouvert ?','On doit faire le tour du parc ?','Un raccourci is a shortcut. Faire le tour means to go round.'),
  fr('Choose the reply','« La grille est fermée. On fait demi-tour ? » Vous acceptez de revenir en arrière.','Oui, revenons sur nos pas.','Non, continuons tout droit.','Non, attendons juste ici.','Revenir sur ses pas means to retrace your steps.')]],
 ['Bordeaux','Shop at the market',[
  fr('Read the sign','Fruits à consommer rapidement.','Fruit to eat soon','Fruit sold by weight','Fruit picked this morning','À consommer rapidement means the fruit won’t keep for long.'),
  fr('Fill the gap','Je n’ai qu’un billet de vingt. Vous pouvez me ___ la monnaie ?','rendre','prendre','demander','Rendre la monnaie means to give change after a payment.'),
  fr('Choose the reply','« Je vous en mets pour cinq euros ? » Vous souhaitez en acheter pour trois euros.','Pour trois euros, plutôt.','Oui, cinq euros, ça ira.','Non merci, je n’en prendrai pas.','Pour trois euros sets the amount you want to spend.'),
  fr('Translate the request','Have you got any riper peaches?','Vous avez des pêches plus mûres ?','Vous avez des pêches plus fermes ?','Vous avez des pêches moins chères ?','Mûr means ripe; ferme is firm.')]],
 ['Bilbao','Get around town',[
  es('Read the sign','Parada fuera de servicio por obras.','Stop out of service due to roadworks','The bus is running late','Stop for airport services only','Fuera de servicio means out of service.'),
  es('Translate the request','Do I have to change lines here?','¿Tengo que hacer transbordo aquí?','¿Tengo que comprar otro billete?','¿Tengo que volver a la primera parada?','Hacer transbordo means to change between services.'),
  es('Fill the gap','La estación nos pilla de ___. Está de camino al hotel.','paso','vuelta','sobra','Pillar de paso means to be on the way.'),
  es('Choose the reply','« ¿Nos bajamos aquí? » Aún os queda una parada.','No, nos bajamos en la siguiente.','Sí, esta es nuestra parada.','No, nos hemos pasado de parada.','Bajarse is to get off. Pasarse de parada is to miss your stop.')]],
 ['Santiago','Find somewhere to stay',[
  es('Read the sign','Se devolverá la fianza al salir.','The deposit will be returned when you leave','You pay a deposit when you leave','The room needs to be paid for in advance','La fianza here is a refundable deposit.'),
  es('Translate the request','Could we leave our bags here until this afternoon?','¿Podríamos dejar las maletas aquí hasta esta tarde?','¿Podríamos recoger las maletas mañana?','¿Podríamos subir las maletas ahora?','Hasta means “until”; dejar las maletas means to leave the bags.'),
  es('Fill the gap','Buscamos una habitación tranquila que no dé ___ la calle.','a','en','por','Dar a la calle means to face the street.'),
  es('Choose the reply','« ¿Os va bien salir a las diez? » Quieres pedir una hora más.','¿Podríamos salir a las once?','Sí, a las diez está bien.','Mejor a las nueve.','Irle bien a alguien means to suit them or work for them.')]],
 ['València','Read the menu',[
  es('Read the sign','Paella por encargo.','Paella must be ordered in advance','Paella is sold out','Paella is included in the set menu','Por encargo means you arrange the order in advance.'),
  es('Translate the request','Does the sauce contain almonds?','¿La salsa lleva almendras?','¿La salsa se sirve aparte?','¿La salsa lleva ajo?','Llevar means to contain an ingredient here.'),
  es('Fill the gap','No la ponga encima del plato, por favor. ¿Me trae la salsa ___?','aparte','de más','encima','Aparte means separately.'),
  es('Choose the reply','« ¿Le retiro el plato? » Aún quieres seguir comiendo.','Todavía no, gracias.','Sí, ya he terminado.','Sí, y tráigame la cuenta.','Retirar el plato means to take the plate away.')]],
 ['Marseille','Catch the ferry',[
  fr('Read the sign','Traversée maintenue malgré le vent.','The crossing is still going ahead despite the wind','The crossing has been postponed because of the wind','The crossing has been cancelled because of the wind','Maintenue means the crossing is still going ahead.'),
  fr('Fill the gap','La passerelle est ouverte. Vous pouvez ___ à bord.','monter','rester','dormir','Monter à bord means to go aboard.'),
  fr('Choose the reply','« Un remboursement ou un avoir ? » Vous voulez récupérer l’argent sur votre carte.','Un remboursement sur ma carte, s’il vous plaît.','Un avoir, je réserverai plus tard.','Un nouveau billet pour demain.','Un avoir is credit for another purchase, not money returned to you.'),
  fr('Translate the request','What time does boarding close?','À quelle heure se termine l’embarquement ?','À quelle heure ouvre le guichet ?','À quelle heure arrive le bateau ?','L’embarquement is boarding, not the departure or arrival.')]],
 ['Montpellier','Explore an exhibition',[
  fr('Read the sign','Salle fermée pour travaux.','Gallery closed for renovation','Gallery open for a workshop','Gallery closed for a private event','Pour travaux means there is building or repair work.'),
  fr('Choose the reply','« Vous avez fait le tour ? » Il vous reste une salle à voir.','Presque, il nous reste une salle.','Oui, on a tout vu.','Non, on n’a pas encore commencé.','Faire le tour can mean to see everything in an exhibition.'),
  es('Read the sign','Entrada gratuita previa reserva.','Free admission with advance booking','Free admission without booking','Pay when you book','Previa reserva means you must book beforehand.'),
  es('Translate the request','Can we join the guided tour now?','¿Podemos incorporarnos ahora a la visita guiada?','¿Podemos reservar para mañana?','¿Podemos hacer la visita por nuestra cuenta?','Incorporarse a is to join, often when something is already under way.')]],
 ['Pau','Plan a walk',[
  fr('Read the sign','Sentier glissant après la pluie.','Slippery path after rain','Steep path ahead','Path closed after rain','Glissant means slippery, not steep.'),
  fr('Fill the gap','Le passage est bloqué. Il faut rebrousser ___.','chemin','route','sentier','Rebrousser chemin is a fixed expression meaning to turn back.'),
  fr('Translate the request','Is there somewhere to shelter from the rain?','Il y a un endroit où s’abriter de la pluie ?','Il y a un endroit où acheter un parapluie ?','Il y a un endroit où remplir sa gourde ?','S’abriter means to take shelter.'),
  fr('Choose the reply','« Ça se dégage ? » Le brouillard disparaît et vous voyez la crête.','Oui, on voit la crête maintenant.','Non, le brouillard s’épaissit.','Non, on n’y voit toujours rien.','Se dégager can mean the sky or view clearing.')]],
 ['Jaca','Solve a travel hiccup',[
  es('Translate the request','I left my wallet in the taxi.','Me dejé la cartera en el taxi.','Me quitaron la cartera en el taxi.','Encontré la cartera en el taxi.','Dejarse algo means to leave something behind accidentally.'),
  es('Choose the reply','« ¿Cómo podemos reconocer la mochila? » Tiene un parche rojo.','Lleva un parche rojo delante.','La compré ayer.','Creo que la dejé junto a la puerta.','Llevar can describe a feature something has, such as a patch.'),
  es('Read the sign','Recogida de objetos perdidos.','Collection point for lost property','Luggage storage','Place to buy replacement luggage','Recogida here is collecting something, not storing it.'),
  es('Fill the gap','No me ___ cuenta de que el bolso estaba abierto.','di','hice','dije','Darse cuenta de means to realise or notice.')]],
 ['Huesca','Meet your guide',[
  es('Choose the reply','« ¿Adelantamos la salida media hora? » Te va bien salir antes.','Sí, mejor salir un poco antes.','No, prefiero mantener la hora.','Mejor salir media hora más tarde.','Adelantar means to move something to an earlier time.'),
  es('Fill the gap','Si no nos vemos en la plaza, te doy un ___ al móvil.','toque','timbre','turno','Dar un toque is an informal way to say you’ll give someone a quick ring.'),
  fr('Translate the request','Could you go over the last part again?','Vous pourriez reprendre la dernière partie ?','Vous pourriez passer à la suite ?','Vous pourriez recommencer depuis le début ?','Reprendre can mean going over something again.'),
  fr('Read the sign','Rendez-vous à l’abri du vent, derrière la tour.','Meet behind the tower, sheltered from the wind','Meet in front of the tower, facing the wind','Meet inside the tower, by the exit','À l’abri de means protected or sheltered from.')]],
];
const expedition = [
 fr('Translate the request','Could you confirm the departure time?','Vous pourriez me confirmer l’heure du départ ?','Vous pourriez me confirmer le numéro du quai ?','Vous pourriez me confirmer le prix du billet ?','L’heure du départ is the time a service leaves.'),
 es('Read the sign','Desvío provisional por la calle Mayor.','Temporary diversion via Calle Mayor','Calle Mayor permanently closed','Bus stop moved to Calle Mayor','Provisional means temporary.'),
 fr('Choose the reply','« On partage en deux ? » Vous voulez que chacun paie sa commande.','Plutôt chacun sa part, selon ce qu’on a pris.','D’accord, moitié-moitié.','Non, cette fois c’est moi qui invite.','Chacun sa part here means paying for your own order, not splitting evenly.'),
 es('Fill the gap','El camino iba a abrir hoy, pero han ___ la reapertura hasta el viernes.','aplazado','adelantado','confirmado para hoy','Aplazar means to postpone to a later date.'),
 fr('Read the sign','Dernière montée à 17 h.','Last trip up at 5 pm','Last trip down at 5 pm','First trip up at 5 pm','Montée goes up; descente goes down.'),
 es('Choose the reply','« ¿Recuperaste la cartera? » La tienes, pero falta el dinero.','Sí, me la devolvieron, pero faltaba el efectivo.','No, siguen buscándola.','Sí, y no faltaba nada.','El efectivo means cash. Devolver means to give something back.'),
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
export function atlasTraining(history,from,today) {
  const tracks=[{type:'game',field:'atlasGameXP',target:20,xp:0},{type:'review',field:'atlasReviewXP',target:6,xp:0}];
  for (const [day,values] of Object.entries(history??{})) {
    if(!validDay(day)||day<from||day>today)continue;
    for(const track of tracks)track.xp=Math.min(track.target,track.xp+normalXP(values?.[track.field]));
  }
  return tracks.map(({type,xp,target})=>({type,xp,target}));
}
export function atlasStatus(value,today,history) {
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
  // The first mission is a tutorial. A second leg already begun is always honoured.
  // Activities on seal day can fund the next stop; older stops' activity cannot.
  const training=i>0&&leg===0?atlasTraining(history,previousEnd,today):null;
  const xpLeft=training?.reduce((left,track)=>left+track.target-track.xp,0)??0;
  const finished=i===FINAL_INDEX&&saved[`${i}:0`]>=opens&&saved[`${i}:0`]<=today;
  return {i,leg,region,seals,opens,training,finished,ready:!finished&&opens<=today&&!xpLeft};
}
export function atlasQuestions(i,leg) {
  if(i===FINAL_INDEX&&leg===0)return expedition;
  return (leg===0||leg===1)?STAGES[i]?.questions.slice(leg*2,leg*2+2)??[]:[];
}
export function submitAtlas(value,today,i,leg,answers,history) {
  if(!validDay(today))return null;
  const st=atlasStatus(value,today,history);
  if(!st.ready||st.i!==i||st.leg!==leg)return null;
  const questions=atlasQuestions(i,leg);
  if(!Array.isArray(answers)||answers.length!==questions.length||!questions.every((q,j)=>q.answer===answers[j]))return null;
  return {records:{...mergeAtlas(value),[`${i}:${leg}`]:today}, reward:i===FINAL_INDEX?80:leg===1?25:5};
}
