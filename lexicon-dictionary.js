/* Lexicon learner dictionary. See dictionary/SOURCES.md. */
(()=>{
"use strict";
const normal=x=>String(x??"").normalize("NFC").toLowerCase().replace(/[’‘ʼ＇]/gu,"'").replace(/[_\s]+/gu," ").trim();
const fold=x=>normal(x).normalize("NFD").replace(/\p{M}/gu,"");
const strip=x=>x.replace(/^(the|an?|to|le|la|les|un|une|des|du|el|los|las|uno|una|unos|unas) |^l'/u,"");
const hash=x=>[...x].reduce((n,c)=>Math.imul(n^c.codePointAt(0),16777619)>>>0,2166136261).toString(36);
const labels={en:"English",fr:"French",es:"Spanish"};
const poses={n:"noun",v:"verb",a:"adjective",r:"adverb"};
const core=[];
const make=([word,article,gender,ipa,text,en,etymology,...aliases],category)=>({word,article,gender,ipa,examples:text?[{text,en}]:[],etymology,aliases,category});
function add(id,en,pos,definition,category,fr,es,...aliases){
 core.push({id,en,pos,definition,fr:make(fr,category),es:make(es,category),aliases,source:"reviewed"});
}
add("07739125-n","apple","noun","A round fruit with firm, crisp flesh.","Food",
 ["pomme","la","f","/pɔm/","Elle coupe la pomme en deux.","She cuts the apple in half.","From Latin pōma, the plural of pōmum (“fruit”).","pommes"],
 ["manzana","la","f","/manˈθana/","Me comí una manzana después de comer.","I ate an apple after lunch.","From a Latin name for a variety of apple.","manzanas"],"apples");
add("01346003-v","open","verb","To move or change something so that it is no longer shut.","Verbs",
 ["ouvrir","","","/u.vʁiʁ/","Peux-tu ouvrir la fenêtre ?","Can you open the window?","From Latin aperīre (“to open”).","ouvre","ouvres","ouvrons","ouvrez","ouvrent"],
 ["abrir","","","/aˈbɾiɾ/","Voy a abrir la ventana.","I’m going to open the window.","From Latin aperīre (“to open”).","abro","abres","abre","abrimos","abren"],"opens","opening","opened");
add("01652380-a","open","adjective","Not shut; allowing access.","Adjectives",
 ["ouvert","","","/u.vɛʁ/","La porte est ouverte.","The door is open.","Past participle of ouvrir.","ouverte","ouverts","ouvertes"],
 ["abierto","","","/aˈβjeɾto/","La puerta está abierta.","The door is open.","Past participle of abrir.","abierta","abiertos","abiertas"]);
add("03544360-n","house","noun","A building that someone lives in.","Home",
 ["maison","la","f","/mɛ.zɔ̃/","Leur maison est près de la gare.","Their house is near the station.","From Latin mānsiō (“a stay” or “dwelling”).","maisons"],
 ["casa","la","f","/ˈkasa/","Buscamos una casa con jardín.","We’re looking for a house with a garden.","From Latin casa (“hut” or “cottage”).","casas"],"houses");
add("08276720-n","school","noun","A place where children go to learn.","Work & School",
 ["école","l’","f","/e.kɔl/","Les enfants vont à l’école à pied.","The children walk to school.","From Latin schola, from Greek scholḗ.","écoles"],
 ["escuela","la","f","/esˈkwela/","La escuela está cerca del parque.","The school is near the park.","From Latin schola, from Greek scholḗ.","escuelas"],"schools");
add("reviewed-rating-n","rating","noun","A numerical assessment or score.","",
 ["cote","la","f","/kɔt/","Sa cote de popularité a augmenté.","His popularity rating went up.",null,"cotes"],
 ["valoración","la","f","/baloɾaˈθjon/","La película recibió una buena valoración.","The film received a good rating.",null,"valoraciones"]);
add("09428293-n","coast","noun","Land along the edge of the sea.","Travel",
 ["côte","la","f","/kot/","Nous avons roulé le long de la côte.","We drove along the coast.",null,"côtes"],
 ["costa","la","f","/ˈkosta/","Pasamos una semana en la costa.","We spent a week on the coast.",null,"costas"]);
add("04213626-n","side","noun","A position to the left or right of something.","",
 ["côté","le","m","/ko.te/","Attends de l’autre côté de la rue.","Wait on the other side of the street.",null,"côtés"],
 ["lado","el","m","/ˈlado/","Espérame al otro lado de la calle.","Wait for me on the other side of the street.",null,"lados"]);

/* Advanced daily words. Share the same reviewed sense with dictionary lookup. */
const dailyPairs = [
 ["equanimity","Steady calm when things go wrong.","",["équanimité","l’","f","","Elle a accueilli la nouvelle avec équanimité.","She took the news with equanimity."],["ecuanimidad","la","f","","Mantuvo la ecuanimidad durante todo el debate.","He kept his composure throughout the debate."]],
 ["circumspection","Careful thought about the risks before acting or speaking.","",["circonspection","la","f","","Il a accueilli cette proposition avec circonspection.","He treated the proposal with caution."],["circunspección","la","f","","Conviene examinar la oferta con circunspección.","It’s wise to consider the offer carefully."]],
 ["acerbity","A cutting or bitter quality in someone’s words or tone.","",["âpreté","l’","f","","L’âpreté de sa réponse m’a surpris.","The sharpness of his reply surprised me."],["acritud","la","f","","Le respondió con una acritud inesperada.","She answered him with unexpected bitterness."]],
 ["obsequiousness","Excessive deference or flattery towards someone in power.","",["obséquiosité","l’","f","","Son obséquiosité envers le directeur mettait ses collègues mal à l’aise.","His excessive deference to the director made his colleagues uncomfortable."],["servilismo","el","m","","Su servilismo ante la jefa incomodaba al equipo.","His obsequiousness towards the boss made the team uncomfortable."]],
 ["prolixity","The habit of using more words or detail than necessary.","",["prolixité","la","f","","La prolixité du rapport en masquait les conclusions.","The report’s wordiness obscured its conclusions."],["verbosidad","la","f","","La verbosidad del discurso diluyó el mensaje.","The speech’s wordiness diluted its message."]],
 ["aporia","A point where an argument runs into a difficulty it cannot resolve.","",["aporie","l’","f","","Le raisonnement aboutit à une aporie.","The argument reaches an impasse."],["aporía","la","f","","El filósofo señaló una aporía en el argumento.","The philosopher pointed out an unresolved difficulty in the argument."]],
 ["dissimulation","The deliberate concealment of feelings, motives or intentions.","",["dissimulation","la","f","","Il a tenté de cacher ses intentions par la dissimulation.","He tried to hide his intentions by keeping up a pretence."],["disimulo","el","m","","Escuchó la noticia y fingió indiferencia con gran disimulo.","She heard the news and skilfully hid her reaction."]],
 ["intransigence","An unwillingness to compromise or change position.","",["intransigeance","l’","f","","L’intransigeance des deux parties a bloqué les négociations.","The two sides’ refusal to compromise stalled the talks."],["intransigencia","la","f","","La intransigencia de ambas partes impidió el acuerdo.","Neither side would compromise, so no agreement was reached."]],
 ["perspicacity","The ability to see or understand what others miss.","",["perspicacité","la","f","","Sa perspicacité lui a permis de déceler une faille dans le raisonnement.","Her perceptiveness helped her spot a flaw in the reasoning."],["perspicacia","la","f","","Con gran perspicacia, detectó una contradicción en el informe.","She astutely spotted a contradiction in the report."]],
 ["paucity","A scarcity or an unusually small amount of something.","",["rareté","la","f","","La rareté des témoignages complique l’enquête.","The scarcity of witness accounts complicates the inquiry."],["escasez","la","f","","La escasez de pruebas dificultó la investigación.","The lack of evidence made the investigation difficult."]],
 ["recrimination","An accusation or expression of blame, often made in response to another accusation.","",["récrimination","la","f","","La réunion a dégénéré en échange de récriminations.","The meeting descended into mutual accusations."],["recriminación","la","f","","La discusión acabó en recriminaciones mutuas.","The discussion ended with both sides blaming each other."]],
 ["disquiet","A feeling of worry or unease, often without a clear cause.","",["inquiétude","l’","f","","Cette annonce a suscité une vive inquiétude dans le quartier.","The announcement caused deep unease in the neighbourhood."],["desasosiego","el","m","","Aquel silencio le produjo un desasosiego difícil de explicar.","That silence left him with a hard-to-explain sense of unease."]],
 ["lassitude","A feeling of weariness or a lack of physical or mental energy.","",["lassitude","la","f","","Une profonde lassitude s’est installée après des semaines de travail.","A deep weariness set in after weeks of work."],["lasitud","la","f","","Tras varios días sin dormir bien, la venció la lasitud.","After several nights of poor sleep, weariness overcame her."]],
 ["pusillanimity","Lack of courage or resolve, especially when action is needed.","",["pusillanimité","la","f","","On lui a reproché sa pusillanimité au moment de prendre une décision.","He was criticised for losing his nerve when a decision had to be made."],["pusilanimidad","la","f","","Le reprocharon su pusilanimidad ante una decisión difícil.","They criticised him for lacking courage in the face of a difficult decision."]],
 ["irascibility","A tendency to get angry easily.","",["irascibilité","l’","f","","Son irascibilité rendait les discussions difficiles.","His short temper made discussions difficult."],["irascibilidad","la","f","","Su irascibilidad complicaba cualquier desacuerdo.","Her irritability made any disagreement harder to handle."]],
 ["vicissitude","A change in fortune or circumstances, especially a difficult one.","",["vicissitude","la","f","","Elle a traversé les vicissitudes de sa carrière sans perdre son humour.","She kept her sense of humour through the ups and downs of her career."],["vicisitud","la","f","","La familia supo adaptarse a las vicisitudes del negocio.","The family learnt to adapt to the ups and downs of the business."]],
];
for (const [en,definition,category,fr,es] of dailyPairs) {
 add('daily-advanced-'+en,en,'noun',definition,category,fr,es);
}

/* Hand-reviewed bilingual entries for common verbs, short phrases and words
   where an unrestricted synset tends to give a specialised or misleading sense.
   Ordered strings, not bags of matching tokens. */
const learners=[
 ["call","appeler","llamar","To contact someone by phone."],
 ["start","commencer","empezar","To begin doing something."],
 ["finish","finir","terminar","To bring something to an end."],
 ["pay","payer","pagar","To give money for something."],
 ["drive","conduire","conducir","To operate a car or another road vehicle."],
 ["travel","voyager","viajar","To go from one place to another."],
 ["ask","demander","preguntar","To put a question to someone."],
 ["answer","répondre","responder","To reply to a question."],
 ["help","aider","ayudar","To make something easier for someone."],
 ["morning","matin","mañana","The early part of the day.","noun"],
 ["tomorrow","demain","mañana","On the day after today.","adverb"],
 ["today","aujourd’hui","hoy","On this day.","adverb"],
 ["yesterday","hier","ayer","On the day before today.","adverb"],
 ["Monday","lundi","lunes","The day after Sunday.","noun"],
 ["Tuesday","mardi","martes","The day after Monday.","noun"],
 ["Wednesday","mercredi","miércoles","The day after Tuesday.","noun"],
 ["Thursday","jeudi","jueves","The day after Wednesday.","noun"],
 ["Friday","vendredi","viernes","The day after Thursday.","noun"],
 ["Saturday","samedi","sábado","The day after Friday.","noun"],
 ["Sunday","dimanche","domingo","The day after Saturday.","noun"],
 ["we","nous","nosotros","The speaker and one or more other people.","pronoun","nosotras"],
 ["they","ils","ellos","Referring to a group of people or things.","pronoun","elles","ellas"],
 ["I need","j’ai besoin de","necesito","Used to say what you require.","expression"],
 ["I feel like","j’ai envie de","tengo ganas de","Used to say what you want to have or do.","expression"],
 ["I’m sorry","je suis désolé","lo siento","A way to apologise or express sympathy.","expression","I am sorry","je suis désolée"],
 ["be hungry","avoir faim","tener hambre","To feel a need to eat."],
 ["I’m hungry","j’ai faim","tengo hambre","Used to say you want something to eat.","expression","I am hungry"],
 ["go","aller","ir","To travel from one place to another."],
 ["be","être","ser","To have an identity or characteristic."],
 ["be","être","estar","To be in a place or a particular state."],
 ["have","avoir","tener","To own or possess something."],
 ["do","faire","hacer","To carry out an action or task."],
 ["make","faire","hacer","To produce or create something."],
 ["eat","manger","comer","To take food into your mouth and swallow it."],
 ["drink","boire","beber","To take liquid into your mouth and swallow it."],
 ["speak","parler","hablar","To express something in words."],
 ["talk","parler","hablar","To have a conversation."],
 ["say","dire","decir","To express something using words."],
 ["see","voir","ver","To notice something with your eyes."],
 ["come","venir","venir","To move towards a place or a person."],
 ["take","prendre","tomar","To pick up or take hold of something."],
 ["want","vouloir","querer","To wish for something."],
 ["can","pouvoir","poder","To be able to do something."],
 ["know","savoir","saber","To have information or know how to do something."],
 ["know","connaître","conocer","To be familiar with someone or something."],
 ["read","lire","leer","To understand written words."],
 ["write","écrire","escribir","To put words on a page or screen."],
 ["hear","entendre","oír","To perceive a sound."],
 ["listen","écouter","escuchar","To pay attention to a sound."],
 ["walk","marcher","caminar","To move on foot at a normal pace."],
 ["run","courir","correr","To move quickly on foot."],
 ["buy","acheter","comprar","To get something by paying for it."],
 ["sell","vendre","vender","To give something to someone in exchange for money."],
 ["work","travailler","trabajar","To do a job or carry out a task."],
 ["study","étudier","estudiar","To spend time learning about a subject."],
 ["learn","apprendre","aprender","To gain knowledge or a skill."],
 ["teach","enseigner","enseñar","To help someone learn."],
 ["sleep","dormir","dormir","To rest with your eyes closed, usually at night."],
 ["live","vivre","vivir","To be alive or have a home somewhere."],
 ["love","aimer","amar","To feel deep affection for someone."],
 ["play","jouer","jugar","To take part in a game or sport."],
 ["arrive","arriver","llegar","To reach your destination."],
 ["leave","partir","salir","To go away from a place."],
 ["give","donner","dar","To pass something to someone."],
 ["put","mettre","poner","To move something to a particular place."],
 ["find","trouver","encontrar","To discover someone or something."],
 ["look for","chercher","buscar","To try to find something."],
 ["need","avoir besoin de","necesitar","To require something."],
 ["understand","comprendre","entender","To grasp what something means."],
 ["think","penser","pensar","To use your mind or have an opinion."],
 ["wait","attendre","esperar","To stay until something happens."],
 ["sing","chanter","cantar","To make music with your voice."],
 ["forget","oublier","olvidar","To fail to remember something."],
 ["remember","se souvenir de","acordarse de","To bring something back to mind."],
 ["realise","se rendre compte de","darse cuenta de","To become aware of something.","verb","realize","se rendre compte","darse cuenta"],
 ["feel like","avoir envie de","tener ganas de","To want to do or have something."],
 ["be afraid of","avoir peur de","tener miedo de","To be frightened by someone or something."],
 ["be right","avoir raison","tener razón","To be correct about something."],
 ["be wrong","avoir tort","estar equivocado","To be mistaken."],
 ["miss","manquer à","echar de menos","To feel someone’s absence."],
 ["take care of","s’occuper de","encargarse de","To look after someone or deal with something."],
 ["take into account","tenir compte de","tener en cuenta","To consider something when deciding."],
 ["give up","abandonner","rendirse","To stop trying to do something."],
 ["get up","se lever","levantarse","To get out of bed."],
 ["wake up","se réveiller","despertarse","To stop sleeping."],
 ["arrange to meet","se donner rendez-vous","quedar","To agree to meet at a particular time or place."],
 ["train station","gare","estación de tren","A place where passengers get on and off trains.","noun","railway station"],
 ["bus stop","arrêt de bus","parada de autobús","A place where people wait for a bus.","noun"],
 ["town hall","mairie","ayuntamiento","The building or administration of a local council.","noun"],
 ["appointment","rendez-vous","cita","A meeting arranged for a set time.","noun"],
 ["make an appointment","prendre rendez-vous","pedir cita","To arrange to see someone at a set time."],
 ["child","enfant","niño","A young person who is not yet an adult.","noun"],
 ["book","livre","libro","A written work with pages, in print or digital form.","noun"],
 ["water","eau","agua","The clear liquid we drink.","noun"],
 ["car","voiture","coche","A road vehicle that carries a small number of people.","noun"],
 ["dog","chien","perro","A common domestic animal that barks.","noun"],
 ["cat","chat","gato","A small domestic animal that purrs.","noun"],
 ["bread","pain","pan","Food made by baking dough.","noun"],
 ["table","table","mesa","A piece of furniture with a flat surface and legs.","noun"],
 ["year","année","año","A period of twelve months.","noun"],
 ["old","vieux","viejo","Having lived or existed for a long time.","adjective"],
 ["new","nouveau","nuevo","Made or acquired recently.","adjective"],
 ["small","petit","pequeño","Limited in size or amount.","adjective"],
 ["big","grand","grande","Large in size, amount or importance.","adjective"],
 ["young","jeune","joven","Not yet old.","adjective"],
 ["beautiful","beau","bonito","Attractive or pleasing to look at.","adjective"],
 ["good","bon","bueno","Of a high quality or standard.","adjective"],
 ["easy","facile","fácil","Not difficult to do or understand.","adjective"],
 ["difficult","difficile","difícil","Hard to do or understand.","adjective"],
 ["happy","heureux","feliz","Feeling pleased or content.","adjective"],
 ["please","s’il vous plaît","por favor","Used to make a polite request.","expression","s’il te plaît"],
 ["thank you","merci","gracias","Used to express gratitude.","expression","thanks"],
 ["you’re welcome","de rien","de nada","A reply to someone thanking you.","expression","you are welcome"],
 ["how are you","comment ça va","cómo estás","A greeting asking how someone is.","expression","ça va","comment vas-tu","qué tal"],
 ["see you tomorrow","à demain","hasta mañana","A farewell when you expect to meet the next day.","expression"],
 ["see you soon","à bientôt","hasta pronto","A farewell when you expect to meet again soon.","expression"],
 ["good morning","bonjour","buenos días","A greeting used in the morning.","expression"],
 ["good night","bonne nuit","buenas noches","A farewell before going to sleep.","expression"],
 ["how much is it","combien ça coûte","cuánto cuesta","Used to ask the price.","expression"],
 ["on behalf of","au nom de","en nombre de","When representing another person or group.","expression"],
 ["because of","à cause de","a causa de","Introduces the reason for something.","expression"],
 ["from time to time","de temps en temps","de vez en cuando","Occasionally, but not regularly.","expression"],
 ["in fact","en fait","de hecho","Used to add or correct information.","expression"],
 ["in spite of","malgré","a pesar de","Even though something might prevent it.","expression"],
 ["by the way","au fait","por cierto","Used to introduce a different topic.","expression"],
 ["of course","bien sûr","por supuesto","Used to express agreement or certainty.","expression"],
 ["a lot of","beaucoup de","mucho","A large amount or number of something.","expression"],
 ["I don’t know","je ne sais pas","no lo sé","Said when you do not have the answer.","expression","I do not know"]
];
const exactWords=new Map(), withoutMarks=new Map(), reviewedTerms=new Map();
for(const [en,fr,es,definition,pos="verb",...variants] of learners){
 const r={id:'learner-'+hash(en+fr+es),en,pos,definition,source:"reviewed",
  fr:{word:fr,examples:[]},es:{word:es,examples:[]}};
 for(const [lang,word] of [["en",en],["fr",fr],["es",es],...variants.map(w=>[null,w])]){
  const term=normal(word);
  for(const [map,k] of [[exactWords,term],[withoutMarks,markKey(term)]]){
   if(!map.has(k))map.set(k,[]);
   map.get(k).push({lang,word,r});
  }
  reviewedTerms.set(term,word);
 }
}
for(const row of core)for(const w of [row.en,row.fr.word,row.es.word])reviewedTerms.set(normal(w),w);
function markKey(s){return fold(normal(s).replace(/ñ/g,"~n~")).replace(/œ/g,"oe").replace(/æ/g,"ae");}
function cleanQuery(s){return normal(s).replace(/^[¿¡]+|[?!.…]+$/gu,"").trim();}
function learnerHits(q){
 const hits=new Map();
 for(const key of new Set([q,strip(q)])){
  const exact=exactWords.get(key), rows=exact||withoutMarks.get(markKey(key))||[];
  for(const {lang,word,r} of rows){
   const score=exact?(key===q?100:97):80;
   const hit=hits.get(r.id);
   if(hit){if(lang&&!hit.langs.includes(lang))hit.langs.push(lang);continue;}
   hits.set(r.id,{...r,score,langs:lang?[lang]:[],...(exact?{}:{match:{type:'accent',word,lang}})});
  }
 }
 return [...hits.values()];
}

function rank(w,q,alias=false){
 if(!w) return 0;
 w=normal(w);
 if(w===q) return alias?93:100;
 if(strip(q)!==q&&w===strip(q))return alias?89:97;
 if(markKey(w)===markKey(q))return alias?75:80;
 if(strip(q)!==q&&markKey(w)===markKey(strip(q)))return alias?72:77;
 return 0;
}
const shards=new Map(), requests=new Map();
async function shard(k){
 const l=/^[a-z]/u.test(k)?k[0]:"_";
 if(!shards.has(l)){
  if(shards.size>=6)shards.delete(shards.keys().next().value);
  let p=fetch("./dictionary/"+l+".dict").then(r=>{
    if(!r.ok)throw Error("Unavailable");
    return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json();
  }).then(d=>{if(d.v!==1)throw Error("Unexpected index revision");return d;})
   .catch(err=>{shards.delete(l);throw err;});
  shards.set(l,p);
 }
 return shards.get(l);
}
const sanity={fr:{ouvrir:"verb",fermer:"verb",ouvert:"adjective",école:"noun",maison:"noun",pomme:"noun"},es:{abrir:"verb",abierto:"adjective",casa:"noun",manzana:"noun"}};
function archive(row,q,exception){
 const [id,en,fr,es,gloss,frequency=0]=row;
 const pos=poses[id.at(-1)];
 const clean=(ws,l)=>ws.filter(w=>!sanity[l]?.[normal(w)]||sanity[l][normal(w)]===pos);
 let choices={en,fr:clean(fr,"fr"),es:clean(es,"es")};
 if(id==="12633994-n"){
  choices.fr=choices.fr.filter(w=>normal(w)!=="pomme");choices.es=choices.es.filter(w=>normal(w)!=="manzana");
 }
 const picked={};
 for(const [lang,ws] of Object.entries(choices)){
  let best=0, head=ws[0];
  for(const w of ws){
   const s=rank(w,q)||(lang==="en"&&exception.includes(normal(w))?90:0);
   if(s>best){head=w;best=s;}
  }
  picked[lang]={best,head,syn:ws.filter(w=>w!==head).slice(0,5),first:head===ws[0]};
 }
 let score=Math.max(...Object.values(picked).map(x=>x.best));
 if(!score||(!picked.fr.head&&!picked.es.head))return null;
 const langs=Object.keys(picked).filter(l=>picked[l].best===score);
 const card=l=>picked[l].head?{word:picked[l].head,synonyms:picked[l].syn,examples:[]}:null;
 return {id,en:picked.en.head,fr:card("fr"),es:card("es"),pos,
  definition:gloss&&gloss[0].toUpperCase()+gloss.slice(1).replace(/([^.!?])$/u,"$1."),
  taxonomic:/^(?:type genus|a genus of|genus)\b/iu.test(gloss),frequency,score,langs,
  first:langs.some(l=>picked[l].first),source:"Open Multilingual WordNet"};
}
async function direct(input,preferred){
 const q=normal(input);
 if(!q||!/[\p{L}\p{N}]/u.test(q))return {matches:[],suggestions:[],available:true};
 const reviewed=[...learnerHits(q),...core.map(s=>{
  const parts={en:[s.en,s.aliases],fr:[s.fr.word,s.fr.aliases],es:[s.es.word,s.es.aliases]};
  const ranks=Object.entries(parts).map(([l,[w,as]])=>[l,Math.max(rank(w,q),...as.map(a=>rank(a,q,true)))]);
  const score=Math.max(...ranks.map(r=>r[1]));
  return {...s,score,langs:ranks.filter(r=>r[1]===score).map(r=>r[0])};
 }).filter(x=>x.score)];
 const complete=reviewed.filter(r=>r.score===100);
 if(complete.length)return {matches:complete,suggestions:[],available:true};
 const map=new Map(reviewed.map(r=>[r.id,r])), curated=new Set(map.keys()), prefix=new Set();
 let available=true;
 await Promise.all([...new Set([fold(q),fold(strip(q))])].filter(Boolean).map(async k=>{
  try{
   const d=await shard(k);
   for(const i of d.i[k]??[]){
    const s=archive(d.r[i],q,d.e[k]??[]);
    if(s&&!curated.has(s.id)&&(!map.has(s.id)||s.score>map.get(s.id).score))map.set(s.id,s);
   }
   if(k.length>=3&&!d.i[k]){
    const keys=Object.keys(d.i); let lo=0,hi=keys.length;
    while(lo<hi){let mid=(lo+hi)>>1;if(keys[mid]<k)lo=mid+1;else hi=mid;}
    for(let i=lo;i<keys.length&&keys[i].startsWith(k)&&prefix.size<5;i++){
     const item=d.r[d.i[keys[i]][0]];
     const w=item.slice(1,4).flat().find(w=>fold(w)===keys[i]);if(w)prefix.add(w);
    }
   }
  }catch{available=false;}
 }));
 const matches=[...map.values()].sort((a,b)=>b.score-a.score||
  Number(b.source==="reviewed")-Number(a.source==="reviewed")||Number(!!b.fr&&!!b.es)-Number(!!a.fr&&!!a.es)||
  Number(!!a.taxonomic)-Number(!!b.taxonomic)||(b.frequency??0)-(a.frequency??0)||
  Number(!!b.first)-Number(!!a.first)||Number(b.langs.includes(preferred))-Number(a.langs.includes(preferred))).slice(0,20);
 return {matches,suggestions:[...prefix],available};
}
/* Off-line lexical expansion. Exact senses never come from the edit-distance
   or suffix paths. A base form has to exist in its language AND part of speech. */
const irregular=new Map();
function family(lang,lemma,variants,pos="v"){
 for(const form of variants.split(' ')){
  if(!irregular.has(form))irregular.set(form,[]);
  irregular.get(form).push({lang,lemma,pos});
 }
}
[
 ['go','went gone goes going'],['travel','travelled travelling traveled traveling'],['call','called calls calling'],['be','am is are was were been being'],['have','had has having'],
 ['do','does did doing done'],['make','made making'],['eat','ate eaten eating'],['see','saw seen seeing'],
 ['come','came coming'],['give','gave given giving'],['speak','spoke spoken'],['know','knew known'],
 ['can','could'],['run','ran running runs'],['write','wrote written writing'],['take','took taken taking'],
 ['buy','bought'],['drink','drank drunk'],['leave','left leaving'],['hear','heard'],['find','found'],
 ['teach','taught'],['say','said says'],['think','thought'],['sleep','slept'],['sing','sang sung']
].forEach(row=>family('en',...row));
family('en','child','children','n');
[
 ['être','suis es est sommes êtes sont étais était étions étiez étaient serai seras sera serons serez seront serais serait serions seriez seraient soit sois soyez soient été étant'],
 ['avoir','ai as a avons avez ont avais avait avions aviez avaient eu aurais aurait aurons aurez auront'],
 ['faire','fais fait faisons faites font faisais faisait faisions faisiez faisaient ferai fera feront'],
 ['aller','vais vas va allons allez vont allait allais allés allé allée allées irai iront'],
 ['venir','viens vient venons venez viennent venu venus venue venues'],
 ['pouvoir','peux peut pouvons pouvez peuvent pouvais pouvait pourrais pourrait pourraient pu'],
 ['vouloir','veux veut voulons voulez veulent voulu voulais voulait voudrais voudrait voudrions'],
 ['savoir','sais sait savons savez savent su savais savait'],
 ['devoir','dois doit devons devez doivent dû devrais devrait'],
 ['dire','dis dit disons dites disent'],['voir','vois voit voyons voyez voient vu vus vue vues'],
 ['prendre','prends prend prenons prenez prennent pris prises prise'],
 ['mettre','mets met mettons mettez mettent mis mise mises'],
 ['comprendre','comprends comprend comprenons comprenez comprennent compris'],
 ['écrire','écris écrit écrivons écrivez écrivent écrite écrites écrits'],
 ['lire','lis lit lisons lisez lisent lu lus lue lues'],
 ['manger','mangeais mangeait mangeaient mangeons mangez mangent mange manges mangé mangée mangés mangées'],
 ['dormir','dors dort dormons dormez dorment dormi'],
 ['boire','bois boit buvons buvez boivent bu'],
 ['courir','cours court courons courez courent couru']
].forEach(row=>family('fr',...row));
family('fr','vieux','vieil vieille vieilles','a');
family('fr','nouveau','nouvel nouveaux nouvelle nouvelles','a');
family('fr','beau','belle belles bel beaux','a');
family('fr','heureux','heureuse heureuses','a');
[
 ['ser','soy eres es somos sois son era eras éramos erais eran fui fuiste fue fuimos fuisteis fueron sido siendo sea seas seamos sean'],
 ['ir','voy vas va vamos vais van fui fuiste fue fuimos fuisteis fueron iba ibas íbamos ibais iban yendo ido vaya vayamos vayan'],
 ['estar','estoy estás está estamos estáis están estuvo estuve estuviste estuvimos estuvieron estaba estaban estado estando'],
 ['tener','tengo tienes tiene tenemos tenéis tienen tenía tenían tuve tuvo tuvieron tenido teniendo tendré'],
 ['hacer','hago haces hace hacemos hacéis hacen hice hiciste hizo hicimos hicisteis hicieron hecho haciendo'],
 ['decir','digo dices dice decimos dicen dije dijo dijeron dicho diciendo'],
 ['querer','quiero quieres quiere queremos queréis quieren quería quise quiso quisieron querido queriendo'],
 ['poder','puedo puedes puede podemos podéis pueden pude pudo pudieron podía podría podrías podrían podido pudiendo'],
 ['venir','vengo vienes viene venimos vienen vine vino vinieron viniendo venido'],
 ['saber','sé sabes sabe sabemos saben supe supo sabido'],
 ['dar','doy das da damos dan di dio dieron dado dando'],
 ['ver','veo ves ve vemos ven vi vio vimos vieron visto viendo'],
 ['poner','pongo pones pone ponemos ponen puse puso pusieron puesto poniendo'],
 ['salir','salgo sales sale salimos salen salió salieron saliendo salido'],
 ['dormir','duermo duermes duerme dormimos duermen durmió durmiendo dormido'],
 ['jugar','juego juegas juega juegan jugué'],
 ['pensar','pienso piensas piensa piensan'],['encontrar','encuentro encuentras encuentra encuentran'],
 ['entender','entiendo entiendes entiende entienden'],
 ['leer','leyendo leyó leyeron leído'],
 ['escribir','escrito escritas escrita escritos']
].forEach(row=>family('es',...row));
family('es','feliz','felices','a');
family('es','año','años','n');
family('fr','voir','voyais voyait voyions voyaient','v');

let formPromise;
async function indexedForms(q){
 if(!formPromise){
  formPromise=fetch('./dictionary/forms.dat').then(async response=>{
   if(!response.ok)throw Error('Inflections unavailable');
   const data=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
   const folded=new Map();
   for(const lang of ['fr','es'])for(const [form,record] of Object.entries(data[lang])){
    const key=markKey(form);
    if(key===form)continue;
    if(!folded.has(key))folded.set(key,[]);
    folded.get(key).push({lang,lemma:record.slice(1),pos:record[0],source:'UD',accent:form});
   }
   return {data,folded};
  }).catch(()=>{formPromise=null;return null;});
 }
 const index=await formPromise;if(!index)return [];
 const forms=[];
 for(const lang of ['fr','es']){
  const code=Object.hasOwn(index.data[lang],q)?index.data[lang][q]:null;
  if(code)forms.push({lang,lemma:code.slice(1),pos:code[0],source:'UD'});
 }
 return forms.length?forms:index.folded.get(q)||[];
}
function suffixes(word){
 const list=[];
 function tryBase(lang,lemma,pos='v'){
  if(lemma.length>2 && lemma!==word)list.push({lang,lemma,pos,guess:true});
 }
 // Productive endings are proposals, not evidence. Require the candidate
 // to match a dictionary verb (or noun/adjective for plural proposals).
 if(word.length>4){
  const root=word.replace(/(?:eraient|erions|eront|erais|erait|erez|erai|aient|ions|iez|ais|ait|ées|ée|és|é|ons|ent|ez|es|e)$/u,'');
  if(root!==word){
   tryBase('fr',root+'er');
   if(root.endsWith('ge'))tryBase('fr',root+'r');
   if(root.endsWith('ç'))tryBase('fr',root.slice(0,-1)+'cer');
  }
  const ir=word.replace(/(?:issaient|issons|issez|issent|issait|issais|ies|it|is|i)$/u,'');
  if(ir!==word)tryBase('fr',ir+'ir');
  for(const [ending,expansions] of [
   [/(?:ábamos|abamos|aríamos|aremos|aréis|aron|arán|arás|ará|aré|aba|abas|aban|ando|ado|adas|ados|ada|asteis|aste|amos|áis|ó|é|an|as|a)$/u,['ar']],
   [/(?:iendo|ido|ida|idos|idas|imos|ías|ía|ían|íamos|ieron|isteis|iste|ió|í|es|en|e)$/u,['er','ir']],
   [/(?:emos|éis)$/u,['er']],[/(?:o)$/u,['ar','er','ir']]
  ]){
   const stem=word.replace(ending,'');
   if(stem!==word)for(const expansion of expansions)tryBase('es',stem+expansion);
  }
  if(/(?:ed|ing)$/u.test(word)){
   const stem=word.replace(/(?:ed|ing)$/u,'');tryBase('en',stem);tryBase('en',stem+'e');
   if(/(.)\1$/u.test(stem))tryBase('en',stem.slice(0,-1));
  }
  if(/(?:ied|ies)$/u.test(word))tryBase('en',word.slice(0,-3)+'y');
 }
 if(word.length>3&&word.endsWith('s')){
  for(const lang of ['fr','es','en'])tryBase(lang,word.slice(0,-1),'n');
  tryBase('en',word.slice(0,-1));
  for(const lang of ['fr','es'])tryBase(lang,word.slice(0,-1),'a');
  if(word.endsWith('es')){
   tryBase('en',word.slice(0,-2),'n');tryBase('en',word.slice(0,-2));
   tryBase('es',word.slice(0,-2),'n');tryBase('es',word.slice(0,-2),'a');
  }
 }
 if(/as?$/u.test(word))tryBase('es',word.replace(/as?$/u,'o'),'a');
 if(/e(?:s)?$/u.test(word))tryBase('fr',word.replace(/es?$/u,''),'a');
 if(word.endsWith('aux'))tryBase('fr',word.slice(0,-3)+'al','n');
 return list;
}
function head(x,lang){return lang==='en'?x.en:x[lang]?.word;}
async function baseSenses(input,preferred){
 const word=strip(input);
 if(!/^[\p{L}]{2,36}$/u.test(word))return [];
 const evidence=irregular.get(word)||[];
 const indexed=evidence.length?[]:await indexedForms(word);
 const forms=[...evidence,...indexed,...(evidence.length||indexed.length?[]:suffixes(word))];
 const tried=new Set(),results=new Map();
 for(const {lang,lemma,pos,source,accent,guess} of forms){
  const key=lang+':'+pos+':'+lemma;
  if(tried.has(key))continue;
  tried.add(key);
  const hits=await direct(lemma,preferred);
  for(const record of hits.matches){
   const term=head(record,lang);
   if(record.pos!==poses[pos] || !term || markKey(term)!==markKey(lemma) || record.taxonomic)continue;
   if(guess && record.source!=='reviewed' && (!record.fr||!record.es||!record.frequency))continue;
   if(!results.has(record.id))results.set(record.id,{...record,langs:[lang],score:guess?84:94,
     match:{type:guess?'possible':'base',word:term,lang,source,accent}});
   if(record.source!=='reviewed')break;
   // Keep the familiar reviewed sense first; don't broaden to rare synsets.
   if(results.size>=5)break;
  }
 }
 return [...results.values()].sort((a,b)=>Number(b.source==='reviewed')-Number(a.source==='reviewed')||
  Number(b.match.lang===preferred)-Number(a.match.lang===preferred)||
  Number(b.match.lang==='en')-Number(a.match.lang==='en')||(b.frequency||0)-(a.frequency||0)).slice(0,6);
}

/* Bounded optimal-string-alignment distance, including one swapped pair. */
function distance(a,b,max=1){
 const n=a.length,m=b.length;if(Math.abs(n-m)>max)return max+1;
 let prev=Array.from({length:m+1},(_,i)=>i),back;
 for(let i=1;i<=n;i++){
  const cur=[i];let best=i;
  for(let j=1;j<=m;j++){
   let x=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+Number(a[i-1]!==b[j-1]));
   if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])x=Math.min(x,back[j-2]+1);
   cur.push(x);best=Math.min(best,x);
  }
  if(best>max)return max+1;
  back=prev;prev=cur;
 }
 return prev[m];
}
async function alternatives(q,partial){
 const input=markKey(q);
 if(input.length<3||input.length>36||!/^[a-z~' -]+$/u.test(input))return partial;
 const max=input.length>=8?2:1, candidates=new Map();
 function consider(term,priority,known){
  if(!term||normal(term)===q)return;
  const key=markKey(term);
  if(Math.abs(key.length-input.length)>max||key===input)return;
  const d=known??distance(input,key,max);
  if(d>max)return;
  const score=priority-(d*150);
  if((candidates.get(term)??-Infinity)<score)candidates.set(term,score);
 }
 for(const term of reviewedTerms.values())consider(term,90);
 try {
  const block=await shard(input);
  for(const k of Object.keys(block.i)){
   if(Math.abs(k.length-input.length)>max||k===input||k.includes(' ')!==input.includes(' '))continue;
   const d=distance(input,k,max);if(d>max)continue;
   for(const idx of block.i[k].slice(0,6)){
    const row=block.r[idx];
    const term=row.slice(1,4).flat().find(w=>fold(w)===k);
    if(term)consider(term,Math.min(60,row[5]||0)+(row[2].length&&row[3].length?8:0),d);
   }
  }
 }catch{ /* Core terms and prefixes are still useful without this shard. */ }
 const choices=[...candidates.keys()].sort((a,b)=>candidates.get(b)-candidates.get(a)||a.localeCompare(b));
 return [...new Set([...choices,...partial])].slice(0,5);
}
function annotated(x,q){
 if(x.match)return x;
 const lang=x.langs?.[0],word=head(x,lang);
 if(!word||[q,strip(q)].includes(normal(word)))return x;
 if([q,strip(q)].some(k=>markKey(k)===markKey(word)))return {...x,match:{type:'accent',word,lang}};
 if(x.score<100)return {...x,match:{type:'base',word,lang}};
 return x;
}
async function local(input,preferred){
 const q=cleanQuery(input);
 if(!q||!/[\p{L}\p{N}]/u.test(q))return {matches:[],suggestions:[],available:true};
 const main=await direct(q,preferred);
 main.matches=main.matches.map(r=>annotated(r,q));
 const first=main.matches[0];
 const priority=irregular.has(strip(q))&&first?.source!=='reviewed';
 if(!priority&&(first?.score>=97||first?.source==='reviewed'&&first?.score>=93))return {...main,suggestions:[]};
 const bases=await baseSenses(q,preferred);
 if(bases.length&&(!first||first.score===90||bases[0].match.type!=='possible')) {
  if(priority&&first?.score===100&&first.frequency>3&&!['ate','años','pienso'].includes(strip(q))){
   // Preserve the literal headword, but make an attested verb reading available.
   main.matches=[...main.matches.slice(0,1),...bases.filter(x=>x.source==='reviewed'),...main.matches.slice(1)];
   return {...main,suggestions:[]};
  }
  const ids=new Set(bases.map(x=>x.id));
  main.matches=[...bases,...main.matches.filter(x=>!ids.has(x.id))];
 }
 main.suggestions=main.matches.length?[]:await alternatives(q,main.suggestions);
 return main;
}
function canLookup(input){
 const q=cleanQuery(input);
 return q.length>=2&&q.length<=55&&q.split(' ').length<=5&&/^[\p{L}][\p{L}' -]+$/u.test(q);
}
// An OpenSearch title is never a definition or an exact match. Return only
// close titles with a verified EN/FR/ES section, and never cache under the typo.
async function nearby(input,signal){
 if(!canLookup(input))return [];
 const q=cleanQuery(input);
 const params=new URLSearchParams({action:'opensearch',search:q,limit:'6',namespace:'0',redirects:'resolve',format:'json',origin:'*'});
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),4500);
 const cancel=()=>ctrl.abort();signal?.addEventListener('abort',cancel,{once:true});
 try {
  const response=await fetch('https://en.wiktionary.org/w/api.php?'+params,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)return [];
  const [,names]=await response.json();
  const valid=[];
  for(const title of (Array.isArray(names)?names:[])){
   if(!canLookup(title)||normal(title)===q||distance(markKey(title),markKey(q),2)>Math.min(2,Math.floor(q.length/4)+1))continue;
   valid.push(title);if(valid.length===2)break;
  }
  const confirmed=await Promise.all(valid.map(async word=>{
   const hits=await direct(cleanQuery(word));
   if(hits.matches.some(r=>r.score>=97))return word;
   const r=await fetch(sourceAPI(word),{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!r.ok)return null;
   const data=await r.json();return Object.keys(labels).some(l=>data[l]?.some(g=>g.definitions?.length))?word:null;
  }));
  return confirmed.filter(Boolean);
 }catch{return [];}finally{clearTimeout(timer);signal?.removeEventListener('abort',cancel);}
}

function db(){
 return new Promise((ok,fail)=>{
  const req=indexedDB.open("lexicon-dictionary-cache",1);
  req.onupgradeneeded=()=>req.result.createObjectStore("entries");
  req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error);req.onblocked=()=>fail(Error("Blocked"));
 });
}
const key=q=>"lexicon_dict_cache_v1:"+normal(q);
async function cached(q){
 let c;
 try{c=await db();return await new Promise((ok,fail)=>{
  const r=c.transaction("entries").objectStore("entries").get(key(q));
  r.onsuccess=()=>ok((r.result?.records??[]).filter(record=>!grammarOnly(record.definition)));r.onerror=()=>fail(r.error);
 });}catch{return [];}finally{c?.close();}
}
async function persist(q,records){
 if(!records.length)return;
 let c;
 try{c=await db();await new Promise((ok,fail)=>{
  const t=c.transaction("entries","readwrite"),s=t.objectStore("entries");
  for(const k of new Set([key(q),...records.map(r=>key(r.pageTitle))]))s.put({records,fetchedAt:Date.now(),version:1},k);
  t.oncomplete=ok;t.onerror=()=>fail(t.error);t.onabort=()=>fail(t.error);
 });}catch{}finally{c?.close();}
}
const sourceAPI=word=>"https://en.wiktionary.org/api/rest_v1/page/definition/"+encodeURIComponent(word);
const sourceURL=word=>"https://en.wiktionary.org/wiki/"+encodeURIComponent(word);
const plain=x=>new DOMParser().parseFromString(String(x??""),"text/html").body.textContent.replace(/\s+/gu," ").trim().slice(0,500);
function grammarOnly(s){
 return /^(?:\([^)]+\)\s*)?(?:[\w/ -]{0,60}(?:plural|singular|inflection|participle|indicative|subjunctive|imperative|gerund|past tense|preterite|present tense)|alternative spelling)\s+(?:form\s+)?of\b/iu.test(s||'');
}
async function remote(input){
 const q=normal(input);
 if(!canLookup(input))return [];
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),6500);
 try{
  let pageTitle,r;
  for(const word of new Set([String(input).normalize("NFC").trim(),q])){
   r=await fetch(sourceAPI(word),
    {signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',headers:{Accept:"application/json"}});
   if(r.status===404)continue;
   if(!r.ok)throw Error("Dictionary provider unavailable");
   pageTitle=word;break;
  }
  if(!pageTitle)return [];
  const data=await r.json(), out=[];
  for(const l of Object.keys(labels)){
   for(const group of (Array.isArray(data[l])?data[l]:[]).slice(0,3)){
    const pos=normal(group.partOfSpeech)||"word";
    for(const entry of (group.definitions??[]).slice(0,3)){
     const definition=plain(entry.definition);
     if(!definition||grammarOnly(definition)||/^(?:\([^)]+\)\s*)?(?:plural|inflection|alternative spelling|feminine singular|masculine singular|first-person|second-person|third-person) (?:form )?of\b/iu.test(definition))continue;
     const examples=(entry.parsedExamples??[]).map(x=>({text:plain(x.example),en:plain(x.translation)})).filter(e=>e.text&&e.en).slice(0,1);
     out.push({id:"wikt-"+l+"-"+hash(q+pos+definition),en:l==="en"?pageTitle:"English meaning",pos,definition,langs:[l],
      [l==="en"?"english":l]:{word:pageTitle,examples},source:"Wiktionary",pageTitle,score:90});
    }
   }
  }
  await persist(q,out);
  return out;
 }finally{clearTimeout(timer);}
}
function online(q){
 const k=normal(q);
 if(!requests.has(k))requests.set(k,remote(q).finally(()=>requests.delete(k)));
 return requests.get(k);
}
function snapshot(s,l){
 const e=s[l];if(!e)return null;
 const category=e.category||({verb:"Verbs",adjective:"Adjectives"}[s.pos]);
 return {...e,id:"dict-"+l+"-"+s.id+"-"+hash(normal(e.word)),senseId:s.id,lang:l,
  en:s.en==="English meaning"?s.definition:s.en,definition:s.definition,pos:s.pos,category,tags:category?[category]:[],
  source:s.source==="Wiktionary"?"online":"lexicon",lexicalSource:s.source,lexicalSourceUrl:s.source==="Wiktionary"?sourceURL(s.pageTitle):undefined};
}
globalThis.LexiconDictionary={dailyPairs,normal,fold,strip,cleanQuery,canLookup,local,cached,online,nearby,snapshot,sourceURL,language:labels};
})();
