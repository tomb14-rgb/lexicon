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
  fr('Read the sign','Correspondance non assurée à Lille','Your onward connection at Lille isn’t guaranteed','Your onward train at Lille has been cancelled','You no longer need to change at Lille','Assurer une correspondance means making sure the connection can be made. Non assurée does not necessarily mean annulée.'),
  fr('Fill the gap','Le départ est maintenu, sous ___ de conditions météo favorables.','réserve','couvert','prétexte','Sous réserve de introduces a condition. Sous couvert de means under the guise of, and sous prétexte de introduces a pretext.'),
  fr('Choose the reply','« Le train est annoncé à quai. On peut déjà monter ou il faut attendre ? »','Il est bien à quai, mais l’embarquement n’a pas encore commencé.','Le train est encore en approche ; il n’est pas à quai.','Vous pouvez monter, l’embarquement est en cours.','À quai describes the train’s location, not whether boarding has begun. The train can already be at the platform while boarding is still closed.'),
  fr('Read the sign','En raison d’un incident, la desserte de cette gare est suspendue jusqu’à nouvel ordre.','Trains won’t stop at this station until further notice','Trains won’t run on the entire line until further notice','Trains will stop here only on request until further notice','La desserte d’une gare is the service that calls there; suspending it doesn’t necessarily close the whole line.')]],
 ['Paris', 'Order at the café', [
  fr('Read the sign','Formule du midi : supplément de 4 € pour le plat du jour.','There’s an extra €4 charge if you choose the dish of the day','The dish of the day can be ordered on its own for €4','The set lunch is €4 cheaper without a dessert','Un supplément is an amount added to the listed price, not a standalone price or a discount.'),
  fr('Choose the reply','« Vous voulez que je vous débarrasse ? » Vous n’avez pas tout à fait fini.','Pas tout de suite, je termine juste mon assiette.','Oui, vous pouvez emporter mon assiette.','Oui, mais laissez-moi juste les couverts.','At a café, débarrasser means clearing the table. Pas tout de suite politely asks the server to wait.'),
  fr('Fill the gap','Le café est froid. Vous n’attendez pas de geste commercial : vous tenez juste à lui faire ___ qu’il est à peine tiède.','remarquer','semblant','part','Faire remarquer quelque chose à quelqu’un means to point it out. Faire semblant needs de; faire part needs a noun with de (faire part de votre déception).'),
  fr('Translate the request','Could you leave the dressing on the side?','Vous pourriez mettre la vinaigrette à part ?','Vous pourriez remplacer la vinaigrette par de l’huile ?','Vous pourriez rajouter un peu de vinaigrette ?','À part means separately. The alternatives ask for a replacement or more dressing, not a separate serving.')]],
 ['Paris', 'Take a detour', [
  fr('Translate the request','Is there a way round without doubling back?','On peut contourner le chantier sans revenir sur nos pas ?','On peut traverser le chantier en suivant la déviation ?','On peut faire demi-tour et longer le chantier ?','Revenir sur ses pas means to retrace your steps. Contourner is to go around rather than cross.'),
  fr('Fill the gap','Le passage est condamné. Pour rejoindre la place, il va falloir prendre un autre chemin et faire un ___.','détour','retour','tour','Faire un détour is to take a less direct route. Faire un tour is to go for a stroll or make a circuit; faire un retour is not the expression here.'),
  fr('Read the sign','Accès riverains uniquement, sauf livraison.','Access is limited to local residents, with an exception for deliveries','Access is limited to anyone walking along the river','Access is restricted to residents, even for deliveries','Riverains are people living along or near the road in question. Sauf livraison makes deliveries an exception.'),
  fr('Choose the reply','« Ça vaut le coup de couper par le parc ? » Vous voulez éviter de perdre du temps et la grille de sortie est fermée.','Non, on serait obligés de revenir sur nos pas.','Oui, l’entrée est ouverte de ce côté.','Oui, le parc est agréable à cette heure-ci.','Couper par means to take a shortcut through somewhere. An open entrance doesn’t make it a shortcut if you can’t get out at the other end.')]],
 ['Bordeaux','Shop at the market',[
  fr('Translate the request','Do you have any that are a bit firmer? I won’t be eating them until the day after tomorrow.','Vous en auriez des un peu plus fermes ? Je ne les mangerai qu’après-demain.','Vous en auriez des un peu plus mûres ? Je les mangerai d’ici après-demain.','Vous en auriez des un peu moins fermes ? Je les mangerai dès demain.','Ne… que means only. D’ici après-demain sets a latest point, while dès demain means starting as soon as tomorrow.'),
  fr('Read the sign','Fruits déclassés : défauts d’aspect, mais bons à consommer.','Fruit graded down for its appearance, but still good to eat','Fruit nearing its use-by date, discounted to sell quickly','Fruit sold ungraded because it varies in ripeness','Déclassé means downgraded from a grade or category. Ici, défauts d’aspect refers specifically to appearance.'),
  fr('Choose the reply','« Je vous en mets pour cinq euros ou vous préférez au poids ? » Vous voulez fixer la dépense.','Pour cinq euros, ça ira ; je n’ai pas besoin d’un poids précis.','Au poids, s’il vous plaît ; il m’en faut exactement une livre.','Au poids, et vous me direz combien ça fait à la fin.','Pour cinq euros sets a spending limit. Au poids means the price is worked out from the weight.'),
  fr('Fill the gap','Vous avez un billet de cinquante et le vendeur ne peut pas vous ___ la monnaie.','rendre','rapporter','restituer','Rendre la monnaie is the usual expression for giving change. Restituer typically means returning something to its owner.')]],
 ['Bilbao','Get around town',[
  es('Read the sign','Parada suprimida por obras. Servicio habitual en las demás paradas.','This stop is temporarily skipped; other stops are served as usual','The entire service is suspended while roadworks continue','This stop has moved; the rest of the route has been diverted','Parada suprimida applies to this stop. The second sentence explicitly says the other stops retain normal service.'),
  es('Translate the request','Do I have to get off to change lines, or can I stay where I am?','¿Tengo que bajarme para hacer transbordo o puedo quedarme donde estoy?','¿Tengo que bajarme para volver al punto de partida o puedo quedarme aquí?','¿Puedo hacer el trayecto de vuelta desde esta misma parada?','Hacer transbordo is to change services or lines. El trayecto de vuelta is the return journey.'),
  es('Choose the reply','« ¿Te importa bajarte una parada antes? » Aceptas porque apenas alarga el paseo.','En absoluto, total, apenas nos desviamos.','Sí que me importa, nos desvía bastante.','Me da igual el autobús, pero prefiero que no nos bajemos antes.','En absoluto answers ¿Te importa? with “not at all”. Total introduces a casual justification; apenas nos desviamos means it barely takes us out of our way.'),
  es('Fill the gap','Ya que vas al hotel a pie, ¿te ___ de paso la estación o tendrías que desviarte mucho?','pilla','lleva','deja','Pillar de paso is common in Spain for somewhere being on your way. You can also say quedar de paso.')]],
 ['Santiago','Find somewhere to stay',[
  es('Translate the request','Is there any chance of keeping the room a bit longer, even if there’s an extra charge?','¿Habría alguna posibilidad de quedarnos un poco más en la habitación, aunque haya que pagar un suplemento?','¿Podríamos dejar la habitación antes a cambio de un descuento?','¿Podríamos dejar el equipaje un rato más si el servicio está incluido?','Aunque haya que pagar introduces a possible condition you’re willing to accept. Un suplemento is an extra charge.'),
  es('Read the sign','Se devolverá la fianza una vez comprobado el estado de la habitación.','The deposit will be refunded once the room has been checked','The room charge will be refunded after checkout','The deposit must be paid after the room has been inspected','La fianza here is a refundable security deposit; una vez comprobado means once the check has happened.'),
  es('Fill the gap','El anuncio decía «vistas al mar», pero había un edificio enfrente que nos ___ las vistas.','tapaba','recortaba','apartaba','Tapar las vistas is to obstruct the view. Recortar is to trim or cut back; apartar is to move something aside.'),
  es('Choose the reply','« ¿Le importa que le cambie a una habitación interior? » Aceptas solo si resulta más tranquila.','No me importa, con tal de que sea más silenciosa.','Sí, prefiero la de fuera por mucho ruido que haga.','No, siempre y cuando dé a la calle.','Con tal de que sets a condition and takes the subjunctive. Dar a la calle means to face the street.')]],
 ['València','Read the menu',[
  es('Read the sign','El arroz se sirve por encargo. Pedido mínimo: dos raciones.','You need to order the rice in advance, with a minimum of two portions','The rice is included automatically if two people order','Rice is served on request, up to two portions per table','Por encargo means specially ordered in advance. Mínimo sets a lower limit, not a cap.'),
  es('Translate the request','Could you ask the kitchen whether the sauce contains almonds rather than just removing the topping?','¿Podría preguntar en cocina si la salsa lleva almendras, en vez de quitar solo lo de encima?','¿Podría pedir que retiren las almendras de encima sin cambiar la salsa?','¿Podría preguntar si se pueden servir las almendras aparte?','Llevar means to contain an ingredient. En vez de sets up the contrast between checking the sauce and merely removing a topping.'),
  es('Fill the gap','No quiero otro plato. Si no es mucha molestia, ¿me puede poner la salsa ___, en un cuenco pequeño?','aparte','de más','por encima','Aparte means separately. De más is extra or too much; por encima is on top.'),
  es('Choose the reply','« ¿Le retiro el plato? » Aún estás comiendo, pero no necesitas que lo mantengan caliente.','Todavía no, que me queda un poco.','Sí, retírelo, que ya he acabado.','Sí, pero ¿me lo podría calentar un poco?','Quedar can mean “to have left”: me queda un poco means there’s still a little left for me to finish.')]],
 ['Marseille','Catch the ferry',[
  fr('Read the sign','Embarquement différé. Réouverture de la passerelle dès autorisation.','Boarding is delayed; the gangway will reopen once clearance is given','Boarding is cancelled until a replacement ship arrives','Boarding is continuing, but the ship is waiting for clearance','Différé means postponed, not cancelled. A passerelle in this context is the gangway.'),
  fr('Fill the gap','Le bateau ne part plus de ce quai : l’embarquement a été ___ sur le quai voisin.','transféré','reporté','différé','Transféré marks a change of place here. Reporté and différé normally refer to a change of time.'),
  fr('Choose the reply','« On vous remet le billet à une autre date ou vous préférez un avoir ? » Vous ne savez pas quand vous pourrez revenir et vous voulez garder sa valeur.','Un avoir, s’il vous plaît ; je réserverai quand j’aurai mes dates.','Une autre date, s’il vous plaît ; je suis libre demain.','Un remboursement sur ma carte, plutôt qu’un avoir.','Un avoir is credit to use on a later purchase, not a refund to your card or a rebooking for a fixed date.'),
  fr('Translate the request','Will they still let us board if we turn up after the check-in deadline?','Ils nous laisseront quand même embarquer si on se présente après l’heure limite d’enregistrement ?','Ils nous laisseront embarquer tant qu’on se présente avant l’heure limite ?','Ils nous attendront si on a déjà embarqué avant l’heure limite ?','Se présenter means to turn up or report somewhere. Quand même asks whether the usual rule will be overridden.')]],
 ['Montpellier','Explore an exhibition',[
  fr('Read the sign','Certaines œuvres ont été décrochées en vue de leur restauration.','Some works have been taken down so they can be restored','Some restored works have just been put back on display','Some works have been moved to another room during repairs','Décrocher here means to take a work down. En vue de expresses a purpose or something being prepared for.'),
  fr('Choose the reply','« Vous avez pu faire le tour ? » Vous avez vu presque tout, mais pas la dernière salle.','Presque, il ne nous reste que la dernière salle.','Oui, on a commencé par la dernière salle.','À peine, on vient juste d’entrer dans la première salle.','Faire le tour can mean to see everything or go round the whole exhibition. Ne… que means “only”.'),
  es('Read the sign','Entrada gratuita previa reserva. El acceso queda sujeto a disponibilidad.','Admission is free with advance booking, subject to availability','Admission is free without booking, if there are spaces left','Booking is optional, but admission carries a fee','Previa reserva requires booking ahead; sujeto a disponibilidad adds an availability condition.'),
  es('Translate the request','Could we join the guided tour even though it has already started?','¿Podríamos incorporarnos a la visita guiada aunque ya haya empezado?','¿Podríamos apuntarnos a la siguiente visita antes de que empiece?','¿Podríamos adelantar la visita si el guía ya ha llegado?','Incorporarse a can mean joining something already under way. Apuntarse a means signing up, and adelantar means bringing forward.')]],
 ['Pau','Plan a walk',[
  fr('Read the sign','Sentier praticable, mais terrain meuble après les dernières pluies.','The path is usable, but the ground is soft after the recent rain','The path is closed because the recent rain has washed it away','The path is usable, but the surface is icy after the recent rain','Meuble can describe ground that is soft or loose; it isn’t the noun meaning a piece of furniture.'),
  fr('Fill the gap','On peut tenter la montée, quitte à ___ chemin si le brouillard s’épaissit.','rebrousser','reprendre','frayer','Rebrousser chemin is a fixed expression for turning back. Quitte à signals a consequence you’re prepared to accept.'),
  fr('Translate the request','Is there a sheltered spot to wait for the shower to pass?','Il y a un endroit où s’abriter en attendant que l’averse passe ?','Il y a un endroit où se coucher avant que la pluie commence ?','Il y a un endroit pour s’arrêter une fois l’averse passée ?','S’abriter is to take shelter. En attendant que places the wait before the weather clears, not after.'),
  fr('Choose the reply','« Ça se dégage là-haut ? » Le brouillard commence à se lever, mais la crête n’est pas encore visible.','Un peu, mais on ne distingue toujours pas la crête.','Oui, la crête est déjà entièrement dégagée.','Au contraire, le brouillard se fait de plus en plus épais.','Se dégager can mean the sky or view clearing. Distinguer is to make something out visually.')]],
 ['Jaca','Solve a travel hiccup',[
  es('Translate the request','I think I left my wallet behind rather than lost it in the street.','Creo que me dejé la cartera en algún sitio, más que perderla por la calle.','Creo que se me cayó la cartera en la calle, más que dejármela en algún sitio.','Creo que me quitaron la cartera cuando iba por la calle.','Dejarse algo suggests leaving it behind accidentally. Caérsele a alguien means to drop something; quitar here suggests someone took it.'),
  es('Choose the reply','« ¿Nos puede dar alguna seña de la mochila? » La tuya tiene un rasgo fácil de reconocer.','Lleva un parche cosido en el bolsillo de delante.','La compré hace un par de meses, con tarjeta.','Creo que la dejé en el asiento de atrás.','Dar señas here is to give identifying details. The stitched patch helps them recognise the bag.'),
  es('Read the sign','Para retirar un objeto extraviado, acredite que le pertenece.','To collect a lost item, provide proof it belongs to you','To report an item missing, file a claim at the counter','To store an item, present your ID and pay a deposit','Retirar here means collect. Acreditar means substantiate or prove, not simply show your identity.'),
  es('Fill the gap','Al salir del taxi no me ___ cuenta de que llevaba el bolso abierto.','di','hice','tomé','Darse cuenta de is the fixed expression for realising something. Tomar en cuenta is to take something into consideration.')]],
 ['Huesca','Meet your guide',[
  es('Choose the reply','« ¿Te viene mal si adelantamos la salida media hora? » Te va bien salir antes.','Para nada, de hecho me viene mejor.','Sí, tampoco puedo salir más tarde.','Sí, a esa hora todavía no habré llegado.','Venir mal means to be inconvenient. Para nada rejects that; adelantar is to move something earlier.'),
  es('Fill the gap','Quedamos en la plaza del mercado. Si no te veo enseguida, te ___ por teléfono, pero no te muevas de allí.','localizo','alcanzo','recojo','Localizar a alguien por teléfono means getting hold of someone by ringing them. Alcanzar and recoger would imply catching up with or picking them up.'),
  fr('Translate the request','Could you go over the last part again without starting all over?','Vous pourriez reprendre la dernière partie sans tout recommencer ?','Vous pourriez recommencer depuis le début en passant la dernière partie ?','Vous pourriez passer à la suite sans revenir sur la dernière partie ?','Reprendre can mean picking something back up or going over it again. Passer à la suite is to move on.'),
  fr('Read the sign','Rassemblement en contrebas de la tour, à l’abri du vent.','Meet below the tower, in a spot sheltered from the wind','Meet at the foot of the tower, facing into the wind','Meet on the upper side of the tower, behind the windbreak','En contrebas means at a lower elevation, not necessarily right at the foot. À l’abri de means sheltered from.')]],
];
const expedition = [
 fr('Translate the request','Could you confirm whether the onward train waits in the event of a delay?','Vous pourriez me confirmer si le train en correspondance attend en cas de retard ?','Vous pourriez me confirmer si le train en correspondance part plus tôt en cas de retard ?','Vous pourriez me confirmer si le billet est remboursable en cas de retard ?','En cas de means “in the event of”. The question concerns the train waiting, not compensation or a change to departure.'),
 es('Read the sign','Desvío provisional. Se mantiene el acceso de residentes hasta el cruce.','Temporary diversion; residents can still get as far as the junction','Permanent diversion; residents can still drive beyond the junction','Temporary diversion; access to the junction is closed even to residents','Se mantiene means the access stays in place. Hasta el cruce sets its limit at the junction.'),
 fr('Choose the reply','« On partage l’addition en deux ? » Vous souhaitez que chacun paie ce qu’il a pris.','Plutôt chacun sa part, selon ce qu’on a commandé.','D’accord, on fait moitié-moitié.','Je règle le tout et on s’arrangera plus tard.','Moitié-moitié is an equal split. Selon ce qu’on a commandé makes each share depend on what was ordered.'),
 es('Fill the gap','El camino debía abrir hoy, pero después del desprendimiento han ___ la reapertura hasta el viernes.','aplazado','adelantado','suspendido definitivamente','Aplazar means to postpone to a later date. Adelantar is the opposite; definitivamente would rule out a Friday reopening.'),
 fr('Read the sign','Dernière montée à 17 h. Au-delà, seule la descente est assurée.','The last way up is at 5 pm; after that, only the way down runs','The final trip down is at 5 pm; after that, only the way up runs','After 5 pm, both directions run on request only','Au-delà is “beyond that point”, here in time. Assurée means the service is provided, not that it is merely possible.'),
 es('Choose the reply','« ¿Pudiste recuperar la cartera? » La recuperaste, pero ahora falta algo.','Sí, me la devolvieron, aunque faltaba el efectivo.','Casi: tenían una muy parecida, pero no era la mía.','No, la habían mandado a otra oficina y sigue allí.','Aunque adds the concession here: you got it back, but with something missing. Sigue allí would mean it is still at the other office.'),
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
