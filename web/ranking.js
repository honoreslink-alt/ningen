import {firebaseConfig} from './ranking-config.mjs';
import {player,rankName} from './ranking-domain.mjs?v=20261208c';
const $=id=>document.getElementById(id),fmt=new Intl.NumberFormat('es-CL'),SIZE=20;
let sdk,db,page=0,cursors=[null],last=null,busy=false,more=false;
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
function render(rows){
 const body=$('players');body.replaceChildren();
 rows.forEach((p,i)=>{
  const position=page*SIZE+i+1,tr=make('tr');if(position<=3)tr.className='podium';
  tr.append(make('td',String(position)),make('td',p.nick,'nick'));
  const faction=make('td'),wrap=make('span',undefined,'faction'),img=make('img');
  img.src=`assets/ranking/facciones/${p.faction}.png`;img.alt='';img.width=30;img.height=34;img.onerror=()=>img.hidden=true;
  wrap.append(img,make('span',p.faction[0].toUpperCase()+p.faction.slice(1)));faction.append(wrap);
  tr.append(faction,make('td',rankName(p),`rank level-${p.liga}`),make('td',fmt.format(p.victorias),'num'),make('td',fmt.format(p.derrotas),'num'),make('td',fmt.format(p.puntos),'num points'));
  ['Posición','Nick','Facción','Rango','Victorias','Derrotas','Puntos'].forEach((label,j)=>tr.children[j].dataset.label=label);body.append(tr);
 });
 $('status').textContent=rows.length?'':'Todavía no hay jugadores publicados. Conecta tu cuenta Google desde el juego para compartir tu clasificatoria.';
 $('page').textContent=`Página ${page+1}`;
}
function controls(){ $('prev').disabled=busy||page===0;$('next').disabled=busy||!more;$('refresh').disabled=busy; }
async function load(){
 if(busy)return;busy=true;controls();$('status').textContent='Actualizando la clasificación…';
 try{
  const parts=[sdk.collection(db,'competitive_players'),sdk.orderBy('ladder','desc'),sdk.orderBy('puntos','desc')];
  if(cursors[page])parts.push(sdk.startAfter(cursors[page]));parts.push(sdk.limit(SIZE+1));
  const snapshot=await sdk.getDocsFromServer(sdk.query(...parts));
  const docs=snapshot.docs.slice(0,SIZE),rows=docs.map(d=>player(d.id,d.data()));
  if(rows.some(p=>!p))throw new Error('invalid-data');
  last=docs.at(-1)||null;more=snapshot.size>SIZE;render(rows);
  $('updated').textContent='Consultado: '+new Intl.DateTimeFormat('es-CL',{dateStyle:'short',timeStyle:'short',timeZone:'America/Santiago'}).format(new Date());
  return true;
 }catch(e){
  console.error('NINGEN ranking:',e.code||e.message);
  $('status').textContent=e.code==='failed-precondition'?'El ranking está pendiente de activar su índice en Firebase.':e.code==='permission-denied'?'Falta habilitar la lectura del ranking en Firebase.':'No pudimos actualizar el ranking. Reintenta en unos momentos.';
  return false;
 }finally{busy=false;controls();}
}
async function turn(delta){
 const previous=page;
 if(delta>0){if(!more||!last)return;cursors[page+1]=last;page++;}else page=Math.max(0,page-1);
 if(!await load()){page=previous;controls();}
}
$('prev').onclick=()=>turn(-1);$('next').onclick=()=>turn(1);
$('refresh').onclick=async()=>{const previous=page;page=0;if(await load())cursors=[null];else{page=previous;controls();}};
try{
 const [app,firestore]=await Promise.all([import('https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js')]);
 sdk=firestore;db=sdk.getFirestore(app.initializeApp(firebaseConfig));await load();
}catch(e){$('status').textContent='No se pudo conectar. Comprueba tu conexión y recarga la página.';console.error('NINGEN ranking:',e.code||e.message);}
